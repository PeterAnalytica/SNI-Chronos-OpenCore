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
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Zap, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export const SovereignTradeCustomsOracle: React.FC = () => {
  const [status, setStatus] = useState<'IDLE' | 'VALIDATING' | 'CERTIFIED' | 'ERROR'>('IDLE');
  const [tradeData, setTradeData] = useState({
    hsCode: '8517.12',
    origin: 'Nigeria',
    destination: 'Ghana',
    value: 5000000
  });

  const validateRulesOfOrigin = () => {
    setStatus('VALIDATING');
    // Simulate PAPSS/Customs validation
    setTimeout(() => {
      setStatus('CERTIFIED');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <Globe className="w-8 h-8 text-[#D4AF37]" />
            <h1 className="text-3xl font-black uppercase tracking-widest text-white">Sovereign Trade & Customs Oracle (STCO)</h1>
          </div>
          <p className="text-zinc-400 text-sm tracking-wide">
            Automate AfCFTA compliance, tariff calculation, and Rules of Origin certification.
          </p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#D4AF37]" />
            Trade Compliance Configuration
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">HS Code</label>
              <input type="text" value={tradeData.hsCode} readOnly className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Origin</label>
              <input type="text" value={tradeData.origin} readOnly className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Destination</label>
              <input type="text" value={tradeData.destination} readOnly className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm" />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Transaction Value (₦)</label>
              <input type="number" value={tradeData.value} readOnly className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm" />
            </div>
          </div>

          <button 
            onClick={validateRulesOfOrigin}
            disabled={status === 'VALIDATING'}
            className={`w-full py-4 rounded font-black uppercase tracking-widest text-sm transition-all flex justify-center items-center gap-3 ${
              status === 'VALIDATING' ? 'bg-zinc-800 text-zinc-500' : 'bg-[#D4AF37] text-black hover:bg-[#b5952f]'
            }`}
          >
            {status === 'VALIDATING' ? 'Validating Rules of Origin...' : 'Execute Customs Clearance'}
            {status === 'IDLE' && <Globe className="w-4 h-4" />}
          </button>

          {status === 'CERTIFIED' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 p-6 bg-emerald-900/20 border border-emerald-500/30 rounded flex flex-col gap-4">
              <div className="flex items-center gap-3 text-emerald-400">
                <CheckCircle className="w-6 h-6" />
                <span className="text-lg font-black uppercase tracking-widest">AfCFTA Certified</span>
              </div>
              <p className="text-sm text-zinc-300">Transaction cleared for duty-free transit under AfCFTA Rules of Origin. PAPSS settlement initiated.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
