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
import { TrendingUp, Users, DollarSign, Target, Activity, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const MarketMonetizationDashboard = () => {
  const [activeTab, setActiveTab] = useState<'production' | 'market' | 'monetization' | 'roi'>('roi');

  const productionSteps = [
    { phase: 'Phase 1: Core Infrastructure', status: 'Completed', details: 'Sovereign Vault, Chronos Core, Identity Anchor' },
    { phase: 'Phase 2: Market Adaptation', status: 'In Progress', details: 'Jurisdictional Switching (NG, SG, UK, US)' },
    { phase: 'Phase 3: Scale & Optimize', status: 'Pending', details: 'High-velocity cross-border settlement, 10k concurrent MSMEs' },
  ];

  const marketPenetration = [
    { region: 'Africa (NG)', target: '10,000 MSMEs', strategy: 'Chronos-Lite Forensic Auditing, NDPA Compliance', status: 'Active' },
    { region: 'Asia (SG)', target: 'Finance Sector', strategy: 'NAIIP Mission Partner, EIS 400% Tax-Tagging', status: 'Initiated' },
    { region: 'Europe (UK)', target: 'Enterprise HR', strategy: 'UK ERA 2025 Compliance, Sovereign Talent Liquidity', status: 'Planning' },
  ];

  const monetizationStreams = [
    { stream: 'Sovereign Vault (DSaaS)', model: 'Tiered Subscription', projectedRev: '$50k/MRR', description: 'On-soil data residency and compliance.' },
    { stream: 'Chronos Forensics', model: 'Success Fee (10-15%)', projectedRev: '$120k/MRR', description: 'Percentage of "Found Money" recovered for MSMEs.' },
    { stream: 'TechReg Sentinel', model: 'API Licensing', projectedRev: '$30k/MRR', description: 'RaaC (Regulation-as-a-Code) API for fintechs.' },
  ];

  const cashflows = [
    { month: 'M1', inflow: 15000, outflow: 25000, net: -10000 },
    { month: 'M2', inflow: 35000, outflow: 28000, net: 7000 },
    { month: 'M3', inflow: 65000, outflow: 30000, net: 35000 },
    { month: 'M4', inflow: 110000, outflow: 35000, net: 75000 },
    { month: 'M5', inflow: 180000, outflow: 40000, net: 140000 },
    { month: 'M6', inflow: 250000, outflow: 45000, net: 205000 },
  ];

  return (
    <div className="space-y-8 p-6 bg-[#0a192f] rounded-3xl border border-[#112240] relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-black text-[#d4af37] flex items-center gap-2">
            <TrendingUp className="w-6 h-6" /> Market & Monetization Engine
          </h2>
          <p className="text-[#8892b0] font-mono text-[10px] uppercase tracking-widest mt-1">
            Production • Penetration • Cashflows • ROI
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-[#112240] pb-4 overflow-x-auto scrollbar-hide">
        {[
          { id: 'production', label: 'Production Steps', icon: Activity },
          { id: 'market', label: 'Market Penetration', icon: Target },
          { id: 'monetization', label: 'Monetization Strategy', icon: DollarSign },
          { id: 'roi', label: 'Cashflows & ROI', icon: BarChart3 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#d4af37] text-[#0a192f]'
                : 'bg-[#112240] text-[#8892b0] hover:text-[#d4af37]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'production' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <h3 className="text-sm font-bold text-[#8892b0] uppercase tracking-widest mb-4">Production Roadmap</h3>
            <div className="grid gap-4">
              {productionSteps.map((step, idx) => (
                <div key={idx} className="bg-[#112240] p-5 rounded-2xl border border-[#d4af37]/10 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold text-lg">{step.phase}</h4>
                    <p className="text-[#8892b0] text-sm mt-1">{step.details}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    step.status === 'Completed' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                    step.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                    'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                  }`}>
                    {step.status}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'market' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <h3 className="text-sm font-bold text-[#8892b0] uppercase tracking-widest mb-4">Global Market Penetration</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {marketPenetration.map((market, idx) => (
                <div key={idx} className="bg-[#112240] p-6 rounded-2xl border border-[#d4af37]/10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-[#d4af37] font-black text-xl">{market.region}</h4>
                    <Users className="w-5 h-5 text-[#8892b0]" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <div>
                      <p className="text-[10px] text-[#8892b0] uppercase font-bold">Target Audience</p>
                      <p className="text-white font-medium">{market.target}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#8892b0] uppercase font-bold">Core Strategy</p>
                      <p className="text-sm text-slate-300">{market.strategy}</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#d4af37]/10">
                    <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">
                      Status: {market.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'monetization' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <h3 className="text-sm font-bold text-[#8892b0] uppercase tracking-widest mb-4">Revenue Streams</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {monetizationStreams.map((stream, idx) => (
                <div key={idx} className="bg-[#112240] p-6 rounded-2xl border border-[#d4af37]/10 flex flex-col h-full">
                  <h4 className="text-white font-bold text-lg mb-2">{stream.stream}</h4>
                  <div className="bg-[#0a192f] p-3 rounded-xl border border-[#d4af37]/5 mb-4">
                    <p className="text-[10px] text-[#8892b0] uppercase font-bold mb-1">Business Model</p>
                    <p className="text-[#d4af37] font-mono text-sm">{stream.model}</p>
                  </div>
                  <p className="text-sm text-slate-400 flex-1">{stream.description}</p>
                  <div className="mt-6 pt-4 border-t border-[#d4af37]/10 flex justify-between items-center">
                    <span className="text-[10px] text-[#8892b0] uppercase font-bold">Projected MRR</span>
                    <span className="text-green-400 font-black text-lg">{stream.projectedRev}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'roi' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#112240] p-6 rounded-2xl border border-[#d4af37]/10">
                <p className="text-[10px] text-[#8892b0] uppercase font-bold mb-1">Projected Year 1 ARR</p>
                <h3 className="text-3xl font-black text-[#d4af37]">$2.4M</h3>
                <p className="text-xs text-green-400 flex items-center gap-1 mt-2"><ArrowUpRight className="w-3 h-3"/> High Growth Trajectory</p>
              </div>
              <div className="bg-[#112240] p-6 rounded-2xl border border-[#d4af37]/10">
                <p className="text-[10px] text-[#8892b0] uppercase font-bold mb-1">Customer Acquisition Cost (CAC)</p>
                <h3 className="text-3xl font-black text-white">$150</h3>
                <p className="text-xs text-blue-400 flex items-center gap-1 mt-2">Optimized via AI Outreach</p>
              </div>
              <div className="bg-[#112240] p-6 rounded-2xl border border-[#d4af37]/10">
                <p className="text-[10px] text-[#8892b0] uppercase font-bold mb-1">Lifetime Value (LTV)</p>
                <h3 className="text-3xl font-black text-white">$4,500</h3>
                <p className="text-xs text-green-400 flex items-center gap-1 mt-2">LTV:CAC Ratio = 30:1</p>
              </div>
            </div>

            <div className="bg-[#112240] p-6 rounded-2xl border border-[#d4af37]/10">
              <h3 className="text-sm font-bold text-[#8892b0] uppercase tracking-widest mb-6">6-Month Cashflow Projection</h3>
              <div className="space-y-4">
                {cashflows.map((cf, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-12 text-[#8892b0] font-mono text-sm">{cf.month}</div>
                    <div className="flex-1 h-8 bg-[#0a192f] rounded-full overflow-hidden flex">
                      <div 
                        className="h-full bg-green-500/80 transition-all duration-1000" 
                        style={{ width: `${(cf.inflow / 250000) * 100}%` }}
                      />
                      <div 
                        className="h-full bg-red-500/80 transition-all duration-1000" 
                        style={{ width: `${(cf.outflow / 250000) * 100}%` }}
                      />
                    </div>
                    <div className="w-24 text-right">
                      <span className={`font-mono text-sm font-bold ${cf.net >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {cf.net >= 0 ? '+' : ''}${cf.net.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-6 text-xs text-[#8892b0]">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500/80 rounded-sm"></div> Inflow</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500/80 rounded-sm"></div> Outflow</div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
