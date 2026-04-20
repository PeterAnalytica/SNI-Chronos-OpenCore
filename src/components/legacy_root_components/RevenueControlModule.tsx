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
import { Activity, Database, Server, ShieldCheck, Users, Zap, BarChart3, Lock, CheckCircle, FileText, TrendingUp } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { useSovereignFinance } from '../../context/SovereignFinanceContext';

const MOCK_USAGE_DATA = [
  { name: 'Week 1', saas: 120, api: 45, storage: 200 },
  { name: 'Week 2', saas: 150, api: 80, storage: 250 },
  { name: 'Week 3', saas: 200, api: 150, storage: 320 },
  { name: 'Week 4', saas: 280, api: 290, storage: 450 },
];

export const RevenueControlModule: React.FC = () => {
  const { setHealth } = useSovereignFinance();
  const [activeTrack, setActiveTrack] = useState<'B2B' | 'B2G' | 'B2B2C'>('B2B');

  const handleTrackChange = (track: 'B2B' | 'B2G' | 'B2B2C') => {
    setActiveTrack(track);
    // Mock revenue update
    const revenue = track === 'B2B' ? 500000 : track === 'B2G' ? 1000000 : 250000;
    setHealth(prev => ({ ...prev, projectedRevenue: revenue }));
  };

  return (
    <div className="h-full flex flex-col bg-[#001F3F] animate-fade-in-up overflow-y-auto custom-scrollbar p-6 space-y-8">
      {/* Header */}
      <div className="border-b border-[#D4AF37]/20 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-[9px] text-[#D4AF37] font-black uppercase tracking-widest">Revenue Control Active</span>
          </div>
        </div>
        <h1 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-[#D4AF37]" />
          Triple-Track Revenue Logic
        </h1>
        <p className="text-zinc-400 mt-2 max-w-2xl text-sm">
          Financial projections and billing schemas for the iDICE Growth Lab phase. Tracking Sovereign 1000 pilot usage across SaaS, API, and Vault storage.
        </p>
      </div>

      {/* Triple Track Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => handleTrackChange('B2B')}
          className={`p-6 rounded-2xl border transition-all text-left ${
            activeTrack === 'B2B' 
              ? 'bg-white/20 border-white/50 shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
              : 'bg-zinc-900/50 border-zinc-800 hover:border-white/30'
          }`}
        >
          <div className="flex items-center gap-3 mb-3">
            <Activity className={`w-6 h-6 ${activeTrack === 'B2B' ? 'text-white' : 'text-zinc-500'}`} />
            <h3 className={`text-lg font-black uppercase tracking-widest ${activeTrack === 'B2B' ? 'text-white' : 'text-zinc-400'}`}>B2B Track</h3>
          </div>
          <p className="text-xs text-zinc-400">High-frequency audit automation for SMEs and Enterprises.</p>
        </button>

        <button
          onClick={() => handleTrackChange('B2G')}
          className={`p-6 rounded-2xl border transition-all text-left ${
            activeTrack === 'B2G' 
              ? 'bg-[#D4AF37]/20 border-[#D4AF37]/50 shadow-[0_0_15px_rgba(212,175,55,0.1)]' 
              : 'bg-zinc-900/50 border-zinc-800 hover:border-[#D4AF37]/30'
          }`}
        >
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className={`w-6 h-6 ${activeTrack === 'B2G' ? 'text-[#D4AF37]' : 'text-zinc-500'}`} />
            <h3 className={`text-lg font-black uppercase tracking-widest ${activeTrack === 'B2G' ? 'text-[#D4AF37]' : 'text-zinc-400'}`}>B2G Track</h3>
          </div>
          <p className="text-xs text-zinc-400">Sovereign Data Residency and national security compliance.</p>
        </button>

        <button
          onClick={() => handleTrackChange('B2B2C')}
          className={`p-6 rounded-2xl border transition-all text-left ${
            activeTrack === 'B2B2C' 
              ? 'bg-white/20 border-white/50 shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
              : 'bg-zinc-900/50 border-zinc-800 hover:border-white/30'
          }`}
        >
          <div className="flex items-center gap-3 mb-3">
            <Server className={`w-6 h-6 ${activeTrack === 'B2B2C' ? 'text-white' : 'text-zinc-500'}`} />
            <h3 className={`text-lg font-black uppercase tracking-widest ${activeTrack === 'B2B2C' ? 'text-white' : 'text-zinc-400'}`}>B2B2C Track</h3>
          </div>
          <p className="text-xs text-zinc-400">API layer for third-party platforms integrating Vault security.</p>
        </button>
      </div>

      {/* Billing Schemas & Sovereign 1000 Pilot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Schemas */}
        <div className="space-y-6">
          <h2 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Database className="w-5 h-5 text-[#D4AF37]" />
            Billing Schemas
          </h2>
          
          <div className="space-y-4">
            <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">SaaS_Monthly</h4>
                <p className="text-xs text-zinc-400 mb-2">Targeted at SMEs for continuous audit and compliance tools.</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white/20 text-white text-[10px] font-mono rounded">₦50,000/mo</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Active Subscriptions: 428</span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">API_Usage</h4>
                <p className="text-xs text-zinc-400 mb-2">Targeted at Developers building on the Sovereign API Mesh.</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white/20 text-white text-[10px] font-mono rounded">₦15/call</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Monthly Calls: 1.2M</span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl flex items-start gap-4">
              <div className="p-3 bg-[#D4AF37]/10 rounded-lg">
                <Lock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">Residency_Credits</h4>
                <p className="text-xs text-zinc-400 mb-2">Targeted at Enterprise/Gov for secure Vault storage.</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-mono rounded">₦10,000/GB</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Stored Data: 450 TB</span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl">
              <h4 className="text-sm font-black text-[#D4AF37] uppercase tracking-widest mb-2 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Efficiency Ratio (Growth Lab Baseline)
              </h4>
              <p className="text-xs text-zinc-400 mb-4">
                Initial Founder's Equity / Sweat Equity invested: <span className="text-white font-mono font-bold">₦2,000,000</span>.
                This serves as the baseline for calculating future burn rates and ROI projections.
              </p>
              <div className="flex items-center justify-between border-t border-[#D4AF37]/20 pt-4">
                <span className="text-[10px] text-zinc-500 font-mono uppercase">External Funding Status</span>
                <span className="px-2 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-mono rounded font-black">ZERO (PURE BOOTSTRAPPED)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sovereign 1000 Pilot Data */}
        <div className="space-y-6">
          <div className="p-5 bg-white/20 border border-white/50 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10"><TrendingUp className="w-16 h-16 text-white" /></div>
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-2 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              12-Week Primary Metric
            </h4>
            <p className="text-sm text-zinc-300 mb-2 relative z-10">
              Prioritize all sub-processes related to <span className="font-bold text-white">User Onboarding</span> and <span className="font-bold text-white">Billing Integration</span>.
            </p>
            <p className="text-xs text-white font-mono font-bold uppercase tracking-widest relative z-10">
              Goal: Convert Sovereign 1000 from pilot testers to paying subscribers.
            </p>
          </div>

          <h2 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#D4AF37]" />
            Sovereign 1000 Pilot Usage
          </h2>
          
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_USAGE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{ fill: '#666', fontSize: 12 }} />
                <YAxis stroke="#666" tick={{ fill: '#666', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#333', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px', fontFamily: 'monospace' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="saas" name="SaaS Revenue (k₦)" fill="#FFFFFF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="api" name="API Revenue (k₦)" fill="#001F3F" radius={[4, 4, 0, 0]} />
                <Bar dataKey="storage" name="Vault Revenue (k₦)" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm text-[#D4AF37] font-medium">Financial Projections Validated</span>
            </div>
            <span className="text-xs text-zinc-400 font-mono">iDICE Growth Lab Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueControlModule;
