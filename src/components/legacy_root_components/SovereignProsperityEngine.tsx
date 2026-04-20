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
import { TrendingUp, Landmark, HeartPulse, Users, Coins, Globe, Zap, Shield, Target, Rocket, Star, CheckCircle2, ArrowUpRight, Building2, GraduationCap } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from 'recharts';

const NIGERIA_PROSPERITY_DATA = [
  { month: 'JAN', revenue_recovered: 1.2, compliance_score: 85, jobs_created: 45 },
  { month: 'FEB', revenue_recovered: 2.5, compliance_score: 88, jobs_created: 120 },
  { month: 'MAR', revenue_recovered: 4.8, compliance_score: 92, jobs_created: 280 },
  { month: 'APR', revenue_recovered: 7.2, compliance_score: 95, jobs_created: 450 },
  { month: 'MAY', revenue_recovered: 10.5, compliance_score: 98, jobs_created: 680 },
  { month: 'JUN', revenue_recovered: 15.8, compliance_score: 100, jobs_created: 1200 },
];

const GLOBAL_IMPACT_DATA = [
  { region: 'Nigeria', impact: 95, color: '#10b981' },
  { region: 'West Africa', impact: 78, color: '#06b6d4' },
  { region: 'East Africa', impact: 45, color: '#8b5cf6' },
  { region: 'Global South', impact: 32, color: '#f59e0b' },
];

export const SovereignProsperityEngine = () => {
  const [activeMetric, setActiveMetric] = useState('REVENUE');

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Prosperity Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <TrendingUp className="w-12 h-12 text-emerald-500" />
            Prosperity Engine <span className="text-zinc-600">/ Nigeria & Global</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Tracking National Growth, Well-being & Economic Sovereignty
          </p>
        </div>
        <div className="flex gap-2 bg-zinc-900/50 p-2 rounded-2xl border border-zinc-800">
          {['REVENUE', 'COMPLIANCE', 'JOBS', 'IMPACT'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveMetric(tab)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeMetric === tab ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'text-zinc-500 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Chart Area */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[56px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Landmark className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">
                    {activeMetric === 'REVENUE' ? 'Revenue Recovery (₦ Billions)' : 
                     activeMetric === 'COMPLIANCE' ? 'National Compliance Score' : 
                     activeMetric === 'JOBS' ? 'Sovereign Job Creation' : 'Global Impact Index'}
                  </h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Real-time contribution to Nigeria's GDP</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-emerald-500 font-mono">+1,240%</p>
                  <p className="text-[10px] text-zinc-600 uppercase font-mono tracking-widest">Growth vs. Q1 2025</p>
                </div>
              </div>

              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={NIGERIA_PROSPERITY_DATA}>
                    <defs>
                      <linearGradient id="colorImpact" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                    <XAxis 
                      dataKey="month" 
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
                    <Area 
                      type="monotone" 
                      dataKey={activeMetric === 'REVENUE' ? 'revenue_recovered' : 
                               activeMetric === 'COMPLIANCE' ? 'compliance_score' : 'jobs_created'} 
                      stroke="#10b981" 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorImpact)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Impact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] group hover:border-emerald-500/30 transition-all">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                <Building2 className="w-4 h-4" /> SME Growth Engine
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-white uppercase">SMEs Onboarded</span>
                  <span className="text-xl font-black text-emerald-500 font-mono">12,450</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-emerald-500" />
                </div>
              </div>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] group hover:border-emerald-500/30 transition-all">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> SII Skill Attribution
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-white uppercase">Certified Auditors</span>
                  <span className="text-xl font-black text-cyan-500 font-mono">2,840</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '72%' }} className="h-full bg-cyan-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Global Contribution */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Global Contribution Index</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GLOBAL_IMPACT_DATA} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="region" 
                    type="category" 
                    stroke="#71717a" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    width={80}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'monospace' }}
                  />
                  <Bar dataKey="impact" radius={[0, 10, 10, 0]} barSize={20}>
                    {GLOBAL_IMPACT_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 pt-8 border-t border-zinc-800">
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-4">Top Contribution Pillars</p>
              <div className="space-y-3">
                {['Financial Integrity', 'Regulatory Sovereignty', 'Agentic Workforce', 'Ethical AI Standards'].map((p) => (
                  <div key={p} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-bold text-zinc-300 uppercase">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 group-hover:w-full transition-all duration-700 opacity-10" />
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">The Prosperity Mandate</h4>
            <p className="text-lg font-black text-white uppercase tracking-tighter leading-tight mb-6">
              "We don't just build tech; we build nations. SIL Ltd is the engine of prosperity for the new African Alpha."
            </p>
            <div className="flex items-center gap-3 text-emerald-500">
              <Rocket className="w-5 h-5 fill-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: National Growth Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
