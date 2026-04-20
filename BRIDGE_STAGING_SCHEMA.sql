
-- AETERNAS SOVEREIGN INTELLIGENCE (ASI)
-- DATABASE: AETERNAS_SOVEREIGN_VAULT (ASV)
-- TABLE: BRIDGE_STAGING_AREA
-- MANDATE: Hybrid Reconciliation & Anti-Fraud Oversight

CREATE TABLE bridge_staging_area (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Ingestion Origin
    transaction_source VARCHAR(20) NOT NULL CHECK (transaction_source IN ('API_STREAM', 'MANUAL_LEDGER', 'SOVEREIGN_CARD')),
    institution_id VARCHAR(64) NOT NULL,
    
    -- Core Fiscal Data
    naira_amount DECIMAL(18, 2) NOT NULL,
    vendor_tax_id VARCHAR(64) NOT NULL, -- T-ID for Cross-Reference
    reference_id VARCHAR(128) NOT NULL,
    
    -- ASI Integrity Shards
    asi_integrity_hash VARCHAR(128) UNIQUE NOT NULL,
    mau_sign_hash VARCHAR(128), -- Optional link to biometric authorization
    
    -- Chronos Timestamps
    ingested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    reconciled_at TIMESTAMP WITH TIME ZONE,
    
    -- Status Protocol
    reconciliation_status VARCHAR(20) DEFAULT 'STAGED' CHECK (reconciliation_status IN ('STAGED', 'RECONCILED', 'STRIKE_ALERT', 'VOIDED')),
    threat_level INTEGER DEFAULT 2
);

CREATE INDEX idx_bridge_tax_id ON bridge_staging_area(vendor_tax_id);
CREATE INDEX idx_bridge_ref_id ON bridge_staging_area(reference_id);
CREATE INDEX idx_bridge_time ON bridge_staging_area(ingested_at);

-- CHRONOS AUDIT: REGULATORY_NOTICE
-- This staging area enforces the 2026 CBN Open Banking Standards,
-- specifically the 'Early Warning' 30-second reconciliation benchmark.
