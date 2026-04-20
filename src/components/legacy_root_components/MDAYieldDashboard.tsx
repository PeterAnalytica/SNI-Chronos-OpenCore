/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Shield, TrendingUp, AlertCircle, CheckCircle2, Building2 } from 'lucide-react';

const mdaData = [
  { name: 'FIRS', leakage: 450000000, prevented: 1200000000, efficiency: 88 },
  { name: 'Customs', leakage: 320000000, prevented: 850000000, efficiency: 92 },
  { name: 'NPA', leakage: 150000000, prevented: 400000000, efficiency: 85 },
  { name: 'NNPC', leakage: 800000000, prevented: 2500000000, efficiency: 94 },
  { name: 'JAMB', leakage: 50000000, prevented: 180000000, efficiency: 97 },
];

const pieData = [
  { name: 'Recovered', value: 5130000000, color: '#10b981' },
  { name: 'Residual Leakage', value: 1770000000, color: '#ef4444' },
];

export const MDAYieldDashboard = () => {
  return (
    <div className="space-y-8 p-8 bg-black min-h-screen font-sans">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Building2 className="w-12 h-12 text-emerald-500" />
            MDA Yield <span className="text-zinc-600">/ Leakage Prevention Dashboard</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-[0.3em]">
            Real-Time Monitoring of Sovereign Revenue Integrity
          </p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl">
            <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mb-1">Total Prevented</p>
            <p className="text-2xl font-black text-white font-mono">₦5.13T</p>
          </div>
          <div className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-center">
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">System Efficiency</p>
            <p className="text-2xl font-black text-cyan-400 font-mono">91.2%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <TrendingUp className="w-32 h-32 text-white" />
          </div>
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <BarChart className="w-4 h-4" /> Revenue Recovery by MDA (Billion NGN)
          </h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mdaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#71717a" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#71717a', fontWeight: 900 }}
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `₦${value/100}B`}
                  tick={{ fill: '#71717a', fontWeight: 900 }}
                />
                <Tooltip 
                  cursor={{ fill: '#18181b' }}
                  contentStyle={{ 
                    backgroundColor: '#09090b', 
                    border: '1px solid #27272a',
                    borderRadius: '16px',
                    fontSize: '12px',
                    fontFamily: 'monospace'
                  }}
                />
                <Bar dataKey="prevented" radius={[4, 4, 0, 0]}>
                  {mdaData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#10b981' : '#06b6d4'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution */}
        <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] flex flex-col items-center justify-center">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-8 text-center">
            Total Revenue Integrity Ratio
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4 w-full">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{item.name}</span>
                </div>
                <span className="text-sm font-black text-white font-mono">₦{(item.value / 1000).toFixed(2)}T</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MDA Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {mdaData.map((mda) => (
          <div key={mda.name} className="bg-zinc-950 border border-zinc-800 p-6 rounded-3xl group hover:border-emerald-500/50 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-black text-white uppercase tracking-tighter">{mda.name}</h4>
              <div className={`w-2 h-2 rounded-full animate-pulse ${mda.efficiency > 90 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Efficiency</p>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${mda.efficiency}%` }}
                    className={`h-full ${mda.efficiency > 90 ? 'bg-emerald-500' : 'bg-cyan-500'}`}
                  />
                </div>
                <p className="text-[10px] font-black text-white mt-1">{mda.efficiency}%</p>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[8px] text-zinc-500 uppercase font-mono">Recovered</p>
                  <p className="text-sm font-black text-emerald-500">₦{(mda.prevented / 100).toFixed(1)}B</p>
                </div>
                <Shield className="w-4 h-4 text-zinc-800 group-hover:text-emerald-500/30 transition-colors" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alerts & Intelligence */}
      <div className="bg-emerald-950/20 border border-emerald-500/30 p-8 rounded-[40px] relative overflow-hidden">
        <div className="flex items-start gap-6">
          <div className="p-4 bg-emerald-500/20 rounded-2xl">
            <AlertCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2">SNI Intelligence Insight</h4>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
              "The current leakage prevention delta is trending positively. By anchoring the Customs and NNPC ledgers to the Sovereign Vault, we have identified a ₦1.2T discrepancy in cross-border settlements that is now being recovered in real-time. Recommend immediate deployment of the Zero-Trust MDA Tunnel for all FIRS data nodes."
            </p>
            <div className="mt-6 flex gap-4">
              <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all">
                Authorize Recovery
              </button>
              <button className="px-6 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all">
                View Audit Trail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
