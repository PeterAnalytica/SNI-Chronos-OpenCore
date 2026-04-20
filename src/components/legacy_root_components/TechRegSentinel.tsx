/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, CheckCircle2, XCircle, Activity, AlertTriangle, FileText, Server, Lock } from "lucide-react";

interface RegulatoryUpdate {
  agency: 'CBN' | 'NITDA' | 'FIRS' | 'NDPC';
  directive: string;
  impactLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  dateIssued: string;
}

export const TechRegSentinel: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [updates, setUpdates] = useState<RegulatoryUpdate[]>([]);
  const [activeProposal, setActiveProposal] = useState<{ update: RegulatoryUpdate, proposalText: string } | null>(null);
  const [executionStatus, setExecutionStatus] = useState<string | null>(null);

  const triggerScan = async () => {
    setIsScanning(true);
    setExecutionStatus(null);
    setActiveProposal(null);
    
    // Simulate API call to Sentinel Agent
    setTimeout(() => {
      setUpdates([
        { 
          agency: 'FIRS', 
          directive: 'Mandatory 5% Withholding Tax (WHT) on all IPPPS contractor payments effective March 2026.', 
          impactLevel: 'HIGH',
          dateIssued: '2026-03-01'
        },
        { 
          agency: 'NITDA', 
          directive: 'GAID 2025 encryption standards updated to mandate Quantum-Resistant algorithms for Vaults.', 
          impactLevel: 'CRITICAL',
          dateIssued: '2026-02-28'
        }
      ]);
      setIsScanning(false);
    }, 2000);
  };

  const analyzeUpdate = async (update: RegulatoryUpdate) => {
    setExecutionStatus("ANALYZING...");
    
    // Simulate API call to generate proposal
    setTimeout(() => {
      let proposalText = "";
      if (update.agency === 'FIRS') {
        proposalText = "PROPOSAL (FIRS-WHT-2026): Update FiscalEngine deduction logic to automatically calculate and withhold 5% WHT from IPPPS gross pay before NRS submission. Estimated implementation time: 4 hours. Impact on current batch: 12,000 records require recalculation.";
      } else if (update.agency === 'NITDA') {
        proposalText = "PROPOSAL (NITDA-QRA-2026): Upgrade Chronos Quantum Auditor from SHA-256 to CRYSTALS-Kyber/Dilithium hybrid signatures for Sovereign Vault anchoring. Estimated implementation time: 48 hours.";
      }
      
      setActiveProposal({ update, proposalText });
      setExecutionStatus(null);
    }, 1500);
  };

  const executeProposal = () => {
    setExecutionStatus("EXECUTING_LOGIC_UPDATE...");
    setTimeout(() => {
      setExecutionStatus("SUCCESS: Logic updated and anchored to Sovereign Vault.");
      setTimeout(() => {
        setUpdates(updates.filter(u => u.directive !== activeProposal?.update.directive));
        setActiveProposal(null);
        setExecutionStatus(null);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-white font-black text-3xl italic uppercase tracking-tighter flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-cyan-500" />
            TechReg Sentinel
          </h2>
          <p className="text-[10px] text-cyan-500 font-mono uppercase tracking-[0.3em] mt-2">
            Autonomous Regulatory Compliance & Governance Evolution
          </p>
        </div>
        <button
          onClick={triggerScan}
          disabled={isScanning}
          className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${
            isScanning 
              ? "bg-cyan-500/20 text-cyan-500 border border-cyan-500/30 cursor-not-allowed" 
              : "bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          }`}
        >
          {isScanning ? (
            <>
              <Activity className="w-4 h-4 animate-spin" />
              Scanning Feeds...
            </>
          ) : (
            <>
              <Activity className="w-4 h-4" />
              Initiate Agentic Scan
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Regulatory Feeds */}
        <div className="glass-card p-6 border border-zinc-800 flex flex-col h-[600px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-zinc-400" />
              Regulatory Directives
            </h3>
            <span className="text-[10px] font-mono text-zinc-500">
              {updates.length} Pending
            </span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2">
            {updates.length === 0 && !isScanning && (
              <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4">
                <ShieldAlert className="w-12 h-12 opacity-20" />
                <p className="text-xs font-mono uppercase tracking-widest text-center">
                  No pending directives.<br/>Systems are 100% compliant.
                </p>
              </div>
            )}

            <AnimatePresence>
              {updates.map((update, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    activeProposal?.update.directive === update.directive
                      ? "bg-cyan-950/40 border-cyan-500/50"
                      : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                  }`}
                  onClick={() => analyzeUpdate(update)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-[9px] font-black tracking-widest ${
                        update.agency === 'NITDA' ? 'bg-blue-500/20 text-blue-400' :
                        update.agency === 'FIRS' ? 'bg-emerald-500/20 text-emerald-400' :
                        'bg-zinc-800 text-zinc-400'
                      }`}>
                        {update.agency}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">{update.dateIssued}</span>
                    </div>
                    {update.impactLevel === 'CRITICAL' && (
                      <span className="flex items-center gap-1 text-[9px] text-red-500 font-black tracking-widest bg-red-500/10 px-2 py-1 rounded animate-pulse">
                        <AlertTriangle className="w-3 h-3" />
                        CRITICAL
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {update.directive}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Agentic Loop & Execution */}
        <div className="glass-card p-6 border border-zinc-800 flex flex-col h-[600px] relative overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          
          <h3 className="text-white font-black uppercase tracking-widest text-sm mb-6 flex items-center gap-2 relative z-10">
            <Server className="w-4 h-4 text-zinc-400" />
            Agentic Loop Execution
          </h3>

          {!activeProposal && !executionStatus ? (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 space-y-4 relative z-10">
              <Activity className="w-12 h-12 opacity-20" />
              <p className="text-xs font-mono uppercase tracking-widest text-center">
                Select a directive to analyze impact<br/>and generate proposal.
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col relative z-10">
              {/* Step 2: Analyze */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${executionStatus === 'ANALYZING...' ? 'bg-cyan-500 text-black animate-pulse' : 'bg-emerald-500/20 text-emerald-500'}`}>
                    {executionStatus === 'ANALYZING...' ? '2' : '✓'}
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-300">Analyze Impact</span>
                </div>
                {executionStatus === 'ANALYZING...' && (
                  <div className="ml-9 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800 font-mono text-[10px] text-zinc-500">
                    Running Sovereign Logic Simulation...
                  </div>
                )}
              </div>

              {/* Step 3: Propose */}
              {activeProposal && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-500 flex items-center justify-center text-[10px] font-black">
                      3
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-zinc-300">Policy Update Proposal</span>
                  </div>
                  <div className="ml-9 p-4 bg-cyan-950/20 rounded-xl border border-cyan-500/30">
                    <p className="text-sm text-cyan-100 leading-relaxed font-mono">
                      {activeProposal.proposalText}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Execute */}
              {activeProposal && (
                <div className="mt-auto pt-6 border-t border-zinc-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-6 rounded-full bg-zinc-800 text-zinc-500 flex items-center justify-center text-[10px] font-black">
                      4
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-zinc-300">Governor Authorization</span>
                  </div>
                  
                  {executionStatus?.includes('SUCCESS') ? (
                    <div className="ml-9 p-4 bg-emerald-950/40 border border-emerald-500/50 rounded-xl flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span className="text-xs font-mono text-emerald-400">{executionStatus}</span>
                    </div>
                  ) : executionStatus === 'EXECUTING_LOGIC_UPDATE...' ? (
                    <div className="ml-9 p-4 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-3">
                      <Activity className="w-5 h-5 text-cyan-500 animate-spin" />
                      <span className="text-xs font-mono text-cyan-500">Compiling Sovereign Logic...</span>
                    </div>
                  ) : (
                    <div className="ml-9 flex gap-4">
                      <button 
                        onClick={executeProposal}
                        className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-black uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                      >
                        <Lock className="w-4 h-4" />
                        Authorize Execution
                      </button>
                      <button 
                        onClick={() => setActiveProposal(null)}
                        className="px-6 py-3 bg-zinc-900 hover:bg-red-950/50 text-zinc-400 hover:text-red-400 hover:border-red-500/50 border border-zinc-800 text-[10px] font-black uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
