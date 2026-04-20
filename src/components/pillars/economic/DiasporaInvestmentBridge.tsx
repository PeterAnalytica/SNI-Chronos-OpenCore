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
import { Globe, ArrowRight, ShieldCheck, TrendingUp, DollarSign } from 'lucide-react';

export const DiasporaInvestmentBridge: React.FC = () => {
  const [investmentAmount, setInvestmentAmount] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleInvest = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      alert('Investment verified via SNV Enclave and routed to FAaaS Project.');
    }, 2000);
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          Diaspora Investment Bridge (London Node)
        </h3>
        <span className="text-[10px] bg-blue-900/20 text-blue-400 px-2 py-1 rounded font-mono">ACTIVE</span>
      </div>

      <div className="space-y-4">
        <div className="bg-black p-4 rounded border border-zinc-800">
          <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Target Project</p>
          <p className="text-sm font-bold text-white">Lagos-Calabar Coastal Rail (FAaaS Cleared)</p>
        </div>
        
        <div>
          <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-2 font-mono">Investment Amount (GBP)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-mono">£</span>
            <input 
              type="number" 
              value={investmentAmount}
              onChange={(e) => setInvestmentAmount(e.target.value)}
              placeholder="e.g. 5,000"
              className="w-full bg-black border border-zinc-800 rounded-xl p-4 pl-10 text-xl font-black font-mono text-white focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <button 
          onClick={handleInvest}
          disabled={!investmentAmount || isVerifying}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-2"
        >
          {isVerifying ? 'Verifying Identity...' : 'Invest via SNV'}
          <ShieldCheck className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
