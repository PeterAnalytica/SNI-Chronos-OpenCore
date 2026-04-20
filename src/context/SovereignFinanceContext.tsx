/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SovereignResidencyError } from '../types';

export interface SovereignHealth {
  payrollTotal: number;
  projectedRevenue: number;
  vaultBalance: number;
}

interface SovereignFinanceContextType {
  health: SovereignHealth;
  setHealth: React.Dispatch<React.SetStateAction<SovereignHealth>>;
  checkLiquidityVariance: (data: SovereignHealth) => { status: string; message: string; code?: string };
  validateAddress: (address: string) => void;
  verifyFIRSExemption: (consultantId: string, certificateHash: string) => boolean;
}

const SovereignFinanceContext = createContext<SovereignFinanceContextType | undefined>(undefined);

export const SovereignFinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [health, setHealth] = useState<SovereignHealth>({
    payrollTotal: 0,
    projectedRevenue: 0,
    vaultBalance: 0,
  });

  const checkLiquidityVariance = (data: SovereignHealth) => {
    const totalBurn = data.payrollTotal;
    const totalInflow = data.projectedRevenue + data.vaultBalance;

    if (totalBurn > (totalInflow * 0.8)) {
      return {
        status: "CRITICAL_VARIANCE",
        message: "ASI WARNING: Burn exceeds 80% of sovereignty. Block non-essential hires.",
        code: "LIQ-099-RED"
      };
    }
    return { status: "STABLE", message: "Sovereign Runway Verified." };
  };

  const validateAddress = (address: string) => {
    // NG-LAGOS-ZONE-1 validation logic
    if (!address.includes('Lagos') && !address.includes('Nigeria')) {
      throw new SovereignResidencyError("Address must be within NG-LAGOS-ZONE-1.");
    }
  };

  const verifyFIRSExemption = (consultantId: string, certificateHash: string) => {
    // Mock verification against ASV
    return certificateHash.startsWith('FIRS-HASH-');
  };

  return (
    <SovereignFinanceContext.Provider value={{ health, setHealth, checkLiquidityVariance, validateAddress, verifyFIRSExemption }}>
      {children}
    </SovereignFinanceContext.Provider>
  );
};

export const useSovereignFinance = () => {
  const context = useContext(SovereignFinanceContext);
  if (!context) {
    throw new Error('useSovereignFinance must be used within a SovereignFinanceProvider');
  }
  return context;
};
