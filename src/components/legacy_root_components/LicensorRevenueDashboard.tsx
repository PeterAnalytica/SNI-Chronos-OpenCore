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
import { 
  Users, 
  TrendingUp, 
  Globe, 
  ShieldCheck, 
  Award, 
  Activity,
  ArrowUpRight,
  DollarSign,
  Map as MapIcon,
  Zap
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const MOCK_REVENUE_DATA = [
  { month: 'Jan', revenue: 45000, auditors: 12 },
  { month: 'Feb', revenue: 52000, auditors: 18 },
  { month: 'Mar', revenue: 68000, auditors: 25 },
  { month: 'Apr', revenue: 85000, auditors: 34 },
  { month: 'May', revenue: 110000, auditors: 42 },
  { month: 'Jun', revenue: 145000, auditors: 56 },
];

const MOCK_GEOMAP_DATA = [
  { region: 'Lagos', reports: 1240, color: '#4285F4' },
  { region: 'Abuja', reports: 850, color: '#EA4335' },
  { region: 'Kano', reports: 620, color: '#FBBC05' },
  { region: 'Port Harcourt', reports: 430, color: '#34A853' },
  { region: 'Ibadan', reports: 310, color: '#8b5cf6' },
];

export const LicensorRevenueDashboard: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-[#050505] text-white overflow-y-auto custom-scrollbar p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Sovereign Licensor Active</span>
            </div>
          </div>
          <h1 className="text-5xl font-black uppercase tracking-tighter leading-none italic">
            Revenue <span className="text-emerald-500">Command</span>
          </h1>
          <p className="text-zinc-500 mt-4 max-w-xl text-sm font-light uppercase tracking-widest">
            Strategic oversight for Peter Bamidele. Monitoring global auditor performance, commission yields, and truth-ledger density.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-end">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Total Sovereign Yield</span>
            <span className="text-2xl font-black font-mono text-emerald-400">₦14,250,000.00</span>
          </div>
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Users className="w-16 h-16" />
          </div>
          <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Licensed Auditors</p>
          <div className="flex items-end gap-3">
            <h4 className="text-4xl font-black font-mono">56</h4>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 mb-1">
              <ArrowUpRight className="w-3 h-3" /> +14%
            </span>
          </div>
          <p className="text-[9px] text-zinc-600 mt-4 uppercase font-bold tracking-widest">Verified SII Graduates</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <DollarSign className="w-16 h-16" />
          </div>
          <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Total Commissions</p>
          <div className="flex items-end gap-3">
            <h4 className="text-4xl font-black font-mono">₦1.42M</h4>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 mb-1">
              <ArrowUpRight className="w-3 h-3" /> +22%
            </span>
          </div>
          <p className="text-[9px] text-zinc-600 mt-4 uppercase font-bold tracking-widest">10% Sovereign Recovery Fee</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Globe className="w-16 h-16" />
          </div>
          <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Truth Reports</p>
          <div className="flex items-end gap-3">
            <h4 className="text-4xl font-black font-mono">3,450</h4>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 mb-1">
              <ArrowUpRight className="w-3 h-3" /> +8%
            </span>
          </div>
          <p className="text-[9px] text-zinc-600 mt-4 uppercase font-bold tracking-widest">Anchored to Chronos Ledger</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/50 transition-all"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Zap className="w-16 h-16" />
          </div>
          <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Recovery Velocity</p>
          <div className="flex items-end gap-3">
            <h4 className="text-4xl font-black font-mono">0.8s</h4>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 mb-1">
              <ArrowUpRight className="w-3 h-3" /> -12%
            </span>
          </div>
          <p className="text-[9px] text-zinc-600 mt-4 uppercase font-bold tracking-widest">Mean Time to Detection</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Growth Chart */}
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-[40px] p-10 flex flex-col min-h-[450px]">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-black italic uppercase tracking-tighter">Sovereign Yield Projection</h3>
              <p className="text-zinc-500 text-xs mt-1">Monthly commission growth from licensed auditor network.</p>
            </div>
            <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-full border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest">
              <Activity className="w-4 h-4" /> Live Ledger
            </div>
          </div>
          
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                <XAxis dataKey="month" tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1f2937', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#10b981', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Heatmap (Regional Truth Density) */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-[40px] p-10 flex flex-col">
          <h3 className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Regional Truth Density</h3>
          
          <div className="flex-1 flex flex-col justify-center">
            <div className="h-64 w-full mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_GEOMAP_DATA} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="region" type="category" tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }} width={80} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1f2937', borderRadius: '12px' }}
                  />
                  <Bar dataKey="reports" radius={[0, 4, 4, 0]} barSize={20}>
                    {MOCK_GEOMAP_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Top Node</span>
                  <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Lagos-01</span>
                </div>
                <p className="text-xs font-light text-zinc-300 italic">"Lagos corridor accounting for 42% of total forensic recoveries."</p>
              </div>
              
              <div className="flex items-center gap-2 text-zinc-500">
                <MapIcon className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Expansion Target: Accra / Nairobi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Licensed Auditors */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black italic uppercase tracking-tighter">Recent Certified Auditors</h3>
          <button className="text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:text-emerald-400 transition-colors">View All Partners</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Dr. Chima Okafor', id: 'SII-2026-001', recovery: '₦4.2M', date: '2026-03-15' },
            { name: 'Sarah Mensah', id: 'SII-2026-002', recovery: '₦1.8M', date: '2026-03-17' },
            { name: 'Ibrahim Musa', id: 'SII-2026-003', recovery: '₦2.5M', date: '2026-03-18' },
          ].map((auditor, i) => (
            <div key={i} className="bg-black/40 border border-zinc-800 p-6 rounded-2xl flex items-center gap-4 group hover:border-emerald-500/30 transition-all">
              <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                <Award className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h5 className="text-sm font-black uppercase tracking-tight">{auditor.name}</h5>
                <p className="text-[10px] text-zinc-500 font-mono">{auditor.id}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] text-emerald-400 font-bold">RECOVERY: {auditor.recovery}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LicensorRevenueDashboard;
