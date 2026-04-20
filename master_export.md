# MASTER EXPORT BLOCK: SOVEREIGN ACADEMY PACKAGE

## 1. SQL Migrations (Academy Database Tables)

```sql
-- Academy Module Migrations for Sovereign Forge Integration

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users/Learners Table
CREATE TABLE IF NOT EXISTS asi_academy_users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    integrity_score NUMERIC(5, 2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Courses Table
CREATE TABLE IF NOT EXISTS asi_academy_courses (
    course_id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    certification_type VARCHAR(50) NOT NULL,
    pillar VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Lessons Table
CREATE TABLE IF NOT EXISTS asi_academy_lessons (
    lesson_id VARCHAR(50) PRIMARY KEY,
    course_id VARCHAR(50) REFERENCES asi_academy_courses(course_id),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    sequence_order INT NOT NULL
);

-- Course Enrollments & Progress
CREATE TABLE IF NOT EXISTS asi_academy_enrollments (
    enrollment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES asi_academy_users(user_id),
    course_id VARCHAR(50) REFERENCES asi_academy_courses(course_id),
    progress_percentage NUMERIC(5, 2) DEFAULT 0.00,
    completed_lessons JSONB DEFAULT '[]'::jsonb,
    is_completed BOOLEAN DEFAULT FALSE,
    certification_hash VARCHAR(255),
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Enable RLS
ALTER TABLE asi_academy_users ENABLE ROW LEVEL SECURITY;
CREATE POLICY academy_users_policy ON asi_academy_users
    FOR ALL USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

ALTER TABLE asi_academy_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY academy_enrollments_policy ON asi_academy_enrollments
    FOR ALL USING (user_id IN (SELECT user_id FROM asi_academy_users WHERE tenant_id = current_setting('app.current_tenant_id')::UUID));
```

## 2. Complete JSON Course Data (`src/data/courses.json`)

```json
[
  {
    "id": "COURSE_TAX_01",
    "title": "NRS 2026 Tax Compliance & 4% Levy",
    "certificationType": "TechReg",
    "pillar": "TAX",
    "lessons": [
      { "id": "L1", "title": "Introduction to NRS 2026", "content": "Understanding the new National Revenue Service mandates." },
      { "id": "L2", "title": "The 4% Development Levy", "content": "Calculating and applying the unified 4% levy on corporate revenue." },
      { "id": "L3", "title": "eNaira B2B Settlement", "content": "Mandatory eNaira remittance for taxes exceeding ₦5M." },
      { "id": "L4", "title": "Transfer Pricing Rules", "content": "Ensuring intercompany transactions meet the arm's length principle." },
      { "id": "L5", "title": "IFRS Tax Reconciliation", "content": "Aligning NRS 2026 with International Financial Reporting Standards." }
    ]
  },
  {
    "id": "COURSE_MED_01",
    "title": "NHIA Mandate & Business Operations",
    "certificationType": "CSA",
    "pillar": "MEDICAL",
    "lessons": [
      { "id": "L1", "title": "NHIA Act Overview", "content": "The National Health Insurance Authority Act of 2026." },
      { "id": "L2", "title": "The NHIA Hard-Block", "content": "How missing NHIA certificates block tax clearance and business renewal." },
      { "id": "L3", "title": "Employee Enrollment", "content": "Registering your workforce under the sovereign health scheme." },
      { "id": "L4", "title": "Compliance Verification", "content": "Using Chronos to verify active NHIA status." },
      { "id": "L5", "title": "Penalty Mitigation", "content": "Resolving inactive statuses and avoiding operational blocks." }
    ]
  },
  {
    "id": "COURSE_ESG_01",
    "title": "IPSAS SRS 1 & Carbon Credits",
    "certificationType": "TechReg",
    "pillar": "ESG",
    "lessons": [
      { "id": "L1", "title": "IPSAS SRS 1 Fundamentals", "content": "Public Sector Climate Disclosures for 2026." },
      { "id": "L2", "title": "Scope 1, 2, and 3 Emissions", "content": "Tracking and reporting your sovereign carbon footprint." },
      { "id": "L3", "title": "Minting Carbon Credits", "content": "Converting emission reductions into verifiable NCMF credits." },
      { "id": "L4", "title": "Tax Offsets via ESG", "content": "Using minted carbon credits to offset the 4% NRS Development Levy." },
      { "id": "L5", "title": "Automated ESG Audits", "content": "Integrating with Chronos for real-time climate compliance." }
    ]
  },
  {
    "id": "COURSE_HR_01",
    "title": "PAYE, NHF & The ₦800k Threshold",
    "certificationType": "CSA",
    "pillar": "HR",
    "lessons": [
      { "id": "L1", "title": "2026 Payroll Regulations", "content": "Overview of the updated PAYE and NHF laws." },
      { "id": "L2", "title": "The ₦800k Exemption", "content": "Applying the tax exemption for salaries below ₦800,000." },
      { "id": "L3", "title": "Pension Contributions", "content": "Automated remittance to Sovereign Pension Funds." },
      { "id": "L4", "title": "NHF Deductions", "content": "National Housing Fund compliance and reporting." },
      { "id": "L5", "title": "Chronos Payroll Audit", "content": "Ensuring zero-leakage in human capital disbursements." }
    ]
  },
  {
    "id": "COURSE_AUDIT_01",
    "title": "ASI Auditor (Chronos) Mastery",
    "certificationType": "Master",
    "pillar": "AUDITOR",
    "lessons": [
      { "id": "L1", "title": "The Chronos Kernel", "content": "Understanding the core of the ASI Auditor." },
      { "id": "L2", "title": "Stateless Audits", "content": "Executing real-time, stateless compliance checks." },
      { "id": "L3", "title": "Cryptographic Integrity", "content": "How Chronos generates immutable Proof of Integrity hashes." },
      { "id": "L4", "title": "Cross-Module Orchestration", "content": "Linking Tax, HR, ESG, and Legal through Chronos." },
      { "id": "L5", "title": "Sovereign Certificates", "content": "Issuing and verifying JSON Compliance Documents." }
    ]
  },
  {
    "id": "COURSE_VAULT_01",
    "title": "Data Residency & NDPR 2.0",
    "certificationType": "TechReg",
    "pillar": "VAULT",
    "lessons": [
      { "id": "L1", "title": "NDPR 2.0 Principles", "content": "The 2026 update to the Nigerian Data Protection Regulation." },
      { "id": "L2", "title": "Sovereign Vault Architecture", "content": "Storing data securely within national borders." },
      { "id": "L3", "title": "Data Classification", "content": "Handling Public, Confidential, and Top Secret records." },
      { "id": "L4", "title": "Encryption Standards", "content": "Implementing military-grade encryption for sovereign data." },
      { "id": "L5", "title": "Audit Trails", "content": "Tracking data access and modifications via Chronos." }
    ]
  },
  {
    "id": "COURSE_ACC_01",
    "title": "IFRS, IPSAS & GAAP Integration",
    "certificationType": "TechReg",
    "pillar": "ACCOUNTING",
    "lessons": [
      { "id": "L1", "title": "Unified Accounting Standards", "content": "Navigating IFRS, IPSAS, and GAAP simultaneously." },
      { "id": "L2", "title": "IFRS 15 & 16", "content": "Revenue recognition and lease accounting under 2026 rules." },
      { "id": "L3", "title": "Public Sector Accounting", "content": "Applying IPSAS for government entities." },
      { "id": "L4", "title": "Automated Ledger Generation", "content": "Using ASI Accounting for real-time financial statements." },
      { "id": "L5", "title": "Chronos Reconciliation", "content": "Ensuring ledger accuracy and compliance." }
    ]
  },
  {
    "id": "COURSE_CASH_01",
    "title": "Liquidity & Budgetary Control",
    "certificationType": "CSA",
    "pillar": "CASHFLOW",
    "lessons": [
      { "id": "L1", "title": "Budgetary Control Act", "content": "Adhering to strict sovereign spending limits." },
      { "id": "L2", "title": "IFRS 9 Expected Credit Loss", "content": "Calculating and provisioning for ECL." },
      { "id": "L3", "title": "AI Cashflow Forecasting", "content": "Predicting liquidity crunches using Agentic AI." },
      { "id": "L4", "title": "Treasury Management", "content": "Optimizing sovereign reserves and investments." },
      { "id": "L5", "title": "Real-time Monitoring", "content": "Tracking inflows and outflows via the Command Center." }
    ]
  },
  {
    "id": "COURSE_CRM_01",
    "title": "Sovereign Client Protocol",
    "certificationType": "CSA",
    "pillar": "CRM",
    "lessons": [
      { "id": "L1", "title": "Citizen & Client Relations", "content": "Managing interactions under the Sovereign Protocol." },
      { "id": "L2", "title": "Data Privacy in CRM", "content": "Ensuring CRM data complies with NDPR 2.0." },
      { "id": "L3", "title": "Automated Engagement", "content": "Using AI agents for citizen support." },
      { "id": "L4", "title": "Service Delivery Tracking", "content": "Monitoring the efficiency of sovereign services." },
      { "id": "L5", "title": "Feedback Loops", "content": "Integrating citizen feedback into policy adjustments." }
    ]
  },
  {
    "id": "COURSE_RND_01",
    "title": "Agentic AI Lab Operations",
    "certificationType": "Master",
    "pillar": "RND",
    "lessons": [
      { "id": "L1", "title": "Introduction to Agentic AI", "content": "The role of autonomous agents in the Sovereign Forge." },
      { "id": "L2", "title": "Model Training & Deployment", "content": "Deploying specialized models for tax and fraud detection." },
      { "id": "L3", "title": "AI Guardrails", "content": "Ensuring AI models adhere to African ethical standards." },
      { "id": "L4", "title": "Continuous Learning", "content": "Implementing self-evolving mechanisms in Chronos." },
      { "id": "L5", "title": "Performance Monitoring", "content": "Tracking AI accuracy and bias scores." }
    ]
  },
  {
    "id": "COURSE_LEGAL_01",
    "title": "E-Governance & Smart Contracts",
    "certificationType": "TechReg",
    "pillar": "LEGAL",
    "lessons": [
      { "id": "L1", "title": "E-Governance Act 2026", "content": "The legal framework for digital sovereignty." },
      { "id": "L2", "title": "Smart Contract Execution", "content": "Automating legal agreements via the blockchain." },
      { "id": "L3", "title": "Lex Automata", "content": "The intersection of law and machine execution." },
      { "id": "L4", "title": "Dispute Resolution", "content": "Handling conflicts in automated systems." },
      { "id": "L5", "title": "Compliance Monitoring", "content": "Continuous legal auditing by Chronos." }
    ]
  },
  {
    "id": "COURSE_ENG_01",
    "title": "COREN 2026 & Infrastructure",
    "certificationType": "TechReg",
    "pillar": "ENGINEERING",
    "lessons": [
      { "id": "L1", "title": "COREN 2026 Amendments", "content": "New standards for sovereign infrastructure projects." },
      { "id": "L2", "title": "Mandatory Insurance", "content": "Tracking infrastructure insurance validity." },
      { "id": "L3", "title": "Materials Grading", "content": "Ensuring construction materials meet national standards." },
      { "id": "L4", "title": "IoT Monitoring", "content": "Real-time structural health monitoring." },
      { "id": "L5", "title": "Automated Inspections", "content": "Using drones and AI for infrastructure audits." }
    ]
  },
  {
    "id": "COURSE_COM_01",
    "title": "Trade-Trust Protocol",
    "certificationType": "CSA",
    "pillar": "COMMERCE",
    "lessons": [
      { "id": "L1", "title": "Nexus Trade Overview", "content": "Facilitating secure sovereign commerce." },
      { "id": "L2", "title": "Customs Clearance", "content": "Automating border protocols and tariffs." },
      { "id": "L3", "title": "B2B Settlement", "content": "Executing large transactions via eNaira." },
      { "id": "L4", "title": "Supply Chain Visibility", "content": "Tracking goods from origin to destination." },
      { "id": "L5", "title": "Dispute Mitigation", "content": "Resolving trade conflicts using immutable ledgers." }
    ]
  },
  {
    "id": "COURSE_ID_01",
    "title": "NIMC Act 2026 & ZKP",
    "certificationType": "TechReg",
    "pillar": "IDENTITY",
    "lessons": [
      { "id": "L1", "title": "Sovereign Identity", "content": "The foundation of the digital citizen." },
      { "id": "L2", "title": "Zero-Knowledge Proofs", "content": "Verifying identity without exposing underlying data." },
      { "id": "L3", "title": "NIN & TIN Integration", "content": "Linking national identity with tax records." },
      { "id": "L4", "title": "Biometric Authentication", "content": "Securing access to the Sovereign Vault." },
      { "id": "L5", "title": "Identity Revocation", "content": "Handling compromised credentials." }
    ]
  },
  {
    "id": "COURSE_GOV_01",
    "title": "GRC Framework Mastery",
    "certificationType": "Master",
    "pillar": "GOVERNANCE",
    "lessons": [
      { "id": "L1", "title": "Governance, Risk & Compliance", "content": "The pillars of sovereign stability." },
      { "id": "L2", "title": "Risk Assessment", "content": "Identifying and categorizing sovereign risks." },
      { "id": "L3", "title": "Mitigation Planning", "content": "Developing strategies to neutralize threats." },
      { "id": "L4", "title": "Policy Enforcement", "content": "Using Chronos to ensure policy adherence." },
      { "id": "L5", "title": "Board Reporting", "content": "Generating executive summaries for stakeholders." }
    ]
  },
  {
    "id": "COURSE_AGRI_01",
    "title": "Food Security Act Compliance",
    "certificationType": "CSA",
    "pillar": "AGRICULTURE",
    "lessons": [
      { "id": "L1", "title": "National Food Security", "content": "Understanding the 2026 agricultural mandates." },
      { "id": "L2", "title": "Yield Forecasting", "content": "Using AI to predict crop outputs." },
      { "id": "L3", "title": "Soil Health Monitoring", "content": "Tracking environmental metrics for sustainable farming." },
      { "id": "L4", "title": "Supply Chain Integration", "content": "Connecting farms to sovereign markets." },
      { "id": "L5", "title": "Subsidy Allocation", "content": "Automating financial support for compliant farmers." }
    ]
  },
  {
    "id": "COURSE_ETHICS_01",
    "title": "African AI Guardrails",
    "certificationType": "TechReg",
    "pillar": "ETHICS",
    "lessons": [
      { "id": "L1", "title": "Ethical AI Principles", "content": "Defining the boundaries of artificial intelligence." },
      { "id": "L2", "title": "Bias Evaluation", "content": "Detecting and mitigating algorithmic bias." },
      { "id": "L3", "title": "Cultural Alignment", "content": "Ensuring AI respects local customs and values." },
      { "id": "L4", "title": "Transparency Mandates", "content": "Explaining AI decisions to citizens." },
      { "id": "L5", "title": "Continuous Auditing", "content": "Monitoring AI behavior over time." }
    ]
  },
  {
    "id": "COURSE_SUPPLY_01",
    "title": "Public Procurement Act",
    "certificationType": "TechReg",
    "pillar": "SUPPLY_CHAIN",
    "lessons": [
      { "id": "L1", "title": "Procurement Transparency", "content": "Ensuring fair and open bidding processes." },
      { "id": "L2", "title": "Vendor Verification", "content": "Checking supplier compliance via Chronos." },
      { "id": "L3", "title": "Contract Tracking", "content": "Monitoring deliverables and milestones." },
      { "id": "L4", "title": "Payment Automation", "content": "Releasing funds upon verified completion." },
      { "id": "L5", "title": "Anti-Corruption Measures", "content": "Detecting anomalies in the supply chain." }
    ]
  },
  {
    "id": "COURSE_ANALYTICS_01",
    "title": "Macro-Economic Planning",
    "certificationType": "Master",
    "pillar": "ANALYTICS",
    "lessons": [
      { "id": "L1", "title": "Economic Modeling", "content": "Simulating national fiscal policies." },
      { "id": "L2", "title": "Data Aggregation", "content": "Pulling insights from all 20 sovereign pillars." },
      { "id": "L3", "title": "Predictive Analytics", "content": "Forecasting GDP growth and inflation." },
      { "id": "L4", "title": "Scenario Analysis", "content": "Stress-testing the economy against global shocks." },
      { "id": "L5", "title": "Policy Optimization", "content": "Using AI to recommend fiscal adjustments." }
    ]
  },
  {
    "id": "COURSE_ACADEMY_01",
    "title": "Sovereign Academy Administration",
    "certificationType": "Master",
    "pillar": "ACADEMY",
    "lessons": [
      { "id": "L1", "title": "Curriculum Design", "content": "Creating courses that align with 2026 mandates." },
      { "id": "L2", "title": "User Progress Tracking", "content": "Monitoring citizen and employee certifications." },
      { "id": "L3", "title": "Integrity Score Impact", "content": "How education boosts the Sovereign Integrity Score." },
      { "id": "L4", "title": "Credential Issuance", "content": "Generating verifiable JSON certificates." },
      { "id": "L5", "title": "Continuous Education", "content": "Updating courses as regulations evolve." }
    ]
  }
]
```

## 3. React Frontend Folder Structure

```text
src/
├── components/
│   ├── CourseCard.tsx      # Renders individual course cards with progress bars
│   └── CourseViewer.tsx    # Implements the video/content player and completion logic
├── data/
│   └── courses.json        # The 20-course manifest with 5 lessons each
├── asiMasterAgent.ts       # Includes `verifyCourseCompletion` logic for Integrity Score
└── App.tsx                 # The main Sovereign Forge Command Center
```

### Key Logic Integration (`asiMasterAgent.ts`)
The `ASIMasterAgent` now includes the `verifyCourseCompletion` method, which dynamically updates the user's Sovereign Integrity Score. Core courses (Tax, Medical, ESG) carry a higher weight (`+0.5`) compared to standard courses (`+0.2`), directly linking education to sovereign compliance.
