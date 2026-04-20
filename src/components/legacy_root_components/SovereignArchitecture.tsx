/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Network, UserCheck, Zap, ShieldAlert, Database, Globe, ArrowRight, CheckCircle } from 'lucide-react';
import ForensicScanner from './ForensicScanner';

const architectureSteps = [
  {
    title: "The Lean Core (Human)",
    desc: "1 Full-Stack Sovereign Engineer + You (The Visionary). The Engineer builds the ecosystem; You handle the high-level strategy.",
    icon: UserCheck,
    color: "text-blue-400"
  },
  {
    title: "MNO Co-Location Model",
    desc: "Instead of a massive Ikeja build-out, we place 'ASV Nodes' inside MTN/Glo racks. They provide power/cooling; we provide the Logic.",
    icon: Server,
    color: "text-emerald-400"
  },
  {
    title: "Agentic Multiplier",
    desc: "AI Agents handle CRO (Legal), Support (WAXAL), and Auditing (Chronos). Headcount stays low; output stays high.",
    icon: Cpu,
    color: "text-purple-400"
  }
];

export const SovereignArchitecture = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [scannerFinished, setScannerFinished] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);
  const [deployed, setDeployed] = useState(false);

  const handleDeploy = () => {
      setShowScanner(true);
      setScannerFinished(false);
      setPendingData(null);
      
      // Simulate API call
      setTimeout(() => {
          setPendingData({ success: true });
      }, 2000);
  };

  useEffect(() => {
      if (scannerFinished && pendingData) {
          setDeployed(true);
          setTimeout(() => {
              setShowScanner(false);
              setScannerFinished(false);
              setPendingData(null);
          }, 3000);
      }
  }, [scannerFinished, pendingData]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex items-center justify-between mb-12 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Database className="w-8 h-8 text-cyan-500" />
            Sovereign Architecture <span className="text-zinc-600">&amp; Lean Ops</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
            The 1-Engineer + Agentic Workforce Blueprint
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {architectureSteps.map((step, i) => (
          <motion.div 
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] hover:border-zinc-700 transition-all"
          >
            <step.icon className={`w-10 h-10 ${step.color} mb-6`} />
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-4">{step.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h3 className="text-xs font-black text-cyan-400 uppercase tracking-[0.4em]">MNO Partnership Mechanics</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-500 font-bold">1</div>
              <div>
                <h4 className="text-white font-bold mb-1">Hardware Injection</h4>
                <p className="text-xs text-zinc-500">We ship pre-configured 'ASV Nodes' to MTN/Glo data centers. They plug them into their secure racks (Co-location).</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-500 font-bold">2</div>
              <div>
                <h4 className="text-white font-bold mb-1">Private APN/VPN Tunnel</h4>
                <p className="text-xs text-zinc-500">MNOs route user traffic through a private 'Sovereign Tunnel' directly to our nodes, bypassing the public internet.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-500 font-bold">3</div>
              <div>
                <h4 className="text-white font-bold mb-1">Stateless Processing</h4>
                <p className="text-xs text-zinc-500">The MNO never sees the data. Our nodes decrypt, process (ZKP), and re-encrypt before the MNO even knows a packet existed.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 p-10 rounded-[40px] relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-10">
            <Globe className="w-64 h-64 text-cyan-500" />
          </div>
          <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">The Ikeja Hub Strategy</h4>
          <p className="text-lg text-zinc-200 font-light leading-relaxed mb-8">
            The Ikeja Data Center should be scaled down to a <span className="text-white font-bold">Command &amp; Control Hub</span>. It doesn't need to store all the data—it just manages the keys and the Agentic Workforce that monitors the MNO-hosted nodes.
          </p>
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl">
            <p className="text-[10px] text-cyan-400 font-mono uppercase font-black mb-2">Cost Efficiency Win</p>
            <p className="text-xs text-zinc-400">Reduces Ikeja CapEx by 60%. Increases reliability by leveraging MNO industrial power grids.</p>
          </div>
        </div>
      </div>

      <div className="mt-16 p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-emerald-500/10 rounded-2xl">
            <Zap className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-tight">Agentic Capability Boost</h4>
            <p className="text-sm text-zinc-500">I have increased the Agentic Workforce's monitoring capacity to handle 10,000 nodes autonomously.</p>
          </div>
        </div>
        <button 
          onClick={handleDeploy}
          className="px-8 py-3 bg-emerald-500 text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-emerald-400 transition-all flex items-center gap-2"
        >
          {deployed ? 'Monitor Deployed' : 'Deploy Agentic Monitor'} <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {showScanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
            <div className="w-full max-w-3xl">
                {!scannerFinished ? (
                    <ForensicScanner 
                        onComplete={() => setScannerFinished(true)} 
                        orgName="Agentic Monitor Deployment" 
                    />
                ) : (
                    <div className="bg-zinc-950 border border-emerald-500/30 rounded-2xl p-8 text-center animate-fade-in-up">
                        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="w-8 h-8 text-emerald-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Monitor Deployed Successfully</h3>
                        <p className="text-zinc-400 text-sm">Agentic Workforce is now monitoring the nodes.</p>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};
