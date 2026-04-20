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
  Building2,
  Cloud,
  Cpu,
} from "lucide-react";

export const InfraWorkspace = () => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
          <Building2 className="w-5 h-5 text-#D4AF37" />
          Sovereign Estate
        </h3>
        <div className="px-3 py-1 bg-#D4AF37/20 border border-#D4AF37/50 rounded text-#D4AF37 text-[10px] font-black uppercase tracking-widest">
          Architecture: Privacy-Preserving Agentic Edge Computing
        </div>
      </div>

      <div className="glass-card p-8 border border-zinc-800 relative min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Cloud at the top */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <Cloud className="w-12 h-12 text-cyan-500/50" />
          <span className="text-[10px] font-mono text-cyan-400 mt-2 uppercase tracking-widest">
            Global Cloud
          </span>
        </div>

        {/* Insights line going up */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-#D4AF37/0 via-cyan-500 to-cyan-500/0">
          <motion.div
            animate={{ y: [128, 0], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-1 h-4 bg-cyan-400 rounded-full -ml-[1.5px]"
          />
          <span className="absolute top-1/2 left-4 -translate-y-1/2 text-[10px] font-mono text-cyan-400 uppercase tracking-widest whitespace-nowrap">
            Insights Only
          </span>
        </div>

        {/* Center Node */}
        <div className="relative z-10 flex flex-col items-center mt-24">
          <div className="w-48 h-24 bg-zinc-900 border border-#D4AF37/50 rounded-lg shadow-[0_0_30px_rgba(212,175,55,0.2)] flex items-center justify-center relative transform perspective-1000 rotate-x-12">
            {/* Pulse */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-#D4AF37 rounded-full animate-ping opacity-20" />
              <div className="w-6 h-6 bg-#D4AF37 rounded-full shadow-[0_0_20px_rgba(212,175,55,1)] flex items-center justify-center">
                <Cpu className="w-3 h-3 text-zinc-900" />
              </div>
            </div>
            <div className="absolute -bottom-8 text-[10px] font-black text-#D4AF37 uppercase tracking-widest whitespace-nowrap text-center">
              Dell R740 Node
              <br />
              <span className="text-zinc-500">(Chronos AI Agent)</span>
            </div>
          </div>
        </div>

        {/* 12 Modules connected to the node */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] mt-12 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30 * (Math.PI / 180);
            const radius = 160;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <div className="w-3 h-3 bg-zinc-800 border border-zinc-600 rounded-full -ml-1.5 -mt-1.5 flex items-center justify-center">
                  <div className="w-1 h-1 bg-#D4AF37/50 rounded-full" />
                </div>

                {/* Connection line to center */}
                <svg
                  className="absolute top-0 left-0 overflow-visible"
                  style={{ zIndex: -1 }}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2={-x}
                    y2={-y}
                    stroke="rgba(16, 185, 129, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Data particle moving from edge to center (Data never leaves local node) */}
                <motion.div
                  animate={{
                    x: [0, -x],
                    y: [0, -y],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    delay: i * 0.2,
                    ease: "linear",
                  }}
                  className="absolute top-0 left-0 w-2 h-2 bg-#D4AF37 rounded-full -ml-[4px] -mt-[4px]"
                />
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-8 text-center w-full">
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
            Local Data Processing • Zero Egress • Sovereign Control
          </p>
        </div>
      </div>
    </div>
  );
};
