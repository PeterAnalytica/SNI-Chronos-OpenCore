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
import { 
  Shield, 
  Zap, 
  Search, 
  Database, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Cpu,
  RefreshCw,
  ArrowRight
} from 'lucide-react';

const LiveRecoveryDemo: React.FC = () => {
  const [step, setStep] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [recoveryAmount, setRecoveryAmount] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 5));
  };

  const startDemo = () => {
    setStep(1);
    setIsScanning(true);
    setRecoveryAmount(0);
    setLogs([]);
    
    // Step 1: Ingesting Data
    setTimeout(() => {
      addLog("ASI_CHRONOS: Ingesting bank statement shards...");
      setStep(2);
    }, 1500);

    // Step 2: Scanning for Micro-Leaks
    setTimeout(() => {
      addLog("ASI_CHRONOS: Scanning for ₦0.12 VAT variances...");
      setStep(3);
    }, 3000);

    // Step 3: Identifying Leakage
    setTimeout(() => {
      addLog("ASI_CHRONOS: Leakage detected in maintenance fee calculations.");
      setRecoveryAmount(0.12);
      setStep(4);
    }, 4500);

    // Step 4: Sealing with ASV
    setTimeout(() => {
      addLog("ASV_ENCLAVE: Requesting PQC Signature (ML-DSA-65)...");
      setStep(5);
    }, 6000);

    // Step 5: Finalizing
    setTimeout(() => {
      addLog("SOVEREIGN_OS: Recovery complete. Data immutable.");
      setIsScanning(false);
      setStep(6);
    }, 8000);
  };

  return (
    <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-3xl backdrop-blur-xl relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-#D4AF37/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-#D4AF37/10 border border-#D4AF37/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-#D4AF37" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Live Recovery Demo</h3>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Simulating the ₦0.12 Forensic Sweep</p>
            </div>
          </div>
          {step === 0 || step === 6 ? (
            <button 
              onClick={startDemo}
              className="px-6 py-3 bg-#D4AF37 text-black text-[11px] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] active:scale-95"
            >
              {step === 6 ? "Restart Demo" : "Start Live Sweep"}
            </button>
          ) : (
            <div className="flex items-center gap-3 px-4 py-2 bg-zinc-800/50 border border-white/10 rounded-xl">
              <RefreshCw className="w-4 h-4 text-#D4AF37 animate-spin" />
              <span className="text-[10px] text-zinc-400 font-black uppercase tracking-widest">Sweep in Progress</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Recovery Counter */}
          <div className="p-6 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-center">
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">Recovered Leakage</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-emerald-400 font-mono">₦{recoveryAmount.toFixed(2)}</span>
              <AnimatePresence>
                {recoveryAmount > 0 && (
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] text-emerald-500 font-bold uppercase"
                  >
                    +Verified
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="p-6 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-center">
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">System Status</p>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${isScanning ? "bg-amber-500 animate-pulse" : step === 6 ? "bg-emerald-500" : "bg-zinc-700"}`} />
              <span className="text-lg font-bold text-white uppercase tracking-tight">
                {step === 0 ? "Standby" : step === 6 ? "Complete" : "Active"}
              </span>
            </div>
          </div>

          {/* Security Tier */}
          <div className="p-6 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-center">
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">Security Protocol</p>
            <div className="flex items-center gap-3">
              <Shield className={`w-5 h-5 ${step >= 5 ? "text-#D4AF37" : "text-zinc-600"}`} />
              <span className="text-lg font-bold text-white uppercase tracking-tight">
                {step >= 5 ? "ML-DSA-65" : "Standard"}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Visualizer */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
            <span>Forensic Pipeline</span>
            <span>{Math.round((step / 6) * 100)}%</span>
          </div>
          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(step / 6) * 100}%` }}
              className="h-full bg-gradient-to-r from-blue-500 via-#D4AF37 to-emerald-500"
            />
          </div>
          <div className="grid grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div 
                key={i} 
                className={`h-1 rounded-full transition-colors duration-500 ${step >= i ? "bg-#D4AF37" : "bg-zinc-800"}`} 
              />
            ))}
          </div>
        </div>

        {/* Live Logs */}
        <div className="p-6 bg-black/60 border border-white/5 rounded-2xl font-mono text-[10px]">
          <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
            <span className="text-zinc-500 uppercase tracking-widest">ASI_CHRONOS_LOGS</span>
            <span className="text-zinc-700">v3.1_STABLE</span>
          </div>
          <div className="space-y-2 h-32 overflow-hidden">
            <AnimatePresence mode="popLayout">
              {logs.map((log, idx) => (
                <motion.div
                  key={log + idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className={`flex gap-3 ${idx === 0 ? "text-emerald-400" : "text-zinc-500"}`}
                >
                  <span className="text-zinc-800">[{new Date().toLocaleTimeString()}]</span>
                  <span>{log}</span>
                </motion.div>
              ))}
              {logs.length === 0 && (
                <div className="text-zinc-800 italic">Awaiting system initialization...</div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Success Overlay */}
      <AnimatePresence>
        {step === 6 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-20 bg-#D4AF37/10 backdrop-blur-sm flex items-center justify-center p-8"
          >
            <div className="bg-black border-2 border-#D4AF37 rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_0_50px_rgba(212,175,55,0.3)]">
              <div className="w-16 h-16 bg-#D4AF37/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-#D4AF37" />
              </div>
              <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Recovery Sealed</h4>
              <p className="text-zinc-400 text-xs mb-6">
                ASI successfully identified and recovered ₦0.12 in systemic leakage. ASV has sealed this record with a Post-Quantum signature.
              </p>
              <button 
                onClick={() => setStep(0)}
                className="w-full py-3 bg-zinc-900 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-zinc-800 transition-all"
              >
                Return to Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveRecoveryDemo;
