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
import { Building2, ShieldCheck, Coins, Users, Map, BarChart3, RefreshCw, FileText, CheckCircle2, AlertTriangle, Fingerprint } from 'lucide-react';

export const GovInABoxModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'TAX_COLLECTION' | 'VENDOR_IDENTITY' | 'BUDGET_RECONCILIATION'>('OVERVIEW');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setSimulationResult({
        recoveredRevenue: 45000000,
        vendorsOnboarded: 1250,
        leakagePrevented: 12000000,
        computeFee: 45000000 * 0.015,
      });
      setIsSimulating(false);
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-xl">
            <Building2 className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Gov-in-a-Box
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Municipal DPI as a Service
            </p>
          </div>
        </div>
        <div className="px-4 py-2 bg-emerald-900/30 border border-emerald-500/30 rounded-lg flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">LGA Node Active</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
        {['OVERVIEW', 'TAX_COLLECTION', 'VENDOR_IDENTITY', 'BUDGET_RECONCILIATION'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            {tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 glass-card p-6 border border-zinc-800 overflow-y-auto custom-scrollbar">
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-widest mb-4">The Municipal Revenue Crisis</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  State and Local Governments in Africa lose up to 70% of their internal revenue to physical cash leakages, ghost workers, and lack of IT infrastructure. 
                  <strong className="text-[#D4AF37] block mt-2">Gov-in-a-Box solves this with zero upfront capital expenditure.</strong>
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Zero-Leakage Tax Collection</h4>
                      <p className="text-[10px] text-zinc-500">Direct-to-treasury digital routing bypassing manual toll collectors.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Fingerprint className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">ZKP Vendor Identity</h4>
                      <p className="text-[10px] text-zinc-500">Cryptographically verify market vendors without storing sensitive biometric data centrally.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Coins className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">The 1.5% Sovereign Compute Fee</h4>
                      <p className="text-[10px] text-zinc-500">SIL Ltd charges zero upfront. We take a 1.5% fee only on the *newly recovered* revenue.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-black p-6 rounded-xl border border-zinc-800 flex flex-col justify-center items-center text-center">
                <Map className="w-16 h-16 text-zinc-700 mb-4" />
                <h3 className="text-sm font-black text-white uppercase tracking-widest mb-2">LGA Deployment Simulation</h3>
                <p className="text-xs text-zinc-500 mb-6 max-w-xs">
                  Run a 30-day simulation of Gov-in-a-Box deployed in a standard Nigerian Local Government Area (e.g., Ikeja LGA).
                </p>
                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className="w-full bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2"
                >
                  {isSimulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
                  {isSimulating ? 'Simulating 30 Days...' : 'Run LGA Simulation'}
                </button>
              </div>
            </div>

            {simulationResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-zinc-800">
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Recovered Revenue</p>
                  <p className="text-xl font-black text-emerald-400 font-mono">₦{simulationResult.recoveredRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Leakage Prevented</p>
                  <p className="text-xl font-black text-white font-mono">₦{simulationResult.leakagePrevented.toLocaleString()}</p>
                </div>
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Vendors Onboarded</p>
                  <p className="text-xl font-black text-cyan-400 font-mono">{simulationResult.vendorsOnboarded.toLocaleString()}</p>
                </div>
                <div className="bg-[#D4AF37]/10 p-4 rounded-lg border border-[#D4AF37]/30">
                  <p className="text-[10px] text-[#D4AF37] font-mono uppercase mb-1">SIL Compute Fee (1.5%)</p>
                  <p className="text-xl font-black text-[#D4AF37] font-mono">₦{simulationResult.computeFee.toLocaleString()}</p>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {activeTab === 'TAX_COLLECTION' && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <Coins className="w-16 h-16 text-zinc-700" />
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Digital Toll & Levy Routing</h3>
            <p className="text-sm text-zinc-400 max-w-md">
              Replaces physical cash collection at markets and motor parks with USSD and QR-based micro-payments routed directly to the LGA Treasury Single Account (TSA).
            </p>
            <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-xs font-mono text-zinc-500">
              Module Status: Ready for Field Deployment
            </div>
          </div>
        )}

        {activeTab === 'VENDOR_IDENTITY' && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <Fingerprint className="w-16 h-16 text-zinc-700" />
            <h3 className="text-lg font-black text-white uppercase tracking-widest">ZKP Market Vendor Registry</h3>
            <p className="text-sm text-zinc-400 max-w-md">
              Issues cryptographic IDs to informal sector workers. Allows the LGA to verify tax compliance without storing sensitive personal data centrally, adhering to NDPA 2026.
            </p>
            <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-xs font-mono text-zinc-500">
              Module Status: Integrated with NIMC API
            </div>
          </div>
        )}

        {activeTab === 'BUDGET_RECONCILIATION' && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <FileText className="w-16 h-16 text-zinc-700" />
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Automated IPSAS Reconciliation</h3>
            <p className="text-sm text-zinc-400 max-w-md">
              Chronos AI automatically reconciles daily collections against the LGA budget, generating real-time IPSAS-compliant financial statements for state-level auditing.
            </p>
            <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-xs font-mono text-zinc-500">
              Module Status: Chronos Auditor Active
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
