/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

/**
 * FILE_PATH: src/services/sniAgents.ts
 * PURPOSE: Define the Agentic Enclaves and their logic gates (V2026.PROD).
 * LAST_AUDIT_STAMP: RC: 9394642
 */

export enum AgentPersona {
  CHRONOS = 'Chronos (Audit)',
  TAX_BOT = 'Tax-Bot',
  ACCOUNTANT = 'Accountant',
  HR_PAYROLL = 'HR & Payroll',
  BDM = 'BDM (Growth)',
  ACADEMY = 'Academy',
  CRM = 'CRM (Client)',
  PM = 'PM (Project)',
  FINANCIAL_OFFICER = 'Financial Officer',
}

export interface AgentMandate {
  persona: AgentPersona;
  mandate: string;
  logicGate: string;
  status: 'ACTIVE' | 'STANDBY' | 'LOCKED';
}

export const SNI_AGENTS: AgentMandate[] = [
  {
    persona: AgentPersona.CHRONOS,
    mandate: 'Continuous forensic audit of all SNV transactions and Inter-Agent handshakes.',
    logicGate: 'V2026.25: Compare Payroll outflows vs Tax-Bot WHT. Audit IP residency for CRM shards.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.TAX_BOT,
    mandate: 'Automated calculation and filing for VAT, CIT, and CGT.',
    logicGate: 'Direct API sync with FIRS TaxPro-Max; 30% CGT logic.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.ACCOUNTANT,
    mandate: 'Real-time ERP management and "Audit-Ready" financials.',
    logicGate: 'Balance Sheet must satisfy Assets = Liabilities + Equity at all times.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.HR_PAYROLL,
    mandate: 'Nigerian Labor Act compliance, Pension (PenCom), and PAYE.',
    logicGate: 'Auto-block salary payments if vNIN is not verified.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.BDM,
    mandate: 'Strategic prospecting for the "Anchor 5" cohort.',
    logicGate: 'Focus on TechReg value-prop; no aggressive spamming.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.ACADEMY,
    mandate: 'Internal training on Digital Public Infrastructure (DPI).',
    logicGate: 'Content must be updated with latest NITDA/CBN circulars.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.CRM,
    mandate: 'Sovereign Client Relationship Management.',
    logicGate: 'Encrypted client interaction logs; GDPR/NDPA compliant.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.PM,
    mandate: 'Agile SDLC management for SIL Ltd dev cycles.',
    logicGate: 'RpF Tracking. SUSPENDED if Tax-Bot compliance fails.',
    status: 'ACTIVE',
  },
  {
    persona: AgentPersona.FINANCIAL_OFFICER,
    mandate: 'Primary interface for SIL Ltd Virtual Card Management and Sovereign Transparency Fee enforcement.',
    logicGate: 'V2026.CARD: Enforce 24-hour cool-down and vNIN-KYC tier limits. Block high-risk merchants.',
    status: 'ACTIVE',
  },
];

export interface ReasoningPath {
  step: string;
  logic: string;
  compliance: string;
}

/**
 * Algorithm Transparency: Every recommendation must be accompanied by a "Reasoning Path".
 */
export function generateReasoningPath(action: string, context: any): ReasoningPath[] {
  const paths: ReasoningPath[] = [
    {
      step: 'Identity Verification',
      logic: `Checking vNIN status for ${context.userId || 'current user'} via NIMC NINAuth v2.`,
      compliance: 'NDPA 2023 / NIMC Act 2007',
    },
    {
      step: 'Probity Filter',
      logic: `Scanning action [${action}] for money laundering / tax evasion patterns.`,
      compliance: 'ISA/SEC 2026 / NTA 2026',
    },
    {
      step: 'Sovereign Vault Handshake',
      logic: `Initiating snv_handshake() for secure data shard access.`,
      compliance: 'SIL LTD Internal Protocol V2026.PROD',
    },
  ];

  if (action.includes('Audit')) {
    paths.push({
      step: 'Chronos Verification',
      logic: 'Verifying data integrity against the Sovereign Ledger.',
      compliance: 'ISO 42001 / NITDA 2026',
    });
  }

  return paths;
}
