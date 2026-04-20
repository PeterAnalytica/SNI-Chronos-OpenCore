
-- AETERNAS SOVEREIGN INTELLIGENCE (ASI)
-- DATABASE: AETERNAS_SOVEREIGN_VAULT (ASV)
-- TABLE: VIRTUAL_CARD_LEDGER
-- MANDATE: Immutable Spend Accountability

CREATE TABLE virtual_card_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    card_id VARCHAR(64) NOT NULL,
    department_id VARCHAR(64) NOT NULL,
    resident_id VARCHAR(64) NOT NULL,
    
    -- Transaction Data
    amount DECIMAL(18, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'NGN',
    merchant_name VARCHAR(255) NOT NULL,
    merchant_id VARCHAR(64),
    
    -- Integrity Shards
    mau_sign_hash VARCHAR(128) NOT NULL, -- The Biometric Handshake ID
    logic_hash VARCHAR(128) UNIQUE NOT NULL, -- ASI Logic Shard Reference
    partner_bank_ref VARCHAR(128),
    
    -- Chronos Timestamps
    authorized_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    cleared_at TIMESTAMP WITH TIME ZONE,
    
    -- ASI Classification
    classification_level INTEGER DEFAULT 3, -- Level 3/4 Residency
    status VARCHAR(20) CHECK (status IN ('AUTHORIZED', 'PENDING', 'VOIDED', 'FORENSIC_BLOCK'))
);

CREATE INDEX idx_card_resident ON virtual_card_ledger(card_id, resident_id);
CREATE INDEX idx_chronos_time ON virtual_card_ledger(authorized_at);

-- CHRONOS AUDIT: REGULATORY_NOTICE
-- This ledger satisfies the 2026 Digital Public Infrastructure (DPI) 
-- standard for real-time fiscal oversight and non-repudiation.
