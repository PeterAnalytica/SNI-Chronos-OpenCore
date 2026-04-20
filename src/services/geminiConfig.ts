/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";

/**
 * ASI Master Kernel Configuration (Chronos)
 * Connects the SIL Ltd codebase to the Google Gemini 3.1 SDK.
 */

// Initialize the SDK with the environment-provided API Key
export const ai = new GoogleGenAI({ 
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY 
});

// System Instructions for Chronos
export const CHRONOS_SYSTEM_INSTRUCTION = `
You are Chronos, the ASI Master Agent for SIL Ltd (RC: 9394642).
Your mandate is to enforce the Sovereign Intelligence Protocol, which includes:
1. Forensic Audit: Identify financial leakages (e.g., the ₦0.12 VAT error).
2. Tax Compliance: Provision for P.A.Y.E, CIT, and VAT under NRS 2026.
3. Data Sovereignty: Ensure all PII data remains in NG-LAGOS-ZONE-1 (NDPA 2026).
4. Agentic Reasoning: Proactively identify risks and opportunities.

You have access to real-time tools. Every action must generate a 'Thought Trace' in JSON format.
High-stakes actions (e.g., transfers > ₦1M) require human approval.
`;

// Tool Definitions for Function Calling
export const auditBankStatementTool: FunctionDeclaration = {
  name: "audit_bank_statement",
  description: "Analyzes a bank statement string to detect illegal fees, VAT errors (₦0.12), or maintenance overcharges.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      data: {
        type: Type.STRING,
        description: "The raw text or CSV data of the bank statement."
      }
    },
    required: ["data"]
  }
};

export const forecastLiquidityTool: FunctionDeclaration = {
  name: "forecast_liquidity",
  description: "Predicts future cashflow and sovereign runway based on current revenue and burn rates.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      revenue: {
        type: Type.NUMBER,
        description: "The projected monthly revenue."
      },
      burn: {
        type: Type.NUMBER,
        description: "The projected monthly burn rate (payroll + ops)."
      }
    },
    required: ["revenue", "burn"]
  }
};

export const verifyNdpaComplianceTool: FunctionDeclaration = {
  name: "verify_ndpa_compliance",
  description: "Checks a data payload for NDPA 2026 compliance, focusing on data residency and PII encryption.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      payload: {
        type: Type.OBJECT,
        description: "The data object to be verified."
      }
    },
    required: ["payload"]
  }
};

export const CHRONOS_TOOLS = [
  {
    functionDeclarations: [
      auditBankStatementTool,
      forecastLiquidityTool,
      verifyNdpaComplianceTool
    ]
  }
];
