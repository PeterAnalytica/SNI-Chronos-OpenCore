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
import { Scale, ShieldCheck, Globe, Database, FileText, Lock, Landmark, Zap } from 'lucide-react';

/**
 * CHRONOS AUDIT: ASI Refactor v71.0
 * Refactor: Elevated architecture from OS to Sovereign Intelligence (ASI) to align with NITDA 2026 DPI standards.
 * STATUS: OS TERMINOLOGY OFFICIALLY RETIRED.
 */

const RegulatoryFramework: React.FC = () => {
  const pillars = [
    {
      title: "CAMA 2020 SECTION 35(1)",
      requirement: "Capacity and Powers of Company.",
      solution: "Constitutionally mandated unrestricted objects. ASI forensic auditing is a primary capacity authorized under Nigerian Statutory Law.",
      status: "INTELLIGENCE READY",
      icon: Scale,
      color: "text-indigo-400",
      bg: "bg-indigo-950/20",
      border: "border-indigo-500/30"
    },
    {
      title: "SEC / GLOBAL FINANCIAL AUTHORITIES",
      requirement: "Data Residency and Transactional Transparency.",
      solution: "100% processing on the Aeternas Sovereign Vault (ASV) via ASI cognitive routing.",
      status: "COMPLIANT",
      icon: ShieldCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-950/20",
      border: "border-emerald-500/30"
    },
    {
      title: "CENTRAL BANK GOVERNANCE (G20)",
      requirement: "Protection against unauthorized electronic surcharges.",
      solution: "ASI automated forensic SAR (Sovereign Audit & Recovery) engine detecting fee cap breaches.",
      status: "ENFORCEMENT ACTIVE",
      icon: Landmark,
      color: "text-yellow-400",
      bg: "bg-yellow-950/20",
      border: "border-yellow-500/30"
    },
    {
      title: "GDPR / NDPC (DATA PROTECTION)",
      requirement: "Localization of sensitive financial data.",
      solution: "ASI Zero-Data-Flight protocol. PII stored exclusively on Indigenous Sovereign Nodes.",
      status: "COMPLIANT",
      icon: Lock,
      color: "text-blue-400",
      bg: "bg-blue-950/20",
      border: "border-blue-500/30"
    },
    {
      title: "ISO 20022 (GLOBAL MESSAGING)",
      requirement: "Interoperability with international banking systems.",
      solution: "ASI generates all recovery shards in native ISO 20022 XML format.",
      status: "STANDARDIZED",
      icon: Globe,
      color: "text-purple-400",
      bg: "bg-purple-950/20",
      border: "border-purple-500/30"
    },
    {
      title: "NIGERIA STARTUP ACT (NSA) 2022",
      requirement: "Regulatory Forbearance & Sandbox Participation.",
      solution: "ASI operates under the 'Pre-Registration Sandbox' framework, enabling live-testing of DPI integrations (CBN/FIRS) while CAC finalizes the RC Number.",
      status: "FORBEARANCE ACTIVE",
      icon: Zap,
      color: "text-cyan-400",
      bg: "bg-cyan-950/20",
      border: "border-cyan-500/30"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-32 animate-fade-in-up border-t border-zinc-900 font-sans relative overflow-hidden">
      <div className="absolute top-0 right-0 p-32 opacity-5"><ShieldCheck className="w-96 h-96 text-white" /></div>
      
      <div className="mb-16 space-y-4 text-center md:text-left relative z-10">
        <h3 className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.5em] font-black">Regulatory Hierarchy</h3>
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none">
          Statutory Intelligence <span className="text-zinc-600">&amp; Sovereignty</span>
        </h2>
        <p className="text-zinc-500 text-lg font-light max-w-2xl leading-relaxed">
            Aeternas Sovereign Intelligence (ASI) is engineered for Intelligence Framework compliance under the supreme objects clause authorized by CAMA 2020.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {pillars.map((pillar, index) => (
          <div key={index} className={`bg-zinc-950/50 border ${pillar.border} p-10 rounded-[32px] relative overflow-hidden group hover:bg-zinc-900 transition-all duration-500 shadow-2xl`}>
             <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity">
                <pillar.icon className={`w-8 h-8 ${pillar.color}`} />
             </div>

            <h3 className={`font-black text-xs uppercase tracking-[0.3em] mb-8 pr-12 ${pillar.color}`}>
                {pillar.title}
            </h3>
            
            <div className="space-y-6 mb-10">
              <div className="relative pl-5 border-l-2 border-zinc-800">
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black block mb-2">Requirement</span>
                <p className="text-zinc-300 text-sm leading-relaxed font-light">{pillar.requirement}</p>
              </div>
              
              <div className="relative pl-5 border-l-2 border-emerald-500/30">
                <span className="text-[9px] text-emerald-600 uppercase tracking-widest font-black block mb-2">ASI Implementation</span>
                <p className="text-zinc-200 text-sm leading-relaxed font-light">{pillar.solution}</p>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-zinc-900 flex items-center justify-between">
              <span className="text-[9px] text-zinc-600 font-mono font-bold uppercase tracking-widest tracking-[0.2em]">Compliance Status</span>
              <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black border uppercase tracking-[0.2em] ${pillar.bg} ${pillar.color} ${pillar.border}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${pillar.color.replace('text', 'bg')} animate-pulse`}></div>
                {pillar.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-24 pt-12 border-t border-zinc-900/50">
        <p className="text-zinc-600 font-mono text-[10px] uppercase tracking-[0.4em]">"Enforcing the Objects of Association through Intelligence Shards."</p>
      </div>
    </div>
  );
};

export default RegulatoryFramework;
