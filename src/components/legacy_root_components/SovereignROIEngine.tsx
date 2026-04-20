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
import { Award, TrendingUp, Zap, ShieldCheck, Target, Rocket, Star, CheckCircle2, ArrowUpRight, Building2, Landmark, Briefcase, Wallet, Scale, Coins, Calculator, Percent } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const ROI_DATA = [
  { month: 'JAN', value: 10, roi: 5 },
  { month: 'FEB', value: 25, roi: 15 },
  { month: 'MAR', value: 48, roi: 35 },
  { month: 'APR', value: 72, roi: 65 },
  { month: 'MAY', value: 105, roi: 110 },
  { month: 'JUN', value: 158, roi: 180 },
];

export const SovereignROIEngine = () => {
  const [investment, setInvestment] = useState(1000000);

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* ROI Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Award className="w-12 h-12 text-amber-500" />
            Value Engine <span className="text-zinc-600">/ Most Valuable</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            The Most Valuable & ROI-Driven Engine in the Industry
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Avg. ROI Alpha</p>
            <p className="text-2xl font-black text-emerald-500 uppercase tracking-widest">12.4x Alpha</p>
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <TrendingUp className="w-8 h-8 text-amber-500 animate-bounce-slow" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* ROI Calculator */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] space-y-8">
            <div className="flex items-center gap-4 mb-4">
              <Calculator className="w-6 h-6 text-amber-500" />
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">ROI Calculator</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Investment (₦)</label>
                <input
                  type="range"
                  min="100000"
                  max="10000000"
                  step="100000"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-900 rounded-full appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-white font-mono">₦{(investment / 1000000).toFixed(1)}M</span>
                  <span className="text-[10px] text-zinc-600 font-mono">Max ₦10M</span>
                </div>
              </div>

              <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Projected ROI (12m)</span>
                  <span className="text-lg font-black text-emerald-500 font-mono">12.4x</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Projected Value</span>
                  <span className="text-lg font-black text-white font-mono">₦{(investment * 12.4 / 1000000).toFixed(1)}M</span>
                </div>
                <div className="w-full h-px bg-zinc-800" />
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Leakage Recovery</span>
                  <span className="text-lg font-black text-cyan-500 font-mono">₦{(investment * 0.15 / 1000000).toFixed(1)}M</span>
                </div>
              </div>

              <button className="w-full py-5 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20">
                Generate Full Value Report
              </button>
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-[40px] flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center border border-zinc-700">
              <Percent className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">Success Fee</p>
              <p className="text-2xl font-black text-white uppercase tracking-tighter">4.5% Alpha</p>
              <p className="text-[9px] text-emerald-500 font-mono uppercase tracking-widest">Performance Based</p>
            </div>
          </div>
        </div>

        {/* Value Growth Chart */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[56px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <TrendingUp className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Value & ROI Growth (₦ Billions)</h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Tracking the most valuable sovereign assets</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-amber-500 font-mono">+1,240%</p>
                  <p className="text-[10px] text-zinc-600 uppercase font-mono tracking-widest">Value Growth vs. 2025</p>
                </div>
              </div>

              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ROI_DATA}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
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
                      dataKey="roi" 
                      stroke="#f59e0b" 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorValue)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Asset Value', val: '₦1.24T', icon: Landmark, color: 'text-amber-500' },
              { label: 'ROI Multiplier', val: '12.4x', icon: Zap, color: 'text-emerald-500' },
              { label: 'Trust Equity', val: '99.9%', icon: ShieldCheck, color: 'text-cyan-500' },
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
      </div>
    </div>
  );
};
