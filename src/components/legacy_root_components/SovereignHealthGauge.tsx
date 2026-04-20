/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

/** 
 * @component SovereignHealthGauge
 * @description Real-time visualization of Revenue vs. Burn.
 * Enforces the ASI Rule: If Burn > 80% of Inflow, trigger CRITICAL_VARIANCE.
 */

interface HealthProps {
  payrollTotal: number;
  projectedRevenue: number;
  vaultBalance: number;
}

export const SovereignHealthGauge: React.FC<HealthProps> = ({ 
  payrollTotal, 
  projectedRevenue, 
  vaultBalance 
}) => {
  const totalInflow = projectedRevenue + vaultBalance;
  const burnRatio = totalInflow > 0 ? (payrollTotal / totalInflow) * 100 : 0;
  const isCritical = burnRatio > 80;

  return (
    <div className={`p-8 rounded-[32px] border backdrop-blur-xl transition-all duration-700 font-sans ${
      isCritical 
        ? 'bg-red-500/5 border-red-500/20 shadow-[0_0_40px_rgba(239,68,68,0.1)]' 
        : 'bg-emerald-500/5 border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.1)]'
    }`}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-500 mb-1">
            Sovereign Runway Status
          </h3>
          <p className="text-xl font-black text-white uppercase tracking-tighter italic">
            Financial Integrity <span className="text-zinc-600">/ Gauge</span>
          </p>
        </div>
        {isCritical ? (
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/30 animate-pulse">
            <AlertTriangle className="text-red-500" size={24} />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
            <ShieldCheck className="text-emerald-500" size={24} />
          </div>
        )}
      </div>

      <div className="relative pt-1 mb-8">
        <div className="flex mb-3 items-center justify-between">
          <div>
            <span className={`text-[10px] font-black inline-block py-1 px-3 uppercase rounded-full tracking-widest border ${
              isCritical 
                ? 'text-red-400 bg-red-950/30 border-red-500/30' 
                : 'text-emerald-400 bg-emerald-950/30 border-emerald-500/30'
            }`}>
              {isCritical ? 'CRITICAL_VARIANCE' : 'STABLE_INFRASTRUCTURE'}
            </span>
          </div>
          <div className="text-right">
            <span className="text-sm font-black text-zinc-300 font-mono">
              {burnRatio.toFixed(1)}% <span className="text-zinc-600">BURN</span>
            </span>
          </div>
        </div>
        
        {/* The Gauge Bar */}
        <div className="overflow-hidden h-1.5 mb-4 flex rounded-full bg-zinc-900 border border-zinc-800">
          <div
            style={{ width: `${Math.min(burnRatio, 100)}%` }}
            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-1000 ease-out ${
              isCritical ? 'bg-red-500' : 'bg-emerald-500'
            }`}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-zinc-950/50 p-4 rounded-2xl border border-zinc-800/50 group hover:border-zinc-700 transition-colors">
          <p className="text-[9px] text-zinc-500 uppercase font-black tracking-widest mb-1">Total Inflow</p>
          <p className="text-lg font-black text-white font-mono tracking-tighter">₦{totalInflow.toLocaleString()}</p>
        </div>
        <div className="bg-zinc-950/50 p-4 rounded-2xl border border-zinc-800/50 group hover:border-zinc-700 transition-colors">
          <p className="text-[9px] text-zinc-500 uppercase font-black tracking-widest mb-1">Operational Burn</p>
          <p className="text-lg font-black text-white font-mono tracking-tighter">₦{payrollTotal.toLocaleString()}</p>
        </div>
      </div>

      {isCritical && (
        <div className="mt-6 p-4 rounded-xl bg-red-950/20 border border-red-900/30">
          <p className="text-[10px] text-red-400 font-bold uppercase tracking-tight leading-relaxed italic">
            ASI WARNING: Burn exceeds 80% of sovereignty. All non-essential hiring and international transfers are restricted.
          </p>
        </div>
      )}
    </div>
  );
};
