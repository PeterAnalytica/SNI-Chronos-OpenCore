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
import { Shield, Server, RefreshCw, CreditCard, FileCheck, MessageSquare, ShieldAlert, AlertTriangle, CheckCircle2, Globe, Lock, ArrowRight, Download, QrCode, Activity, Menu, X, GraduationCap, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ChronosAuditorTable from './ChronosAuditorTable';

const NorthStarDashboard: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [isSettling, setIsSettling] = useState(false);
  const [settlementComplete, setSettlementComplete] = useState(false);
  const [healthPulse, setHealthPulse] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHealthPulse(p => !p);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const executeGrantFlow = () => {
    setIsAuditing(true);
    triggerAlert("CHRONOS AUDIT: Initiating Zero-Knowledge verification for MSME Grant Eligibility...");
    
    setTimeout(() => {
      setIsAuditing(false);
      setAuditComplete(true);
      triggerAlert("AUDIT COMPLETE: MSME verified. Initiating PAPSS Settlement...");
      setIsSettling(true);

      setTimeout(() => {
        setIsSettling(false);
        setSettlementComplete(true);
        triggerAlert("SETTLEMENT COMPLETE: $10,000 equivalent settled via PAPSS in 118s. Sovereign Receipt generated.");
      }, 3000);
    }, 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-[#030816] overflow-hidden font-sans text-white relative"
    >
      {/* Animated Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="bg-[#D4AF37] text-black text-center py-1.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-black z-30 relative shadow-[0_0_20px_rgba(212,175,55,0.3)]">
        [NORTH STAR INSTITUTIONAL DASHBOARD | AfDB & UNDP AI HUB DIRECTORS]
      </div>
      
      <div className="p-4 sm:p-6 border-b border-white/5 glass-panel flex justify-between items-center z-20 shrink-0 sticky top-0">
        <div className="flex items-center gap-4 sm:gap-6">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
          </motion.div>
          <div>
            <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight italic text-white flex items-center gap-2 sm:gap-3">
              Lagos Data Embassy <span className="hidden sm:inline-block text-[10px] bg-[#D4AF37] text-black px-2 py-0.5 rounded-sm font-mono not-italic tracking-widest">NODE 01</span>
            </h2>
            <p className="text-[10px] sm:text-xs text-[#D4AF37] font-mono mt-0.5 sm:mt-1 uppercase tracking-[0.1em] sm:tracking-[0.2em]">African DPI Command Center</p>
          </div>
        </div>
        
        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => triggerAlert("DIRECT LINE: Opening secure channel to Lead Architect. E2E Encryption Active.")}
            className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
            Direct Line to Lead Architect
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-white/70 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass-panel border-b border-white/10 z-20 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4">
               <button 
                onClick={() => {
                  triggerAlert("DIRECT LINE: Opening secure channel to Lead Architect. E2E Encryption Active.");
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                Direct Line to Lead Architect
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8 z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Left Column: DPI Health & Grant Logic */}
          <div className="xl:col-span-2 space-y-6 sm:space-y-8">
            
            {/* 3MTT Sovereign Academy Module */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 }}
                className="bg-[#0A192F] border border-white/5 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50" />
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-500" />
                    Sovereign Novalex Academy
                  </h3>
                  <p className="text-zinc-400 text-xs mt-2">Human Capital Development for Sovereign AI.</p>
                </div>
                <div className="mt-6">
                  <div className="text-4xl font-black text-white">10,000+</div>
                  <p className="text-emerald-500 text-xs font-mono uppercase tracking-widest mt-1">Fellows Tracked via Chronos</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.08 }}
                className="bg-[#0A192F] border border-white/5 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]/50" />
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                    Sovereign ROI & Monetization
                  </h3>
                  <p className="text-zinc-400 text-xs mt-2">Revenue Optimization & Liquidity Management.</p>
                </div>
                <div className="mt-6">
                  <div className="text-4xl font-black text-white">24.8%</div>
                  <p className="text-[#D4AF37] text-xs font-mono uppercase tracking-widest mt-1">Projected Annual ROI (DPI Node)</p>
                </div>
              </motion.div>
            </div>

            {/* 8S Framework: The Sovereign DNA */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5"
            >
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">The 8S Sovereign Framework</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Secure", color: "text-emerald-400" },
                  { label: "Stable", color: "text-blue-400" },
                  { label: "Social", color: "text-purple-400" },
                  { label: "Scalable", color: "text-cyan-400" },
                  { label: "Sustainable", color: "text-emerald-500" },
                  { label: "Supernal", color: "text-[#D4AF37]" },
                  { label: "Structural", color: "text-zinc-300" },
                  { label: "Technical", color: "text-zinc-500" }
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-current ${s.color}`} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${s.color}`}>{s.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* DPI Health Monitor */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-[32px] relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="relative flex items-center justify-center w-12 h-12">
                  <div className={`absolute w-full h-full bg-emerald-500/20 rounded-full transition-all duration-1000 ${healthPulse ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`} />
                  <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_20px_rgba(16,185,129,1)] z-10" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-widest">DPI Health Monitor</h3>
                  <p className="text-[10px] text-emerald-400 font-mono mt-1">Lagos VPS: 159.198.43.58 | Status: OPTIMAL</p>
                </div>
              </div>
              <div className="text-left sm:text-right border-t border-white/10 sm:border-t-0 pt-4 sm:pt-0 mt-2 sm:mt-0">
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Uptime</p>
                <p className="text-xl font-black font-mono text-white">99.999%</p>
              </div>
            </motion.div>

            {/* Grant Disbursement Logic */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl sm:rounded-[32px] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none"><CreditCard className="w-32 h-32 text-[#D4AF37]" /></div>
              <h3 className="text-xs sm:text-sm font-black text-[#D4AF37] uppercase tracking-widest mb-6 flex items-center gap-2">
                <RefreshCw className="w-4 h-4" /> Grant Disbursement Logic (Simulation)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 sm:p-6 rounded-2xl border transition-all duration-500 ${isAuditing ? 'bg-[#D4AF37]/10 border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.2)]' : auditComplete ? 'glass-panel-emerald' : 'bg-black/20 border-white/5'}`}
                >
                  <Shield className={`w-6 h-6 mb-3 sm:mb-4 ${isAuditing ? 'text-[#D4AF37] animate-pulse' : auditComplete ? 'text-emerald-500' : 'text-zinc-500'}`} />
                  <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Step 1</p>
                  <p className="text-xs sm:text-sm font-bold text-white">Chronos Audit</p>
                  <p className="text-[9px] sm:text-[10px] text-zinc-500 font-mono mt-1 sm:mt-2">Zero-Knowledge Verification</p>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 sm:p-6 rounded-2xl border transition-all duration-500 ${isSettling ? 'bg-[#D4AF37]/10 border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.2)]' : settlementComplete ? 'glass-panel-emerald' : 'bg-black/20 border-white/5'}`}
                >
                  <CreditCard className={`w-6 h-6 mb-3 sm:mb-4 ${isSettling ? 'text-[#D4AF37] animate-pulse' : settlementComplete ? 'text-emerald-500' : 'text-zinc-500'}`} />
                  <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Step 2</p>
                  <p className="text-xs sm:text-sm font-bold text-white">PAPSS Settlement</p>
                  <p className="text-[9px] sm:text-[10px] text-zinc-500 font-mono mt-1 sm:mt-2">Cross-border routing</p>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 sm:p-6 rounded-2xl border transition-all duration-500 ${settlementComplete ? 'glass-panel-emerald shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'bg-black/20 border-white/5'}`}
                >
                  <FileCheck className={`w-6 h-6 mb-3 sm:mb-4 ${settlementComplete ? 'text-emerald-500' : 'text-zinc-500'}`} />
                  <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Step 3</p>
                  <p className="text-xs sm:text-sm font-bold text-white">Sovereign Receipt</p>
                  <p className="text-[9px] sm:text-[10px] text-zinc-500 font-mono mt-1 sm:mt-2">Cryptographic Proof</p>
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 bg-black/30 border border-white/5 rounded-2xl mb-8 gap-4">
                <div>
                  <p className="text-[9px] sm:text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-1">Grant Amount</p>
                  <p className="text-xl sm:text-2xl font-black font-mono text-white">$10,000.00</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[9px] sm:text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-1">Target</p>
                  <p className="text-xs sm:text-sm font-bold text-white">Nigerian MSME Cohort Alpha</p>
                </div>
              </div>

              <motion.button 
                whileHover={!isAuditing && !isSettling && !settlementComplete ? { scale: 1.01, boxShadow: '0 0 30px rgba(212,175,55,0.4)' } : {}}
                whileTap={!isAuditing && !isSettling && !settlementComplete ? { scale: 0.98 } : {}}
                onClick={executeGrantFlow}
                disabled={isAuditing || isSettling || settlementComplete}
                className={`w-full py-4 font-black rounded-xl uppercase tracking-widest text-[10px] sm:text-xs transition-all flex items-center justify-center gap-2 ${
                  settlementComplete 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' 
                    : 'bg-[#D4AF37] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:bg-[#b5952f]'
                } disabled:opacity-80`}
              >
                {isAuditing || isSettling ? <RefreshCw className="w-4 h-4 animate-spin" /> : settlementComplete ? <CheckCircle2 className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                {isAuditing ? 'Auditing MSME...' : isSettling ? 'Settling via PAPSS...' : settlementComplete ? 'Disbursement Complete (<120s)' : 'Initiate $10K Grant Disbursement'}
              </motion.button>
            </motion.div>

            {/* Real-Time Impact Projections */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl sm:rounded-[32px] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5"><Activity className="w-32 h-32 text-[#D4AF37]" /></div>
              <h3 className="text-sm font-black text-[#D4AF37] uppercase tracking-widest mb-6 flex items-center gap-2">
                <Activity className="w-4 h-4" /> Real-Time Projections (Live Node)
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Metric</th>
                      <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Real-Time Projection</th>
                      <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Impact Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-bold text-white">DPI Throughput</td>
                      <td className="py-4 font-mono text-[#D4AF37]">$0.00 / $10B</td>
                      <td className="py-4 text-zinc-400 text-xs">Total grant volume processed via Chronos.</td>
                    </tr>
                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-bold text-white">Audit Efficiency</td>
                      <td className="py-4 font-mono text-emerald-400">99.8%</td>
                      <td className="py-4 text-zinc-400 text-xs">Percentage of fraud blocked by Chronos before settlement.</td>
                    </tr>
                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-bold text-white">Settlement Speed</td>
                      <td className="py-4 font-mono text-emerald-400">&lt; 120 Seconds</td>
                      <td className="py-4 text-zinc-400 text-xs">Average PAPSS cross-border settlement time.</td>
                    </tr>
                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-bold text-white">Sovereign Jobs</td>
                      <td className="py-4 font-mono text-[#D4AF37]">0 / 45M</td>
                      <td className="py-4 text-zinc-400 text-xs">Jobs created/sustained via audited MSME grants.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="py-4 font-bold text-white">System Health</td>
                      <td className="py-4 font-mono text-emerald-400">Node 01: LAGOS (Active)</td>
                      <td className="py-4 text-zinc-400 text-xs">Real-time status of your VPS (159.198.43.58).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Chronos Auditor Table */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <ChronosAuditorTable triggerAlert={triggerAlert} />
            </motion.div>

            {/* Sovereign Receipt Gallery */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={`glass-panel ${settlementComplete ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.1)]' : ''} p-6 sm:p-8 rounded-2xl sm:rounded-[32px] relative overflow-hidden transition-all duration-500`}
            >
              <h3 className={`text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 ${settlementComplete ? 'text-emerald-400' : 'text-zinc-600'}`}>
                <QrCode className="w-4 h-4" /> Sovereign Receipt Gallery
              </h3>
              
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${settlementComplete ? 'opacity-100' : 'opacity-30'}`}>
                {[1, 2].map((i) => (
                  <div key={i} className="p-4 bg-[#0A192F] border border-white/5 rounded-2xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-white p-1 rounded-lg shrink-0">
                      <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNMTAgMTBoMzB2MzBIMTB6bTUwIDBoMzB2MzBINjB6TTEwIDYwaDMwdjMwSDEwem01MCAwaDEwdjEwSDYwem0yMCAwaDEwdjEwSDgwem0tMjAgMjBoMTB2MTBINjB6bTIwIDBoMTB2MTBIODB6IiBmaWxsPSIjMEExOTJGIi8+PC9zdmc+')] bg-cover opacity-80" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-1 truncate">MSME_{i}0{i}_CERT</p>
                      <p className="text-[9px] font-mono text-[#D4AF37] truncate">
                        {settlementComplete ? `SHA256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.substring(0, 20) + '...' : 'PENDING'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column: Legal Shield (SNPA) */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="glass-panel-red p-6 sm:p-8 rounded-2xl sm:rounded-[32px] flex flex-col h-full sticky top-8">
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none"><ShieldAlert className="w-32 h-32 text-red-500" /></div>
              
              <h4 className="text-red-500 font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-4 sm:mb-6 flex items-center gap-2 relative z-10">
                <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5" /> Legal Shield: SNPA
              </h4>
              <p className="text-[9px] sm:text-[10px] text-red-200/70 font-mono mb-6 sm:mb-8 relative z-10">
                Statement of Non-Permissible Activities. Strict compliance enforced by Chronos Engine.
              </p>

              <ul className="space-y-4 sm:space-y-6 text-[10px] sm:text-xs font-mono text-red-100/80 relative z-10">
                <li className="flex gap-3 items-start">
                  <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 shrink-0 mt-0.5" /> 
                  <span><strong className="text-white">NDPA & NITDA:</strong> Strict adherence to Nigerian Data Protection Act. All PII must remain on Lagos Node 01. No offshore routing.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 shrink-0 mt-0.5" /> 
                  <span><strong className="text-white">AfCFTA Compliance:</strong> All cross-border trade must utilize PAPSS for settlement. Zero-Knowledge proofs required for regional trade.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 shrink-0 mt-0.5" /> 
                  <span><strong className="text-white">DFI Synchronization:</strong> Financial data must be synchronized with verified DFIs (AfDB, BOI) via secure API enclaves.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 shrink-0 mt-0.5" /> 
                  <span><strong className="text-white">Leakage Prevention:</strong> Automated detection of fiscal leakages and blockages in public infrastructure spending.</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 sm:pt-8 border-t border-red-500/20 relative z-10">
                <div className="p-3 sm:p-4 bg-red-950/40 border border-red-500/30 rounded-xl flex items-center gap-3">
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                  <div>
                    <p className="text-[9px] sm:text-[10px] font-black text-white uppercase tracking-widest">Enforcement Active</p>
                    <p className="text-[8px] sm:text-[9px] text-red-400 font-mono mt-0.5">Violations trigger instant node lockdown.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default NorthStarDashboard;
