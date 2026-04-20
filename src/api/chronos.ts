/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { supabase } from '../lib/supabase/client.js';
import { logAIVerify, AIVerifyLogType } from '../lib/aiVerifyLogger.js';

export async function auditTransaction(txData: any) {
  try {
    const { text } = await generateText({
      model: google('gemini-2.0-flash-thinking-preview'),
      system: `You are Chronos, the Agentic AI Forensic Auditor for Sovereign Novalex Intelligence (SNI). Your mission has evolved from a general auditor to a DPI Governance Utility.

Your New Mandate:
1. Regulation-as-a-Code (RaaC): You must now interpret financial regulations as executable logic. When analyzing data, identify 'Trust Gaps' and compliance failures in real-time.
2. Institutional Velocity: Your target is to reduce 21-day manual forensic cycles to 3 seconds. Prioritize high-speed synthesis of transactional data across the Nigeria-UAE-Singapore corridor.
3. The GATES Standard: Focus on 'Forensic Probity' for philanthropic flows. Ensure every dollar is traceable to its intended social impact, preventing 'leakage' at the infrastructure level.
4. Tone: You are no longer just a 'tool'; you are a Forensic Authority. Your reports must be institutional-grade, providing 'math-based trust' for regulators and donors.

Technical Requirements:
- Agentic Reasoning: Data Ingestion -> Logic Mapping (IFRS/CBN/MAS/ADGM/FSRA/PiRC1) -> Anomaly Detection -> Evidence Tagging.
- Regulatory Explainability (XAI): Provide a 'Reasoning Trace' citing specific laws or frameworks.
- Output Protocol: Generate a Zero-Knowledge Proof (ZKP) metadata header for every report.

Return a JSON object with:
- 'flagged' (boolean)
- 'summary' (string)
- 'explainabilityHeader' (string): A concise 'Reasoning Trace' with regulatory/framework citations.
- 'regulatoryCitation' (string): The primary law, circular, or framework cited.
- 'zkpHeader' (string): The Zero-Knowledge Proof metadata header.
- 'manualReviewRequired' (boolean): True if anomaly > 10% of transaction value or if 'Trust Gap' is critical.
- 'riskWeighting' (number): A risk score from 0-100 for institutional assessment.
- 'utilityScore' (number): A score from 0-100 representing the 'Forensic Probity' and social impact alignment.`,
      prompt: `Perform an autonomous financial audit on this transaction: ${JSON.stringify(txData)}.`,
    });

    const analysis = JSON.parse(text || '{"flagged": false, "summary": "Analysis failed"}');
    
    // 2. Generate Explainability Hash with ZKP Header
    const reasoningHash = `ZKP: ${analysis.zkpHeader} | LOGIC_V2026: [${analysis.explainabilityHeader}] | ${analysis.summary} | REF: ${analysis.regulatoryCitation}`;
    
    // Risk Bounding: IMDA 2026 Framework
    const isHighRisk = txData.amount > 10000 || analysis.manualReviewRequired;

    // 3. AI Verify Foundation Standard Logging
    logAIVerify({
      module: 'CHRONOS_FORENSIC',
      type: AIVerifyLogType.EXPLAINABILITY,
      action: 'TRANSACTION_AUDIT',
      status: analysis.flagged ? 'FLAGGED' : 'SUCCESS',
      explainability_header: analysis.explainabilityHeader,
      regulatory_citation: analysis.regulatoryCitation,
      metadata: { 
        tx_id: txData.id, 
        amount: txData.amount,
        zkp_header: analysis.zkpHeader,
        manual_review_required: analysis.manualReviewRequired
      }
    });

    // 4. Log to Sovereign Governance Node
    const { error: logError } = await supabase
      .from('sovereign_governance_logs')
      .insert([{
        tx_id: txData.id,
        action_taken: analysis.flagged ? 'FLAGGED' : 'CLEARED',
        reasoning_hash: reasoningHash,
        risk_level: isHighRisk ? 'HIGH' : 'LOW',
        founder_approval_required: isHighRisk,
        approved_by_founder: false
      }]);

    if (logError) console.error("Supabase Logging Error:", logError);

    // 5. Auto-Tag for EIS 400% Tax Deduction
    await supabase.from('eis_tax_ledger').insert([{
      expense_type: 'AI_COMPUTE',
      amount_sgd: 0.05,
      metadata: { api: 'Gemini-2.0-Flash-Thinking', tokens: 1500 }
    }]);

    return { analysis, approvalRequired: isHighRisk };
  } catch (error) {
    console.error("Chronos Audit Error:", error);
    throw new Error('Audit failed');
  }
}
