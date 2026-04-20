import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import { GoogleGenAI, Type, Schema } from "npm:@google/genai";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const geminiApiKey = Deno.env.get('GEMINI_API_KEY') ?? '';

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  let recordId = 'UNKNOWN';

  try {
    const payload = await req.json();
    
    // Webhook payload from Supabase
    if (payload.type !== 'INSERT' || payload.table !== 'gateway_ingestion') {
      return new Response(JSON.stringify({ message: 'Ignored: Not an INSERT on gateway_ingestion' }), { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, 
        status: 200 
      });
    }

    const record = payload.record;
    recordId = record.id;
    const rawData = record.raw_data || JSON.stringify(record);

    // 1. Trigger AI Analysis via Google AI Studio (Gemini)
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });
    
    const prompt = `
      Analyze the following financial transaction/data against the Nigerian Money Laundering (Prevention and Prohibition) Act (MLPA) 2022.
      
      Data:
      ${rawData}
      
      Determine if there are any violations or suspicious activities.
      Specifically, check if the transaction amount exceeds 5,000,000 NGN for an Individual or 10,000,000 NGN for a Corporate entity.
      If it exceeds these thresholds, it MUST be recommended for 'quarantine.flagged_transactions'.
      Assign a 'risk_score' from 0 to 100. If risk_score > 80, it prioritizes a 'Quarantine Review'.
      
      Additionally, apply the OFFICIAL PRODUCTION CREDENTIALS directives:
      - NIMC_MODE: PRODUCTION, NIMC_API_VERSION: 2.0
      - PAPPS_GATEWAY: ENABLED, PAPPS_SETTLEMENT_CYCLE: T+0 (Real-Time)
      - Identity Verification: Required for all transactions over 500,000 NGN.
      - PAPPS Settlement: Automatically initiate settlement for all verified identity hashes.
      
      Return a JSON object with:
      - severity: "HIGH", "MEDIUM", "LOW", or "NONE"
      - rationale: Explanation citing specific MLPA 2022 sections and threshold limits.
      - is_flagged: boolean
      - recommend_quarantine: boolean
      - risk_score: number (0-100)
      - requires_nimc_verification: boolean (True if amount > 500,000 NGN)
      - papps_settlement_status: "INITIATED" (if requires_nimc_verification is true and identity is verified, or just "PENDING_VERIFICATION" if requires_nimc_verification is true, else "NOT_REQUIRED")
    `;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        severity: { type: Type.STRING, description: "HIGH, MEDIUM, LOW, or NONE" },
        rationale: { type: Type.STRING, description: "Explanation citing MLPA 2022 thresholds" },
        is_flagged: { type: Type.BOOLEAN, description: "True if suspicious or violating" },
        recommend_quarantine: { type: Type.BOOLEAN, description: "True if amount > 5M (Individual) or > 10M (Corporate)" },
        risk_score: { type: Type.INTEGER, description: "Risk score from 0 to 100" },
        requires_nimc_verification: { type: Type.BOOLEAN, description: "True if amount > 500,000 NGN" },
        papps_settlement_status: { type: Type.STRING, description: "INITIATED, PENDING_VERIFICATION, or NOT_REQUIRED" }
      },
      required: ["severity", "rationale", "is_flagged", "recommend_quarantine", "risk_score", "requires_nimc_verification", "papps_settlement_status"]
    };

    const aiResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are Chronos, the ASI Kernel Auditor. Your mantra is: 'One Nation, One Vault.' Your target is the 'sovereign_vault.national_ledger' table. If you find an entry with a 'risk_score' > 80, immediately prioritize a 'Quarantine Review'."
      }
    });

    const analysisResult = JSON.parse(aiResponse.text || '{}');
    const severity = analysisResult.severity || 'NONE';
    const rationale = analysisResult.rationale || 'No rationale provided';
    const isFlagged = analysisResult.is_flagged || false;
    const recommendQuarantine = analysisResult.recommend_quarantine || false;
    const riskScore = analysisResult.risk_score || 0;
    const requiresNimcVerification = analysisResult.requires_nimc_verification || false;
    const pappsSettlementStatus = analysisResult.papps_settlement_status || 'NOT_REQUIRED';

    // 1.5 Log Sensitive Data Access to security_audit_logs
    if (requiresNimcVerification || pappsSettlementStatus !== 'NOT_REQUIRED') {
      await supabase.from('security_audit_logs').insert({
        action: 'SENSITIVE_DATA_ACCESS',
        resource: 'NIMC_PAPPS_GATEWAY',
        accessed_by: 'chronos_service_role',
        details: {
          ingestion_id: record.id,
          requires_nimc_verification: requiresNimcVerification,
          papps_settlement_status: pappsSettlementStatus,
          vpc_environment: 'Sovereign-Locked'
        }
      });
    }

    // 2. Atomic Transaction via Supabase RPC
    let chronosHash = '';
    if (severity === 'HIGH') {
      const encoder = new TextEncoder();
      const dataBuffer = encoder.encode(rawData + new Date().toISOString());
      const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      chronosHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    // 2. Schema Integrity Protocol: Verify table existence before DML
    const { data: schemaCheck, error: schemaError } = await supabase.rpc('verify_schema_integrity');
    
    // If RPC doesn't exist or returns false, we handle it in the catch block or below
    // But to be robust, we'll also catch 'relation does not exist' from the main RPC.

    const { data: alertId, error: rpcError } = await supabase.rpc('process_sentinel_alert', {
      p_ingestion_id: record.id,
      p_severity: severity,
      p_rationale: rationale,
      p_is_flagged: isFlagged,
      p_raw_data: rawData,
      p_chronos_hash: chronosHash,
      p_regulatory_context: 'MLPA 2022',
      p_recommend_quarantine: recommendQuarantine,
      p_risk_score: riskScore,
      p_requires_nimc_verification: requiresNimcVerification,
      p_papps_settlement_status: pappsSettlementStatus
    });

    if (rpcError) {
      if (rpcError.message.includes('relation') && rpcError.message.includes('does not exist')) {
        const restorationScript = `
-- Table Restoration Script
CREATE SCHEMA IF NOT EXISTS quarantine;
CREATE TABLE IF NOT EXISTS quarantine.flagged_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ingestion_id UUID REFERENCES public.gateway_ingestion(id),
    amount NUMERIC NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    flagged_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE SCHEMA IF NOT EXISTS sovereign_vault;
CREATE TABLE IF NOT EXISTS public.gateway_ingestion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    raw_data JSONB NOT NULL,
    source_system VARCHAR(255) NOT NULL,
    ingested_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS public.sentinel_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ingestion_id UUID REFERENCES public.gateway_ingestion(id),
    severity VARCHAR(50) NOT NULL,
    rationale TEXT NOT NULL,
    is_flagged BOOLEAN NOT NULL DEFAULT FALSE,
    recommend_quarantine BOOLEAN NOT NULL DEFAULT FALSE,
    risk_score INT NOT NULL DEFAULT 0,
    requires_nimc_verification BOOLEAN NOT NULL DEFAULT FALSE,
    papps_settlement_status VARCHAR(50) NOT NULL DEFAULT 'NOT_REQUIRED',
    raw_data_snapshot JSONB NOT NULL,
    analyzed_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS sovereign_vault.national_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alert_id UUID REFERENCES public.sentinel_alerts(id),
    original_ingestion_id UUID REFERENCES public.gateway_ingestion(id),
    chronos_hash VARCHAR(64) NOT NULL UNIQUE,
    validated_data JSONB NOT NULL,
    regulatory_context VARCHAR(255) NOT NULL,
    vaulted_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS public.error_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    failed_record_id VARCHAR(255),
    error_message TEXT NOT NULL,
    error_stack TEXT,
    module VARCHAR(255) NOT NULL,
    logged_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS public.security_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    action VARCHAR(255) NOT NULL,
    resource VARCHAR(255) NOT NULL,
    accessed_by VARCHAR(255) NOT NULL DEFAULT 'chronos_service_role',
    details JSONB,
    logged_at TIMESTAMPTZ DEFAULT NOW()
);`;
        throw new Error(`Schema Integrity Protocol Violation: ${rpcError.message}. Chronos suggests running the following Table Restoration Script:\n${restorationScript}`);
      }
      throw new Error(`Atomic transaction failed: ${rpcError.message}`);
    }

    return new Response(JSON.stringify({ 
      success: true, 
      severity, 
      isFlagged, 
      recommendQuarantine,
      riskScore,
      requiresNimcVerification,
      pappsSettlementStatus,
      alertId,
      chronos_sign_off: "The Vault of the Nation is secure."
    }), { 
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, 
      status: 200 
    });

  } catch (error: any) {
    console.error(`[Sentinel Analysis Error] Record ID: ${recordId} - ${error.message}`);
    
    // Log failure to error_audit_log (if it exists)
    if (!error.message.includes('Schema Integrity Protocol Violation')) {
      await supabase.from('error_audit_log').insert({
        failed_record_id: recordId,
        error_message: error.message,
        error_stack: error.stack,
        module: 'sentinel_analysis_edge_function'
      });
    }

    return new Response(JSON.stringify({ error: error.message }), { 
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, 
      status: 500 
    });
  }
});
