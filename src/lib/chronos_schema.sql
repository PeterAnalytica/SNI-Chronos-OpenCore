-- CHRONOS STRATEGIC INTELLIGENCE ENGINE // DATABASE SCHEMA
-- SIL LTD // RC: 9394642 // SOVEREIGN_VAULT_ENTRY

-- 1. Intelligence Sources
CREATE TABLE intelligence_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    type TEXT NOT NULL, -- e.g., 'gazette', 'regulatory_api', 'news'
    last_scraped TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Policy Updates
CREATE TABLE policy_updates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID REFERENCES intelligence_sources(id),
    summary TEXT NOT NULL,
    impact_level TEXT NOT NULL, -- 'Critical', 'High', 'Medium', 'Low'
    status TEXT NOT NULL, -- 'Pending', 'Analyzed', 'Approved', 'Rejected'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Risk Alerts
CREATE TABLE risk_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    impact TEXT NOT NULL,
    affected_module TEXT NOT NULL,
    status TEXT NOT NULL, -- 'Active', 'Resolved', 'Dismissed'
    governor_action_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Chronos Reports
CREATE TABLE chronos_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alert_id UUID REFERENCES risk_alerts(id),
    detailed_analysis TEXT NOT NULL,
    recommended_actions TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Approval Records (Governance HITL)
CREATE TABLE approval_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alert_id UUID REFERENCES risk_alerts(id),
    governor_id TEXT NOT NULL, -- Linked to Sovereign ID
    action TEXT NOT NULL, -- 'Approve', 'Reject', 'RequestInfo'
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Agent Logs
CREATE TABLE agent_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agent_name TEXT NOT NULL,
    action TEXT NOT NULL,
    status TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
