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

export function subscribeToLedger(callback: (transactions: any[]) => void) {
  const channel = supabase
    .channel('ledger-changes')
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'ledger' },
      (payload) => {
        // Fetch the latest 10 transactions to maintain the same behavior
        supabase
          .from('ledger')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(10)
          .then(({ data }) => {
            if (data) callback(data);
          });
      }
    )
    .subscribe();

  // Initial fetch
  supabase
    .from('ledger')
    .select('*')
    .order('timestamp', { ascending: false })
    .limit(10)
    .then(({ data }) => {
      if (data) callback(data);
    });

  return () => {
    supabase.removeChannel(channel);
  };
}
