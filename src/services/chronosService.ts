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

export interface Transaction {
  id: string;
  amount: number;
  leakage: number; // The ₦0.12 micro-leakage
  timestamp: string;
  tenantId: string;
  status: 'RECOVERED' | 'PENDING' | 'FLAGGED';
  description: string;
}

export const chronosService = {
  /**
   * Subscribes to real-time transactions to detect leakages.
   */
  subscribeToLeakages: (callback: (transactions: Transaction[]) => void) => {
    const channel = supabase
      .channel('leakage-changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'transactions', filter: 'leakage=gt.0' },
        (payload) => {
          supabase
            .from('transactions')
            .select('*')
            .gt('leakage', 0)
            .then(({ data }) => {
              if (data) callback(data as Transaction[]);
            });
        }
      )
      .subscribe();

    // Initial fetch
    supabase
      .from('transactions')
      .select('*')
      .gt('leakage', 0)
      .then(({ data }) => {
        if (data) callback(data as Transaction[]);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  },

  /**
   * Calculates total leakage across all tenants.
   */
  calculateTotalLeakage: async () => {
    const { data, error } = await supabase
      .from('transactions')
      .select('leakage')
      .gt('leakage', 0);
    if (error) throw error;
    return data.reduce((acc, tx) => acc + (tx.leakage || 0), 0);
  }
};
