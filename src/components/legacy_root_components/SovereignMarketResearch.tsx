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
import { Search, Globe, Zap, Shield, Target, TrendingUp, Users, Cpu, Star, BookOpen, Lightbulb, History, Microscope, Compass, Rocket } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const GLOBAL_DPI_STATE = [
  { subject: 'Sovereignty', A: 20, B: 98, fullMark: 100 },
  { subject: 'Interoperability', A: 45, B: 92, fullMark: 100 },
  { subject: 'Security (PQC)', A: 10, B: 95, fullMark: 100 },
  { subject: 'Agentic Logic', A: 5, B: 99, fullMark: 100 },
  { subject: 'Human Centricity', A: 30, B: 96, fullMark: 100 },
  { subject: 'Scalability', A: 60, B: 94, fullMark: 100 },
];

const HUNDRED_YEAR_PROJECTION = [
  { year: '2026', impact: 10, innovation: 20 },
  { year: '2035', impact: 35, innovation: 45 },
  { year: '2050', impact: 65, innovation: 75 },
  { year: '2075', impact: 85, innovation: 90 },
  { year: '2100', impact: 100, innovation: 100 },
  { year: '2126', impact: 120, innovation: 110 },
];

export const SovereignMarketResearch = () => {
  const [activeTab, setActiveTab] = useState('RESEARCH');

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Deep R&D Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Microscope className="w-12 h-12 text-cyan-500" />
            Deep R&D <span className="text-zinc-600">/ 100-Year Mandate</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Holistic Global Analysis & The Future of Agentic Humanity
          </p>
        </div>
        <div className="flex gap-2 bg-zinc-900/50 p-2 rounded-2xl border border-zinc-800">
          {['RESEARCH', 'PAIN_POINTS', 'MISSION', '100_YEARS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-zinc-500 hover:text-white'
              }`}
            >
              {tab.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'RESEARCH' && (
          <motion.div 
            key="research"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[40px] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5">
                  <Globe className="w-48 h-48 text-white" />
                </div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                  <Globe className="w-6 h-6 text-cyan-500" /> Global DPI & TechReg State
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-serif italic">
                  "Current global infrastructure is reactive, siloed, and vulnerable. SIL Ltd's mission is to bridge the gap between passive data and active sovereignty."
                </p>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={GLOBAL_DPI_STATE}>
                      <PolarGrid stroke="#27272a" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 10, fontWeight: 'bold' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="Legacy Systems"
                        dataKey="A"
                        stroke="#3f3f46"
                        fill="#3f3f46"
                        fillOpacity={0.3}
                      />
                      <Radar
                        name="SIL Sovereign OS"
                        dataKey="B"
                        stroke="#06b6d4"
                        fill="#06b6d4"
                        fillOpacity={0.5}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                        itemStyle={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'monospace' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-8 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-zinc-700" />
                    <span className="text-[10px] text-zinc-500 uppercase font-mono">Legacy (Global)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-cyan-500" />
                    <span className="text-[10px] text-zinc-500 uppercase font-mono">SIL Sovereign</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px]">
                <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Market Readiness Index</h3>
                <div className="space-y-6">
                  {[
                    { label: 'DPI Penetration', val: 95, color: 'bg-cyan-500' },
                    { label: 'TechReg Compliance', val: 100, color: 'bg-emerald-500' },
                    { label: 'ERP Disruption', val: 88, color: 'bg-amber-500' },
                    { label: 'Agentic Readiness', val: 99, color: 'bg-purple-500' },
                  ].map((m) => (
                    <div key={m.label}>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest">{m.label}</span>
                        <span className="text-xs font-black text-white font-mono">{m.val}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${m.val}%` }}
                          className={`h-full rounded-full ${m.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 group-hover:w-full transition-all duration-700 opacity-10" />
                <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">The Missing Link</h3>
                <p className="text-lg font-black text-white uppercase tracking-tighter leading-tight">
                  "The inability of current systems to act autonomously in the best interest of the sovereign individual."
                </p>
                <div className="mt-6 flex items-center gap-3 text-cyan-500">
                  <Zap className="w-5 h-5 fill-cyan-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest">SIL Ltd Solution: Agentic Sovereignty</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'PAIN_POINTS' && (
          <motion.div 
            key="pain_points"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { 
                title: 'Data Graveyards', 
                desc: 'Legacy ERPs store data but do not act. They are passive observers of failure.', 
                icon: Shield, 
                solution: 'Agentic ERP: Self-Healing & Predictive' 
              },
              { 
                title: 'Reactive TechReg', 
                desc: 'Regulation happens after the breach. It is slow, manual, and easily bypassed.', 
                icon: Target, 
                solution: 'TechReg Sentinel: Real-Time Enforcement' 
              },
              { 
                title: 'Siloed Identity', 
                desc: 'Your identity is owned by platforms, not you. It is fragmented and insecure.', 
                icon: Users, 
                solution: 'Sovereign ID: PQC-Secure & Portable' 
              },
            ].map((point, i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] hover:border-cyan-500/30 transition-all group">
                <div className="w-16 h-16 bg-zinc-900 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <point.icon className="w-8 h-8 text-cyan-500" />
                </div>
                <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-4">{point.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed mb-8">{point.desc}</p>
                <div className="pt-6 border-t border-zinc-800">
                  <p className="text-[10px] text-cyan-500 font-black uppercase tracking-widest mb-2">SIL Mandate:</p>
                  <p className="text-xs text-zinc-300 font-bold uppercase">{point.solution}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === '100_YEARS' && (
          <motion.div 
            key="100_years"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-10"
          >
            <div className="bg-zinc-950 border border-zinc-800 p-12 rounded-[56px] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5">
                <History className="w-64 h-64 text-white" />
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-8 flex items-center gap-4">
                  <Star className="w-10 h-10 text-yellow-500 fill-yellow-500" />
                  The 100-Year Vision <span className="text-zinc-600">/ 2026 - 2126</span>
                </h3>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={HUNDRED_YEAR_PROJECTION}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                      <XAxis 
                        dataKey="year" 
                        stroke="#3f3f46" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tick={{ fill: '#71717a' }}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                        itemStyle={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'monospace' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="impact" 
                        stroke="#06b6d4" 
                        strokeWidth={4} 
                        dot={{ r: 6, fill: '#06b6d4', strokeWidth: 0 }}
                        activeDot={{ r: 8, strokeWidth: 0 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="innovation" 
                        stroke="#8b5cf6" 
                        strokeWidth={2} 
                        strokeDasharray="5 5"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  <div className="p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Phase 1: Foundation (2026-2035)</p>
                    <p className="text-sm font-bold text-white uppercase">Continental DPI Dominance</p>
                  </div>
                  <div className="p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Phase 2: Integration (2035-2075)</p>
                    <p className="text-sm font-bold text-white uppercase">Global Agentic Governance</p>
                  </div>
                  <div className="p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Phase 3: Evolution (2075-2126)</p>
                    <p className="text-sm font-bold text-white uppercase">Post-Scarcity Sovereign Wealth</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mission Footer */}
      <div className="bg-cyan-600 p-12 rounded-[48px] text-black relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-20 group-hover:rotate-12 transition-transform duration-1000">
          <Rocket className="w-48 h-48" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <h3 className="text-4xl font-black uppercase tracking-tighter mb-6">The SIL Ltd Mandate</h3>
          <p className="text-xl font-bold leading-tight uppercase">
            "To satisfy the destinies of humanity by providing an unbeatable, unique, and sovereign infrastructure that evolves with the era of Agentic AI, ensuring that every individual and nation remains the master of their own digital and economic future for the next century and beyond."
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {['UNPARALLELED', 'UNBEATABLE', 'UNIQUE', 'QUANT ESSENCE', 'TOP-NOTCH'].map(tag => (
              <span key={tag} className="px-4 py-2 bg-black/10 border border-black/20 rounded-full text-[10px] font-black tracking-widest">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
