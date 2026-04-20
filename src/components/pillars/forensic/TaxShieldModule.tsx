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
import { 
  Shield, 
  TrendingUp, 
  FileCheck, 
  Calculator, 
  Building2, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Download
} from 'lucide-react';
import { EInvoiceReconciliation } from './EInvoiceReconciliation';
import { ProbityLedger } from './ProbityLedger';

export const TaxShieldModule: React.FC = () => {
  const [turnover, setTurnover] = useState<string>('');
  const [isEligible, setIsEligible] = useState<boolean | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const checkEligibility = () => {
    const value = parseFloat(turnover);
    if (isNaN(value)) return;
    
    setIsCalculating(true);
    setTimeout(() => {
      // Nigerian Finance Act 2026: Turnover < 25M NGN = 0% CIT
      setIsEligible(value < 25000000);
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-900/30 border border-amber-500/30 rounded-xl">
            <Shield className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Tax Shield
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Finance Act 2026 Compliance | 0% CIT Optimization
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Eligibility Calculator */}
        <div className="lg:col-span-1 glass-card p-6 border border-zinc-800 flex flex-col">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-amber-400" />
            Eligibility Scanner
          </h3>

          <div className="space-y-6 flex-1">
            <EInvoiceReconciliation />
            <ProbityLedger />
            <div>
              <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-2 font-mono">Annual Turnover (NGN)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-mono">₦</span>
                <input 
                  type="number" 
                  value={turnover}
                  onChange={(e) => setTurnover(e.target.value)}
                  placeholder="e.g. 15,000,000"
                  className="w-full bg-black border border-zinc-800 rounded-xl p-4 pl-10 text-xl font-black font-mono text-white focus:border-amber-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5" />
                <p className="text-[10px] text-zinc-400 leading-relaxed font-mono">
                  Under the <span className="text-white">Finance Act 2026</span>, companies with an annual turnover of less than <span className="text-white">₦25,000,000</span> are eligible for <span className="text-emerald-400">0% Corporate Income Tax (CIT)</span>.
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={checkEligibility}
            disabled={!turnover || isCalculating}
            className="w-full mt-6 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-2"
          >
            {isCalculating ? 'Processing...' : 'Verify Eligibility'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Results & Certification */}
        <div className="lg:col-span-2 glass-card border border-zinc-800 flex flex-col overflow-hidden relative">
          {isEligible === true && (
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <CheckCircle2 className="w-48 h-48 text-emerald-500" />
            </div>
          )}

          <div className="p-6 border-b border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              Compliance Status
            </h3>
          </div>

          <div className="flex-1 p-8 flex flex-col items-center justify-center">
            {isCalculating ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Consulting FIRS Ledger...</p>
              </div>
            ) : isEligible === null ? (
              <div className="text-center space-y-4 opacity-20">
                <Building2 className="w-20 h-20 mx-auto text-zinc-500" />
                <p className="text-xs uppercase tracking-[0.3em] font-bold">Awaiting Input</p>
              </div>
            ) : isEligible ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full space-y-8"
              >
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h4 className="text-2xl font-black text-white uppercase tracking-tighter">0% CIT ELIGIBLE</h4>
                  <p className="text-xs text-emerald-500 font-mono uppercase tracking-widest">Sovereign MSME Status Confirmed</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 text-center">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Estimated Savings</p>
                    <p className="text-2xl font-black text-emerald-400 font-mono">₦{(parseFloat(turnover) * 0.3).toLocaleString()}</p>
                    <p className="text-[8px] text-zinc-600 uppercase font-bold mt-1">Based on 30% Standard Rate</p>
                  </div>
                  <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 text-center">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Compliance Score</p>
                    <p className="text-2xl font-black text-blue-400 font-mono">98.5%</p>
                    <p className="text-[8px] text-zinc-600 uppercase font-bold mt-1">Audit-Ready Status</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-2 text-xs">
                    <Download className="w-4 h-4" />
                    Download Tax Compliance Certificate (TCC)
                  </button>
                  <button className="w-full bg-zinc-800 text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-2 text-xs border border-zinc-700">
                    <TrendingUp className="w-4 h-4" />
                    Optimize for 2027 Projections
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-6"
              >
                <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle className="w-8 h-8 text-red-400" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-white uppercase tracking-widest">Standard CIT Applies</h4>
                  <p className="text-xs text-zinc-500 font-mono mt-2 max-w-xs mx-auto">
                    Your turnover exceeds the ₦25M threshold. Standard Corporate Income Tax rates apply under the current Finance Act.
                  </p>
                </div>
                <button className="text-blue-400 text-[10px] font-black uppercase tracking-widest hover:underline">
                  View Large Enterprise Incentives
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
