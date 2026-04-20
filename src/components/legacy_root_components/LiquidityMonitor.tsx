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
import { motion } from 'motion/react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Landmark, TrendingUp, Coins, ShieldCheck, Activity, Zap, Server, CheckCircle2 } from 'lucide-react';

const revenueData = [
  { name: 'Jan', gold: 400, silver: 240, bronze: 100 },
  { name: 'Feb', gold: 450, silver: 280, bronze: 120 },
  { name: 'Mar', gold: 500, silver: 320, bronze: 150 },
  { name: 'Apr', gold: 600, silver: 400, bronze: 200 },
  { name: 'May', gold: 750, silver: 550, bronze: 250 },
  { name: 'Jun', gold: 900, silver: 700, bronze: 350 },
];

const LiquidityMonitor: React.FC = () => {
  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight italic text-white flex items-center gap-3">
            <Landmark className="w-8 h-8 text-[#D4AF37]" />
            Liquidity Monitor
          </h2>
          <p className="text-xs text-zinc-400 font-mono mt-1 uppercase tracking-[0.1em]">Real-time API Costs vs. Revenue & Tiered Access</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">PAT Margin: 82%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5"><ShieldCheck className="w-24 h-24 text-[#D4AF37]" /></div>
          <h3 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-1">RevenueGate: GOLD (Sovereign)</h3>
          <p className="text-2xl font-black text-white mb-4">$500k<span className="text-sm text-zinc-500 font-mono">/yr</span></p>
          <ul className="space-y-2 text-xs font-mono text-zinc-400">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> On-premise Vault</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Chronos Audit (Unlimited)</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 24/7 Maintenance</li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5"><Server className="w-24 h-24 text-zinc-400" /></div>
          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">RevenueGate: SILVER (Enterprise)</h3>
          <p className="text-2xl font-black text-white mb-4">$2k<span className="text-sm text-zinc-500 font-mono">/mo</span></p>
          <ul className="space-y-2 text-xs font-mono text-zinc-400">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Automated TechReg</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Compliance-as-a-Service</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> API Access (Rate Limited)</li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5"><Zap className="w-24 h-24 text-amber-600" /></div>
          <h3 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">RevenueGate: BRONZE (Pro)</h3>
          <p className="text-2xl font-black text-white mb-4">Pay-as-you-go</p>
          <ul className="space-y-2 text-xs font-mono text-zinc-400">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> AI-Legal/Reg Research</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Usage Credits</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Paystack/Flutterwave</li>
          </ul>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col"
        >
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#D4AF37]" /> Revenue vs. API Costs (Gemini 3.1 Pro)
          </h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSilver" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a1a1aa" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a1a1aa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 25, 47, 0.9)', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="gold" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorGold)" />
                <Area type="monotone" dataKey="silver" stroke="#a1a1aa" strokeWidth={2} fillOpacity={1} fill="url(#colorSilver)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="glass-panel p-6 rounded-2xl">
            <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Cost Optimization</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <p className="text-sm font-bold text-white">Context Caching</p>
                  <p className="text-[9px] font-mono text-emerald-400">Gemini 3.1 Pro</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-emerald-500">-80%</p>
                  <p className="text-[9px] font-mono text-zinc-500">Token Cost</p>
                </div>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <p className="text-sm font-bold text-white">Lagos Node 01</p>
                  <p className="text-[9px] font-mono text-[#D4AF37]">Cloud Run</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-white">$450</p>
                  <p className="text-[9px] font-mono text-zinc-500">Monthly CapEx</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-white">Chronos Audit</p>
                  <p className="text-[9px] font-mono text-[#D4AF37]">Per Request</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-white">$0.002</p>
                  <p className="text-[9px] font-mono text-zinc-500">Avg Cost</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#D4AF37]/10 border-[#D4AF37]/30">
            <h4 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-2">Profit After Tax (PAT)</h4>
            <p className="text-3xl font-black text-white mb-1">$1.2M</p>
            <p className="text-xs font-mono text-emerald-400 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +24% vs Last Quarter</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LiquidityMonitor;
