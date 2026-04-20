/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from 'react';
import { BarChart3, Target, AlertTriangle, TrendingUp } from 'lucide-react';

export const PolicySimulator: React.FC = () => {
  const [selectedPolicy, setSelectedPolicy] = useState('cit_reduction');
  const [impact, setImpact] = useState({ revenue: -2.5, growth: 4.2, infrastructure: 1.8 });

  const simulatePolicy = (policy: string) => {
    setSelectedPolicy(policy);
    // Simulated logic based on policy
    if (policy === 'cit_reduction') {
      setImpact({ revenue: -2.5, growth: 4.2, infrastructure: 1.8 });
    } else {
      setImpact({ revenue: 5.1, growth: -0.5, infrastructure: 3.2 });
    }
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-6">
      <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
        <Target className="w-4 h-4 text-emerald-400" />
        Sovereign Policy Simulator (DPI)
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => simulatePolicy('cit_reduction')}
          className={`p-4 rounded-xl border ${selectedPolicy === 'cit_reduction' ? 'bg-blue-900/20 border-blue-500' : 'bg-black border-zinc-800'}`}
        >
          <p className="text-xs font-bold text-white">CIT Reduction (MSME Focus)</p>
        </button>
        <button 
          onClick={() => simulatePolicy('tax_hike')}
          className={`p-4 rounded-xl border ${selectedPolicy === 'tax_hike' ? 'bg-blue-900/20 border-blue-500' : 'bg-black border-zinc-800'}`}
        >
          <p className="text-xs font-bold text-white">Infrastructure Levy</p>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-black p-4 rounded border border-zinc-800 text-center">
          <p className="text-[10px] text-zinc-500 uppercase font-mono">Revenue</p>
          <p className={`text-lg font-black ${impact.revenue > 0 ? 'text-emerald-400' : 'text-red-400'}`}>{impact.revenue}%</p>
        </div>
        <div className="bg-black p-4 rounded border border-zinc-800 text-center">
          <p className="text-[10px] text-zinc-500 uppercase font-mono">MSME Growth</p>
          <p className={`text-lg font-black ${impact.growth > 0 ? 'text-emerald-400' : 'text-red-400'}`}>{impact.growth}%</p>
        </div>
        <div className="bg-black p-4 rounded border border-zinc-800 text-center">
          <p className="text-[10px] text-zinc-500 uppercase font-mono">Infra Funding</p>
          <p className={`text-lg font-black ${impact.infrastructure > 0 ? 'text-emerald-400' : 'text-red-400'}`}>{impact.infrastructure}%</p>
        </div>
      </div>
    </div>
  );
};
