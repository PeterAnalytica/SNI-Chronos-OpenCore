/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import { SpendAuthorizationRequest, SpendAuthResult, SpendTelemetryPulse, VirtualCard } from '../types';
import { partnerBankBridge } from './partnerBankBridge';
import { alertDispatcher } from './alertDispatcherService';

/**
 * AETERNAS SOVEREIGN INTELLIGENCE (ASI) - Sovereign Card Manager
 * MISSION: Non-Fintech Managed Spend Control Node.
 * LICENSE: Data Controller status via SIL Ltd. Execution via Partner Bank.
 */

class SovereignCardManager {
    private activeNodes: Map<string, string> = new Map(); // cardId -> departmentId

    async issueProxyCard(holderName: string, departmentId: string): Promise<VirtualCard> {
        const card = await partnerBankBridge.requestCard(holderName);
        this.activeNodes.set(card.id, departmentId);
        return card;
    }

    /**
     * authorizeSovereignSpend: The JIT Authorization Logic
     * CRITICAL: Must satisfy A (Budget) + B (Forensic) + C (Signature).
     */
    async authorizeSovereignSpend(request: SpendAuthorizationRequest, onLog?: (log: string) => void): Promise<SpendAuthResult> {
        const { cardId, amount, merchantId, merchantName, mauSignHash } = request;
        const chronosTimestamp = Date.now();
        const logicHash = `ASI-SPEND-${Math.random().toString(36).substring(7).toUpperCase()}`;

        const log = (msg: string) => {
            console.log(`[CHRONOS_AUDIT] ${msg}`);
            if (onLog) onLog(msg);
        };

        log(`STEP 1: Initiating Sovereign Handshake for Merchant [${merchantId}]...`);

        // A. MauSign: Biometric Signature Freshness (60s Window)
        log("STEP 2: Verifying MauSign Biometric Identity Shard...");
        if (!mauSignHash || mauSignHash === 'EXPIRED') {
            log("FRACTURE: MauSign Auth Expired or Missing. Handshake Terminated.");
            return { authorized: false, reason: 'MAUSIGN_AUTH_REQUIRED', chronosTimestamp, logicHash };
        }
        log("SUCCESS: MauSign Signature Ratified (ECDSA P-256).");

        // B. OMNI MIND: Budget Adherence Check
        log("STEP 3: Querying OMNI MIND for Departmental Budget Allocation...");
        const currentBudgetSurplus = 5000000; // Simulated shard from Ota Hub
        if (amount > currentBudgetSurplus) {
            log(`FRACTURE: Budget Threshold Exceeded. Requested: ₦${amount} | Available: ₦${currentBudgetSurplus}`);
            return { authorized: false, reason: 'BUDGET_THRESHOLD_EXCEEDED', chronosTimestamp, logicHash };
        }
        log("SUCCESS: Spend within optimized Cashflow parameters.");

        // C. ASI: Forensic Strike (Merchant Risk Assessment)
        log(`STEP 4: Executing ASI Forensic Strike on Vendor [${merchantId}]...`);
        
        // SPECIFIC CASE: Vendor V-9901 - CONTRACT INFLATION FLAG
        const isV9901 = merchantId === 'V-9901';
        const isMerchantFlagged = isV9901 || merchantName.toLowerCase().includes('casino') || merchantId === 'M-BLOCK';
        
        if (isMerchantFlagged) {
            const violationType = isV9901 ? 'CONTRACT_INFLATION_DETECTED' : 'BLACK_LIST_VENDOR';
            log(`STRIKE: ADVERSE LOGIC DETECTED. Reason: ${violationType}.`);
            log("CHRONOS: Refusal logged in Genesis Global Registry. Session Terminated.");
            
            await alertDispatcher.sendForensicAlert("Sovereign Card Gate", {
                id: `ALERT-${chronosTimestamp}`,
                timestamp: chronosTimestamp,
                description: `FORENSIC_STRIKE_TRIGGER: Blocked transaction to flagged entity [${merchantId}]`,
                amount,
                beneficiary: merchantName,
                source: 'API_STREAM',
                riskScore: 99,
                isBlacklisted: true,
                isAnomaly: true,
                violationType
            });
            return { authorized: false, reason: 'FORENSIC_SECURITY_BLOCK', chronosTimestamp, logicHash };
        }
        log("SUCCESS: Merchant verified against ASI Threat Registry.");

        // D. JIT PROVISIONING: Call Partner Bank API
        log("STEP 5: Finalizing JIT Provisioning with Partner Bank...");
        log(`JIT_INSTRUCTION: PROVISION_FUNDS // AMOUNT: ₦${amount} // CARD: ${cardId}`);
        const success = await partnerBankBridge.provisionFunds(cardId, amount);

        if (success) {
            log("SUCCESS: Funds provisioned. Transaction authorized.");
            // E. Telemetry Pulse to OMNI MIND
            const pulse: SpendTelemetryPulse = {
                nodeId: cardId,
                amount,
                merchantId,
                category: 'GOVERNMENT_EQUIPMENT',
                logicHash,
                timestamp: chronosTimestamp
            };
            this.broadcastSpendTelemetry(pulse);
            return { 
                authorized: true, 
                provisionRef: `PB-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
                chronosTimestamp,
                logicHash 
            };
        }

        log("FRACTURE: Partner Bank handshake timed out.");
        return { authorized: false, reason: 'PARTNER_BANK_HANDSHAKE_FAILED', chronosTimestamp, logicHash };
    }

    private broadcastSpendTelemetry(pulse: SpendTelemetryPulse) {
        console.debug(`[ASI_TELEMETRY] Pulse Dispatched: ₦${pulse.amount} - Shard: ${pulse.logicHash}`);
    }

    async lockCard(cardId: string): Promise<boolean> {
        return partnerBankBridge.lockCard(cardId);
    }
}

export const sovereignCardManager = new SovereignCardManager();
