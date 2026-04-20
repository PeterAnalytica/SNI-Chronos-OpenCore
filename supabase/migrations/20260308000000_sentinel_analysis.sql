-- Migration: Sentinel Analysis Setup
-- Creates the necessary tables and webhook trigger for the Edge Function

-- 0. Quarantine Schema
CREATE SCHEMA IF NOT EXISTS quarantine;

CREATE TABLE IF NOT EXISTS quarantine.flagged_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ingestion_id UUID REFERENCES public.gateway_ingestion(id),
    amount NUMERIC NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    flagged_at TIMESTAMPTZ DEFAULT NOW()
);

-- 0.5 Sovereign Vault Schema
CREATE SCHEMA IF NOT EXISTS sovereign_vault;

-- 1. Raw Data Ingestion Table
CREATE TABLE IF NOT EXISTS public.gateway_ingestion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    raw_data JSONB NOT NULL,
    source_system VARCHAR(255) NOT NULL,
    ingested_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. AI Analysis Results Table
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

-- 3. Immutable Audit Log (The Vault)
CREATE TABLE IF NOT EXISTS sovereign_vault.national_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alert_id UUID REFERENCES public.sentinel_alerts(id),
    original_ingestion_id UUID REFERENCES public.gateway_ingestion(id),
    chronos_hash VARCHAR(64) NOT NULL UNIQUE,
    validated_data JSONB NOT NULL,
    regulatory_context VARCHAR(255) NOT NULL,
    vaulted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Error Audit Log
CREATE TABLE IF NOT EXISTS public.error_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    failed_record_id VARCHAR(255),
    error_message TEXT NOT NULL,
    error_stack TEXT,
    module VARCHAR(255) NOT NULL,
    logged_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4.5 Security Audit Logs
CREATE TABLE IF NOT EXISTS public.security_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    action VARCHAR(255) NOT NULL,
    resource VARCHAR(255) NOT NULL,
    accessed_by VARCHAR(255) NOT NULL DEFAULT 'chronos_service_role',
    details JSONB,
    logged_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Atomic Transaction RPC (Optional, for true atomicity)
CREATE OR REPLACE FUNCTION process_sentinel_alert(
    p_ingestion_id UUID,
    p_severity VARCHAR,
    p_rationale TEXT,
    p_is_flagged BOOLEAN,
    p_raw_data JSONB,
    p_chronos_hash VARCHAR,
    p_regulatory_context VARCHAR,
    p_recommend_quarantine BOOLEAN DEFAULT FALSE,
    p_risk_score INT DEFAULT 0,
    p_requires_nimc_verification BOOLEAN DEFAULT FALSE,
    p_papps_settlement_status VARCHAR DEFAULT 'NOT_REQUIRED'
) RETURNS UUID AS $$
DECLARE
    v_alert_id UUID;
    v_amount NUMERIC;
    v_entity_type VARCHAR;
BEGIN
    -- Insert into sentinel_alerts
    INSERT INTO public.sentinel_alerts (ingestion_id, severity, rationale, is_flagged, recommend_quarantine, risk_score, requires_nimc_verification, papps_settlement_status, raw_data_snapshot)
    VALUES (p_ingestion_id, p_severity, p_rationale, p_is_flagged, p_recommend_quarantine, p_risk_score, p_requires_nimc_verification, p_papps_settlement_status, p_raw_data)
    RETURNING id INTO v_alert_id;

    -- If HIGH severity, insert into sovereign_vault.national_ledger
    IF p_severity = 'HIGH' THEN
        INSERT INTO sovereign_vault.national_ledger (alert_id, original_ingestion_id, chronos_hash, validated_data, regulatory_context)
        VALUES (v_alert_id, p_ingestion_id, p_chronos_hash, p_raw_data, p_regulatory_context);
    END IF;
    
    -- If recommend_quarantine is true OR risk_score > 80, insert into quarantine.flagged_transactions
    IF p_recommend_quarantine = TRUE OR p_risk_score > 80 THEN
        -- Attempt to extract amount and entity_type from raw_data JSONB
        -- Fallback to 0 and 'UNKNOWN' if not present
        v_amount := COALESCE((p_raw_data->>'amount')::NUMERIC, 0);
        v_entity_type := COALESCE(p_raw_data->>'entity_type', 'UNKNOWN');
        
        INSERT INTO quarantine.flagged_transactions (ingestion_id, amount, entity_type)
        VALUES (p_ingestion_id, v_amount, v_entity_type);
    END IF;

    RETURN v_alert_id;
EXCEPTION
    WHEN OTHERS THEN
        -- Rollback happens automatically, log to error_audit_log
        INSERT INTO public.error_audit_log (failed_record_id, error_message, module)
        VALUES (p_ingestion_id::VARCHAR, SQLERRM, 'process_sentinel_alert_rpc');
        RAISE;
END;
$$ LANGUAGE plpgsql;

-- 6. Schema Integrity Protocol RPC
CREATE OR REPLACE FUNCTION verify_schema_integrity()
RETURNS BOOLEAN AS $$
DECLARE
    v_missing_count INT;
BEGIN
    SELECT COUNT(*) INTO v_missing_count
    FROM unnest(ARRAY['gateway_ingestion', 'sentinel_alerts', 'error_audit_log', 'security_audit_logs']) AS t(table_name)
    WHERE NOT EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_schema = 'public' AND information_schema.tables.table_name = t.table_name
    );
    
    IF v_missing_count > 0 THEN
        RAISE EXCEPTION 'relation does not exist';
    END IF;

    -- Check sovereign_vault.national_ledger separately
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_schema = 'sovereign_vault' AND information_schema.tables.table_name = 'national_ledger'
    ) THEN
        RAISE EXCEPTION 'relation does not exist';
    END IF;

    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- 7. Chronos Protocol: Enable Row Level Security (RLS)
ALTER TABLE public.gateway_ingestion ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sentinel_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sovereign_vault.national_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.error_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE quarantine.flagged_transactions ENABLE ROW LEVEL SECURITY;

-- 8. Chronos Protocol: Enforce national_ledger Immutability
CREATE OR REPLACE FUNCTION prevent_vault_modification()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'CHRONOS AUDIT: UPDATE and DELETE operations are strictly prohibited on sovereign_vault.national_ledger. It must remain an immutable record.';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER enforce_vault_immutability
BEFORE UPDATE OR DELETE ON sovereign_vault.national_ledger
FOR EACH ROW EXECUTE FUNCTION prevent_vault_modification();

-- 9. Chronos Output: National Summary View
CREATE OR REPLACE VIEW public.national_summary AS
SELECT 
    (SELECT COUNT(*) FROM sovereign_vault.national_ledger) AS total_vaulted_records,
    (SELECT COUNT(*) FROM quarantine.flagged_transactions) AS total_quarantined_transactions,
    (SELECT COUNT(*) FROM public.sentinel_alerts WHERE severity = 'HIGH') AS high_severity_alerts,
    NOW() AS last_audit_timestamp,
    'The Vault of the Nation is secure.' AS chronos_sign_off;
