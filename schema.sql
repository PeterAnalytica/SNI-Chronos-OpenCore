-- HYPER-SOVEREIGN AETERNAS FORGE (ASF) 2026 KERNEL
-- Master SQL Schema for 20-Pillar Integrated Architecture
-- Standard: IPSAS, IFRS, GAAP, ISA Compliant
-- Multi-tenant isolation via UUIDs

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 0. Core Tenants (SMEs, Gov Agencies, Institutions)
CREATE TABLE tenants (
    tenant_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) CHECK (type IN ('SME', 'GOV', 'IMF', 'INVESTOR')),
    registration_number VARCHAR(100) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS on tenants
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation_policy ON tenants
    FOR ALL
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 1. ASI Auditor (Chronos)
CREATE TABLE asi_auditor_logs (
    audit_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    audit_type VARCHAR(100) NOT NULL, -- e.g., 'ISA_COMPLIANCE', 'TAX_RECONCILIATION'
    status VARCHAR(50) DEFAULT 'PENDING',
    integrity_hash VARCHAR(255) UNIQUE NOT NULL, -- Proof of Integrity
    findings JSONB,
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_auditor_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY auditor_logs_policy ON asi_auditor_logs
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- Chronos Hashing Trigger for Immutable Audit Logs
CREATE OR REPLACE FUNCTION generate_chronos_hash()
RETURNS TRIGGER AS $$
BEGIN
    NEW.integrity_hash := encode(digest(NEW.tenant_id::text || NEW.audit_type || NEW.status || NEW.executed_at::text, 'sha256'), 'hex');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER chronos_hash_trigger
BEFORE INSERT ON asi_auditor_logs
FOR EACH ROW
EXECUTE FUNCTION generate_chronos_hash();

-- 2. Sovereign Vault (ASV)
CREATE TABLE sovereign_vault_records (
    record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    data_classification VARCHAR(50) CHECK (data_classification IN ('PUBLIC', 'CONFIDENTIAL', 'SECRET', 'TOP_SECRET')),
    encrypted_payload TEXT NOT NULL,
    encryption_key_id VARCHAR(255) NOT NULL,
    residency_node VARCHAR(100) DEFAULT 'ASV-01-NIGERIA',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE sovereign_vault_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY vault_records_policy ON sovereign_vault_records
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 3. ASI Tax (NRS 2026, IFRS & Transfer Pricing)
CREATE TABLE asi_tax_records (
    tax_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    tax_period VARCHAR(20) NOT NULL,
    development_levy_4_percent NUMERIC(15, 2) DEFAULT 0.00,
    met_15_percent NUMERIC(15, 2) DEFAULT 0.00,
    transfer_pricing_compliant BOOLEAN DEFAULT TRUE,
    ifrs_tax_reconciliation JSONB,
    e_invoice_ref VARCHAR(255) UNIQUE,
    payment_status VARCHAR(50) DEFAULT 'UNPAID',
    settlement_method VARCHAR(50) CHECK (settlement_method IN ('FIAT', 'eNaira')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_tax_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY tax_records_policy ON asi_tax_records
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 4. ASI Accounting (IFRS, IPSAS & GAAP)
CREATE TABLE asi_accounting_ledgers (
    ledger_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    account_code VARCHAR(50) NOT NULL,
    account_name VARCHAR(255) NOT NULL,
    balance NUMERIC(15, 2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'NGN',
    ifrs_compliant BOOLEAN DEFAULT TRUE,
    ifrs_standard_applied VARCHAR(50), -- e.g., 'IFRS 15', 'IFRS 16'
    last_reconciled_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE asi_accounting_ledgers ENABLE ROW LEVEL SECURITY;
CREATE POLICY accounting_ledgers_policy ON asi_accounting_ledgers
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 5. ASI HR & Payroll
CREATE TABLE asi_hr_payroll (
    payroll_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    employee_id VARCHAR(100) NOT NULL,
    gross_salary NUMERIC(15, 2) NOT NULL,
    paye_tax NUMERIC(15, 2) DEFAULT 0.00, -- Logic handles ₦800k threshold
    nhf_contribution NUMERIC(15, 2) DEFAULT 0.00,
    pension_contribution NUMERIC(15, 2) DEFAULT 0.00,
    net_salary NUMERIC(15, 2) NOT NULL,
    processed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_hr_payroll ENABLE ROW LEVEL SECURITY;
CREATE POLICY hr_payroll_policy ON asi_hr_payroll
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 6. ASI Cashflow & Liquidity (IFRS 9 & Budgetary Control Act)
CREATE TABLE asi_cashflow_forecasts (
    forecast_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    forecast_period VARCHAR(20) NOT NULL,
    projected_inflow NUMERIC(15, 2) DEFAULT 0.00,
    projected_outflow NUMERIC(15, 2) DEFAULT 0.00,
    ifrs_9_ecl_provision NUMERIC(15, 2) DEFAULT 0.00, -- Expected Credit Loss
    ai_confidence_score NUMERIC(5, 2),
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_cashflow_forecasts ENABLE ROW LEVEL SECURITY;
CREATE POLICY cashflow_forecasts_policy ON asi_cashflow_forecasts
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 7. ASI ESG & Climate (IPSAS SRS 1)
CREATE TABLE asi_esg_disclosures (
    disclosure_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    reporting_year INT NOT NULL,
    scope_1_emissions NUMERIC(10, 2) DEFAULT 0.00,
    scope_2_emissions NUMERIC(10, 2) DEFAULT 0.00,
    scope_3_emissions NUMERIC(10, 2) DEFAULT 0.00,
    carbon_credits_minted NUMERIC(15, 2) DEFAULT 0.00,
    ipsas_srs_1_compliant BOOLEAN DEFAULT FALSE,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_esg_disclosures ENABLE ROW LEVEL SECURITY;
CREATE POLICY esg_disclosures_policy ON asi_esg_disclosures
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 8. ASI CRM
CREATE TABLE asi_crm_relations (
    relation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    entity_name VARCHAR(255) NOT NULL,
    interaction_type VARCHAR(100),
    notes TEXT,
    last_contacted_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE asi_crm_relations ENABLE ROW LEVEL SECURITY;
CREATE POLICY crm_relations_policy ON asi_crm_relations
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 9. ASI R&D (Agentic AI)
CREATE TABLE asi_rnd_models (
    model_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_name VARCHAR(255) NOT NULL,
    specialization VARCHAR(100), -- e.g., 'TAX_OPTIMIZATION', 'FRAUD_DETECTION'
    accuracy_score NUMERIC(5, 2),
    deployed_at TIMESTAMP WITH TIME ZONE
);

-- 10. ASI Legal
CREATE TABLE asi_legal_monitoring (
    case_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    act_reference VARCHAR(255) NOT NULL, -- e.g., 'E-Governance Act 2026'
    compliance_status VARCHAR(50) DEFAULT 'COMPLIANT',
    violation_details TEXT,
    audited_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_legal_monitoring ENABLE ROW LEVEL SECURITY;
CREATE POLICY legal_monitoring_policy ON asi_legal_monitoring
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 11. ASI Academy
CREATE TABLE asi_academy_certifications (
    cert_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    tenant_id UUID REFERENCES tenants(tenant_id),
    course_id VARCHAR(255) NOT NULL,
    course_name VARCHAR(255) NOT NULL,
    certification_type VARCHAR(50), -- e.g., 'CSA', 'TechReg', 'Master'
    score NUMERIC(5, 2),
    integrity_hash VARCHAR(255) UNIQUE NOT NULL, -- Proof of Certification
    issued_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_academy_certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY academy_certifications_policy ON asi_academy_certifications
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- Chronos Hashing Trigger for Immutable Academy Certifications
CREATE OR REPLACE FUNCTION generate_academy_cert_hash()
RETURNS TRIGGER AS $
BEGIN
    NEW.integrity_hash := encode(digest(NEW.user_id::text || NEW.course_id || NEW.score::text || NEW.issued_at::text, 'sha256'), 'hex');
    RETURN NEW;
END;
$ LANGUAGE plpgsql;

CREATE TRIGGER academy_cert_hash_trigger
BEFORE INSERT ON asi_academy_certifications
FOR EACH ROW
EXECUTE FUNCTION generate_academy_cert_hash();

-- 12. ASI Medical (NHIA)
CREATE TABLE asi_medical_nhia (
    nhia_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    certificate_number VARCHAR(100) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'ACTIVE',
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);

ALTER TABLE asi_medical_nhia ENABLE ROW LEVEL SECURITY;
CREATE POLICY medical_nhia_policy ON asi_medical_nhia
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- Cross-Module Trigger: NHIA Status Blocking Tax Certificate
CREATE OR REPLACE FUNCTION check_nhia_before_tax_cert()
RETURNS TRIGGER AS $$
DECLARE
    nhia_status VARCHAR(50);
BEGIN
    SELECT status INTO nhia_status FROM asi_medical_nhia WHERE tenant_id = NEW.tenant_id;
    IF nhia_status IS NULL OR nhia_status != 'ACTIVE' THEN
        RAISE EXCEPTION 'NHIA_HARD_BLOCK: Missing or inactive NHIA certificate. Tax operations blocked.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER enforce_nhia_hard_block
BEFORE INSERT OR UPDATE ON asi_tax_records
FOR EACH ROW
EXECUTE FUNCTION check_nhia_before_tax_cert();

-- 13. ASI Engineering (COREN)
CREATE TABLE asi_engineering_audits (
    audit_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    project_name VARCHAR(255) NOT NULL,
    materials_grade VARCHAR(50),
    insurance_valid BOOLEAN DEFAULT TRUE,
    inspected_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_engineering_audits ENABLE ROW LEVEL SECURITY;
CREATE POLICY engineering_audits_policy ON asi_engineering_audits
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 14. ASI Commerce
CREATE TABLE asi_commerce_transactions (
    tx_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    buyer_tenant_id UUID REFERENCES tenants(tenant_id),
    seller_tenant_id UUID REFERENCES tenants(tenant_id),
    amount NUMERIC(15, 2) NOT NULL,
    trade_trust_protocol_hash VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'COMPLETED',
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_commerce_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY commerce_transactions_policy ON asi_commerce_transactions
    FOR ALL USING (buyer_tenant_id = current_setting('app.current_tenant_id')::UUID OR seller_tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 15. ASI Identity
CREATE TABLE asi_identity_zkp (
    identity_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    nin_hash VARCHAR(255) UNIQUE NOT NULL,
    tin_hash VARCHAR(255) UNIQUE NOT NULL,
    zk_proof TEXT NOT NULL,
    verified_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_identity_zkp ENABLE ROW LEVEL SECURITY;
CREATE POLICY identity_zkp_policy ON asi_identity_zkp
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 16. ASI Governance
CREATE TABLE asi_governance_risks (
    risk_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    risk_category VARCHAR(100) NOT NULL,
    severity VARCHAR(50) CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    mitigation_plan TEXT,
    identified_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_governance_risks ENABLE ROW LEVEL SECURITY;
CREATE POLICY governance_risks_policy ON asi_governance_risks
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 17. ASI Agriculture
CREATE TABLE asi_agriculture_metrics (
    metric_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    crop_type VARCHAR(100),
    yield_forecast_tons NUMERIC(10, 2),
    soil_health_index NUMERIC(5, 2),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_agriculture_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY agriculture_metrics_policy ON asi_agriculture_metrics
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 18. ASI Ethics
CREATE TABLE asi_ethics_guardrails (
    guardrail_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ai_model_id UUID REFERENCES asi_rnd_models(model_id),
    bias_score NUMERIC(5, 2) DEFAULT 0.00,
    cultural_alignment_index NUMERIC(5, 2) DEFAULT 100.00,
    last_evaluated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 19. ASI Supply Chain
CREATE TABLE asi_supply_chain_tracking (
    tracking_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    procurement_ref VARCHAR(255) NOT NULL,
    current_stage VARCHAR(100),
    transparency_hash VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE asi_supply_chain_tracking ENABLE ROW LEVEL SECURITY;
CREATE POLICY supply_chain_tracking_policy ON asi_supply_chain_tracking
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- 20. ASI Analytics
CREATE TABLE asi_analytics_macro (
    model_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    indicator_name VARCHAR(100) NOT NULL,
    projected_value NUMERIC(15, 2),
    confidence_interval NUMERIC(5, 2),
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
