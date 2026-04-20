/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, AlertCircle, CheckCircle2, TrendingDown, ShieldAlert, Database, Lock, Cpu, Terminal, Coins, Receipt } from 'lucide-react';
import { chronosService, Transaction } from '../../services/chronosService';
import { io } from 'socket.io-client';

export const ChronosForensicDashboard: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [techRegAudits, setTechRegAudits] = useState<any[]>([]);
  const [governorAlert, setGovernorAlert] = useState<any>(null);
  const [isScanningRegs, setIsScanningRegs] = useState(false);
  const [totalLeakage, setTotalLeakage] = useState(0);
  const [isScanning, setIsScanning] = useState(true);

  const handleRegScan = async () => {
    setIsScanningRegs(true);
    try {
      const response = await fetch('/api/governor/scan');
      const data = await response.json();
      setGovernorAlert(data);
    } catch (err) {
      console.error("Reg Scan Failed:", err);
    } finally {
      setIsScanningRegs(false);
    }
  };

  useEffect(() => {
    const socket = io(window.location.origin);
    
    socket.on('techreg_audit', (data) => {
      setTechRegAudits(prev => [data, ...prev].slice(0, 50));
    });

    socket.on('governor_alert', (data) => {
      setGovernorAlert(data);
    });

    const unsubscribe = chronosService.subscribeToLeakages((data) => {
      setTransactions(data);
      const total = data.reduce((acc, t) => acc + t.leakage, 0);
      setTotalLeakage(total);
      
      // Simulate scanning animation
      setIsScanning(true);
      setTimeout(() => setIsScanning(false), 2000);
    });

    return () => {
      unsubscribe();
      socket.disconnect();
    };
  }, []);

  return (
    <div className="space-y-8 font-sans pb-24 bg-[#050505] text-zinc-100 min-h-screen p-8">
      {/* Forensic Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Cpu className="w-12 h-12 text-amber-500" />
            Chronos Forensic <span className="text-zinc-600">/ Dashboard</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Detecting ₦0.12 Micro-Leakages Across All Tenants
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-950 p-4 rounded-3xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Total Leakage Detected</p>
            <p className="text-2xl font-black text-red-500 uppercase tracking-widest">₦{totalLeakage.toLocaleString()}</p>
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <ShieldAlert className={`w-8 h-8 ${totalLeakage > 0 ? 'text-red-500 animate-pulse' : 'text-emerald-500'}`} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Real-time Stream */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[56px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Database className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Forensic Transaction Stream</h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Scanning ML-DSA-65 Encrypted Shards</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-amber-500 font-mono">
                    {isScanning ? "SCANNING..." : `${transactions.length} FLAGGED`}
                  </p>
                  <p className="text-[10px] text-zinc-600 uppercase font-mono tracking-widest">Real-time Detection Active</p>
                </div>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                <AnimatePresence mode="popLayout">
                  {transactions.map((t) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex items-center justify-between p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl hover:bg-zinc-900 transition-colors group"
                    >
                      <div className="flex items-center gap-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                          t.status === 'RECOVERED' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'bg-red-500/10 border-red-500/30 text-red-500'
                        }`}>
                          {t.status === 'RECOVERED' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                        </div>
                        <div>
                          <p className="text-sm font-black text-white uppercase tracking-tight mb-1">{t.description}</p>
                          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                            {t.tenantId} • {new Date(t.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-black font-mono ${t.status === 'RECOVERED' ? 'text-emerald-500' : 'text-red-500'}`}>
                          ₦{t.leakage.toFixed(2)}
                        </p>
                        <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">{t.status}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {transactions.length === 0 && !isScanning && (
                  <div className="text-center py-20">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4 opacity-20" />
                    <p className="text-zinc-500 uppercase font-black tracking-widest">No Leakages Detected</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Total Scanned', val: '₦1.24B', icon: Database, color: 'text-amber-500' },
              { label: 'Recovery Rate', val: '98.4%', icon: TrendingDown, color: 'text-emerald-500' },
              { label: 'Security Level', val: 'FIPS 204', icon: Lock, color: 'text-cyan-500' },
            ].map((stat, i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] text-center group hover:border-zinc-700 transition-all">
                <div className={`w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-4 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-white font-mono">{stat.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TechReg Fee Orchestration */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">TechReg Fee Orchestration</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-zinc-600 font-mono uppercase">Live Audit</span>
              </div>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {techRegAudits.length > 0 ? (
                  techRegAudits.map((audit) => (
                    <motion.div
                      key={audit.eventId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl hover:border-amber-500/30 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                          <Receipt size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-[10px] font-black text-white uppercase tracking-tight truncate">{audit.eventId}</p>
                            <p className="text-[9px] text-zinc-600 font-mono">{new Date(audit.timestamp).toLocaleTimeString()}</p>
                          </div>
                          <p className="text-[9px] text-zinc-500 font-mono uppercase mb-2">
                            {audit.original_transaction_type.replace(/_/g, ' ')}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black text-amber-500">₦{audit.total_deducted.toLocaleString()}</span>
                              <span className="text-[8px] text-zinc-600 font-mono uppercase">Fee + VAT</span>
                            </div>
                            <div className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] font-black text-emerald-500 uppercase">
                              Settled
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-10 opacity-20">
                    <Terminal className="w-12 h-12 mx-auto mb-4 text-zinc-500" />
                    <p className="text-[10px] font-black uppercase tracking-widest">Waiting for Orchestration Events...</p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-8 border-t border-zinc-800/50">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] text-zinc-500 uppercase font-mono">Daily TechReg Revenue</p>
                <p className="text-sm font-black text-white font-mono">₦{(techRegAudits.length * 1075).toLocaleString()}</p>
              </div>
              <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                <motion.div 
                  className="bg-amber-500 h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((techRegAudits.length / 100) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-red-500 p-10 rounded-[48px] text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <ShieldAlert className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Critical Leakage</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "Every ₦0.12 matters. We are the guardians of sovereign integrity. No micro-leakage goes undetected."
            </p>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: Forensic Audit Active</span>
            </div>
          </div>

          {/* Regulatory Evolution Scanner (GPT Interface) */}
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Regulatory Evolution</h3>
              <button 
                onClick={handleRegScan}
                disabled={isScanningRegs}
                className={`p-2 rounded-lg border transition-all ${
                  isScanningRegs ? 'bg-zinc-800 border-zinc-700 text-zinc-500' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/20'
                }`}
              >
                <Search className={`w-4 h-4 ${isScanningRegs ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {governorAlert ? (
                <motion.div
                  key={governorAlert.timestamp}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="px-2 py-1 bg-red-500 text-[8px] font-black uppercase rounded">High Impact</div>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">{new Date(governorAlert.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm font-medium text-white leading-relaxed italic">
                    "{governorAlert.message}"
                  </p>
                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <span className="text-[9px] text-zinc-600 font-mono uppercase">Source: {governorAlert.source}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      <span className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">Verified</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-10 opacity-20">
                  <ShieldAlert className="w-12 h-12 mx-auto mb-4 text-zinc-500" />
                  <p className="text-[10px] font-black uppercase tracking-widest">No Active Alerts. Run Scan.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
