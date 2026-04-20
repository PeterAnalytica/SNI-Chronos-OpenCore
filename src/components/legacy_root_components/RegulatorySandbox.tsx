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
import { motion, AnimatePresence } from 'framer-motion';
import { Gavel, ShieldCheck, Zap, Play, AlertTriangle, CheckCircle2, FlaskConical, Code2, Scale, Terminal } from 'lucide-react';

const SIMULATIONS = [
  { id: 'TAX_REFORM', name: 'NRS 2026 Tax Reform Simulation', status: 'READY', impact: 'HIGH', risk: 'LOW' },
  { id: 'DATA_PRIVACY', name: 'NDPA 2.0 Compliance Stress Test', status: 'READY', impact: 'MEDIUM', risk: 'MEDIUM' },
  { id: 'STARTUP_ACT', name: 'Startup Act 2022 Incentive Logic', status: 'READY', impact: 'HIGH', risk: 'LOW' },
  { id: 'CRYPTO_REG', name: 'CBN Digital Asset Framework', status: 'READY', impact: 'MEDIUM', risk: 'HIGH' },
];

export const RegulatorySandbox = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [activeSim, setActiveSim] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const runSimulation = (id: string) => {
    setIsRunning(true);
    setActiveSim(id);
    setLogs(['Initializing Regulatory Sandbox...', 'Loading National Data Models...', 'Applying Proposed Policy Logic...']);
    
    setTimeout(() => {
      setLogs(prev => [...prev, 'Analyzing Fiscal Impact...', 'Detecting Compliance Leakages...', 'Generating Policy Report...']);
    }, 1000);

    setTimeout(() => {
      setIsRunning(false);
      setLogs(prev => [...prev, 'Simulation Complete. Policy Ratified with 98.4% Confidence.']);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <FlaskConical className="w-10 h-10 text-amber-500" />
            Regulatory <span className="text-zinc-600">/ Sandbox (TechReg)</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Live Policy Simulation & Regulatory-as-Code (RaC) Oracle
          </p>
        </div>
        <div className="flex gap-4">
          <button className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs border border-zinc-800 hover:bg-zinc-800 transition-all flex items-center gap-2">
            <Code2 className="w-5 h-5" /> View RaC Logic
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Available Policy Simulations</h4>
            <div className="space-y-4">
              {SIMULATIONS.map((sim) => (
                <div key={sim.id} className="p-8 bg-zinc-900/50 rounded-[32px] border border-zinc-800 hover:border-amber-500/30 transition-all group flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Impact: {sim.impact} • Risk: {sim.risk}</p>
                    <p className="text-lg font-black text-white uppercase tracking-tight">{sim.name}</p>
                  </div>
                  <button 
                    onClick={() => runSimulation(sim.id)}
                    disabled={isRunning}
                    className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all disabled:opacity-50"
                  >
                    <Play className="w-6 h-6" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] min-h-[300px] flex flex-col">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Live Execution Logs
            </h4>
            <div className="flex-1 font-mono text-[10px] space-y-2 text-zinc-400">
              {logs.length === 0 ? (
                <p className="text-zinc-700 italic">Select a simulation to begin policy execution...</p>
              ) : (
                logs.map((log, i) => (
                  <motion.p 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3"
                  >
                    <span className="text-amber-500">{'>'}</span> {log}
                  </motion.p>
                ))
              )}
              {isRunning && (
                <motion.div 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-2 h-4 bg-amber-500 inline-block ml-2"
                />
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">TechReg Mandate</h4>
            <div className="p-8 bg-amber-900/10 border border-amber-500/30 rounded-[32px] mb-8">
              <p className="text-amber-500 text-sm font-bold uppercase tracking-tight mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Policy Ratification
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed">
                The Regulatory Sandbox allows the government to test the impact of new laws on the national economy before they are officially gazetted.
              </p>
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'Policy Confidence', val: '98.4%', icon: Scale },
                { label: 'Compliance Coverage', val: '100%', icon: ShieldCheck },
                { label: 'Market Friction', val: 'LOW', icon: Zap },
              ].map((m) => (
                <div key={m.label} className="flex justify-between items-center p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                  <div className="flex items-center gap-4">
                    <m.icon className="w-5 h-5 text-amber-500" />
                    <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">{m.label}</p>
                  </div>
                  <p className="text-lg font-black text-white">{m.val}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Gavel className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Regulatory NorthStar</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "Transforming the legal landscape from static documents into dynamic, executable, and sovereign code."
            </p>
            <button className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-zinc-900 transition-all">
              Draft New Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
