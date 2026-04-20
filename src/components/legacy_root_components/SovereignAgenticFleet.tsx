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
import { Cpu, Shield, Zap, Users, Coins, Gavel, Briefcase, HeartPulse, Search, Target, TrendingUp, CheckCircle2, AlertTriangle, Lock, Eye, Scale } from 'lucide-react';

const AGENTS = [
  { id: 'CHRONOS_AUDIT', name: 'Chronos Forensic Auditor', icon: Search, status: 'ACTIVE', focus: 'Leak Detection & CAMA Compliance', efficiency: 99.8, ethical_score: 100 },
  { id: 'TAX_SENTINEL', name: 'Tax Compliance Sentinel', icon: Gavel, status: 'ACTIVE', focus: 'FIRS, P.A.Y.E & VAT Provisioning', efficiency: 100, ethical_score: 100 },
  { id: 'PAYROLL_OPTIMIZER', name: 'Payroll Talent Optimizer', icon: Coins, status: 'ACTIVE', focus: 'NHF, Pension & NSITF Automation', efficiency: 99.5, ethical_score: 100 },
  { id: 'CRM_CATALYST', name: 'CRM Revenue Catalyst', icon: Target, status: 'ACTIVE', focus: 'RC Verification & Lead Scoring', efficiency: 94.2, ethical_score: 100 },
  { id: 'LEGAL_SHIELD', name: 'Legal Compliance Shield', icon: Shield, status: 'ACTIVE', focus: 'NDPA 2026 & Contract Audits', efficiency: 98.9, ethical_score: 100 },
  { id: 'BDM_ACCELERATOR', name: 'BDM Market Accelerator', icon: TrendingUp, status: 'ACTIVE', focus: 'AfCFTA Bridge & Market Penetration', efficiency: 91.5, ethical_score: 100 },
  { id: 'HR_WELLBEING', name: 'HR Wellbeing Agent', icon: HeartPulse, status: 'ACTIVE', focus: 'Productivity Gaps & Employee Health', efficiency: 88.4, ethical_score: 100 },
];

export const SovereignAgenticFleet = () => {
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Fleet Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Cpu className="w-12 h-12 text-cyan-500" />
            Agentic Fleet <span className="text-zinc-600">/ Sovereign Intelligence</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Unbeatable, Unassailable, Unhackable & Ethical AI Workforce
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800">
          <div className="flex -space-x-3">
            {AGENTS.map((a) => (
              <div key={a.id} className="w-10 h-10 rounded-full bg-zinc-800 border-2 border-zinc-950 flex items-center justify-center text-cyan-500">
                <a.icon className="w-5 h-5" />
              </div>
            ))}
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <div>
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Fleet Status</p>
            <p className="text-xs font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
              <CheckCircle2 className="w-3 h-3" /> All Systems Alpha
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Agent Grid */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Active Deployments</h3>
          {AGENTS.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelectedAgent(agent)}
              className={`w-full text-left p-6 rounded-[32px] border transition-all flex items-center justify-between group ${
                selectedAgent.id === agent.id 
                  ? 'bg-cyan-500 border-cyan-400 text-black shadow-lg shadow-cyan-500/20' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  selectedAgent.id === agent.id ? 'bg-black/10' : 'bg-zinc-900 group-hover:bg-zinc-800'
                }`}>
                  <agent.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight">{agent.name}</p>
                  <p className={`text-[10px] uppercase tracking-widest font-mono ${
                    selectedAgent.id === agent.id ? 'text-black/60' : 'text-zinc-600'
                  }`}>{agent.status}</p>
                </div>
              </div>
              <div className={`w-2 h-2 rounded-full ${agent.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            </button>
          ))}
        </div>

        {/* Agent Deep Dive */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAgent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-zinc-950 border border-zinc-800 p-12 rounded-[56px] relative overflow-hidden h-full"
            >
              <div className="absolute top-0 right-0 p-12 opacity-5">
                <selectedAgent.icon className="w-64 h-64 text-white" />
              </div>
              
              <div className="relative z-10 space-y-10">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">{selectedAgent.name}</h3>
                    <p className="text-cyan-500 font-mono text-sm uppercase tracking-widest">{selectedAgent.focus}</p>
                  </div>
                  <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-3xl text-center min-w-[120px]">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Ethical Score</p>
                    <p className="text-2xl font-black text-emerald-500 font-mono">{selectedAgent.ethical_score}%</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Efficiency Rating</p>
                    <p className="text-3xl font-black text-white font-mono">{selectedAgent.efficiency}%</p>
                  </div>
                  <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Security Protocol</p>
                    <p className="text-xl font-black text-cyan-500 uppercase tracking-tighter flex items-center gap-2">
                      <Lock className="w-5 h-5" /> PQC-ACTIVE
                    </p>
                  </div>
                  <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Audit Status</p>
                    <p className="text-xl font-black text-emerald-500 uppercase tracking-tighter flex items-center gap-2">
                      <Eye className="w-5 h-5" /> VERIFIED
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-black text-zinc-600 uppercase tracking-[0.3em]">Real-Time Agentic Logic</h4>
                  <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[40px] font-mono text-sm text-zinc-400 leading-relaxed">
                    <p className="mb-4 text-cyan-500 font-bold"># Sovereign_Intelligence_Protocol_v2.5</p>
                    <p>Executing <span className="text-white">"{selectedAgent.id}"</span> with Human-in-the-Loop (HITL) verification...</p>
                    <p className="mt-2">Scanning for <span className="text-emerald-500">₦0.12 variances</span> and <span className="text-emerald-500">NDPA compliance gaps</span>...</p>
                    <p className="mt-2">Status: <span className="text-emerald-500">OPTIMAL</span>. No ethical drift detected.</p>
                    <p className="mt-4 text-zinc-600">// All actions are hashed via ML-DSA-65 for unassailable integrity.</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6">
                  <button className="px-8 py-4 bg-cyan-500 text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20">
                    Request Deep Audit
                  </button>
                  <button className="px-8 py-4 bg-zinc-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs border border-zinc-800 hover:bg-zinc-800 transition-all">
                    View Thought Trace
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Unbeatable Infrastructure Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Unhackable PQC', desc: 'Post-Quantum Cryptography (ML-DSA-65) securing every byte of data.', icon: Lock, color: 'text-purple-500' },
          { title: 'Ethical Sentinel', desc: 'Real-time monitoring for bias, drift, and regulatory compliance.', icon: Scale, color: 'text-emerald-500' },
          { title: 'Human-in-the-Loop', desc: 'Sovereign Admin approval required for all high-stakes actions.', icon: Users, color: 'text-cyan-500' },
        ].map((feat, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] group hover:border-cyan-500/30 transition-all">
            <div className={`w-16 h-16 bg-zinc-900 rounded-3xl flex items-center justify-center mb-8 ${feat.color}`}>
              <feat.icon className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-4">{feat.title}</h4>
            <p className="text-sm text-zinc-500 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
