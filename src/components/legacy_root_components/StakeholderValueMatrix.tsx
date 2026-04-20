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
import { Users, Landmark, Smartphone, Building2, User, Globe, Heart, Shield, Zap, Target, TrendingUp, CheckCircle2, Star, Award, Briefcase, Scale } from 'lucide-react';

const STAKEHOLDERS = [
  {
    id: 'GOV',
    name: 'Governments',
    icon: Landmark,
    value_prop: 'Revenue Assurance & National Prosperity',
    strategy: 'Deploy the ₦0.12 Leak Hunter to recover billions in lost revenue. Automate CAMA 2020 and NDPA 2026 compliance at the national level.',
    metrics: { trust: 92, value: 98, adoption: 75 },
    contracts: ['National Revenue Audit', 'DPI Infrastructure Build', 'Digital Identity Rollout'],
    color: 'emerald'
  },
  {
    id: 'MNO',
    name: 'MNOs',
    icon: Smartphone,
    value_prop: 'Infrastructure Efficiency & VAS Scaling',
    strategy: 'Integrate Sovereign Scaling Utilities to optimize network data and launch high-margin Agentic VAS for millions of subscribers.',
    metrics: { trust: 88, value: 95, adoption: 60 },
    contracts: ['Network Data Sovereignty', 'Agentic VAS Integration', 'Subscriber Compliance Audit'],
    color: 'cyan'
  },
  {
    id: 'MSME',
    name: 'MSMEs',
    icon: Building2,
    value_prop: 'Growth Engine & Market Access',
    strategy: 'Provide the "Sovereign OS" for free to MSMEs, automating their accounting, tax, and legal needs while bridging them to AfCFTA markets.',
    metrics: { trust: 95, value: 99, adoption: 85 },
    contracts: ['SME Growth Grant Program', 'AfCFTA Trade Bridge', 'Automated Compliance Suite'],
    color: 'amber'
  },
  {
    id: 'IND',
    name: 'Individuals',
    icon: User,
    value_prop: 'Privacy, Jobs & Prosperity',
    strategy: 'Guarantee data privacy via NDPA-compliant encryption. Create 1M+ "Sovereign Jobs" through the SII certification and agentic workforce.',
    metrics: { trust: 98, value: 92, adoption: 90 },
    contracts: ['Sovereign Job Guarantee', 'Personal Data Vaults', 'SII Certification Program'],
    color: 'purple'
  },
  {
    id: 'MULT',
    name: 'Multinationals',
    icon: Globe,
    value_prop: 'Ethical AI & Global Standards',
    strategy: 'Provide unhackable PQC-secured infrastructure that meets ISO 27001 and global ESG standards. Ensure ethical AI governance.',
    metrics: { trust: 85, value: 90, adoption: 40 },
    contracts: ['Global ESG Audit', 'PQC Security Migration', 'Ethical AI Governance'],
    color: 'blue'
  }
];

export const StakeholderValueMatrix = () => {
  const [activeStakeholder, setActiveStakeholder] = useState(STAKEHOLDERS[0]);

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Heart className="w-12 h-12 text-rose-500" />
            Winning Hearts <span className="text-zinc-600">/ Stakeholder Matrix</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Strategic Value Delivery for Global Traction & Household Status
          </p>
        </div>
        <div className="flex -space-x-4">
          {STAKEHOLDERS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveStakeholder(s)}
              className={`w-14 h-14 rounded-full border-4 border-zinc-950 flex items-center justify-center transition-all hover:scale-110 relative z-10 ${
                activeStakeholder.id === s.id ? `bg-${s.color}-500 text-black` : 'bg-zinc-900 text-zinc-500'
              }`}
            >
              <s.icon className="w-6 h-6" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Stakeholder Profile */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStakeholder.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-zinc-950 border border-zinc-800 p-12 rounded-[56px] relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 p-12 opacity-5 text-${activeStakeholder.color}-500`}>
                <activeStakeholder.icon className="w-64 h-64" />
              </div>
              
              <div className="relative z-10 space-y-10">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-${activeStakeholder.color}-500/10 text-${activeStakeholder.color}-500 border border-${activeStakeholder.color}-500/20`}>
                      Target Stakeholder
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={`w-3 h-3 ${star <= 4 ? 'text-amber-500 fill-amber-500' : 'text-zinc-800'}`} />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-5xl font-black text-white uppercase tracking-tighter mb-2">{activeStakeholder.name}</h3>
                  <p className={`text-xl font-bold text-${activeStakeholder.color}-500 uppercase tracking-tight`}>{activeStakeholder.value_prop}</p>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-black text-zinc-600 uppercase tracking-[0.3em]">The Winning Strategy</h4>
                  <p className="text-lg text-zinc-400 leading-relaxed font-serif italic">
                    "{activeStakeholder.strategy}"
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {Object.entries(activeStakeholder.metrics).map(([key, val]) => (
                    <div key={key} className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl text-center">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">{key}</p>
                      <p className="text-3xl font-black text-white font-mono">{val}%</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-black text-zinc-600 uppercase tracking-[0.3em]">Active & Pipeline Contracts</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeStakeholder.contracts.map((contract, i) => (
                      <div key={i} className="flex items-center gap-4 p-5 bg-zinc-900/30 border border-zinc-800 rounded-3xl group hover:border-emerald-500/30 transition-all">
                        <Award className={`w-6 h-6 text-${activeStakeholder.color}-500`} />
                        <span className="text-sm font-bold text-zinc-300 uppercase tracking-wide">{contract}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Traction & Household Status */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Traction & Household Status</h3>
            <div className="space-y-8">
              {[
                { label: 'Brand Awareness', val: 78, icon: Target, color: 'text-rose-500' },
                { label: 'Sovereign Trust', val: 95, icon: Shield, color: 'text-emerald-500' },
                { label: 'Market Penetration', val: 62, icon: TrendingUp, color: 'text-cyan-500' },
                { label: 'Value Delivery', val: 99, icon: Zap, color: 'text-amber-500' },
              ].map((metric) => (
                <div key={metric.label} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <metric.icon className={`w-4 h-4 ${metric.color}`} />
                      <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest">{metric.label}</span>
                    </div>
                    <span className="text-sm font-black text-white font-mono">{metric.val}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${metric.val}%` }} 
                      className={`h-full ${metric.color.replace('text', 'bg')}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-rose-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Star className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">The Household Mandate</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "SIL Ltd will become a household name by delivering undeniable value to every individual and institution. We don't just win contracts; we win the future."
            </p>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: Global Traction Active</span>
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-800 p-10 rounded-[48px] flex items-center gap-6">
            <div className="w-16 h-16 rounded-3xl bg-zinc-800 flex items-center justify-center border border-zinc-700">
              <Briefcase className="w-8 h-8 text-zinc-400" />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">Total Contract Value</p>
              <p className="text-3xl font-black text-white uppercase tracking-tighter">₦142.5B</p>
              <p className="text-[9px] text-emerald-500 font-mono uppercase tracking-widest">Executing Globally</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
