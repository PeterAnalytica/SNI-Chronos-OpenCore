/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import { BankTransactionShard, BridgeReconciliationResult, ASI_Threat_Level } from '../types';
import { alertDispatcher } from './alertDispatcherService';

/**
 * ASI_Bridge_Reconciliation_Engine (Hybrid Mode)
 * MISSION: Cross-referencing Manual Shards against Genesis Live Bank Feed (Open Banking API).
 * REGULATORY: CBN 2026 'Early Warning' Anti-Fraud Mandate.
 */

export const reconcileBridgeData = async (
    ledgerJson: string, 
    bankStream: BankTransactionShard[],
    institution: string
): Promise<BridgeReconciliationResult> => {
    console.log(`[ASI_CHRONOS] Executing Hybrid Sovereignty Reconciliation...`);

    // Parse manual ledger entries
    // Expected format: "REF_ID | VENDOR_TAX_ID | AMOUNT"
    const ledgerLines = ledgerJson.split('\n').filter(l => l.includes('|'));
    const ledgerEntries = ledgerLines.map(line => {
        const [id, taxId, amount] = line.split('|').map(s => s.trim());
        return { 
            id, 
            vendorTaxId: taxId, 
            amount: parseFloat(amount.replace(/,/g, '')) 
        };
    });

    const result: BridgeReconciliationResult = {
        matchedTransactions: 0,
        unmatchedLedgerEntries: 0,
        totalDiscrepancy: 0,
        discrepancyNodes: [],
        status: 'PARITY_OK'
    };

    for (const entry of ledgerEntries) {
        // Hybrid Matching: Match by Vendor Tax ID + Reference ID (if available)
        const match = bankStream.find(tx => 
            tx.vendorTaxId === entry.vendorTaxId || 
            (Math.abs(tx.amount - entry.amount) < 0.01 && tx.description.includes(entry.id))
        );
        
        if (match) {
            // Check for 'In-Flight' Amount Mismatch (Forensic Strike Trigger)
            if (Math.abs(match.amount - entry.amount) > 0.01) {
                const delta = match.amount - entry.amount;
                result.unmatchedLedgerEntries++;
                result.totalDiscrepancy += Math.abs(delta);
                
                const node = {
                    ledgerId: entry.id,
                    bankId: match.id,
                    vendorTaxId: entry.vendorTaxId,
                    ledgerAmount: entry.amount,
                    bankAmount: match.amount,
                    delta,
                    reason: 'IMMEDIATE_STRIKE: AMOUNT_MISMATCH_DETECTED',
                    severity: 'STRIKE' as const
                };
                result.discrepancyNodes.push(node);

                // Trigger Forensic Alert
                await alertDispatcher.sendForensicAlert(institution, {
                    id: entry.id,
                    timestamp: Date.now(),
                    description: `HYBRID_RECON_STRIKE: ${entry.id}`,
                    amount: Math.abs(delta),
                    beneficiary: entry.vendorTaxId,
                    riskScore: 99,
                    isBlacklisted: false,
                    isAnomaly: true,
                    violationType: 'IN_FLIGHT_FRAUD_DETECTED',
                    source: 'API_STREAM'
                });
            } else {
                result.matchedTransactions++;
            }
        } else {
            // Missing in Bank Stream
            result.unmatchedLedgerEntries++;
            result.totalDiscrepancy += entry.amount;
            
            const node = {
                ledgerId: entry.id,
                vendorTaxId: entry.vendorTaxId,
                ledgerAmount: entry.amount,
                bankAmount: 0,
                delta: -entry.amount,
                reason: 'UNVERIFIED_BANK_EXECUTION',
                severity: 'WARNING' as const
            };
            result.discrepancyNodes.push(node);
        }
    }

    // Determine Global Integrity Status
    const strikes = result.discrepancyNodes.filter(n => n.severity === 'STRIKE').length;
    if (strikes > 0) result.status = 'CRITICAL_LEAK';
    else if (result.discrepancyNodes.length > 0) result.status = 'DISCREPANCY_DETECTED';

    return result;
};
