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
import { 
    Globe, Shield, Zap, Rocket, ChevronRight, Landmark, 
    FileText, Gavel, Cpu, Lock, Activity, TrendingUp,
    ShieldCheck, Sparkles, Database, Compass, Award,
    Network, Target, Landmark as Building, Scale, Flag
} from 'lucide-react';
import { BlueprintStep, ComplianceShard } from '../../types';

const BLUEPRINT_DATA: BlueprintStep[] = [
    { year: 2026, phase: "Dominion ASV", jurisdictions: ['NG'], milestones: ["Ratify Ikeja/Abuja Hubs", "1M MSME Onboarding", "IFMIS Forensic Ingestion"], revenueTargetUsd: 45000000, status: 'ACTIVE' },
    /* Fix: Corrected typo 'SOUTH_AF_AFRICA' to 'SOUTH_AFRICA' to align with Jurisdiction type */
    { year: 2027, phase: "Pan-African Grid", jurisdictions: ['GHANA', 'KENYA', 'RWANDA', 'ETHIOPIA', 'SOUTH_AFRICA'], milestones: ["15-Country Fortress Rollout", "MauSign Regional PKI", "Central Bank Bridge"], revenueTargetUsd: 280000000, status: 'PLANNED' },
    { year: 2028, phase: "Silk Road Corridor", jurisdictions: ['UAE', 'INDIA', 'CHINA'], milestones: ["Dubai Data Embassy", "INR/cNGN Swap Rails", "DPDP Act Compliance"], revenueTargetUsd: 850000000, status: 'PLANNED' },
    { year: 2029, phase: "Atlantic Bridge", jurisdictions: ['USA_TEXAS', 'UK', 'CANADA'], milestones: ["US Sovereign Gateway", "Texas Fortress Activation", "GDPR/NIST CaC Logic"], revenueTargetUsd: 1450000000, status: 'PLANNED' },
    { year: 2030, phase: "Universal Sovereignty", jurisdictions: ['UNIVERSAL'], milestones: ["100M MauSign Users", "Stateless Logic Standard", "Universal Truth Ledger"], revenueTargetUsd: 3200000000, status: 'PLANNED' },
];

const COMPLIANCE_SHARDS: ComplianceShard[] = [
    { jurisdiction: 'NG', regulation: 'NITDA 2026', forensicLogic: 'STAMP_DUTY_SAR_v4', dataResidencyRule: 'Local Shard Mandatory' },
    { jurisdiction: 'USA_TEXAS', regulation: 'US PRIVACY ACT / ERISA', forensicLogic: 'TEXAS_FIREWALL_v1', dataResidencyRule: 'ERCOT Independence' },
    { jurisdiction: 'INDIA', regulation: 'DPDP ACT 2023', forensicLogic: 'TDS_LEAKAGE_STRIKE_v2', dataResidencyRule: 'Nodal On-Shoring' },
];

const GlobalExpansionBlueprint: React.FC = () => {
    const [activeYear, setActiveYear] = useState(2026);

    return (
        <div className="h-full flex flex-col bg-black text-zinc-100 overflow-hidden font-sans">
            {/* Header */}
            <div className="p-8 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center shrink-0">
                <div>
                    <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter flex items-center gap-4">
                        <Globe className="w-8 h-8 text-emerald-500 animate-spin-slow" />
                        Global Fortress Blueprint
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.5em]">The 200-Year Vision // Sovereign Export Protocol</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 px-6 py-2 rounded-2xl flex items-center gap-4">
                    <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Chronos Time-Lock: ACTIVE</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-12 space-y-16">
                
                {/* I. ROADMAP TIMELINE */}
                <section className="space-y-10">
                    <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.6em] italic flex items-center gap-4">
                        <div className="w-12 h-px bg-zinc-800"></div> I. 5-YEAR EXPANSION CORRIDOR
                    </h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                        {BLUEPRINT_DATA.map((step) => (
                            <div 
                                key={step.year}
                                onClick={() => setActiveYear(step.year)}
                                className={`p-8 rounded-[40px] border transition-all duration-700 cursor-pointer relative overflow-hidden group ${activeYear === step.year ? 'bg-emerald-950/20 border-emerald-500/50 scale-105 shadow-2xl' : 'bg-zinc-950 border-zinc-900 hover:border-zinc-700 opacity-60'}`}
                            >
                                {activeYear === step.year && <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,1)]"></div>}
                                <p className={`text-4xl font-mono font-black mb-4 ${activeYear === step.year ? 'text-emerald-400' : 'text-zinc-700'}`}>{step.year}</p>
                                <h4 className="text-white font-black text-sm uppercase tracking-widest mb-6 h-10 leading-tight">{step.phase}</h4>
                                <div className="space-y-2 mb-8">
                                    {step.milestones.slice(0, 2).map((m, i) => (
                                        <div key={i} className="flex items-center gap-2 text-[9px] text-zinc-500 uppercase font-bold">
                                            <div className="w-1 h-1 rounded-full bg-emerald-500"></div>
                                            {m}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-auto pt-6 border-t border-zinc-900 flex justify-between items-center">
                                    <p className="text-[10px] font-black text-zinc-400 font-mono">${(step.revenueTargetUsd / 1e6).toFixed(0)}M</p>
                                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${step.status === 'ACTIVE' ? 'bg-emerald-600 text-black' : 'bg-zinc-900 text-zinc-600'}`}>{step.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* II. MODULAR FORTRESS KIT & CaC LOGIC */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <section className="bg-zinc-950 border border-zinc-900 rounded-[48px] p-12 relative overflow-hidden shadow-2xl">
                         <div className="absolute top-0 right-0 p-12 opacity-5"><Cpu className="w-64 h-64 text-blue-500" /></div>
                         <h3 className="text-blue-400 font-black text-[11px] uppercase tracking-[0.5em] mb-10 italic">II. MODULAR FORTRESS KIT</h3>
                         <div className="space-y-8 relative z-10">
                             <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl group hover:border-blue-500/30 transition-all">
                                <div className="flex items-center gap-6 mb-4">
                                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/30 shadow-inner">
                                        <Database className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <h4 className="text-white font-bold text-xl uppercase tracking-tighter italic">Standard Shard Rack</h4>
                                </div>
                                <p className="text-zinc-500 text-sm font-light leading-relaxed">
                                    Modular 42U Grid Node capable of 10M transactions/sec. Liquid-to-Chip cooling enables deployment in high-ambient environments (Ethiopia, Egypt) without Tier-IV facility decay.
                                </p>
                             </div>
                             <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl group hover:border-emerald-500/30 transition-all">
                                <div className="flex items-center gap-6 mb-4">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/30 shadow-inner">
                                        <Lock className="w-6 h-6 text-emerald-500" />
                                    </div>
                                    <h4 className="text-white font-bold text-xl uppercase tracking-tighter italic">Embassy Protocol</h4>
                                </div>
                                <p className="text-zinc-500 text-sm font-light leading-relaxed">
                                    Proprietary Diplomatic Metadata Teleportation. Level 4 data stays native; encrypted metadata shards migrate to UAE/Canada nodes for high-availability continuity.
                                </p>
                             </div>
                         </div>
                    </section>

                    <section className="bg-zinc-950 border border-zinc-900 rounded-[48px] p-12 relative overflow-hidden shadow-2xl">
                         <div className="absolute top-0 right-0 p-12 opacity-5"><Scale className="w-64 h-64 text-yellow-500" /></div>
                         <h3 className="text-yellow-500 font-black text-[11px] uppercase tracking-[0.5em] mb-10 italic">III. COMPLIANCE-AS-CODE (CaC)</h3>
                         <div className="overflow-x-auto relative z-10">
                            <table className="w-full text-left text-xs font-mono">
                                <thead className="bg-black text-zinc-600 uppercase tracking-widest border-b border-zinc-900">
                                    <tr>
                                        <th className="pb-4 font-black">Jurisdiction</th>
                                        <th className="pb-4 font-black">Statute</th>
                                        <th className="pb-4 font-black">ASI Logic Shard</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-900">
                                    {COMPLIANCE_SHARDS.map((shard) => (
                                        <tr key={shard.jurisdiction} className="hover:bg-white/5 transition-colors group">
                                            <td className="py-6 font-black text-white italic">{shard.jurisdiction}</td>
                                            <td className="py-6 text-zinc-500">{shard.regulation}</td>
                                            <td className="py-6">
                                                <span className="bg-yellow-950/20 text-yellow-500 px-3 py-1 rounded-full border border-yellow-900/30 text-[9px] font-black uppercase tracking-tighter">
                                                    {shard.forensicLogic}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                         </div>
                         <div className="mt-12 bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
                             <div className="flex items-center gap-4 mb-3">
                                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                <span className="text-[10px] text-white font-black uppercase tracking-widest">Global Parity Verification</span>
                             </div>
                             <p className="text-zinc-600 text-xs italic leading-relaxed">
                                "CaC ensures that Aeternas OS remains statutory-aware. If the UK Vault detects an interest cap breach, it executes the recovery manifest under FCA guidelines automatically."
                             </p>
                         </div>
                    </section>
                </div>

                {/* IV. EXECUTIVE MANIFESTO: AFRICAN TECH GIANT */}
                <section className="bg-white text-zinc-900 rounded-[64px] p-20 relative overflow-hidden shadow-[0_0_200px_rgba(255,255,255,0.1)]">
                    <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none"><Compass className="w-96 h-96 text-black" /></div>
                    
                    <div className="max-w-4xl mx-auto space-y-12">
                        <div className="flex items-center gap-4 mb-8">
                             <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-2xl shadow-2xl">
                                 <Shield className="w-6 h-6 text-white" />
                             </div>
                             <span className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Institutional Authority Brief // SIL Ltd</span>
                        </div>

                        <h2 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85] text-zinc-950">
                            Exporting <br/> <span className="text-emerald-600">Sovereignty.</span>
                        </h2>

                        <div className="space-y-8 font-serif text-2xl leading-relaxed text-zinc-800 italic pr-12">
                            <p>
                                "The West built the Rails of Extraction. The East built the Rails of Surveillance. SIL Ltd is building the first <strong>Global Rails of Integrity</strong>."
                            </p>
                            <p>
                                "By 2030, Aeternas Sovereign Intelligence will be the de-facto standard for National Digital Public Infrastructure (DPI). We are not merely exporting software; we are exporting the ability for a nation to own its truth."
                            </p>
                            <p>
                                "From the Ikeja Hub Node to the London Fortress, we are neutralizing the legacy decay that has stunted emerging markets. We are the African Tech Giant that gives the world its sovereignty back."
                            </p>
                        </div>

                        <div className="pt-16 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-end gap-8">
                            <div className="space-y-4">
                                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 font-black">Ratified by High Architect</p>
                                <div className="relative">
                                    <span className="text-5xl font-serif font-bold border-b-4 border-emerald-500 pb-2 inline-block">Peter Bamidele</span>
                                    <Sparkles className="w-6 h-6 text-emerald-500 absolute -top-6 -right-6 animate-pulse" />
                                </div>
                            </div>
                            <div className="bg-zinc-950 text-white p-8 rounded-[32px] flex items-center gap-8 shadow-2xl">
                                <div className="text-right">
                                    <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Chronos Integrity Seal</p>
                                    <p className="text-xl font-mono font-bold uppercase mt-1">CHRONOS_GLOBAL_v1</p>
                                </div>
                                <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center">
                                    <Gavel className="w-8 h-8 text-black" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* V. REVENUE PROJECTION HUD */}
                <section className="bg-zinc-950 border border-emerald-500/20 rounded-[48px] p-16 shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-16 relative z-10">
                        <div className="flex-1 space-y-8 text-center md:text-left">
                            <h3 className="text-white font-black text-4xl italic uppercase tracking-tighter">Strategic Revenue Yield</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="space-y-2">
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest italic">Integrity Commission (1%)</p>
                                    <p className="text-4xl font-black text-emerald-500 font-mono tracking-tighter">$42.5M</p>
                                    <span className="text-[8px] text-zinc-600 uppercase font-mono">From Reclaimed Leakage</span>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest italic">Sovereign Hosting Fees</p>
                                    <p className="text-4xl font-black text-blue-400 font-mono tracking-tighter">$114.0M</p>
                                    <span className="text-[8px] text-zinc-600 uppercase font-mono">National Security Data</span>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest italic">MauSign Transaction Fees</p>
                                    <p className="text-4xl font-black text-yellow-500 font-mono tracking-tighter">$1.8B</p>
                                    <span className="text-[8px] text-zinc-600 uppercase font-mono">100M+ Global User Network</span>
                                </div>
                            </div>
                        </div>
                        <button className="px-12 py-8 bg-white text-black font-black text-sm rounded-[32px] uppercase tracking-[0.4em] shadow-2xl hover:scale-105 transition-all flex items-center gap-4">
                            Invest in Sovereignty <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </section>

                <div className="text-center pb-20">
                    <p className="text-zinc-700 font-mono text-[10px] uppercase tracking-[0.6em]">Aeternas Sovereign OS // Architecture of the Global Centruy</p>
                </div>

            </div>
        </div>
    );
};

const ArrowRight = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

export default GlobalExpansionBlueprint;
