/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

export type RegionStatus = 'planned' | 'active' | 'compliant';

export interface ComplianceRule {
  id: string;
  name: string;
  taxRate: number;
  dataPrivacy: string;
}

export interface RegionConfig {
  id: string;
  name: string;
  status: RegionStatus;
  compliance: ComplianceRule;
}

export const EXPANSION_REGIONS: RegionConfig[] = [
  { id: 'ng', name: 'Nigeria', status: 'active', compliance: { id: 'c1', name: 'NDPA 2023 / Finance Act 2026', taxRate: 0, dataPrivacy: 'Strict' } },
  { id: 'ae', name: 'UAE (Dubai/ADGM)', status: 'active', compliance: { id: 'c2', name: 'UAE PDPL / VARA / CT Law', taxRate: 9, dataPrivacy: 'Strict' } },
  { id: 'uk', name: 'UK (London)', status: 'active', compliance: { id: 'c3', name: 'UK ERA 2025 / April Reforms', taxRate: 25, dataPrivacy: 'Very Strict' } },
  { id: 'ca', name: 'Canada', status: 'planned', compliance: { id: 'c4', name: 'Bill C-69', taxRate: 26, dataPrivacy: 'Strict' } },
  { id: 'cn', name: 'China', status: 'active', compliance: { id: 'c5', name: 'PIPL / DSL / HNTE 15%', taxRate: 25, dataPrivacy: 'Very Strict' } },
  { id: 'in', name: 'India', status: 'active', compliance: { id: 'c6', name: 'DPDP 2023 / GIFT City IFSC', taxRate: 25, dataPrivacy: 'Strict' } },
  { id: 'sg', name: 'Singapore', status: 'planned', compliance: { id: 'c7', name: 'MAS Sandbox Plus / EIS 400%', taxRate: 17, dataPrivacy: 'High' } },
  { id: 'sa', name: 'Saudi Arabia', status: 'planned', compliance: { id: 'c8', name: 'PDPL', taxRate: 15, dataPrivacy: 'Moderate' } },
  { id: 'us', name: 'USA (Colorado)', status: 'planned', compliance: { id: 'c9', name: 'Colorado SB 24-205 AI Act', taxRate: 21, dataPrivacy: 'Variable' } },
  { id: 'gh', name: 'Ghana (Accra)', status: 'active', compliance: { id: 'c10', name: 'GRA/DPA', taxRate: 25, dataPrivacy: 'Moderate' } },
];

export const evaluateCompliance = (regionId: string, action: string) => {
  const region = EXPANSION_REGIONS.find(r => r.id === regionId);
  if (!region) return { allowed: false, reason: 'Region not found' };
  
  // Dynamic engine logic
  if (action === 'data-transfer' && region.compliance.dataPrivacy === 'Very Strict') {
    return { allowed: false, reason: 'Requires additional legal review for data transfer' };
  }
  
  return { allowed: true, reason: 'Compliant' };
};
