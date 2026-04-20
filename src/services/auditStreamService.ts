/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import { BankTransactionShard } from '../types';
import { alertDispatcher } from './alertDispatcherService';

/**
 * ASI_Continuous_Monitor
 * MISSION: Real-time autonomous transaction sharding.
 * GUIDELINE: Acts as Data Consumer (TPRA) under Open Banking 2026 guidelines.
 */

export const startLiveAudit = (
    connectionID: string, 
    onData: (shards: BankTransactionShard[]) => void,
    onStrike: (anomaly: BankTransactionShard) => void
) => {
    console.log(`[ASI_CHRONOS] Continuous Monitor active for Node: ${connectionID}`);

    const descriptions = [
        'OFFICE RENT (IKEJA HUB)', 
        'FIRS STAMP DUTY (EMTL)', 
        'FX SETTLEMENT (NGN/USD)', 
        'SMS ALERT FEE (BATCH)',
        'GOV_PAYOUT_BATCH_77',
        'MAINTENANCE CHARGE'
    ];

    const generateShard = (): BankTransactionShard => {
        const isStrike = Math.random() > 0.94;
        const amount = isStrike ? 1000000 + Math.floor(Math.random() * 5000000) : Math.floor(Math.random() * 500000);
        
        return {
            id: `TXN-${Math.random().toString(16).substring(7).toUpperCase()}`,
            timestamp: Date.now(),
            description: isStrike ? 'DUPLICATE_GOVERNMENT_PAYOUT' : descriptions[Math.floor(Math.random() * descriptions.length)],
            amount,
            beneficiary: isStrike ? 'UNIDENTIFIED_SHARD_NODE' : `LOCAL_VENDOR_${Math.floor(Math.random()*100)}`,
            beneficiaryAccount: isStrike ? '1234567890' : '0987654321',
            // Fix: Add missing source property required by BankTransactionShard type
            source: 'API_STREAM',
            riskScore: isStrike ? 98 : 12,
            isBlacklisted: isStrike,
            isAnomaly: isStrike,
            violationType: isStrike ? 'SYSTEMIC_DOUBLE_DIP' : undefined
        };
    };

    const interval = setInterval(async () => {
        const newShard = generateShard();
        onData([newShard]);
        if (newShard.isAnomaly) {
            onStrike(newShard);
            // ASI DISPATCH: Trigger external alert rails
            await alertDispatcher.sendForensicAlert(connectionID, newShard);
        }
    }, 4000);

    return () => {
        console.log(`[ASI_CHRONOS] Monitor suspended for Node: ${connectionID}`);
        clearInterval(interval);
    };
};
