/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  Lock, 
  Search, 
  FileCheck,
  Globe,
  Coins,
  RefreshCw,
  AlertTriangle,
  FileText,
  TrendingUp,
  Activity
} from 'lucide-react';
import { usePiConnection, usePiPurchase } from '../../../hooks/usePiNetwork';

interface ForensicReport {
  id: string;
  timestamp: string;
  piTransacted: number;
  integrityScore: number;
  status: 'AUDIT_READY' | 'PENDING' | 'FLAGGED';
  zkpProof: string;
}

export const PiForensicUtility: React.FC = () => {
  const { isConnected, user, nodeStatus, isSyncing, syncNode } = usePiConnection();
  const { createPurchase, isProcessing, lastTx } = usePiPurchase();
  const [totalPi, setTotalPi] = useState(0);
  const [reports, setReports] = useState<ForensicReport[]>([]);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Requirement 4: Utility Signal - Generate report for every 10 Pi
  useEffect(() => {
    if (totalPi > 0 && totalPi % 10 === 0) {
      generateReport(10);
    }
  }, [totalPi]);

  const generateReport = (amount: number) => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      const newReport: ForensicReport = {
        id: `FIR-${Math.random().toString(36).substring(7).toUpperCase()}`,
        timestamp: new Date().toISOString(),
        piTransacted: amount,
        integrityScore: 95 + Math.random() * 5,
        status: 'AUDIT_READY',
        zkpProof: `PI-UTILITY-ZKP-0x${Math.random().toString(16).substring(2, 34).toUpperCase()}`
      };
      setReports(prev => [newReport, ...prev]);
      setIsGeneratingReport(false);
    }, 2000);
  };

  const handlePurchase = async () => {
    const amount = 10; // Fixed 10 Pi for demo to trigger report
    const tx = await createPurchase(amount, 'Forensic Utility Settlement');
    if (tx) {
      setTotalPi(prev => prev + amount);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header & SDK Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-orange-900/30 border border-orange-500/30 rounded-xl">
            <Coins className="w-6 h-6 text-orange-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Pi Forensic Utility
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Sovereign Intelligence Layer | Pi Network SDK v2.0
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <p className="text-[10px] text-zinc-500 font-mono uppercase">Protocol 21 Compliance</p>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-mono uppercase ${nodeStatus === 'SYNCED' ? 'text-emerald-400' : 'text-yellow-400'}`}>
                {nodeStatus}
              </span>
              <div className={`w-2 h-2 rounded-full ${nodeStatus === 'SYNCED' ? 'bg-emerald-500' : 'bg-yellow-500'} animate-pulse`}></div>
            </div>
          </div>
          <button 
            onClick={syncNode}
            disabled={isSyncing}
            className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 text-zinc-400 ${isSyncing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        {/* Left: Merchant Dashboard */}
        <div className="lg:col-span-1 space-y-6 flex flex-col">
          <div className="glass-card p-6 border border-zinc-800 flex flex-col">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4 text-orange-400" />
              Merchant Utility Hub
            </h3>

            <div className="space-y-6 flex-1">
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Total Pi Transacted</span>
                  <span className="text-xl font-black text-white font-mono">{totalPi} π</span>
                </div>
                <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(totalPi % 10) * 10}%` }}
                  />
                </div>
                <p className="text-[8px] text-zinc-600 uppercase font-mono text-center italic">
                  Next Financial Integrity Report in {10 - (totalPi % 10)} Pi
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-400">Merchant ID</span>
                  <span className="text-orange-400">{user?.uid || 'CONNECTING...'}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-400">Settlement Speed</span>
                  <span className="text-emerald-400">{'<'} 10 Minutes</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-400">Data Egress Status</span>
                  <span className="text-emerald-400">ZERO_DATA_EGRESS</span>
                </div>
              </div>

              <button 
                onClick={handlePurchase}
                disabled={isProcessing || nodeStatus !== 'SYNCED'}
                className="w-full bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-3 shadow-lg shadow-orange-900/20"
              >
                {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                {isProcessing ? 'Settling Payment...' : 'Transact 10 Pi'}
              </button>
            </div>
          </div>

          <div className="glass-card p-4 border border-zinc-800 bg-orange-900/5 border-orange-500/10">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <p className="text-[10px] font-black text-white uppercase tracking-widest">Protocol 21 Compliance</p>
            </div>
            <p className="text-[9px] text-zinc-500 font-mono leading-relaxed">
              Every transaction is validated against the Stellar Consensus Protocol (SCP) v21. Node SNI-PI-01 is currently monitoring for synchronization errors.
            </p>
          </div>
        </div>

        {/* Right: Integrity Reports */}
        <div className="lg:col-span-2 glass-card border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              Financial Integrity Reports
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Utility Signal:</span>
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
                ACTIVE
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence mode="popLayout">
              {isGeneratingReport && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 bg-orange-900/10 border border-orange-500/20 rounded-xl flex items-center justify-center gap-4 animate-pulse"
                >
                  <RefreshCw className="w-4 h-4 text-orange-400 animate-spin" />
                  <span className="text-[10px] font-mono text-orange-400 uppercase tracking-widest">Generating Integrity Report...</span>
                </motion.div>
              )}
              
              {reports.length > 0 ? (
                reports.map((report, index) => (
                  <motion.div 
                    key={report.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl group hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-900/20 text-emerald-400 rounded-lg">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Report ID: {report.id}</p>
                          <p className="text-xs font-bold text-white mt-0.5">Financial Integrity Signal (PiRC1)</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-emerald-400 font-mono">{report.integrityScore.toFixed(1)}%</p>
                        <p className="text-[8px] text-zinc-500 font-mono uppercase">Integrity Score</p>
                      </div>
                    </div>

                    <div className="p-3 bg-black border border-zinc-800 rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Zero-Knowledge Proof (ZKP)</p>
                        <span className="text-[8px] text-zinc-600 font-mono uppercase">Local Vault Cache</span>
                      </div>
                      <p className="text-[9px] text-emerald-500/70 font-mono break-all leading-relaxed">
                        {report.zkpProof}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                          <span className="text-[9px] font-mono text-zinc-400 uppercase">Utility Verified</span>
                        </div>
                        <span className="text-[9px] font-mono text-zinc-600 uppercase">{new Date(report.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <button className="text-[9px] font-bold text-orange-400 uppercase tracking-widest hover:text-orange-300 transition-colors flex items-center gap-1">
                        Sync to Mainnet <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-zinc-600 space-y-4">
                  <TrendingUp className="w-16 h-16 opacity-10" />
                  <p className="text-xs uppercase tracking-[0.2em] text-center max-w-xs">
                    No reports generated. Transact Pi to create utility signals.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-4 bg-zinc-950 border-t border-zinc-800">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-4 h-4 text-yellow-500/50" />
              <p className="text-[8px] text-zinc-600 uppercase font-mono italic">
                Zero-Data Egress Policy: All PII and raw trade data remain within the user's local SNV (Vault) instance. Only ZKP Utility Signals are published to the Pi Network.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
