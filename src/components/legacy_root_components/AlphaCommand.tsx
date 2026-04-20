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
import { Shield, Zap, Globe, Rocket, Target, TrendingUp, Users, DollarSign, BarChart3, PieChart, Layers, Star, Map, Flag, Briefcase, Scale, Building2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell, ComposedChart, Line } from 'recharts';

const WEST_AFRICA_NODES = [
  { country: 'Nigeria', status: 'DOMINATED', share: 82, revenue: '₦12.4B' },
  { country: 'Ghana', status: 'PENETRATING', share: 45, revenue: 'GH₵2.1B' },
  { country: 'Senegal', status: 'ONBOARDING', share: 12, revenue: 'CFA 800M' },
  { country: 'Ivory Coast', status: 'STRATEGIC_PLAN', share: 5, revenue: 'CFA 200M' },
];

const INDUSTRY_TAKEOVER = [
  { industry: 'DPI', status: 'ALPHA', progress: 95, color: '#10b981' },
  { industry: 'TechReg', status: 'LEADER', progress: 88, color: '#06b6d4' },
  { industry: 'ERP', status: 'DISRUPTING', progress: 72, color: '#f59e0b' },
  { industry: 'FinTech', status: 'OVERLORD', progress: 91, color: '#8b5cf6' },
];

export const AlphaCommand = () => {
  const [takeoverProgress, setTakeoverProgress] = useState(78);
  const [activeRegion, setActiveRegion] = useState('WEST_AFRICA');

  return (
    <div className="space-y-10 font-sans pb-20">
      {/* Alpha Header: The North Star Branding */}
      <div className="relative p-12 bg-zinc-950 border border-zinc-800 rounded-[48px] overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Star className="w-48 h-48 text-white animate-pulse" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 bg-emerald-500 text-black text-[10px] font-black uppercase tracking-widest rounded-full">
                Alpha Status: Active
              </div>
              <div className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-zinc-700">
                Phase: Continental Domination
              </div>
            </div>
            <h1 className="text-6xl font-black text-white uppercase tracking-tighter leading-none">
              North Star <br /> <span className="text-emerald-500">Alpha Command</span>
            </h1>
            <p className="text-lg text-zinc-400 font-mono mt-6 uppercase tracking-[0.2em] max-w-2xl">
              The Unbeatable DPI, TechReg & ERP Overlord of Africa and Beyond.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Continental Takeover Progress</p>
            <div className="text-7xl font-black text-white font-mono flex items-baseline gap-2">
              {takeoverProgress}<span className="text-2xl text-emerald-500">%</span>
            </div>
            <div className="w-64 h-2 bg-zinc-900 rounded-full overflow-hidden mt-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${takeoverProgress}%` }}
                className="h-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Industry Takeover Suite */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-500" /> Industry Takeover Status
            </h3>
            <div className="space-y-8">
              {INDUSTRY_TAKEOVER.map((item) => (
                <div key={item.industry} className="group cursor-pointer">
                  <div className="flex justify-between items-end mb-3">
                    <div>
                      <span className="text-xs font-black text-white uppercase tracking-widest">{item.industry}</span>
                      <p className="text-[9px] text-zinc-500 uppercase font-mono mt-0.5">{item.status}</p>
                    </div>
                    <span className="text-sm font-black text-white font-mono">{item.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full rounded-full group-hover:brightness-125 transition-all"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 opacity-5">
              <Rocket className="w-40 h-40 text-white" />
            </div>
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Ruthless Execution Engine</h3>
            <div className="space-y-4">
              {[
                { label: 'Giant Displacement Protocol', status: 'EXECUTING', icon: Shield },
                { label: 'Market Storm Deployment', status: 'ACTIVE', icon: Zap },
                { label: 'Alpha Pricing Strategy', status: 'DOMINANT', icon: DollarSign },
                { label: 'DPI Infrastructure Takeover', status: '95% COMPLETE', icon: Globe },
              ].map((action) => (
                <div key={action.label} className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <action.icon className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">{action.label}</span>
                  </div>
                  <span className="text-[9px] font-black text-emerald-500 uppercase font-mono">{action.status}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-5 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-500 transition-all shadow-[0_10px_30px_rgba(16,185,129,0.2)] flex items-center justify-center gap-3">
              Initiate Global Expansion <Globe className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center/Right: West Africa Takeover Map & Metrics */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] relative">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-2">
                  <Map className="w-4 h-4 text-emerald-500" /> West Africa Takeover Map
                </h3>
                <p className="text-[10px] text-zinc-600 uppercase font-mono mt-1">Starting from the West, Dominating the Rest</p>
              </div>
              <div className="flex gap-2">
                {['WEST', 'EAST', 'SOUTH', 'NORTH', 'CENTRAL'].map(r => (
                  <button 
                    key={r}
                    onClick={() => setActiveRegion(r)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                      activeRegion === r ? 'bg-emerald-500 text-black' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {WEST_AFRICA_NODES.map((node) => (
                  <div key={node.country} className="p-5 bg-zinc-900/30 border border-zinc-800 rounded-3xl flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${
                        node.status === 'DOMINATED' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                        node.status === 'PENETRATING' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-500' :
                        'bg-zinc-800 border-zinc-700 text-zinc-500'
                      }`}>
                        <Flag className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-widest">{node.country}</h4>
                        <p className={`text-[9px] font-mono uppercase ${
                          node.status === 'DOMINATED' ? 'text-emerald-500' : 'text-zinc-500'
                        }`}>{node.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-white font-mono">{node.share}%</p>
                      <p className="text-[9px] text-zinc-500 font-mono">{node.revenue}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-black/40 border border-zinc-800 rounded-[32px] p-8 flex flex-col justify-center items-center text-center">
                <div className="w-24 h-24 rounded-full border-8 border-emerald-500/10 border-t-emerald-500 animate-[spin_3s_linear_infinite] mb-6 flex items-center justify-center">
                  <Star className="w-8 h-8 text-emerald-500" />
                </div>
                <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Alpha Node: Lagos-01</h4>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest leading-relaxed">
                  The central nervous system of the West African takeover. Processing 1.2M transactions/sec with zero latency.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                  <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                    <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Uptime</p>
                    <p className="text-sm font-black text-emerald-500">99.9999%</p>
                  </div>
                  <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                    <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Security</p>
                    <p className="text-sm font-black text-cyan-500">PQC-ACTIVE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />
              <Users className="w-8 h-8 text-emerald-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">Market Base</p>
              <p className="text-2xl font-black text-white font-mono">24.8M</p>
              <p className="text-[9px] text-emerald-500 font-mono mt-1">+12.4% MoM</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500" />
              <Building2 className="w-8 h-8 text-cyan-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">Enterprise Onboarded</p>
              <p className="text-2xl font-black text-white font-mono">1,240</p>
              <p className="text-[9px] text-cyan-500 font-mono mt-1">Alpha Tier</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              <Scale className="text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">TechReg Compliance</p>
              <p className="text-2xl font-black text-white font-mono">100%</p>
              <p className="text-[9px] text-amber-500 font-mono mt-1">NDPA Certified</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
