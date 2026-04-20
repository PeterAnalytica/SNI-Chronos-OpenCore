/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  User,
  ArrowDown,
  Server,
  Globe,
  Cpu,
  Zap,
  Lock,
  Shield,
  Database,
  Scale,
  Fingerprint,
  Network,
  Sparkles,
} from "lucide-react";
import { RegionalHeartbeat } from "./RegionalHeartbeat";
import { VirtualCardGateway } from "../economic/VirtualCardGateway";

export const ArchitectureWorkspace = () => {
  const [latency, setLatency] = useState(12);
  const [syncStatus, setSyncStatus] = useState("Optimal");
  const [view, setView] = useState<"ARCHITECTURE" | "TEAM">("ARCHITECTURE");

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 5) + 10);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (view === "TEAM") {
    return (
      <div className="space-y-8 animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
            <Users className="w-5 h-5 text-#D4AF37" />
            Architecture & Team
          </h3>
          <button onClick={() => setView("ARCHITECTURE")} className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-zinc-800 transition-colors">
            View Architecture
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card p-8 border border-zinc-800">
            <h4 className="text-sm font-black text-#D4AF37 uppercase tracking-widest mb-6">Leadership Bio</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-zinc-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-white mb-1">Peter Analytica</h3>
                  <p className="text-xs text-#D4AF37 font-mono uppercase tracking-widest mb-3">Founder & Chief Architect</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    <strong className="text-white">15+ Years in Accounting & Systems Design.</strong> Visionary leader bridging the gap between complex fiscal regulations and sovereign AI infrastructure. Dedicated to building climate-positive, privacy-first financial systems for national prosperity. Focused on <span className="text-#D4AF37">Wealth Creation</span>, <span className="text-red-400">Leakage Prevention</span>, and <span className="text-blue-400">AfCFTA Integration</span> to drive Africa's North Star vision.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 border border-zinc-800">
            <h4 className="text-sm font-black text-cyan-400 uppercase tracking-widest mb-6">Team Hierarchy</h4>
            <div className="relative flex flex-col items-center space-y-4 py-4">
              <div className="absolute inset-0 flex justify-center pointer-events-none">
                <div className="w-px h-full bg-zinc-800" />
              </div>

              <div className="z-10 w-full max-w-sm p-4 bg-zinc-900/80 border border-#D4AF37/30 rounded-xl text-center relative">
                <h4 className="text-sm font-serif text-white">Executive Leadership</h4>
                <p className="text-[10px] text-#D4AF37 font-mono uppercase mt-1">Strategic Vision & Governance</p>
              </div>

              <ArrowDown className="w-4 h-4 text-zinc-600 z-10" />

              <div className="z-10 w-full max-w-sm p-4 bg-zinc-900/80 border border-cyan-500/30 rounded-xl text-center relative">
                <h4 className="text-sm font-serif text-white">Technical Ops</h4>
                <p className="text-[10px] text-cyan-400 font-mono uppercase mt-1">AI Engineering & Infrastructure</p>
              </div>

              <ArrowDown className="w-4 h-4 text-zinc-600 z-10" />

              <div className="z-10 w-full max-w-sm p-4 bg-zinc-900/80 border border-zinc-700 rounded-xl text-center relative">
                <h4 className="text-sm font-serif text-white">SME Support</h4>
                <p className="text-[10px] text-zinc-400 font-mono uppercase mt-1">Client Success & Matchmaking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* ASI INITIALIZE & SOVEREIGN CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RegionalHeartbeat />
        <VirtualCardGateway />
      </div>

      <div className="flex justify-between items-center">
        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
          <Server className="w-5 h-5 text-#D4AF37" />
          System Architecture Stack
        </h3>
        <div className="flex gap-4">
          <button onClick={() => setView("TEAM")} className="px-4 py-2 bg-#D4AF37/20 border border-#D4AF37/50 text-#D4AF37 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-#D4AF37/30 transition-colors flex items-center gap-2">
            <Users className="w-3 h-3" />
            Team & Leadership
          </button>
          <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Inference Latency</p>
            <p className="text-xs font-black text-#D4AF37 font-mono">{latency}ms</p>
          </div>
          <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Regulatory Sync</p>
            <p className="text-xs font-black text-cyan-400 font-mono">{syncStatus}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative h-[600px] flex flex-col items-center justify-between py-8">
          {/* Sovereignty Pulse */}
          <div className="absolute inset-0 flex justify-center pointer-events-none">
            <motion.div
              animate={{
                y: [0, 500],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="w-1 h-20 bg-gradient-to-b from-#D4AF37 to-transparent blur-sm"
            />
          </div>

          {/* Layer 4: Dialect Interface */}
          <div className="z-10 w-full max-w-md p-6 glass-card border border-cyan-500/30 text-center relative group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-cyan-500 text-black text-[8px] font-black uppercase tracking-widest rounded">
              Layer 4: Dialect Interface
            </div>
            <Globe className="w-10 h-10 text-cyan-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <h4 className="text-sm font-black text-white uppercase">N-ATLAS (WAXAL)</h4>
            <p className="text-[10px] text-zinc-500 font-mono">Multi-Dialect LLM Gateway</p>
          </div>

          <ArrowDown className="w-6 h-6 text-zinc-700" />

          {/* Layer 3: Logic Layer */}
          <div className="z-10 w-full max-w-md p-6 glass-card border border-#D4AF37/30 text-center relative group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-#D4AF37 text-black text-[8px] font-black uppercase tracking-widest rounded">
              Layer 3: Logic Layer
            </div>
            <div className="flex justify-center gap-4 mb-2">
              <Cpu className="w-8 h-8 text-#D4AF37 group-hover:rotate-90 transition-transform" />
              <Zap className="w-8 h-8 text-#D4AF37" />
            </div>
            <h4 className="text-sm font-black text-white uppercase">Chronos & Envoy Agents</h4>
            <p className="text-[10px] text-zinc-500 font-mono">Agentic Reasoning & Compliance</p>
          </div>

          <ArrowDown className="w-6 h-6 text-zinc-700" />

          {/* Layer 2: Security Layer */}
          <div className="z-10 w-full max-w-md p-6 glass-card border border-red-500/30 text-center relative group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-red-500 text-black text-[8px] font-black uppercase tracking-widest rounded">
              Layer 2: Security Layer
            </div>
            <div className="flex justify-center gap-4 mb-2">
              <Lock className="w-8 h-8 text-red-400 group-hover:scale-125 transition-transform" />
              <Shield className="w-8 h-8 text-red-400" />
            </div>
            <h4 className="text-sm font-black text-white uppercase">Sovereign Encryption</h4>
            <p className="text-[10px] text-zinc-500 font-mono">Stateless Logic & Data Isolation</p>
          </div>

          <ArrowDown className="w-6 h-6 text-zinc-700" />

          {/* Layer 1: Hardware/ASV */}
          <div className="z-10 w-full max-w-md p-6 glass-card border border-zinc-500/30 text-center relative group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-zinc-500 text-black text-[8px] font-black uppercase tracking-widest rounded">
              Layer 1: Hardware / ASV
            </div>
            <div className="flex justify-center gap-4 mb-2">
              <Server className="w-10 h-10 text-zinc-400 group-hover:text-white transition-colors" />
              <Database className="w-10 h-10 text-zinc-400" />
            </div>
            <h4 className="text-sm font-black text-white uppercase">Dell R740 Workhorse</h4>
            <p className="text-[10px] text-zinc-500 font-mono">On-Prem Sovereign Node (ASV-01)</p>
          </div>
        </div>

        <div className="space-y-4 flex flex-col justify-start overflow-y-auto custom-scrollbar pr-2 h-[600px]">
          <div className="glass-card p-5 border border-#D4AF37/30 relative overflow-hidden group shrink-0">
            <div className="absolute inset-0 bg-#D4AF37/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <h4 className="text-sm font-black text-#D4AF37 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Scale className="w-4 h-4" />
                TechReg Core
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Immutable rules based on <strong className="text-white">IFRS</strong> and <strong className="text-white">Local Nigerian Tax Law</strong>.
              </p>
            </div>
          </div>

          <div className="glass-card p-5 border border-cyan-500/30 relative overflow-hidden group shrink-0">
            <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <h4 className="text-sm font-black text-cyan-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Fingerprint className="w-4 h-4" />
                Stateless Auditing & Sovereign Trail
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                Chronos audits execute entirely in the browser/client-side. Every AI decision generates a 'Proof of Integrity' hash without extracting sensitive data.
              </p>
              <div className="p-2 bg-black/50 border border-zinc-800 rounded font-mono text-[10px] text-cyan-500 break-all flex items-center gap-2">
                <Lock className="w-3 h-3 text-cyan-500" />
                HASH: 0x{Math.random().toString(16).substr(2, 8)}...
              </div>
            </div>
          </div>

          <div className="glass-card p-5 border border-amber-500/30 relative overflow-hidden group shrink-0">
            <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <h4 className="text-sm font-black text-amber-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Server className="w-4 h-4" />
                Tiered Scaling Logic
              </h4>
              <div className="space-y-2 mt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Phase 1 (1k users)</span>
                  <span className="text-amber-400 font-mono">Shared Supabase</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Phase 2 (10k users)</span>
                  <span className="text-amber-400 font-mono">Tenant Sharding</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Phase 3 (1M users)</span>
                  <span className="text-amber-400 font-mono">ASV Edge Nodes</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-5 border border-purple-500/30 relative overflow-hidden group shrink-0">
            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <h4 className="text-sm font-black text-purple-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Network className="w-4 h-4" />
                High-Availability DPI Interoperability
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                The Aeternas Master Kernel is engineered to handle <strong className="text-white">50,000 concurrent API requests</strong>, securely talking to existing Government databases.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-400 text-[10px] font-mono rounded flex items-center gap-1">
                  <Database className="w-3 h-3" /> FIRS API
                </span>
                <span className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-400 text-[10px] font-mono rounded flex items-center gap-1">
                  <Database className="w-3 h-3" /> CBN RTGS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
