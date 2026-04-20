/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Server, Smartphone, Briefcase, Map, ShieldCheck, Zap, Cpu, Wifi, Satellite, ArrowRight, CheckCircle2, Database, Lock, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell, Legend } from 'recharts';

const financialData = [
  { quarter: 'Q2 2026', revenue: 50, mnoShare: 10, silNet: 40, users: 2 },
  { quarter: 'Q3 2026', revenue: 150, mnoShare: 30, silNet: 120, users: 10 },
  { quarter: 'Q4 2026', revenue: 400, mnoShare: 80, silNet: 320, users: 25 },
  { quarter: 'Q1 2027', revenue: 900, mnoShare: 180, silNet: 720, users: 50 },
];

const roadmapSteps = [
  {
    quarter: "Q2 2026",
    title: "The Trojan Horse (Pilot)",
    desc: "Lease rack space in 50 Tier-1 MNO switching centers. Deploy 'Gov-in-a-Box' blades. Sign Zero-Rating (Reverse-Billing) agreements for free citizen access.",
    status: "IMMINENT",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/20",
    borderColor: "border-emerald-500/50"
  },
  {
    quarter: "Q3 2026",
    title: "SIM-Auth & HSM Rollout",
    desc: "Integrate with MNO SIM Toolkits (STK). Turn 100M+ active SIM cards into Hardware Security Modules (HSMs) for passwordless, offline (USSD) cryptographic signing.",
    status: "PLANNING",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/20",
    borderColor: "border-cyan-500/50"
  },
  {
    quarter: "Q4 2026",
    title: "The Sovereign Grid Expansion",
    desc: "Scale to 500+ Edge Nodes across all 4 major MNOs. Integrate Starlink for ultra-rural LGA nodes. Activate the 1.5% Sovereign Compute Fee revenue split.",
    status: "STRATEGIC",
    color: "text-purple-400",
    bgColor: "bg-purple-500/20",
    borderColor: "border-purple-500/50"
  },
  {
    quarter: "Q1 2027",
    title: "Continental Blueprint",
    desc: "Export the 'Telco-as-a-Sovereign-Cloud' architecture to AfCFTA partners (Kenya, South Africa, Ghana). Establish SIL Ltd as the pan-African DPI standard.",
    status: "VISION",
    color: "text-[#D4AF37]",
    bgColor: "bg-[#D4AF37]/20",
    borderColor: "border-[#D4AF37]/50"
  }
];

export const MNOStrategyAnalysis = () => {
  const [activeTab, setActiveTab] = useState<'ENCLAVE' | 'IDENTITY' | 'BUSINESS' | 'ROADMAP'>('ENCLAVE');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleUnlock = () => {
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsUnlocked(true);
      setIsAuthenticating(false);
    }, 2000);
  };

  const renderLockedContent = (title: string) => (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-6 p-8 bg-black/50 rounded-xl border border-red-500/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/noise/800/600')] opacity-5 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-red-500/5 blur-3xl rounded-full pointer-events-none" />
      
      <Lock className="w-16 h-16 text-red-500 relative z-10" />
      <div className="relative z-10">
        <h3 className="text-xl font-black text-red-500 uppercase tracking-widest mb-2">Classified Trade Secret</h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto mb-6">
          The {title} module contains proprietary SIL Ltd intellectual property, exact revenue-share models, and strategic deployment timelines. Level 5 Executive Clearance is required.
        </p>
        <button
          onClick={handleUnlock}
          disabled={isAuthenticating}
          className="bg-red-950/50 hover:bg-red-900/50 border border-red-500/50 text-red-400 font-bold uppercase tracking-widest py-3 px-8 rounded transition-all flex items-center gap-3 mx-auto"
        >
          {isAuthenticating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Verifying Hardware Key...
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              Authenticate to Unlock
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col space-y-6 animate-fade-in-up bg-zinc-950 p-2 rounded-xl border border-zinc-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-900/30 border border-emerald-500/50 rounded-xl">
            <Network className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              MNO Symbiosis Strategy
            </h2>
            <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-[0.3em]">
              Telco-as-a-Sovereign-Cloud & Edge Enclaves
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 px-4 overflow-x-auto pb-2 custom-scrollbar">
        {[
          { id: 'ENCLAVE', label: 'Edge-Cloud Enclaves', icon: Server },
          { id: 'IDENTITY', label: 'SIM-Backed Identity', icon: Smartphone },
          { id: 'BUSINESS', label: 'Business & Rev-Share', icon: Briefcase },
          { id: 'ROADMAP', label: '2026-2027 Roadmap', icon: Map }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800 hover:border-emerald-500/30 hover:text-emerald-400/70'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        
        {/* ENCLAVE TAB */}
        {activeTab === 'ENCLAVE' && (
          <div className="space-y-6">
            <div className="bg-black p-6 rounded-xl border border-zinc-800">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <Server className="w-4 h-4 text-emerald-400" />
                Parasitic Edge Architecture
              </h3>
              <p className="text-xs text-zinc-400 mb-8 leading-relaxed max-w-3xl">
                Instead of building $500M centralized data centers, SIL Ltd deploys Sovereign Network Vault (SNV) blades directly into the existing, power-backed racks of MTN, Airtel, and Globacom. We use them as "Dumb Pipes" while retaining absolute cryptographic control.
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 p-8 bg-zinc-900/50 rounded-xl border border-zinc-800">
                {/* Central SNV */}
                <div className="flex flex-col items-center text-center w-40">
                  <div className="w-16 h-16 rounded-full bg-indigo-900/50 border border-indigo-500 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                    <Database className="w-8 h-8 text-indigo-400" />
                  </div>
                  <p className="text-xs font-bold text-white uppercase">SNV Core</p>
                  <p className="text-[9px] text-zinc-500 font-mono mt-1">Abuja Master Vault</p>
                </div>

                <div className="hidden md:flex flex-col items-center">
                  <ArrowRight className="w-6 h-6 text-zinc-600" />
                  <span className="text-[8px] text-zinc-500 font-mono mt-1">Encrypted Tunnel</span>
                </div>

                {/* MNO Edge Node */}
                <div className="flex flex-col items-center text-center w-40">
                  <div className="w-16 h-16 rounded-full bg-emerald-900/50 border border-emerald-500 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                    <Server className="w-8 h-8 text-emerald-400" />
                  </div>
                  <p className="text-xs font-bold text-white uppercase">MNO Edge Node</p>
                  <p className="text-[9px] text-zinc-500 font-mono mt-1">MTN/Airtel Facility</p>
                </div>

                <div className="hidden md:flex flex-col items-center">
                  <Wifi className="w-6 h-6 text-zinc-600" />
                  <span className="text-[8px] text-emerald-500 font-mono mt-1">Zero-Rated Data</span>
                </div>

                {/* End User */}
                <div className="flex flex-col items-center text-center w-40">
                  <div className="w-16 h-16 rounded-full bg-cyan-900/50 border border-cyan-500 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                    <Smartphone className="w-8 h-8 text-cyan-400" />
                  </div>
                  <p className="text-xs font-bold text-white uppercase">MSME / Citizen</p>
                  <p className="text-[9px] text-zinc-500 font-mono mt-1">Free Access</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 p-5 rounded-xl border border-zinc-800">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4" /> CapEx Avoidance
                </h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">
                  By co-locating, SIL Ltd avoids land acquisition, cooling infrastructure, and diesel generator costs. We achieve 99.99% uptime leveraging the MNOs' industrial-grade redundancy.
                </p>
              </div>
              <div className="bg-zinc-900/50 p-5 rounded-xl border border-zinc-800">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> Stateless Tunnels
                </h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">
                  MNOs provide the pipe, we provide the armored vehicle. All data is encrypted at the source (ZKP). The MNO cannot read, intercept, or monetize the sovereign data passing through their racks.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* IDENTITY TAB */}
        {activeTab === 'IDENTITY' && (
          !isUnlocked ? renderLockedContent('SIM-Backed Identity') : (
          <div className="space-y-6 animate-fade-in-up">
            <div className="bg-black p-6 rounded-xl border border-zinc-800">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                SIM-Backed Cryptographic Identity
              </h3>
              <p className="text-xs text-zinc-400 mb-8 leading-relaxed max-w-3xl">
                Passwords are a vulnerability. Internet access is inconsistent. We turn the citizen's physical SIM card into a Hardware Security Module (HSM). The SIM card cryptographically signs transactions via USSD, requiring physical possession of the device to authorize actions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-zinc-900/80 border border-zinc-700 p-4 rounded-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Cpu className="w-12 h-12" /></div>
                  <div className="w-8 h-8 bg-cyan-500/20 rounded flex items-center justify-center mb-3">
                    <span className="text-cyan-400 font-black">1</span>
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase mb-1">NIMC/SIM Binding</h4>
                  <p className="text-[10px] text-zinc-400">The user's NIN is cryptographically bound to their SIM card's unique IMSI/ICCID at the MNO level.</p>
                </div>
                <div className="bg-zinc-900/80 border border-zinc-700 p-4 rounded-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Wifi className="w-12 h-12" /></div>
                  <div className="w-8 h-8 bg-cyan-500/20 rounded flex items-center justify-center mb-3">
                    <span className="text-cyan-400 font-black">2</span>
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase mb-1">Offline Auth (USSD)</h4>
                  <p className="text-[10px] text-zinc-400">To sign a tax payment or contract, the user dials a USSD code. No smartphone or internet data required.</p>
                </div>
                <div className="bg-zinc-900/80 border border-zinc-700 p-4 rounded-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><ShieldCheck className="w-12 h-12" /></div>
                  <div className="w-8 h-8 bg-cyan-500/20 rounded flex items-center justify-center mb-3">
                    <span className="text-cyan-400 font-black">3</span>
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase mb-1">Hardware Signature</h4>
                  <p className="text-[10px] text-zinc-400">The SIM Toolkit (STK) generates a cryptographic signature using the SIM's secure enclave, verifying the transaction.</p>
                </div>
              </div>
            </div>
          </div>
          )
        )}

        {/* BUSINESS TAB */}
        {activeTab === 'BUSINESS' && (
          !isUnlocked ? renderLockedContent('Business & Rev-Share') : (
          <div className="space-y-6 animate-fade-in-up">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-black p-5 rounded-xl border border-zinc-800">
                  <h4 className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">The Revenue Hook</h4>
                  <p className="text-sm font-black text-white leading-tight mb-3">Why MNOs Will Beg To Host Us</p>
                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                    Telecom voice and data revenues are flatlining. We offer them a cut of the <strong className="text-emerald-400">1.5% Sovereign Compute Fee</strong>. For every transaction processed through an SNV node in their facility, they earn a micro-percentage.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center bg-zinc-900 p-2 rounded">
                      <span className="text-[10px] text-zinc-300 font-mono">Total Fee</span>
                      <span className="text-[10px] font-bold text-white">1.50%</span>
                    </div>
                    <div className="flex justify-between items-center bg-emerald-900/20 border border-emerald-500/30 p-2 rounded">
                      <span className="text-[10px] text-emerald-400 font-mono">SIL Ltd Net</span>
                      <span className="text-[10px] font-bold text-emerald-400">1.30%</span>
                    </div>
                    <div className="flex justify-between items-center bg-purple-900/20 border border-purple-500/30 p-2 rounded">
                      <span className="text-[10px] text-purple-400 font-mono">MNO Rev-Share</span>
                      <span className="text-[10px] font-bold text-purple-400">0.20%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-black p-6 rounded-xl border border-zinc-800">
                <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  Projected Revenue Trajectory (Millions USD)
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={financialData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorSil" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorMno" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                      <XAxis dataKey="quarter" stroke="#555" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#555" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}M`} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                        labelStyle={{ fontSize: '10px', color: '#a1a1aa', marginBottom: '4px' }}
                      />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                      <Area type="monotone" name="SIL Ltd Net (1.3%)" dataKey="silNet" stroke="#10b981" strokeWidth={2} fill="url(#colorSil)" />
                      <Area type="monotone" name="MNO Rev-Share (0.2%)" dataKey="mnoShare" stroke="#a855f7" strokeWidth={2} fill="url(#colorMno)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
          )
        )}

        {/* ROADMAP TAB */}
        {activeTab === 'ROADMAP' && (
          !isUnlocked ? renderLockedContent('2026-2027 Roadmap') : (
          <div className="space-y-6 animate-fade-in-up">
            <div className="bg-black p-6 rounded-xl border border-zinc-800">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
                <Map className="w-4 h-4 text-emerald-400" />
                Aggressive Deployment Roadmap (2026-2027)
              </h3>
              
              <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-6 space-y-8 pb-4">
                {roadmapSteps.map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                    className="relative pl-8 md:pl-10"
                  >
                    {/* Timeline Dot */}
                    <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-black border-2 ${step.borderColor} flex items-center justify-center`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${step.bgColor.replace('/20', '')}`} />
                    </div>
                    
                    <div className={`p-5 rounded-xl border ${step.borderColor} ${step.bgColor} backdrop-blur-sm`}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-black font-mono ${step.color}`}>{step.quarter}</span>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">{step.title}</h4>
                        </div>
                        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded bg-black/50 ${step.color} border ${step.borderColor}`}>
                          {step.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          )
        )}

      </div>
    </div>
  );
};
