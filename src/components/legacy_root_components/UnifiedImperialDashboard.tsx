/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
    Activity, Shield, Zap, Server, Globe, Lock, 
    Wifi, Database, Smartphone, Download, Printer, 
    AlertTriangle, Thermometer, Cpu, HardDrive, 
    Coins, Crown, Heart, ArrowRight, RefreshCw, Eye,
    ShieldCheck, ShieldAlert, QrCode, Scan, History, Save, Send,
    FileCheck, Landmark, Users, TrendingUp, PowerOff, Sparkles, Scale,
    Briefcase, ArrowUpRight, CheckCircle, X, Box, Hexagon,
    Laptop, Signal, ZapOff, Compass, AlertCircle, Phone, Mail, Building,
    Calendar, Hourglass, Beaker, Star, Award, Gavel, UserCheck, Rocket,
    FileBarChart, ChevronRight, Terminal, Monitor, GitPullRequest,
    Layers, Link2, Share2, Binary, Network, Waves, Map, Radio, ChevronsRight, 
    Cpu as CpuIcon, BarChart3
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FortressHubStatus, PerformanceScorecard, GroundingUpdate, PillarStatus } from '../../types';
import { executeSovereignPulse } from '../../services/geminiService';
import HunterAgent from './HunterAgent';

const MOCK_FORTRESS_HUBS: FortressHubStatus[] = [
    { id: 'HUB-NG-01', country: 'NG', status: 'OPTIMAL', load: 12, uptime: '99.99%', residencyLock: true },
    { id: 'HUB-UK-01', country: 'UK', status: 'OPTIMAL', load: 8, uptime: '99.99%', residencyLock: true },
    { id: 'HUB-UAE-01', country: 'UAE', status: 'OPTIMAL', load: 5, uptime: '99.99%', residencyLock: true },
    { id: 'HUB-CAN-01', country: 'CANADA', status: 'FAILOVER_ACTIVE', load: 42, uptime: '98.50%', failoverTargetId: 'HUB-UK-01', residencyLock: true },
];

const PILLAR_STATUS: PillarStatus[] = [
    { id: 1, name: 'LEGAL', code: 'CAMA_26', integrity: 98, status: 'OPTIMAL' },
    { id: 2, name: 'TAX', code: 'NRS_SW', integrity: 94, status: 'UPGRADING' },
    { id: 3, name: 'WEB3', code: 'NDEA_26', integrity: 99, status: 'OPTIMAL' },
    { id: 4, name: 'ENG', code: 'COREN_26', integrity: 97, status: 'OPTIMAL' },
    { id: 5, name: 'HEALTH', code: 'NHIA_26', integrity: 92, status: 'DRIFT' },
    { id: 6, name: 'STARTUP', code: 'NSA_ACT', integrity: 100, status: 'OPTIMAL' },
    { id: 7, name: 'HUMAN', code: 'LABOR_26', integrity: 96, status: 'OPTIMAL' },
    { id: 8, name: 'CLIMATE', code: 'NCMAP', integrity: 95, status: 'OPTIMAL' },
    { id: 9, name: 'CYBER', code: 'NDPA_26', integrity: 99, status: 'OPTIMAL' },
    { id: 10, name: 'ETHICS', code: 'XAI_TRAIL', integrity: 100, status: 'OPTIMAL' },
    { id: 11, name: 'TALENT', code: 'AI_COLLAB', integrity: 97, status: 'OPTIMAL' },
    { id: 12, name: 'INVEST', code: 'ISA_SEC', integrity: 98, status: 'OPTIMAL' },
];

const GROUNDING_FEED: GroundingUpdate[] = [
    { id: 'GU-01', source: 'NRS', title: 'Feb 2026: 44% Revenue Directives', impact: 'NRS enforcing real-time VAT/CIT sharding. Single Window compliance mandatory.', timestamp: Date.now(), status: 'ACTIVE' },
    { id: 'GU-02', source: 'CBN', title: 'Feb 2026: Fintech Stability Report', impact: 'Accelerating RTGS 2.0 settlement finality. 0.5s benchmark active.', timestamp: Date.now() - 50000, status: 'MONITORING' },
    { id: 'GU-03', source: 'SEC', title: 'Feb 2026: ₦5B Capital Floor Audit', impact: 'Verification of Tier-1 manager liquidity. Electronic CAMA 2026 certificates synced.', timestamp: Date.now() - 120000, status: 'ACTIVE' },
];

const UnifiedImperialDashboard: React.FC<{ isVisionAwake?: boolean, isOfficeMode?: boolean }> = ({ isVisionAwake = false, isOfficeMode = false }) => {
    const [view, setView] = useState<'COMMAND' | 'HUBS' | 'GROUNDING' | 'REVENUE' | 'ACCELERATOR'>('COMMAND');
    const [isInitializing, setIsInitializing] = useState(true);
    const [initProgress, setInitProgress] = useState(0);
    const [initLogs, setInitLogs] = useState<string[]>([]);
    const [pulseData, setPulseData] = useState<any>(null);
    const [groundingLogs, setGroundingLogs] = useState<string[]>([]);

    const REVENUE_GAP_DATA = [
        { name: 'Expected', value: 10500, fill: '#10b981' },
        { name: 'Oil Leakage', value: -700, fill: '#ef4444' },
        { name: 'Mining Gap', value: -250, fill: '#ef4444' },
        { name: 'VAT Drift', value: -130, fill: '#ef4444' },
        { name: 'Other', value: -150, fill: '#ef4444' },
        { name: 'Actual', value: 9270, fill: '#3b82f6' },
    ];

    const calculateSovereignDividend = (recoveredAmount: number) => recoveredAmount * 0.045;
    const currentRecovered = 1230; // 1.23B
    const distributableDividends = calculateSovereignDividend(currentRecovered);
    
    const fetchPulse = useCallback(async () => {
        const res = await executeSovereignPulse();
        setPulseData(res);
    }, []);

    useEffect(() => {
        // SYSTEM INITIALIZATION SEQUENCE
        const startInit = async () => {
            const steps = [
                "INITIATING NORTHSTAR GIANT PROTOCOL...",
                "SYNCING FEB 2026 NRS/CBN/SEC DIRECTIVES...",
                "PILLAR 1 [LEGAL]: CAMA 2026 RATIFIED",
                "PILLAR 2 [TAX]: NRS 44% MANDATE ACTIVE",
                "PILLAR 3 [TECH]: SOVEREIGN TOKENOMICS PRIMED",
                "PILLAR 9 [CYBER]: NDPA 2026 BREACH-ALERT ENGAGED",
                "PROTOCOL 0: SELF-EVOLVE INITIALIZED",
                "ASI SYSTEM ONLINE: ALL GATES NOMINAL"
            ];

            for (let i = 0; i < steps.length; i++) {
                setInitLogs(prev => [...prev, steps[i]]);
                setInitProgress(((i + 1) / steps.length) * 100);
                await new Promise(r => setTimeout(r, 400));
            }
            setTimeout(() => setIsInitializing(false), 800);
        };

        startInit();
        fetchPulse();

        const logInterval = setInterval(() => {
            const actions = ['NRS_SYNC', 'CBN_PARITY', 'SEC_AUDIT', 'P0_GROUNDING', 'PILLAR_CHECK'];
            const newLog = `[${new Date().toLocaleTimeString([], {hour12: false})}] ${actions[Math.floor(Math.random() * actions.length)]}: 0x${Math.random().toString(16).substring(2, 6).toUpperCase()} // STATUS: RATIFIED`;
            setGroundingLogs(prev => [newLog, ...prev].slice(0, 10));
        }, 2000);
        return () => clearInterval(logInterval);
    }, [fetchPulse]);

    if (isInitializing) {
        return (
            <div className="h-full bg-black flex flex-col items-center justify-center p-12 space-y-12">
                <div className="relative">
                    <div className="w-48 h-48 rounded-full border-4 border-emerald-500/10 flex items-center justify-center">
                        <Compass className="w-24 h-24 text-emerald-500 animate-pulse" />
                    </div>
                    <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>
                </div>
                <div className="w-full max-w-md space-y-6">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-emerald-500 font-black text-xs uppercase tracking-[0.4em]">Sovereign Handshake</span>
                        <span className="text-white font-mono text-sm">{Math.round(initProgress)}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 shadow-inner">
                        <div className="bg-emerald-500 h-full transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,1)]" style={{ width: `${initProgress}%` }}></div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 h-48 overflow-hidden relative">
                        <div className="space-y-2">
                            {initLogs.map((log, i) => (
                                <p key={i} className={`font-mono text-[10px] ${i === initLogs.length - 1 ? 'text-emerald-400' : 'text-zinc-600'}`}>
                                    {'>'} {log}
                                </p>
                            ))}
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
                    </div>
                </div>
                <p className="text-[10px] text-zinc-700 font-mono uppercase tracking-[0.6em] animate-pulse">Aeternas Sovereign Intelligence v9.2</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-black text-zinc-100 overflow-hidden font-sans relative">
            
            {/* TOP TICKER */}
            <div className={`bg-zinc-950 border-b border-zinc-900 px-8 py-3 flex items-center justify-between z-40 shadow-2xl transition-all duration-700`}>
                <div className="flex items-center gap-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] italic text-emerald-500">
                        ASI NORTHSTAR GIANT // FEB 2026 GROUNDING
                    </span>
                    <div className="h-4 w-[1px] bg-zinc-800"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 flex items-center gap-3">
                        <Radio className="w-3.5 h-3.5 animate-pulse" /> PROTOCOL 0: ACTIVE
                    </span>
                </div>
                <div className="flex bg-zinc-900/50 rounded-xl p-1 border border-zinc-800">
                    <button onClick={() => setView('COMMAND')} className={`px-5 py-1.5 rounded-lg text-[10px] font-black transition-all ${view === 'COMMAND' ? 'bg-emerald-600 text-white shadow-xl' : 'text-zinc-500'}`}>Command</button>
                    <button onClick={() => setView('REVENUE')} className={`px-5 py-1.5 rounded-lg text-[10px] font-black transition-all ${view === 'REVENUE' ? 'bg-emerald-600 text-white shadow-xl' : 'text-zinc-500'}`}>Revenue Hunter</button>
                    <button onClick={() => setView('ACCELERATOR')} className={`px-5 py-1.5 rounded-lg text-[10px] font-black transition-all ${view === 'ACCELERATOR' ? 'bg-blue-600 text-white shadow-xl' : 'text-zinc-500'}`}>Accelerator Preview</button>
                    <button onClick={() => setView('GROUNDING')} className={`px-5 py-1.5 rounded-lg text-[10px] font-black transition-all ${view === 'GROUNDING' ? 'bg-yellow-600 text-black shadow-xl' : 'text-zinc-500'}`}>Pillar Matrix</button>
                    <button onClick={() => setView('HUBS')} className={`px-5 py-1.5 rounded-lg text-[10px] font-black transition-all ${view === 'HUBS' ? 'bg-blue-600 text-white shadow-xl' : 'text-zinc-500'}`}>National Hubs</button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-12 space-y-12">
                
                {view === 'GROUNDING' && (
                    <div className="animate-fade-in-up space-y-12">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                             {/* PILLAR INTEGRITY HUBS */}
                             <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-12 opacity-5"><Scale className="w-64 h-64 text-emerald-500" /></div>
                                <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.5em] mb-10 italic">12 Sovereign Pillar Matrix</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
                                    {PILLAR_STATUS.map(p => (
                                        <div key={p.id} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl group hover:border-emerald-500/30 transition-all flex flex-col justify-between h-40">
                                            <div>
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-[8px] text-zinc-500 font-mono font-bold uppercase tracking-widest">{p.code}</span>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${p.status === 'OPTIMAL' ? 'bg-emerald-500' : 'bg-yellow-500'} animate-pulse`}></div>
                                                </div>
                                                <h4 className="text-white font-black text-[10px] uppercase tracking-widest leading-tight">{p.name}</h4>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-end justify-between">
                                                    <span className="text-xl font-black text-white font-mono">{p.integrity}%</span>
                                                </div>
                                                <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
                                                    <div className="bg-emerald-500 h-full" style={{ width: `${p.integrity}%` }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                             </div>

                             {/* REAL-TIME GROUNDING FEED */}
                             <div className="bg-zinc-950 border border-yellow-500/20 rounded-[48px] p-10 shadow-2xl flex flex-col">
                                <h3 className="text-yellow-600 font-black text-[11px] uppercase tracking-[0.5em] mb-8 italic flex items-center gap-3">
                                    <Signal className="w-4 h-4 animate-pulse" /> Feb 2026 Directives (Synced)
                                </h3>
                                <div className="flex-1 space-y-6">
                                    {GROUNDING_FEED.map(update => (
                                        <div key={update.id} className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl border-l-4 border-l-yellow-600 group hover:bg-zinc-800 transition-all">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-xs font-black text-white uppercase">{update.source}</span>
                                                <span className="text-[9px] text-zinc-600 font-mono">VERIFIED</span>
                                            </div>
                                            <h5 className="text-yellow-400 font-bold text-sm mb-2 uppercase italic">{update.title}</h5>
                                            <p className="text-[11px] text-zinc-500 leading-relaxed font-light">{update.impact}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 pt-6 border-t border-zinc-900">
                                    <p className="text-[9px] text-zinc-700 font-mono uppercase tracking-widest text-center">Self-Evolve Protocol 0: ACTIVE</p>
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {view === 'COMMAND' && (
                    <div className="animate-fade-in-up space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            <div className="md:col-span-2 bg-zinc-950 border border-emerald-500/20 p-12 rounded-[48px] relative overflow-hidden group shadow-2xl">
                                <div className="absolute top-0 right-0 p-12 opacity-5"><Building className="w-72 h-72 text-emerald-500" /></div>
                                <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.5em] mb-12 italic flex items-center gap-4">
                                    <ShieldCheck className="w-5 h-5 text-emerald-500" /> NorthStar Imperial Command
                                </h3>
                                
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                                    <div className="space-y-10">
                                        <div>
                                            <p className="text-zinc-600 text-[10px] uppercase font-black tracking-0.2em mb-2 italic">Feb 2026 Grounding Monitor</p>
                                            <p className="text-5xl font-mono font-black tracking-tighter text-emerald-400">100%</p>
                                            <div className="w-full h-[4px] bg-zinc-900 overflow-hidden mt-6 relative">
                                                <div className="bg-emerald-600 h-full w-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                                            </div>
                                            <div className="flex justify-between mt-3 font-mono text-[9px] uppercase font-black">
                                                <span className="text-emerald-500">NRS_44_MANDATE: SYNCED</span>
                                                <span className="text-zinc-600">CBN_FINTECH_2026: OK</span>
                                            </div>
                                        </div>
                                        <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-[32px]">
                                            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-4 flex items-center gap-3">
                                                <History className="w-4 h-4 text-emerald-500" /> Logic Trail: v9.2 Handshake
                                            </h4>
                                            <p className="text-xs text-zinc-500 leading-relaxed font-light italic">
                                                "ASI initialized for MSME capital restoration. Current sensors monitoring overcharges in Lagos/Abuja nodes against Feb 2026 regulatory thresholds."
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-6">
                                        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[40px] shadow-2xl relative overflow-hidden">
                                            <div className="absolute inset-0 bg-blue-500/5 opacity-10"></div>
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-4 italic">Active Sovereign Shards</p>
                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-zinc-400 flex items-center gap-2"><Globe className="w-3 h-3"/> NRS Single Window</span>
                                                    <span className="text-emerald-500 font-black">ACTIVE</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-zinc-400 flex items-center gap-2"><Globe className="w-3 h-3"/> CBN Stability Rail</span>
                                                    <span className="text-emerald-500 font-black">ACTIVE</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-zinc-400 flex items-center gap-2"><Globe className="w-3 h-3"/> SEC Capital Shard</span>
                                                    <span className="text-emerald-500 font-black">SYNCED</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-8 bg-emerald-950/20 border border-emerald-500/40 rounded-[32px] shadow-[0_0_30px_rgba(16,185,129,0.1)] relative group overflow-hidden">
                                            <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
                                            <p className="text-[10px] font-black uppercase text-emerald-400 mb-2 tracking-widest">SIL Ltd: Distributable Dividends</p>
                                            <p className="text-3xl font-black text-white font-mono uppercase tracking-tighter">₦{distributableDividends.toFixed(1)}M</p>
                                            <p className="text-[8px] text-emerald-600 font-mono mt-2 uppercase tracking-widest">4.5% Success Fee Protocol Active</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 p-12 flex flex-col justify-between relative overflow-hidden rounded-[48px] shadow-2xl">
                                <div className="absolute top-0 right-0 p-12 opacity-5"><Terminal className="w-56 h-56 text-white" /></div>
                                <div>
                                    <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.5em] mb-8 italic flex items-center gap-3">
                                        <Binary className="w-4 h-4" /> Grounding Signal Stream
                                    </h3>
                                    <div className="space-y-4 h-[300px] overflow-hidden relative font-mono text-[10px]">
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none z-10"></div>
                                        <div className="space-y-3">
                                            {groundingLogs.map((log, i) => (
                                                <div key={i} className={`flex gap-4 ${i === 0 ? 'text-emerald-400' : 'text-zinc-700'}`}>
                                                    <span className="shrink-0 font-bold opacity-30">|</span>
                                                    <span>{log}</span>
                                                </div>
                                            ))}
                                            <div className="flex gap-4 text-emerald-400/50 animate-pulse">
                                                <span className="shrink-0 font-bold opacity-30">|</span>
                                                <span>{'>'} P0_SELF_EVOLVE: MONITORING_FEB_2026_GAZETTES...</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'HUBS' && (
                    <div className="animate-fade-in-up space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {MOCK_FORTRESS_HUBS.map(hub => (
                                <div key={hub.id} className={`bg-zinc-950 border p-8 rounded-[32px] shadow-2xl relative overflow-hidden group transition-all duration-500 ${hub.status === 'FAILOVER_ACTIVE' ? 'border-red-500/50 scale-105' : 'border-zinc-800 hover:border-emerald-500/30'}`}>
                                    <div className="flex justify-between items-start mb-10">
                                        <div className={`p-4 rounded-2xl bg-zinc-900 border ${hub.status === 'FAILOVER_ACTIVE' ? 'border-red-500/30 text-red-500' : 'border-zinc-800 text-zinc-500 group-hover:text-emerald-500'}`}>
                                            <Server className="w-6 h-6" />
                                        </div>
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${hub.status === 'FAILOVER_ACTIVE' ? 'bg-red-950 text-red-500 border-red-500' : 'bg-emerald-950/20 text-emerald-500 border-emerald-500/30'}`}>
                                            {hub.status}
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-black text-white italic uppercase tracking-tight">{hub.country} National Hub</h4>
                                    <p className="text-zinc-600 text-[9px] font-mono uppercase mt-1 tracking-widest">{hub.id}</p>
                                    
                                    <div className="mt-8 space-y-4">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-500">Uptime</span>
                                            <span className="text-white font-mono font-bold">{hub.uptime}</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-500">Current Load</span>
                                            <span className="text-white font-mono font-bold">{hub.load}%</span>
                                        </div>
                                    </div>
                                    <div className="mt-8 pt-6 border-t border-zinc-900 flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <Lock className="w-3 h-3 text-emerald-500" />
                                            <span className="text-[8px] text-zinc-500 font-mono">RESIDENCY_LOCK</span>
                                        </div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {view === 'REVENUE' && (
                    <div className="animate-fade-in-up space-y-12">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 p-12 rounded-[48px] shadow-2xl relative overflow-hidden">
                                <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.5em] mb-10 italic flex items-center gap-3">
                                    <BarChart3 className="w-4 h-4 text-emerald-500" /> National Revenue Gap (Waterfall Analysis)
                                </h3>
                                <div className="h-80 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={REVENUE_GAP_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                                            <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `₦${(v/1000).toFixed(1)}B`} />
                                            <Tooltip 
                                                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                                                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                                                cursor={{ fill: '#18181b' }}
                                            />
                                            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                                                {REVENUE_GAP_DATA.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="mt-8 p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
                                    <p className="text-[10px] text-zinc-500 leading-relaxed font-light italic">
                                        "NRS 2026 Mandate: Identifying systemic friction in royalty chains. Current gap represents <span className="text-red-500 font-bold">₦1.23B</span> in unrealized sovereign revenue."
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="bg-emerald-950/20 border border-emerald-500/40 p-10 rounded-[48px] shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-10"><Coins className="w-32 h-32 text-emerald-500" /></div>
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">SIL Distributable Dividends</p>
                                    <p className="text-5xl font-black text-white font-mono tracking-tighter">₦{distributableDividends.toFixed(1)}M</p>
                                    <div className="mt-8 pt-6 border-t border-emerald-500/20">
                                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                                            <span>Success Fee</span>
                                            <span>4.5%</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] shadow-2xl">
                                    <h4 className="text-white font-black text-[10px] uppercase tracking-widest mb-6 italic">Revenue Hunter Status</h4>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between text-[10px]">
                                            <span className="text-zinc-500">Hunter Nodes</span>
                                            <span className="text-emerald-500 font-black">12 ACTIVE</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[10px]">
                                            <span className="text-zinc-500">Corporate Filings Scanned</span>
                                            <span className="text-white font-mono">2,482</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[10px]">
                                            <span className="text-zinc-500">Royalty Discrepancies</span>
                                            <span className="text-red-500 font-black">₦1.23B</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <HunterAgent />
                    </div>
                )}

                {view === 'ACCELERATOR' && <HunterAgent isAcceleratorMode={true} />}
            </div>
        </div>
    );
};

export default UnifiedImperialDashboard;
