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
import { Employee } from '../types';

const EMPLOYEES_TABLE = 'employees';

export const payrollService = {
  async getEmployees(): Promise<Employee[]> {
    const { data, error } = await supabase
      .from(EMPLOYEES_TABLE)
      .select('*');
    if (error) throw error;
    return data as Employee[];
  },

  async addEmployee(employee: Omit<Employee, 'id'>): Promise<string> {
    const { data, error } = await supabase
      .from(EMPLOYEES_TABLE)
      .insert(employee)
      .select()
      .single();
    if (error) throw error;
    return data.id;
  },

  async updateEmployee(id: string, employee: Partial<Employee>): Promise<void> {
    const { error } = await supabase
      .from(EMPLOYEES_TABLE)
      .update(employee)
      .eq('id', id);
    if (error) throw error;
  }
};
