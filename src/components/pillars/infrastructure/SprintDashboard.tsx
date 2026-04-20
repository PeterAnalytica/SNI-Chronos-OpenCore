/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Sparkles,
  Globe,
  Rocket,
  Users,
} from "lucide-react";

export const SprintDashboard = () => {
  const tracks = [
    {
      title: "LiteRT Edge Deployment",
      subtitle: "Hardware Sync",
      progress: 45,
      color: "gold",
      icon: Cpu,
    },
    {
      title: "TPU Model Fine-Tuning",
      subtitle: "Dialect Deep-Dive",
      progress: 30,
      color: "cyan",
      icon: Sparkles,
    },
    {
      title: "GKE Orchestration Scaling",
      subtitle: "National Expansion",
      progress: 15,
      color: "indigo",
      icon: Globe,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
          <Rocket className="w-5 h-5 text-#D4AF37" />
          Q2 2026 Sprint Dashboard (April - June)
        </h3>
        <div className="flex items-center gap-2 px-3 py-1 bg-#D4AF37/20 border border-#D4AF37/50 rounded text-#D4AF37 text-[10px] font-black uppercase tracking-widest">
          <div className="w-2 h-2 rounded-full bg-#D4AF37 animate-pulse" />
          Active Sprint
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tracks.map((track, i) => (
          <div key={i} className="glass-card p-6 border border-zinc-800 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 bg-${track.color}-500/20 border border-${track.color}-500/30 rounded-xl`}>
                <track.icon className={`w-6 h-6 text-${track.color}-400`} />
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 mb-1">
                  <Users className="w-3 h-3 text-zinc-500" />
                  <span className="text-[8px] text-zinc-500 font-black uppercase">Google Mentor</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-#D4AF37" />
                </div>
              </div>
            </div>

            <h4 className="text-sm font-black text-white uppercase mb-1">{track.title}</h4>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-6">{track.subtitle}</p>

            <div className="mt-auto space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-zinc-500 uppercase">Progress</span>
                <span className={`text-${track.color}-400`}>{track.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${track.progress}%` }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  className={`h-full bg-${track.color}-500`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6 border border-zinc-800 bg-zinc-950/30">
        <h4 className="text-xs font-black text-white uppercase tracking-widest mb-4">Sprint Timeline</h4>
        <div className="flex justify-between px-4 relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-800 -translate-y-1/2" />
          {["April", "May", "June"].map((month, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center">
              <div className={`w-4 h-4 rounded-full border-2 border-zinc-900 mb-2 ${i === 0 ? 'bg-#D4AF37' : 'bg-zinc-800'}`} />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">{month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
