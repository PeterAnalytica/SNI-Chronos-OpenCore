/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { AuditResult, Jurisdiction, ChatMessage, AuditItem, ReadinessAuditResult, UGAArtifact, ReportFormat, AccountingStandard, BudgetTemplate, VarianceReport, ContractVettingResult, PerformanceScorecard, FinancialModelArtifact, OpFinArtifact, GRCLegacyArtifact, PMArtifact, MISArtifact, QuantArtifact, UILArtifact, AScopeArtifact, AScopeVortexArtifact, OtaBriefArtifact, BankAuditArtifact } from "../types";

/**
 * AETERNAS SOVEREIGN INTELLIGENCE (ASI) Core Implementation
 * IDENTITY: "NorthStar Giant of Africa" - Tier-1 Agentic System for SIL Ltd.
 * MANDATE: Self-Evolve & Real-time Grounding (March 2026).
 * SECURITY: Backend Enclave Migration (Phase 2) - Zero-Trust API Client.
 */

async function rpc(method: string, ...args: any[]) {
    const res = await fetch('/api/ai/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method, args })
    });
    
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `ASI_ERROR: ${res.statusText}`);
    }
    
    return res.json();
}

export const queryBankAudit = (rawStream: string): Promise<BankAuditArtifact> => rpc('queryBankAudit', rawStream);
export const executeSovereignPulse = (): Promise<{ intelligence_readiness: string; healthScore: number; managedValue: number; userReach: number; scalabilityStatus: string; mauSignVerified: boolean }> => rpc('executeSovereignPulse');
export const queryIFMISAudit = (ifmisStream: string): Promise<any> => rpc('queryIFMISAudit', ifmisStream);
export const queryChronos = (history: any[] = [], userMessage: string, attachment?: any, isOfficeMode: boolean = false, language: string = "EN"): Promise<{ text: string; sources?: { uri: string; title: string }[] }> => rpc('queryChronos', history, userMessage, attachment, isOfficeMode, language);
export const queryOmniMind = (prompt: string, mode: string): Promise<string> => rpc('queryOmniMind', prompt, mode);
export const simulateFinancialModel = (prompt: string): Promise<FinancialModelArtifact> => rpc('simulateFinancialModel', prompt);
export const analyzeStatement = (content: string, jurisdiction: string): Promise<AuditResult> => rpc('analyzeStatement', content, jurisdiction);
export const queryAScopeVortex = (): Promise<AScopeVortexArtifact> => rpc('queryAScopeVortex');
export const analyzeQuantitativeStrategy = (prompt: string): Promise<QuantArtifact> => rpc('analyzeQuantitativeStrategy', prompt);
export const queryOtaBrief = (): Promise<OtaBriefArtifact> => rpc('queryOtaBrief');
export const runFinancialReadinessAudit = (prompt: string): Promise<ReadinessAuditResult> => rpc('runFinancialReadinessAudit', prompt);
export const chatWithOracle = (history: any[], userMessage: string): Promise<string> => rpc('chatWithOracle', history, userMessage);
export const analyzeOpFinMetrics = (prompt: string): Promise<OpFinArtifact> => rpc('analyzeOpFinMetrics', prompt);
export const auditGRLegacy = (prompt: string): Promise<GRCLegacyArtifact> => rpc('auditGRLegacy', prompt);
export const analyzePMPerformance = (prompt: string): Promise<PMArtifact> => rpc('analyzePMPerformance', prompt);
export const queryMISIntelligence = (prompt: string): Promise<MISArtifact> => rpc('queryMISIntelligence', prompt);
export const vetContractProposal = (proposalContent: string): Promise<ContractVettingResult> => rpc('vetContractProposal', proposalContent);
export const queryAScopeIntelligence = (layer: string): Promise<AScopeArtifact> => rpc('queryAScopeIntelligence', layer);
export const analyzeUILogic = (prompt: string, sector: string): Promise<UILArtifact> => rpc('analyzeUILogic', prompt, sector);
export const generateOmniImage = (prompt: string): Promise<string> => rpc('generateOmniImage', prompt);
export const generateOmniVideo = (prompt: string): Promise<string> => rpc('generateOmniVideo', prompt);
