/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

export interface Skill {
  category: string;
  skills: string[];
  utility: string;
}

export const FORENSIC_AUDITOR_SKILLS: Skill[] = [
  {
    category: "Forensic Auditing",
    skills: ["Interest rate verification", "Double-posting detection", "Basel IV gap analysis"],
    utility: "High (Universal banking)"
  },
  {
    category: "Tech Proficiency",
    skills: ["ERP Integration (Xero/SAP)", "SQL for Accountants", "Python for Data Cleaning"],
    utility: "Medium (Role-dependent)"
  },
  {
    category: "Regulatory",
    skills: ["CBN Guide to Charges", "IFRS/GAAP", "ESG Sustainability Reporting"],
    utility: "Variable (Regional)"
  },
  {
    category: "Soft Skills",
    skills: ["Financial Storytelling", "Client Empathy", "Strategic Advisory"],
    utility: "High (Universal)"
  }
];
