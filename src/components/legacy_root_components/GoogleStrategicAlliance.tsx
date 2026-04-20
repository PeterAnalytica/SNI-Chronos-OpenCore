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
import { Rocket, ShieldCheck, Zap, Cpu, Globe, Sparkles } from 'lucide-react';

const GoogleStrategicAlliance: React.FC = () => (
  <div className="bg-gradient-to-br from-[#001F3F] to-black border border-[#D4AF37]/30 rounded-[32px] p-10 flex flex-col items-center text-center relative overflow-hidden group shadow-[0_0_50px_rgba(212,175,55,0.1)]">
    {/* Animated Background Elements */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent)] pointer-events-none" />
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />
    
    <div className="relative z-10">
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="p-4 bg-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/20 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Rocket className="w-10 h-10 text-[#D4AF37]" />
        </div>
        <div className="h-12 w-px bg-zinc-800" />
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <Globe className="w-10 h-10 text-white" />
        </div>
      </div>

      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.3em] mb-6 animate-pulse">
        <Sparkles className="w-3 h-3" /> Google Strategic Alliance
      </div>

      <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic mb-6 leading-tight">
        The Future of <span className="text-[#D4AF37]">TechReg</span> <br /> 
        Powered by Google Cloud
      </h2>

      <p className="text-zinc-400 text-base max-w-2xl mb-10 leading-relaxed">
        SIL Ltd. is applying as an <span className="text-white font-bold">Accelerator First-Timer</span> to the Google for Startups Accelerator. 
        By leveraging <span className="text-white font-bold">Vertex AI</span> and the <span className="text-white font-bold">Gemini 3.1</span> reasoning engine, we are deploying Nigeria's First Audit-Ready Infrastructure and the Premier DPI for TechReg in Africa.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-3xl">
        {[
          { label: 'Vertex AI Core', icon: Cpu },
          { label: 'Sovereign Nodes', icon: ShieldCheck },
          { label: 'Audit-Ready', icon: Zap },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-3 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-[#D4AF37]/30 transition-all group/item">
            <item.icon className="w-6 h-6 text-[#D4AF37] group-hover/item:scale-110 transition-transform" />
            <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">{item.label}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Decorative Watermark */}
    <div className="absolute bottom-4 right-8 opacity-5 pointer-events-none">
      <h4 className="text-6xl font-black text-white italic uppercase tracking-tighter">SIL Ltd</h4>
    </div>
  </div>
);

export default GoogleStrategicAlliance;

