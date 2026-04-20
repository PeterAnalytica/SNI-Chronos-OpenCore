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
import GoogleStrategicAlliance from './GoogleStrategicAlliance';
import VaultTerminal from './VaultTerminal';
import ChronosChat from './ChronosChat';
import AcademyModule from './AcademyModule';
import ChronosAuditorTable from './ChronosAuditorTable';
import SovereignTriadSchematic from './SovereignTriadSchematic';
import LiveRecoveryDemo from './LiveRecoveryDemo';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, Lock, Coins, TrendingUp, Users, Languages, FileText } from 'lucide-react';

const ConsolidatedDashboard: React.FC = () => {
    const [language, setLanguage] = useState('EN');
    const [mode, setMode] = useState('TEXT');

    return (
        <div className="h-full flex flex-col gap-8 p-8 bg-black text-white animate-fade-in-up overflow-y-auto custom-scrollbar font-sans">
            {/* Top Branding Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-6">
                    <div className="text-xl font-light tracking-tighter">SOVEREIGN<span className="font-bold">OS</span></div>
                    <div className="flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Master Ascension v14.5
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/60">
                        <Languages className="w-3 h-3" /> {language}
                    </div>
                    <div className="flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/60">
                        <FileText className="w-3 h-3" /> {mode}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* National Utility & Impact Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-6 bg-zinc-900/50 border border-emerald-500/20 rounded-2xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Coins className="w-12 h-12 text-emerald-500" /></div>
                            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Wealth Created (Est.)</p>
                            <p className="text-2xl font-black text-emerald-400 font-mono">₦12.8T</p>
                            <div className="mt-2 flex items-center gap-1 text-[8px] text-emerald-500 font-bold uppercase">
                                <TrendingUp className="w-3 h-3" /> +14.2% Growth
                            </div>
                        </div>
                        <div className="p-6 bg-zinc-900/50 border border-red-500/20 rounded-2xl relative overflow-hidden group hover:border-red-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><ShieldCheck className="w-12 h-12 text-red-500" /></div>
                            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Leakages Blocked</p>
                            <p className="text-2xl font-black text-red-400 font-mono">₦2.4T</p>
                            <div className="mt-2 flex items-center gap-1 text-[8px] text-red-500 font-bold uppercase">
                                <Lock className="w-3 h-3" /> Probity Verified
                            </div>
                        </div>
                        <div className="p-6 bg-zinc-900/50 border border-blue-500/20 rounded-2xl relative overflow-hidden group hover:border-blue-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Users className="w-12 h-12 text-blue-500" /></div>
                            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Job Creation Potential</p>
                            <p className="text-2xl font-black text-blue-400 font-mono">1.2M+</p>
                            <div className="mt-2 flex items-center gap-1 text-[8px] text-blue-500 font-bold uppercase">
                                <Globe className="w-3 h-3" /> AfCFTA Aligned
                            </div>
                        </div>
                    </div>

                    <GoogleStrategicAlliance />
                    
                    {/* Live Recovery Demo Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl w-fit">
                            <Zap className="w-4 h-4 text-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">ASI Live Forensic Sweep</span>
                        </div>
                        <LiveRecoveryDemo />
                    </div>
                    
                    {/* Envoy Hero Interaction */}
                    <div className="bg-emerald-600/10 border border-emerald-500/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                            <Sparkles className="w-32 h-32 text-emerald-500" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[8px] bg-emerald-500 text-black px-2 py-0.5 rounded font-black uppercase tracking-widest animate-pulse">
                                    Quantum Intelligence Active
                                </span>
                            </div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic flex items-center gap-3">
                                <Sparkles className="w-6 h-6 text-emerald-500 animate-pulse" />
                                Consult Envoy
                            </h3>
                            <p className="text-zinc-400 text-sm mt-2 max-w-md">
                                Access the National Intelligence Backbone. Envoy is ready for multimodal audit, strategic synthesis, and quantum-level reasoning.
                            </p>
                        </div>
                        <button 
                            onClick={() => window.dispatchEvent(new CustomEvent('toggle-envoy'))}
                            className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-xl uppercase tracking-widest text-xs transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] flex items-center gap-2 group-hover:scale-105"
                        >
                            Initialize Envoy <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <SovereignTriadSchematic />
                </div>
                <div className="lg:col-span-1 space-y-6">
                    <AcademyModule />
                    
                    {/* Sovereign Card Mini-Module */}
                    <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6 overflow-hidden">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <Lock className="w-4 h-4 text-emerald-500" />
                                Sovereign Card Management
                            </h3>
                            <span className="text-[8px] text-emerald-500 font-mono">ACTIVE</span>
                        </div>
                        <div className="aspect-[1.586/1] w-full bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldCheck className="w-12 h-12 text-emerald-500" /></div>
                            <div className="flex justify-between items-start">
                                <div className="text-[10px] font-black text-white italic">GOV SOVEREIGN</div>
                                <div className="text-[8px] text-zinc-500">VISA</div>
                            </div>
                            <div className="text-xs font-mono text-zinc-400 tracking-widest">•••• •••• •••• 8812</div>
                            <div className="flex justify-between items-end">
                                <div className="text-[8px] text-zinc-500 uppercase">Ministry of Finance</div>
                                <div className="text-[8px] text-zinc-500">03/30</div>
                            </div>
                        </div>
                        <button 
                            onClick={() => window.dispatchEvent(new CustomEvent('open-vault'))}
                            className="w-full mt-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-all"
                        >
                            Manage Card Module
                        </button>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6 overflow-hidden">
                    <VaultTerminal user={{ 
                        id: '1', 
                        name: 'Governor', 
                        email: 'governor@asi.gov.ng',
                        organization: 'SIL Ltd',
                        position: 'Sovereign Governor',
                        tier: 'GLOBAL_SOVEREIGN',
                        isWhitelisted: true,
                        role: 'ADMIN',
                        permissions: ['*']
                    }} />
                </div>
                <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6 overflow-hidden">
                    <div className="h-full flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-emerald-500" />
                                TechReg Audit Stream
                            </h3>
                            <div className="flex items-center gap-2">
                                <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded text-[8px] text-blue-500 font-black uppercase">Open Banking v2</div>
                                <div className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-[8px] text-amber-500 font-black uppercase">NIMC vNIN</div>
                            </div>
                        </div>
                        <div className="flex-1 overflow-auto custom-scrollbar">
                            <ChronosAuditorTable triggerAlert={(msg) => console.log(msg)} />
                        </div>
                    </div>
                </div>
            </div>
            {/* Architectural Watermark */}
            <div className="text-center text-[9px] text-zinc-600 font-mono uppercase tracking-widest p-4 border-t border-white/5">
                SIL Ltd. Sovereign Infrastructure • North Star Verified
            </div>
        </div>
    );
};

export default ConsolidatedDashboard;
