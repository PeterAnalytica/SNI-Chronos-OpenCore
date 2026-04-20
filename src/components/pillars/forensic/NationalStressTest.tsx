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
import { Activity, AlertTriangle, ShieldAlert, Zap, Server, Globe, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';

type Scenario = 'CABLE_CUT' | 'CLOUD_EMBARGO' | 'FX_CRISIS';

export const NationalStressTest: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<Scenario>('CABLE_CUT');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [systemStatus, setSystemStatus] = useState<'NOMINAL' | 'CRITICAL' | 'RECOVERED'>('NOMINAL');

  const scenarios = {
    CABLE_CUT: {
      title: "Submarine Cable Severance",
      desc: "Simulates a simultaneous cut of MainOne, SAT-3, and WACS cables, causing a 90% drop in international bandwidth.",
      impact: "Total terrestrial internet blackout. Banking APIs fail. Ports halt.",
      recovery: "Failover to MNO Edge Enclaves & LEO Orbital Mesh (Starlink). Local traffic routed internally via ASV."
    },
    CLOUD_EMBARGO: {
      title: "Foreign Cloud Embargo",
      desc: "Simulates sudden sanctions or service denial from major foreign cloud providers (AWS, Azure, GCP).",
      impact: "Government portals, tax systems, and MSME databases go offline instantly.",
      recovery: "Sovereign Data Grid activates. 100% of municipal compute shifts to on-soil MNO data centers."
    },
    FX_CRISIS: {
      title: "Hyper-Inflationary FX Shock",
      desc: "Simulates a 50% overnight devaluation of the Naira against the USD.",
      impact: "Import supply chains freeze. Capital flight accelerates. Purchasing power collapses.",
      recovery: "Project Aeternity RWA Trust injects tokenized liquidity. AfCFTA smart contracts auto-settle in local sovereign tokens."
    }
  };

  const runSimulation = () => {
    setIsSimulating(true);
    setSystemStatus('CRITICAL');
    setSimulationStep(1);

    setTimeout(() => {
      setSimulationStep(2); // Chronos detecting
      setTimeout(() => {
        setSimulationStep(3); // Rerouting
        setTimeout(() => {
          setSimulationStep(4); // Recovered
          setSystemStatus('RECOVERED');
          setIsSimulating(false);
        }, 3000);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-fade-in-up bg-[#050505] p-2 rounded-xl border border-red-500/20 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/grid/800/600')] opacity-5 mix-blend-overlay pointer-events-none" />
      
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4 border-b border-red-500/20">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <Activity className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              National Stress Test Hub
            </h2>
            <p className="text-[10px] text-red-400 font-mono uppercase tracking-[0.3em]">
              Macroeconomic & Infrastructure Shock Simulation
            </p>
          </div>
        </div>
        <div className={`px-4 py-2 border rounded-lg flex items-center gap-2 ${
          systemStatus === 'NOMINAL' ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-400' :
          systemStatus === 'CRITICAL' ? 'bg-red-900/20 border-red-500/50 text-red-400 animate-pulse' :
          'bg-cyan-900/20 border-cyan-500/50 text-cyan-400'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            systemStatus === 'NOMINAL' ? 'bg-emerald-400' :
            systemStatus === 'CRITICAL' ? 'bg-red-400' : 'bg-cyan-400'
          }`} />
          <span className="text-xs font-bold uppercase tracking-widest">
            {systemStatus === 'NOMINAL' ? 'GRID STABLE' :
             systemStatus === 'CRITICAL' ? 'SHOCK DETECTED' : 'SOVEREIGN RECOVERY'}
          </span>
        </div>
      </div>

      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 overflow-y-auto custom-scrollbar">
        
        {/* Left Column: Scenarios */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4">Select Threat Vector</h3>
          
          {(Object.keys(scenarios) as Scenario[]).map((key) => (
            <button
              key={key}
              onClick={() => { setActiveScenario(key); setSystemStatus('NOMINAL'); setSimulationStep(0); }}
              disabled={isSimulating}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                activeScenario === key
                  ? 'bg-red-950/30 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]'
                  : 'bg-zinc-900/50 border-zinc-800 hover:border-red-500/30'
              } ${isSimulating ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center gap-3 mb-2">
                {key === 'CABLE_CUT' ? <Globe className={`w-5 h-5 ${activeScenario === key ? 'text-red-400' : 'text-zinc-500'}`} /> :
                 key === 'CLOUD_EMBARGO' ? <Server className={`w-5 h-5 ${activeScenario === key ? 'text-red-400' : 'text-zinc-500'}`} /> :
                 <Zap className={`w-5 h-5 ${activeScenario === key ? 'text-red-400' : 'text-zinc-500'}`} />}
                <h4 className={`text-sm font-bold uppercase tracking-wider ${activeScenario === key ? 'text-white' : 'text-zinc-400'}`}>
                  {scenarios[key].title}
                </h4>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                {scenarios[key].desc}
              </p>
            </button>
          ))}

          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="w-full mt-6 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black uppercase tracking-widest py-4 rounded transition-colors flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          >
            {isSimulating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <ShieldAlert className="w-5 h-5" />}
            {isSimulating ? 'Simulating Shock...' : 'Execute Stress Test'}
          </button>
        </div>

        {/* Right Column: Simulation Telemetry */}
        <div className="lg:col-span-2 flex flex-col space-y-6">
          <div className="bg-black p-6 rounded-xl border border-zinc-800 flex-1 flex flex-col">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-500" />
              Live Telemetry & Chronos Response
            </h3>

            <div className="flex-1 flex flex-col justify-center space-y-8">
              {/* Step 1: Impact */}
              <div className={`transition-all duration-500 ${simulationStep >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-start gap-4 p-4 bg-red-950/20 border border-red-500/30 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">T+0:00 - Critical Failure Detected</h4>
                    <p className="text-[11px] text-zinc-400">{scenarios[activeScenario].impact}</p>
                  </div>
                </div>
              </div>

              {/* Step 2: Chronos Analysis */}
              <div className={`transition-all duration-500 ${simulationStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-start gap-4 p-4 bg-amber-950/20 border border-amber-500/30 rounded-lg">
                  <Cpu className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">T+0:02 - Chronos AGI Intervention</h4>
                    <p className="text-[11px] text-zinc-400">Analyzing threat vector. Isolating compromised nodes. Initiating Sovereign Protocol Alpha.</p>
                  </div>
                </div>
              </div>

              {/* Step 3: Mitigation */}
              <div className={`transition-all duration-500 ${simulationStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-start gap-4 p-4 bg-cyan-950/20 border border-cyan-500/30 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-cyan-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">T+0:05 - Executing Countermeasures</h4>
                    <p className="text-[11px] text-zinc-400">{scenarios[activeScenario].recovery}</p>
                  </div>
                </div>
              </div>

              {/* Step 4: Recovery */}
              <div className={`transition-all duration-500 ${simulationStep >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-start gap-4 p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">T+0:08 - Sovereign Grid Stabilized</h4>
                    <p className="text-[11px] text-zinc-400">100% of critical municipal and financial services restored. Zero data loss. Autarky maintained.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Footer */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
              <p className="text-[9px] text-zinc-500 font-mono uppercase mb-1">Downtime</p>
              <p className={`text-lg font-black font-mono ${simulationStep >= 4 ? 'text-emerald-400' : 'text-zinc-400'}`}>
                {simulationStep >= 4 ? '< 8.4s' : '--'}
              </p>
            </div>
            <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
              <p className="text-[9px] text-zinc-500 font-mono uppercase mb-1">Data Loss</p>
              <p className={`text-lg font-black font-mono ${simulationStep >= 4 ? 'text-emerald-400' : 'text-zinc-400'}`}>
                {simulationStep >= 4 ? '0.00%' : '--'}
              </p>
            </div>
            <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
              <p className="text-[9px] text-zinc-500 font-mono uppercase mb-1">Economic Impact</p>
              <p className={`text-lg font-black font-mono ${simulationStep >= 4 ? 'text-emerald-400' : 'text-zinc-400'}`}>
                {simulationStep >= 4 ? 'Mitigated' : '--'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

function Cpu(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2" />
      <path d="M15 20v2" />
      <path d="M2 15h2" />
      <path d="M2 9h2" />
      <path d="M20 15h2" />
      <path d="M20 9h2" />
      <path d="M9 2v2" />
      <path d="M9 20v2" />
    </svg>
  );
}
