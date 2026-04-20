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
import { motion } from 'framer-motion';
import { Target, TrendingUp, Users, DollarSign, BarChart3, Zap, ShieldAlert, Globe, Rocket, PieChart, Layers } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from 'recharts';

const MOCK_MARKET_DATA = [
  { month: 'Jan', share: 12, competitors: 45 },
  { month: 'Feb', share: 18, competitors: 42 },
  { month: 'Mar', share: 25, competitors: 38 },
  { month: 'Apr', share: 32, competitors: 35 },
  { month: 'May', share: 45, competitors: 28 },
  { month: 'Jun', share: 58, competitors: 22 },
];

const COMPETITIVE_ADVANTAGE = [
  { label: 'DPI Integration', value: 98, color: '#10b981' },
  { label: 'PQC Security', value: 95, color: '#06b6d4' },
  { label: 'AfCFTA Reach', value: 88, color: '#f59e0b' },
  { label: 'AI Automation', value: 92, color: '#8b5cf6' },
];

export const MarketOverlord = () => {
  const [dominanceLevel, setDominanceLevel] = useState(58);
  const [activeStrategy, setActiveStrategy] = useState('PENETRATION');

  return (
    <div className="space-y-8 font-sans">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Target className="w-10 h-10 text-red-500" />
            Market Overlord <span className="text-zinc-600">/ Dominance Engine</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
            Ruthless Market Penetration & Strategic Supremacy
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Market Share</p>
            <p className="text-2xl font-black text-emerald-500 font-mono">{dominanceLevel}%</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Metrics & Strategy */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp className="w-24 h-24 text-white" />
            </div>
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Strategic Priorities</h3>
            <div className="space-y-4">
              {[
                { id: 'PENETRATION', label: 'Market Penetration', icon: Rocket, color: 'text-cyan-400' },
                { id: 'PRICING', label: 'Ruthless Pricing', icon: DollarSign, color: 'text-emerald-400' },
                { id: 'EXPANSION', label: 'Continental Expansion', icon: Globe, color: 'text-amber-400' },
                { id: 'PRODUCT', label: 'Product Overlord', icon: Layers, color: 'text-purple-400' },
              ].map((strat) => (
                <button
                  key={strat.id}
                  onClick={() => setActiveStrategy(strat.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    activeStrategy === strat.id 
                    ? 'bg-zinc-900 border-zinc-700 shadow-lg' 
                    : 'bg-transparent border-transparent hover:bg-zinc-900/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <strat.icon className={`w-5 h-5 ${strat.color}`} />
                    <span className={`text-xs font-bold uppercase tracking-widest ${activeStrategy === strat.id ? 'text-white' : 'text-zinc-500'}`}>
                      {strat.label}
                    </span>
                  </div>
                  {activeStrategy === strat.id && <Zap className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Competitive Advantage</h3>
            <div className="space-y-6">
              {COMPETITIVE_ADVANTAGE.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest">{item.label}</span>
                    <span className="text-xs font-black text-white font-mono">{item.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visualizations */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Market Share Growth vs. Competitor Attrition</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">ASI Share</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Competitors</span>
                </div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_MARKET_DATA}>
                  <defs>
                    <linearGradient id="colorShare" x1="0" y1="0" x2="0" y2="1">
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
                    dataKey="share" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorShare)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="competitors" 
                    stroke="#3f3f46" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="transparent" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Market Mix Optimization</h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Product', val: 85 },
                    { name: 'Price', val: 95 },
                    { name: 'Place', val: 78 },
                    { name: 'Promo', val: 92 },
                  ]}>
                    <XAxis dataKey="name" hide />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                    />
                    <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                      {COMPETITIVE_ADVANTAGE.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-4">
                {['PROD', 'PRIC', 'PLAC', 'PROM'].map((l, i) => (
                  <span key={l} className="text-[8px] text-center text-zinc-600 font-mono uppercase">{l}</span>
                ))}
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20">
                    <ShieldAlert className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono">Market Threat Level</p>
                    <p className="text-lg font-black text-white uppercase">Critical / Under Control</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                    <Users className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono">Customer Base</p>
                    <p className="text-lg font-black text-white uppercase">12.4M Active Nodes</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-zinc-800">
                  <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
                    Execute Market Takeover <Zap className="w-4 h-4 fill-black" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
