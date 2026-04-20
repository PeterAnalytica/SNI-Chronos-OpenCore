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
import { Rocket, Shield, Zap, Globe, Target, TrendingUp, Users, Cpu, Star, Layers, ArrowRight, CheckCircle2, Timer, Landmark, Coins, Network } from 'lucide-react';

const PHASES = [
  {
    id: 1,
    title: 'Phase 1: The African Leapfrog',
    timeline: '2026 - 2030',
    focus: 'DPI & TechReg Dominance',
    description: 'Bypassing legacy Western infrastructure by deploying the world\'s most advanced Sovereign DPI across West Africa. Establishing the "Lagos-01" Alpha Node as the continent\'s digital heart.',
    milestones: [
      'Displace 80% of legacy ERP systems in Nigeria',
      'Onboard 10M+ SMEs to the Sovereign OS',
      'Achieve 100% NDPA & CAMA automated compliance',
      'Establish the AfCFTA Digital Trade Bridge'
    ],
    status: '90% COMPLETE / TRANSITIONING',
    color: 'emerald'
  },
  {
    id: 2,
    title: 'Phase 2: The Emerging Economy Overlord',
    timeline: '2030 - 2045',
    focus: 'Web3 & Agentic Governance',
    description: 'Establishing Africa as the global hub for decentralized finance and AI-driven governance. Launching the "Sovereign Web3" protocol for cross-border value exchange without intermediary friction.',
    milestones: [
      'Launch the Sovereign Africa Stablecoin (SAS)',
      'Deploy Agentic AI Governors for 15+ Nations',
      'Establish the Pan-African Decentralized Exchange',
      'Achieve 60% Global Market Share in TechReg'
    ],
    status: 'UPCOMING / STAGING',
    color: 'cyan'
  },
  {
    id: 3,
    title: 'Phase 3: Global Alpha Status',
    timeline: '2045 - 2126',
    focus: 'North Star Global Leadership',
    description: 'Exporting the African Sovereign OS to the rest of the world. Africa becomes the "North Star" of the committee of nations, leading global innovation in post-quantum security and agentic economies.',
    milestones: [
      'Africa becomes the #1 Tech Exporter globally',
      'Sovereign OS adopted by G20 nations',
      'Post-Scarcity Economic Models fully operational',
      'Humanity\'s Destiny secured via Agentic AI'
    ],
    status: 'VISIONARY',
    color: 'purple'
  }
];

export const SovereignRoadmap = () => {
  const [activePhase, setActivePhase] = useState(1);

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Roadmap Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Rocket className="w-12 h-12 text-emerald-500" />
            Sovereign <span className="text-zinc-600">/ Phased Roadmap</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Strategic Evolution for Africa's Global Alpha Status
          </p>
        </div>
        <div className="flex gap-4">
          {PHASES.map((phase) => (
            <button
              key={phase.id}
              onClick={() => setActivePhase(phase.id)}
              className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-3 ${
                activePhase === phase.id 
                  ? `bg-${phase.color}-500 text-black shadow-lg shadow-${phase.color}-500/20` 
                  : 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-white'
              }`}
            >
              Phase {phase.id} {activePhase === phase.id && <ArrowRight className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Phase Details */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {PHASES.map((phase) => phase.id === activePhase && (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-10"
              >
                <div className="bg-zinc-950 border border-zinc-800 p-12 rounded-[56px] relative overflow-hidden">
                  <div className={`absolute top-0 right-0 p-12 opacity-5 text-${phase.color}-500`}>
                    <Layers className="w-64 h-64" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-${phase.color}-500/10 text-${phase.color}-500 border border-${phase.color}-500/20`}>
                        {phase.status}
                      </span>
                      <span className="text-sm font-mono text-zinc-500">{phase.timeline}</span>
                    </div>
                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">
                      {phase.title}
                    </h3>
                    <p className="text-xl font-bold text-zinc-400 uppercase tracking-tight mb-8">
                      Focus: <span className={`text-${phase.color}-500`}>{phase.focus}</span>
                    </p>
                    <p className="text-lg text-zinc-500 leading-relaxed font-serif italic mb-10">
                      "{phase.description}"
                    </p>
                    
                    <div className="space-y-4">
                      <h4 className="text-xs font-black text-zinc-600 uppercase tracking-[0.3em] mb-6">Strategic Milestones</h4>
                      {phase.milestones.map((milestone, i) => (
                        <div key={i} className="flex items-center gap-4 p-5 bg-zinc-900/30 border border-zinc-800 rounded-3xl group hover:border-emerald-500/30 transition-all">
                          <CheckCircle2 className={`w-6 h-6 text-${phase.color}-500`} />
                          <span className="text-sm font-bold text-zinc-300 uppercase tracking-wide">{milestone}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Right: Global Leadership Metrics */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Africa Global Alpha Index</h3>
            <div className="space-y-8">
              {[
                { label: 'Tech Innovation', val: 92, icon: Cpu, color: 'text-emerald-500' },
                { label: 'Web3 Adoption', val: 95, icon: Coins, color: 'text-cyan-500' },
                { label: 'Economic Sovereignty', val: 88, icon: Landmark, color: 'text-amber-500' },
                { label: 'Global Influence', val: 85, icon: Globe, color: 'text-purple-500' },
              ].map((metric) => (
                <div key={metric.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-zinc-800 ${metric.color}`}>
                      <metric.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">{metric.label}</p>
                      <p className="text-lg font-black text-white uppercase tracking-tighter">Alpha Tier</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-white font-mono">{metric.val}%</p>
                    <p className="text-[9px] text-emerald-500 font-mono uppercase tracking-widest">Leading</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Star className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">The Leapfrog Mandate</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "Africa will not follow the path of the West. We will leapfrog their legacy failures using Agentic AI and Sovereign DPI to become the world's North Star."
            </p>
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: National Fortress Transition Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
