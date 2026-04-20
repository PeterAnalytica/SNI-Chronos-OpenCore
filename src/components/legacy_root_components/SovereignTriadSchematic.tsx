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
import { Shield, Database, Cpu, Zap, Globe, Lock } from 'lucide-react';

const SovereignTriadSchematic: React.FC = () => {
  return (
    <div className="bg-[#050505] border border-white/5 rounded-[32px] p-8 relative overflow-hidden group">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-emerald-500/20 rounded-lg">
            <Cpu className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-white font-black uppercase tracking-tighter italic text-xl">Sovereign Triad Architecture</h3>
            <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest">System Schematic v14.5 // Master Ascension</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection Lines (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent -translate-y-1/2 pointer-events-none" />
          
          {/* ASI Node */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 relative z-10 backdrop-blur-xl"
          >
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">ASI Core</h4>
            <p className="text-zinc-500 text-[10px] leading-relaxed">
              Aeternas Sovereign Intelligence. The high-reasoning engine powered by Gemini 3 Flash. Orchestrates all DPI logic.
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[8px] text-emerald-500 font-mono uppercase">Quantum Logic Active</span>
            </div>
          </motion.div>

          {/* Chronos Node */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 relative z-10 backdrop-blur-xl"
          >
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(59,130,246,0.4)]">
              <Shield className="w-6 h-6 text-black" />
            </div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Chronos Auditor</h4>
            <p className="text-zinc-500 text-[10px] leading-relaxed">
              The world-class interface and command center. Real-time TechReg compliance and Open Banking handshaking.
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[8px] text-blue-500 font-mono uppercase">Audit Stream Live</span>
            </div>
          </motion.div>

          {/* Vault Node */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 relative z-10 backdrop-blur-xl"
          >
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(245,158,11,0.4)]">
              <Database className="w-6 h-6 text-black" />
            </div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Sovereign Vault</h4>
            <p className="text-zinc-500 text-[10px] leading-relaxed">
              Secure, stable, scalable data residency. One vault per country. NIMC vNIN v2 integration for identity sovereignty.
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-[8px] text-amber-500 font-mono uppercase">Data Residency Locked</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Open Banking', icon: Globe },
            { label: 'NIMC vNIN v2', icon: Lock },
            { label: 'NRS Compliance', icon: Shield },
            { label: 'T-Zero Settlement', icon: Zap },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-xl">
              <item.icon className="w-3 h-3 text-zinc-500" />
              <span className="text-[9px] text-zinc-400 font-black uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SovereignTriadSchematic;
