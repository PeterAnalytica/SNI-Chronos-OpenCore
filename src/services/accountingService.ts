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

export async function getBudgetTemplate(year: number) {
  const { data, error } = await supabase
    .from('budgets')
    .select('*')
    .eq('year', year)
    .single();
  if (error) throw error;
  return data;
}

export async function getVarianceReports(period: string) {
  const { data, error } = await supabase
    .from('varianceReports')
    .select('*')
    .eq('period', period);
  if (error) throw error;
  return data;
}
