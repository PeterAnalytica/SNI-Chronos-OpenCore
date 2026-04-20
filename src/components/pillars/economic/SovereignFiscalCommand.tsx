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
import { 
  BarChart3, 
  TrendingUp, 
  Wallet, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  Zap,
  PieChart,
  Activity,
  Target
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const MOCK_CASHFLOW_DATA = [
  { month: 'Jan', inflow: 45000, outflow: 32000, forecast: 46000 },
  { month: 'Feb', inflow: 52000, outflow: 35000, forecast: 50000 },
  { month: 'Mar', inflow: 48000, outflow: 38000, forecast: 52000 },
  { month: 'Apr', inflow: 61000, outflow: 42000, forecast: 58000 },
  { month: 'May', inflow: 55000, outflow: 40000, forecast: 62000 },
  { month: 'Jun', inflow: 67000, outflow: 45000, forecast: 65000 },
];

const WORKING_CAPITAL_METRICS = [
  { label: 'Current Ratio', value: '2.4', status: 'Optimal', color: 'text-emerald-400' },
  { label: 'Quick Ratio', value: '1.8', status: 'Secure', color: 'text-blue-400' },
  { label: 'Cash Runway', value: '8.5 Months', status: 'Strong', color: 'text-emerald-400' },
  { label: 'DSO (Receivables)', value: '32 Days', status: 'Improving', color: 'text-blue-400' },
];

export const SovereignFiscalCommand: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'CASHFLOW' | 'BUDGET' | 'FORECAST'>('CASHFLOW');

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-900/30 border border-emerald-500/30 rounded-xl">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Fiscal Command
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Cashflow & Working Capital Engine // RC: 9394642 | TIN: 2622724867295
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {['CASHFLOW', 'BUDGET', 'FORECAST'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border ${
                activeTab === tab 
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/20' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {WORKING_CAPITAL_METRICS.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-4 border border-zinc-800 bg-zinc-900/50"
          >
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{metric.label}</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-black text-white font-mono">{metric.value}</p>
              <span className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded border ${metric.color.replace('text', 'border')}/30 ${metric.color.replace('text', 'bg')}/10 ${metric.color}`}>
                {metric.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 glass-card border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/30">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              {activeTab} Performance Matrix
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Inflow</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Outflow</span>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CASHFLOW_DATA}>
                <defs>
                  <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  stroke="#52525b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#71717a' }}
                />
                <YAxis 
                  stroke="#52525b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `$${value/1000}k`}
                  tick={{ fill: '#71717a' }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '10px', textTransform: 'uppercase' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="inflow" 
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorInflow)" 
                  strokeWidth={3}
                />
                <Area 
                  type="monotone" 
                  dataKey="outflow" 
                  stroke="#3b82f6" 
                  fillOpacity={1} 
                  fill="url(#colorOutflow)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar: Tactical Insights */}
        <div className="lg:col-span-1 space-y-6 flex flex-col">
          <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/30">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              Fiscal Strike Points
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-emerald-900/10 border border-emerald-500/20 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">MainOne SME-in-a-Box VAS</span>
                  <Zap className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Chronos detected <span className="text-white font-bold">$12,450</span> in bank overcharges. Reinvesting this into scaling our VAS offering across MainOne's ecosystem.
                </p>
                <button className="mt-3 w-full bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest py-2 rounded transition-all">
                  Execute VAS Reinvestment
                </button>
              </div>

              <div className="p-4 bg-blue-900/10 border border-blue-500/20 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Lafarge / MNO ETR 15% Audit</span>
                  <ShieldCheck className="w-3 h-3 text-blue-400" />
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Initiating NTA 2026 compliance audit. Projected corporate leakage recovery: <span className="text-white font-bold">$450,000</span>. Local Gemma 4 inference optimized for low-latency ingestion.
                </p>
                <button className="mt-3 w-full bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest py-2 rounded transition-all">
                  Trigger Corporate Strike
                </button>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border border-zinc-800 flex-1">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Sovereign Forecast
            </h3>
            
            <div className="space-y-6">
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-[10px] font-semibold inline-block py-1 px-2 uppercase rounded-full text-emerald-400 bg-emerald-900/20">
                      Revenue Growth Target
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold inline-block text-emerald-400">
                      75%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-zinc-800">
                  <div style={{ width: "75%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500 uppercase">Projected Inflow (Q3)</span>
                  <span className="text-white font-bold">$185,000</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500 uppercase">Burn Rate (Adjusted)</span>
                  <span className="text-white font-bold">$42,000/mo</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500 uppercase">Net Position (EOD)</span>
                  <span className="text-emerald-400 font-bold">+$245,000</span>
                </div>
              </div>

              <button className="w-full border border-zinc-800 hover:border-emerald-500/50 text-zinc-400 hover:text-emerald-400 text-[10px] font-black uppercase tracking-widest py-3 rounded transition-all flex items-center justify-center gap-2">
                <Calendar className="w-3 h-3" />
                Generate 12-Month Roadmap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
