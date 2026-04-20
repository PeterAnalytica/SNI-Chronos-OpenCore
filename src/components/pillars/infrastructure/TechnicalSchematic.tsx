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

export const TechnicalSchematic = () => {
  return (
    <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden relative">
      <h2 className="text-2xl font-black text-white mb-12 flex items-center gap-3">
        <div className="w-4 h-4 bg-cyan-500 rounded-full animate-pulse" />
        GLOBAL DATA FLOW SCHEMATIC (v2026.3)
      </h2>

      <div className="relative h-[500px] w-full flex items-center justify-center">
        {/* 🌍 CENTRAL HUB: SIL SOVEREIGN CORE */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="z-10 w-48 h-48 bg-blue-600 rounded-full flex flex-col items-center justify-center text-center p-4 shadow-[0_0_50px_rgba(37,99,235,0.5)] border-4 border-blue-400"
        >
          <p className="text-white font-black text-lg leading-tight">SIL SOVEREIGN CORE</p>
          <p className="text-blue-200 text-[8px] font-mono mt-2 uppercase tracking-widest">Lagos Node-01</p>
        </motion.div>

        {/* 🛰️ REGIONAL NODES */}
        <Node position="top-0 left-1/2 -translate-x-1/2" label="UK / EU" sub="GDPR / AI ACT" color="bg-indigo-500" delay={0.2} />
        <Node position="bottom-0 left-1/2 -translate-x-1/2" label="SINGAPORE" sub="MAS / NAIIP" color="bg-red-500" delay={0.4} />
        <Node position="left-0 top-1/2 -translate-y-1/2" label="NORTH AMERICA" sub="USA / CANADA" color="bg-blue-400" delay={0.6} />
        <Node position="right-0 top-1/2 -translate-y-1/2" label="ASIA PACIFIC" sub="INDIA / CHINA" color="bg-orange-500" delay={0.8} />

        {/* ⚡ DATA LINES */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.line x1="50%" y1="50%" x2="50%" y2="10%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.line x1="50%" y1="50%" x2="50%" y2="90%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.line x1="50%" y1="50%" x2="10%" y2="50%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.line x1="50%" y1="50%" x2="90%" y2="50%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }} />
        </svg>

        {/* 🤖 AGENTIC OVERLAY */}
        <div className="absolute top-4 right-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-700 backdrop-blur-md max-w-[200px]">
          <p className="text-[10px] font-bold text-cyan-400 uppercase mb-2">Agentic Monitoring</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[8px]">
              <span className="text-slate-400">UK Compliance</span>
              <span className="text-green-400">SYNCED</span>
            </div>
            <div className="flex justify-between items-center text-[8px]">
              <span className="text-slate-400">SG Tax Engine</span>
              <span className="text-green-400">ACTIVE</span>
            </div>
            <div className="flex justify-between items-center text-[8px]">
              <span className="text-slate-400">US Bias Audit</span>
              <span className="text-yellow-400">PENDING</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-6 text-center">
        <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Identity Anchor</p>
          <p className="text-sm font-black text-white">vNIN Protocol</p>
        </div>
        <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Settlement Layer</p>
          <p className="text-sm font-black text-white">Pi Network P20</p>
        </div>
        <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Audit Engine</p>
          <p className="text-sm font-black text-white">Chronos AI</p>
        </div>
      </div>
    </div>
  );
};

const Node = ({ position, label, sub, color, delay }: { position: string, label: string, sub: string, color: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    className={`absolute ${position} w-32 h-32 ${color} rounded-2xl flex flex-col items-center justify-center text-center p-2 shadow-xl border-2 border-white/20`}
  >
    <p className="text-white font-bold text-[10px] leading-tight">{label}</p>
    <p className="text-white/60 text-[8px] font-mono mt-1 uppercase">{sub}</p>
  </motion.div>
);
