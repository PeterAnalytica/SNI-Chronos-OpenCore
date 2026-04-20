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
import { HeartPulse, Users, Globe, Zap, Shield, Target, Rocket, Star, CheckCircle2, TrendingUp, Building2, GraduationCap, Scale, Handshake } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const IMPACT_DATA = [
  { month: 'JAN', social_value: 10, gdp_contribution: 5, jobs: 100 },
  { month: 'FEB', social_value: 25, gdp_contribution: 12, jobs: 250 },
  { month: 'MAR', social_value: 48, gdp_contribution: 25, jobs: 580 },
  { month: 'APR', social_value: 72, gdp_contribution: 40, jobs: 950 },
  { month: 'MAY', social_value: 105, gdp_contribution: 65, jobs: 1480 },
  { month: 'JUN', social_value: 158, gdp_contribution: 98, jobs: 2200 },
];

export const SovereignSocialImpact = () => {
  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Impact Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <HeartPulse className="w-12 h-12 text-rose-500" />
            Social Impact <span className="text-zinc-600">/ ESG Sentinel</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            The Most Impactful & Socially Responsible Engine in the Globe
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">ESG Score</p>
            <p className="text-2xl font-black text-emerald-500 uppercase tracking-widest">AAA Alpha</p>
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <Globe className="w-8 h-8 text-cyan-500 animate-spin-slow" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Impact Chart */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[56px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Users className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Social Value Creation (₦ Billions)</h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Tracking the most impactful social contributions</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-rose-500 font-mono">+1,580%</p>
                  <p className="text-[10px] text-zinc-600 uppercase font-mono tracking-widest">Impact Growth vs. 2025</p>
                </div>
              </div>

              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={IMPACT_DATA}>
                    <defs>
                      <linearGradient id="colorSocial" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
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
                      dataKey="social_value" 
                      stroke="#f43f5e" 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorSocial)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Jobs Created', val: '2,200+', icon: Users, color: 'text-cyan-500' },
              { label: 'SMEs Empowered', val: '15,000+', icon: Building2, color: 'text-emerald-500' },
              { label: 'National Well-being', val: '98%', icon: HeartPulse, color: 'text-rose-500' },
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

        {/* Impact Pillars */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">The Social Mandate</h3>
            <div className="space-y-6">
              {[
                { title: 'Ethical AI Governance', desc: 'Zero-bias, 100% transparent agentic fleet.', icon: Scale },
                { title: 'Sovereign Education', desc: 'SII-certified training for the next generation.', icon: GraduationCap },
                { title: 'Community Prosperity', desc: 'Bridging MSMEs to global markets via AfCFTA.', icon: Handshake },
                { title: 'National Well-being', desc: 'Automating health and pension compliance.', icon: HeartPulse },
              ].map((pillar, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:text-rose-500 transition-all shrink-0">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight mb-1">{pillar.title}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-rose-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <HeartPulse className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Most Impactful</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "We measure success not just in profit, but in the prosperity of the nations we serve. SIL Ltd is the heart of the new African Alpha."
            </p>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: Social Impact Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
