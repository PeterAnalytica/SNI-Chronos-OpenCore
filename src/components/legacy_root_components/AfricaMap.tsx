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
import { MapPin, Activity, Shield, Server } from 'lucide-react';

const AfricaMap: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0A192F] rounded-[32px] border border-white/10 overflow-hidden group">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iMC4wNSIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjwvc3ZnPg==')] opacity-50" />
      
      {/* Stylized Africa SVG */}
      <svg 
        viewBox="0 0 800 800" 
        className="w-full h-full max-w-[500px] max-h-[500px] opacity-80 transition-transform duration-1000 group-hover:scale-105"
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
      >
        <path 
          d="M 250 200 C 300 150, 400 150, 450 200 C 500 250, 550 350, 500 450 C 450 550, 400 650, 350 600 C 300 550, 250 450, 200 350 C 150 250, 200 250, 250 200 Z" 
          className="text-[#D4AF37]/20 fill-[#D4AF37]/5"
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Simplified internal borders/regions for tech aesthetic */}
        <path d="M 250 200 L 350 350 L 500 450" className="text-[#D4AF37]/10" strokeDasharray="5,5" />
        <path d="M 450 200 L 350 350 L 350 600" className="text-[#D4AF37]/10" strokeDasharray="5,5" />
        <path d="M 200 350 L 350 350 L 550 350" className="text-[#D4AF37]/10" strokeDasharray="5,5" />
      </svg>

      {/* Lagos Node 01 Pulse */}
      <div className="absolute top-[45%] left-[42%] flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-24 h-24 bg-emerald-500/20 rounded-full animate-ping" />
          <div className="absolute w-16 h-16 bg-emerald-500/30 rounded-full animate-pulse" />
          <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_20px_rgba(16,185,129,1)] z-10" />
        </div>
        
        {/* Node Label */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-black/80 border border-emerald-500/50 backdrop-blur-md px-4 py-2 rounded-xl flex flex-col items-center gap-1 z-20 shadow-2xl">
          <div className="flex items-center gap-2">
            <Server className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Lagos Node 01</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-400">IP: 159.198.43.58</span>
        </div>
      </div>

      {/* Other Nodes (Inactive/Secondary) */}
      <div className="absolute top-[30%] left-[65%] w-2 h-2 bg-[#D4AF37]/50 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
      <div className="absolute top-[65%] left-[55%] w-2 h-2 bg-[#D4AF37]/50 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
      <div className="absolute top-[50%] left-[70%] w-2 h-2 bg-[#D4AF37]/50 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />

      {/* Overlay Stats */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 border border-white/10 rounded-lg backdrop-blur-md">
            <Activity className="w-3 h-3 text-emerald-500" />
            <span className="text-[9px] font-mono text-zinc-300 uppercase tracking-widest">Network Health: 99.99%</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 border border-white/10 rounded-lg backdrop-blur-md">
            <Shield className="w-3 h-3 text-blue-500" />
            <span className="text-[9px] font-mono text-zinc-300 uppercase tracking-widest">TechReg Shield: Active</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-1">Global API Mesh</p>
          <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Sovereign Vault Connected</p>
        </div>
      </div>
    </div>
  );
};

export default AfricaMap;
