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
import { Target, Zap, ShieldAlert, Globe, BarChart, ArrowUpRight, Cpu, Lock } from 'lucide-react';

const competitors = [
  {
    name: "India Stack",
    origin: "India",
    sellingPoint: "Massive Scale & Open APIs",
    weakness: "Centralized Data Risks / English-Centric",
    aeternasEdge: "Stateless AI Auditing (Chronos)",
    status: "DISRUPTING",
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    name: "X-Road",
    origin: "Estonia",
    sellingPoint: "Decentralized Trust Architecture",
    weakness: "Complex Implementation / No Native AI",
    aeternasEdge: "Agentic Logic Layer (Envoy)",
    status: "OUTSHINING",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    name: "SAP S/4HANA",
    origin: "Germany/Global",
    sellingPoint: "Deep Enterprise ERP Logic",
    weakness: "Data Exfiltration / High Cost",
    aeternasEdge: "On-Soil Hardware Tethering (ASV)",
    status: "REPLACING",
    color: "text-indigo-400",
    bg: "bg-indigo-400/10"
  },
  {
    name: "Singpass",
    origin: "Singapore",
    sellingPoint: "High-Trust National Identity",
    weakness: "Limited to High-Connectivity Zones",
    aeternasEdge: "WAXAL Dialect-Native Interface",
    status: "EVOLVING",
    color: "text-red-400",
    bg: "bg-red-400/10"
  }
];

export const MarketSentinel = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex items-center justify-between mb-12 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Target className="w-8 h-8 text-emerald-500" />
            Market Sentinel <span className="text-zinc-600">&amp; Competitive Intelligence</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
            Benchmarking Aeternas against Global DPI & ERP Standards
          </p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-center">
            <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Market Edge</p>
            <p className="text-xs font-black text-emerald-400 font-mono">+89% Superiority</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {competitors.map((comp, i) => (
          <motion.div 
            key={comp.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500"
          >
            <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity`}>
              <Globe className="w-32 h-32 text-white" />
            </div>

            <div className="flex justify-between items-start mb-8">
              <div>
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${comp.bg} ${comp.color} border-current mb-4 inline-block`}>
                  {comp.origin}
                </span>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{comp.name}</h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Audit Status</p>
                <p className="text-xs font-black text-emerald-500 uppercase tracking-widest">{comp.status}</p>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Zap className="w-3 h-3" /> Core Selling Point
                </h4>
                <p className="text-sm text-zinc-300 font-light">{comp.sellingPoint}</p>
              </div>

              <div className="p-4 bg-red-950/10 rounded-2xl border border-red-500/20">
                <h4 className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <ShieldAlert className="w-3 h-3" /> Identified Vulnerability
                </h4>
                <p className="text-sm text-zinc-400 font-light italic">{comp.weakness}</p>
              </div>

              <div className="p-6 bg-emerald-950/20 rounded-2xl border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Cpu className="w-3 h-3" /> The Aeternas Kill-Switch
                </h4>
                <p className="text-md font-bold text-white tracking-tight">{comp.aeternasEdge}</p>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Neutralizes competitor advantage by moving logic to the Sovereign Edge and enforcing Stateless Privacy.
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 p-10 bg-indigo-950/20 border border-indigo-500/30 rounded-[40px] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent" />
        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.4em] mb-4">Strategic Recommendation</h3>
        <p className="text-2xl font-serif italic text-white max-w-3xl mx-auto leading-relaxed">
          "Do not compete on 'Features'. Compete on 'Sovereignty'. While they sell efficiency, we sell the **Mathematical Guarantee of National Integrity**."
        </p>
        <div className="mt-8 flex justify-center gap-8">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] text-zinc-400 uppercase font-mono">Stateless Logic</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] text-zinc-400 uppercase font-mono">On-Soil Residency</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] text-zinc-400 uppercase font-mono">Agentic Auditing</span>
          </div>
        </div>
      </div>
    </div>
  );
};
