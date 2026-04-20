-- SNI-RPA QUEUE SCHEMA
-- SIL LTD // RC: 9394642 // SOVEREIGN_VAULT_ENTRY

CREATE TABLE IF NOT EXISTS rpa_task_queue (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_name TEXT NOT NULL,
    target_url TEXT NOT NULL,
    payload JSONB NOT NULL, -- Data required for action
    status TEXT DEFAULT 'PENDING', -- PENDING, APPROVED, EXECUTING, COMPLETED, FAILED
    governor_approval_stamp TIMESTAMP WITH TIME ZONE,
    chronos_audit_hash TEXT, -- Regulatory Hash: [UUID] | [JURISDICTION] | [LAW_REF]
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
