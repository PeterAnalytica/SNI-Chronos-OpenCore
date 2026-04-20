/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { supabase } from '../lib/supabase/client';

export interface TradeTransaction {
    id?: string;
    senderId: string;
    receiverId: string;
    amount: number;
    currency: string;
    status: 'PENDING' | 'COMPLIANCE_CHECK' | 'SETTLED' | 'FAILED';
    timestamp: string;
}

export const createTradeTransaction = async (transaction: TradeTransaction) => {
    const { data, error } = await supabase
        .from('trade_transactions')
        .insert(transaction)
        .select()
        .single();
    if (error) throw error;
    return data;
};

export const getTradeTransactions = async (userId: string) => {
    const { data, error } = await supabase
        .from('trade_transactions')
        .select('*')
        .eq('senderId', userId);
    if (error) throw error;
    return data as TradeTransaction[];
};

export const updateTransactionStatus = async (transactionId: string, status: TradeTransaction['status']) => {
    const { error } = await supabase
        .from('trade_transactions')
        .update({ status })
        .eq('id', transactionId);
    if (error) throw error;
};
