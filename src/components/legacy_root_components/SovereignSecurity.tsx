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
import { Shield, Lock, Cpu, Database, Server, Zap, AlertCircle, CheckCircle, Terminal, Activity, Layers, Fingerprint, Network } from 'lucide-react';

const SECURITY_LOGS = [
  { id: 1, type: 'THREAT', message: 'Unauthorized access attempt from 192.168.1.1', status: 'BLOCKED', time: '10:24:05' },
  { id: 2, type: 'SYSTEM', message: 'ML-DSA-65 Key Rotation Successful', status: 'SECURE', time: '10:24:12' },
  { id: 3, type: 'AUDIT', message: 'Data Residency Verification: Lagos Node 01', status: 'VERIFIED', time: '10:24:18' },
  { id: 4, type: 'THREAT', message: 'DDoS Attack Detected: Mitigation Active', status: 'MITIGATED', time: '10:24:25' },
  { id: 5, type: 'SYSTEM', message: 'Post-Quantum Encryption Layer 3 Active', status: 'SECURE', time: '10:24:32' },
];

export const SovereignSecurity = () => {
  const [securityLevel, setSecurityLevel] = useState(99.9);
  const [activeLayer, setActiveLayer] = useState(3);
  const [logs, setLogs] = useState(SECURITY_LOGS);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecurityLevel(99.9 + Math.random() * 0.09);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 font-sans">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Shield className="w-10 h-10 text-emerald-500" />
            Architectural Robustness <span className="text-zinc-600">/ Security Core</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
            Rugged, Ruthless & Unbeatable Infrastructure
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Integrity Score</p>
            <p className="text-2xl font-black text-emerald-500 font-mono">{securityLevel.toFixed(3)}%</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Security Layers */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-500" /> Security Layers
            </h3>
            <div className="space-y-4">
              {[
                { id: 1, label: 'Layer 1: Perimeter Defense', icon: Shield, status: 'ACTIVE' },
                { id: 2, label: 'Layer 2: ZKP Identity', icon: Fingerprint, status: 'ACTIVE' },
                { id: 3, label: 'Layer 3: PQC Encryption', icon: Lock, status: 'ACTIVE' },
                { id: 4, label: 'Layer 4: Quant Essence', icon: Cpu, status: 'STANDBY' },
              ].map((layer) => (
                <div
                  key={layer.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    activeLayer >= layer.id 
                    ? 'bg-zinc-900 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                    : 'bg-zinc-950 border-zinc-800 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <layer.icon className={`w-5 h-5 ${activeLayer >= layer.id ? 'text-emerald-500' : 'text-zinc-600'}`} />
                      <span className={`text-xs font-bold uppercase tracking-widest ${activeLayer >= layer.id ? 'text-white' : 'text-zinc-600'}`}>
                        {layer.label}
                      </span>
                    </div>
                    {activeLayer >= layer.id && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-zinc-800">
              <button 
                onClick={() => setActiveLayer(prev => prev < 4 ? prev + 1 : 1)}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-500 transition-colors flex items-center justify-center gap-2"
              >
                Activate Next Layer <Zap className="w-4 h-4 fill-white" />
              </button>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-500" /> Quant Essence Metrics
            </h3>
            <div className="space-y-6">
              {[
                { label: 'Entropy Generation', value: 98.4, color: 'bg-cyan-500' },
                { label: 'Latency (ms)', value: 0.12, color: 'bg-purple-500', max: 1 },
                { label: 'Threat Neutralization', value: 100, color: 'bg-emerald-500' },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest">{metric.label}</span>
                    <span className="text-xs font-black text-white font-mono">{metric.value}{metric.label.includes('Latency') ? '' : '%'}</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.max ? (metric.value / metric.max) * 100 : metric.value}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full rounded-full ${metric.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Terminal & Logs */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-black border border-zinc-800 p-8 rounded-[32px] font-mono relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Terminal className="w-32 h-32 text-emerald-500" />
            </div>
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-800 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-4 text-[10px] text-zinc-500 uppercase tracking-widest">Sovereign Security Terminal v3.1</span>
            </div>
            <div className="space-y-4 h-[400px] overflow-y-auto custom-scrollbar pr-4">
              <AnimatePresence mode="popLayout">
                {logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-start gap-4 p-4 bg-zinc-900/30 rounded-xl border border-zinc-800/50"
                  >
                    <span className="text-[10px] text-zinc-600 shrink-0">[{log.time}]</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded border shrink-0 ${
                      log.type === 'THREAT' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                      log.type === 'SYSTEM' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-500' :
                      'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                    }`}>
                      {log.type}
                    </span>
                    <p className="text-[11px] text-zinc-300 leading-relaxed">{log.message}</p>
                    <span className="ml-auto text-[10px] font-black text-zinc-500">{log.status}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-[32px] text-center">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <Database className="w-6 h-6 text-emerald-500" />
              </div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1 tracking-widest">Residency</p>
              <p className="text-sm font-black text-white uppercase">Lagos Node 01</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-[32px] text-center">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <Network className="w-6 h-6 text-cyan-500" />
              </div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1 tracking-widest">Uptime</p>
              <p className="text-sm font-black text-white uppercase">99.9999%</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-[32px] text-center">
              <div className="w-12 h-12 bg-purple-500/10 rounded-2xl border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-6 h-6 text-purple-500" />
              </div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1 tracking-widest">Encryption</p>
              <p className="text-sm font-black text-white uppercase">ML-DSA-65</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
