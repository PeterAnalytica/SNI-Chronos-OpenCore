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
import { Users, Building2, Landmark, Globe2, Plane, ShieldCheck, Zap, TrendingUp, HeartPulse, Search } from 'lucide-react';

const stakeholders = [
  {
    category: "Individuals",
    icon: Users,
    needs: [
      { title: "Sovereign Identity", desc: "ZKP-based NIN verification that protects privacy.", status: "SCALING" },
      { title: "Personal Data Vault", desc: "Own your own health and financial records.", status: "PLANNED" }
    ],
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    category: "MSMEs",
    icon: Building2,
    needs: [
      { title: "Invisible Compliance", desc: "Tax and audit as a side-effect of business.", status: "ACTIVE" },
      { title: "Verified Credit Score", desc: "Access loans via Chronos-verified ledgers.", status: "SCALING" }
    ],
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    category: "Governments",
    icon: Landmark,
    needs: [
      { title: "Leakage Recovery", desc: "Recovering lost revenue without new taxes.", status: "ACTIVE" },
      { title: "On-Soil DPI", desc: "100% data residency for national security.", status: "ACTIVE" }
    ],
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    category: "Foreign Institutions",
    icon: Globe2,
    needs: [
      { title: "Integrity API", desc: "Real-time macro-data for de-risking FDI.", status: "SCALING" },
      { title: "ESG Verification", desc: "Automated carbon and social impact audits.", status: "PLANNED" }
    ],
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  {
    category: "Nigerians in Diaspora",
    icon: Plane,
    needs: [
      { title: "The Trust Bridge", desc: "Sovereign escrow for home-based projects.", status: "PLANNED" },
      { title: "Remote NIN Sync", desc: "Manage identity and property from abroad.", status: "SCALING" }
    ],
    color: "text-amber-400",
    bg: "bg-amber-400/10"
  }
];

export const StakeholderNeeds = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex items-center justify-between mb-12 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Search className="w-8 h-8 text-emerald-500" />
            Strategic Growth Map <span className="text-zinc-600">&amp; Stakeholder Needs</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
            Identifying and Scaling Unmet Sovereign Demands
          </p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center">
            <p className="text-[8px] text-emerald-500 uppercase font-mono mb-1">Total Addressable Market</p>
            <p className="text-xs font-black text-white font-mono">$1.2T (Emerging Africa)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stakeholders.map((group, i) => (
          <motion.div 
            key={group.category}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-950 border border-zinc-800 p-6 rounded-[24px] hover:border-zinc-700 transition-all group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-3 rounded-xl ${group.bg} ${group.color}`}>
                <group.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">{group.category}</h3>
            </div>

            <div className="space-y-4">
              {group.needs.map((need, j) => (
                <div key={j} className="p-4 bg-zinc-900/40 border border-zinc-800/50 rounded-xl hover:bg-zinc-900 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-bold text-zinc-200">{need.title}</h4>
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded border ${
                      need.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' :
                      need.status === 'SCALING' ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30' :
                      'bg-zinc-500/10 text-zinc-500 border-zinc-500/30'
                    }`}>
                      {need.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">{need.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* The "Scale Up" Call to Action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-1 bg-gradient-to-br from-emerald-600 to-cyan-700 p-8 rounded-[24px] flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Zap className="w-24 h-24 text-white" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none mb-4">
              Scale Up<br/>Protocol
            </h3>
            <p className="text-sm text-emerald-100/80 leading-relaxed mb-8">
              Aeternas is currently scaling to meet the "Trust Bridge" demand for the Diaspora. We are deploying 50 new ASV Nodes by Q4 2026.
            </p>
          </div>
          <button className="w-full py-3 bg-white text-emerald-900 font-black uppercase tracking-widest text-xs rounded-xl hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" />
            View Roadmap
          </button>
        </motion.div>
      </div>

      <div className="mt-12 glass-card p-8 border border-zinc-800 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h3 className="text-xs font-black text-emerald-500 uppercase tracking-[0.3em] mb-4">The "North Star" Opportunity</h3>
          <p className="text-lg text-zinc-300 font-light leading-relaxed">
            By scaling to meet these needs, SIL Ltd moves from a <span className="text-white font-bold">Utility</span> to a <span className="text-white font-bold">National Necessity</span>. Our goal is to ensure that every transaction in the Nigerian economy is anchored by a Chronos Integrity Proof.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-center min-w-[120px]">
            <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Citizens</p>
            <p className="text-xl font-black text-white">200M+</p>
          </div>
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-center min-w-[120px]">
            <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">MSMEs</p>
            <p className="text-xl font-black text-white">40M+</p>
          </div>
        </div>
      </div>
    </div>
  );
};
