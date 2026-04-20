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
import { Shield, Users, ArrowRight, Globe2 } from 'lucide-react';

interface PortalSelectorProps {
  onSelect: (portal: 'governor' | 'client' | 'bypass') => void;
}

export const PortalSelector: React.FC<PortalSelectorProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-[#0a192f] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="text-center mb-12 z-10">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-[#112240] border border-[#d4af37]/30 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.15)]">
            <Globe2 className="w-8 h-8 text-[#d4af37]" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
          SIL <span className="text-[#d4af37]">LTD</span>
        </h1>
        <p className="text-[#8892b0] font-mono text-sm uppercase tracking-widest max-w-md mx-auto">
          Sovereign Infrastructure Logic • Global DPI Gateway
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl z-10">
        {/* Governor Console Card */}
        <button 
          onClick={() => onSelect('governor')}
          className="group relative bg-[#112240]/80 backdrop-blur-sm border border-[#d4af37]/20 p-8 rounded-2xl text-left hover:border-[#d4af37]/60 transition-all duration-500 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-[#0a192f] border border-[#d4af37]/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Shield className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Governor's Console</h2>
            <p className="text-[#8892b0] text-sm mb-8 line-clamp-2">
              Secure administrative access for Global Node management, Forensic Auditing, and RaaC deployment.
            </p>
            <div className="flex items-center text-[#d4af37] text-xs font-bold uppercase tracking-wider">
              Authenticate via MAu-Sig <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </button>

        {/* Client Portal Card */}
        <button 
          onClick={() => onSelect('client')}
          className="group relative bg-zinc-900/80 backdrop-blur-sm border border-blue-500/20 p-8 rounded-2xl text-left hover:border-blue-500/60 transition-all duration-500 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-black border border-blue-500/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Client & Citizen Portal</h2>
            <p className="text-zinc-400 text-sm mb-8 line-clamp-2">
              Secure gateway for enterprise clients to upload audit data, view tax shields, and initiate dispute resolution.
            </p>
            <div className="flex items-center text-blue-400 text-xs font-bold uppercase tracking-wider">
              Enter Secure Portal <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </button>
      </div>

      <div className="mt-16 text-center z-10">
        <button 
          onClick={() => onSelect('bypass')}
          className="mb-4 px-6 py-3 bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-[#d4af37] text-xs font-black uppercase tracking-[0.3em] rounded-xl transition-all border border-[#d4af37]/30 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
        >
          [SYSTEM OVERRIDE] Bypass to Dashboard
        </button>
        <p className="text-[10px] text-[#8892b0] font-mono uppercase tracking-widest">
          System Status: <span className="text-green-500">All Nodes Operational</span> • acasovereign.online
        </p>
      </div>
    </div>
  );
};
