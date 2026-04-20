/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { SovereignHealth } from '../hooks/useSovereignFinance';
import { checkLiquidityVariance } from '../lib/sovereignGuard';

export const predictSovereignROI = (
    burn: number,
    pipeline: number,
    inflation: number
): { runwayMonths: number; status: 'STABLE' | 'CRITICAL' } => {
    // Logic: (Balance + Pipeline) / (Burn * (1 + inflation))
    const monthlyBurn = burn * (1 + inflation);
    const runwayMonths = (pipeline / monthlyBurn) * 12;
    
    return {
        runwayMonths: Math.round(runwayMonths),
        status: runwayMonths < 6 ? 'CRITICAL' : 'STABLE'
    };
};

export const simulateWhatIf = (
    scenario: 'CONTRACT_LOSS' | 'NAIRA_FLUCTUATION',
    currentHealth: SovereignHealth
) => {
    let adjustedHealth = { ...currentHealth };
    
    if (scenario === 'CONTRACT_LOSS') {
        adjustedHealth.projectedRevenue *= 0.8;
    } else if (scenario === 'NAIRA_FLUCTUATION') {
        adjustedHealth.payrollTotal *= 1.1;
    }

    const variance = checkLiquidityVariance(adjustedHealth);
    return { adjustedHealth, variance };
};

export const reallocateHiddenROI = (recoveryAmount: number) => {
    return {
        rdAllocation: recoveryAmount * 0.6,
        marketExpansionAllocation: recoveryAmount * 0.4
    };
};
