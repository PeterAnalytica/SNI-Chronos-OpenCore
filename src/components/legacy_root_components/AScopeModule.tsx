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
import { 
    Globe, Shield, Zap, Activity, Radio, Target, 
    TrendingUp, TrendingDown, Compass, Signal, 
    ZapOff, RefreshCw, FileCode, Copy, Landmark,
    Eye, Heart, BarChart3, Map, Search, AlertCircle,
    Layers, Cpu, Coins, Lock, Sparkles, Scale,
    BrainCircuit, ShieldCheck
} from 'lucide-react';
import { 
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
    CartesianGrid, Tooltip, ScatterChart, Scatter, ZAxis, Cell,
    BarChart, Bar, PieChart, Pie
} from 'recharts';
import { AScopeArtifact } from '../../types';
import { queryAScopeIntelligence } from '../../services/geminiService';

interface AScopeModuleProps {
    isCanvas?: boolean;
}

const MOCK_ASCOPE: AScopeArtifact = {
    timestamp: Date.now(),
    activeLayer: 'TERRA',
    data: {
        terra: {
            globalGdpGrowth: 3.2,
            commodityPrices: [
                { label: 'GOLD (XAU)', value: 2042.50, trend: 'UP' },
                { label: 'OIL (BRENT)', value: 82.40, trend: 'DOWN' },
                { label: 'DATA (NODE/Gb)', value: 0.12, trend: 'UP' }
            ],
            interestRateMatrix: [
                { region: 'US', rate: 5.50 },
                { region: 'UK', rate: 5.25 },
                { region: 'NG', rate: 22.75 },
                { region: 'EU', rate: 4.50 }
            ]
        },
        regio: {
            afcftaVolume: 4250000000,
            currencyBaskets: [
                { label: 'cNGN (Sovereign)', strength: 0.94 },
                { label: 'BRICS UNIT', strength: 1.02 },
                { label: 'E-CFA', strength: 0.88 }
            ],
            regionalStabilityIndex: 82
        },
        natio: {
            debtClockNgn: 87240000000000,
            inflationHeatmap: [
                { sector: 'FOOD', value: 35.4 },
                { sector: 'POWER', value: 12.8 },
                { sector: 'TECH', value: 4.2 }
            ],
            fiscalPerformanceScore: 78
        },
        micro: {
            mnoTrafficIndex: 114,
            msmeLiquidityTrend: 0.88,
            industryBenchmarks: [
                { industry: 'AGRITECH', health: 92 },
                { industry: 'FINTECH', health: 96 },
                { industry: 'MFG', health: 74 }
            ]
        },
        ego: {
            realTimeNetWorth: 1245000,
            riskExposureScore: 14,
            pulseHistory: [
                { time: '08:00', value: 1200000 },
                { time: '10:00', value: 1220000 },
                { time: '12:00', value: 1245000 },
                { time: '14:00', value: 1235000 },
                { time: '16:00', value: 1245000 }
            ]
        }
    },
    chronosInsight: "TERRA-NODE-01: Global commodity flow indicates a shift towards decentralized data sharding. Suggested: Increase regional reserve buffer by 12%."
};

const AScopeModule: React.FC<AScopeModuleProps> = ({ isCanvas = false }) => {
    const [layer, setLayer] = useState<'TERRA' | 'REGIO' | 'NATIO' | 'MICRO' | 'EGO'>('TERRA');
    const [data, setData] = useState<AScopeArtifact>(MOCK_ASCOPE);
    const [isSyncing, setIsSyncing] = useState(false);

    const handleLayerSync = async (target: typeof layer) => {
        setIsSyncing(true);
        setLayer(target);
        try {
            const res = await queryAScopeIntelligence(target);
            setData(res);
        } catch (e) {
            console.error("AScope Sync Error");
        } finally {
            setIsSyncing(false);
        }
    };

    return (
        <div className={`h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative transition-all duration-500`}>
            {/* Header / Layer Switcher */}
            <div className={`border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex flex-col md:flex-row justify-between items-center z-10 shrink-0 gap-6 transition-all ${isCanvas ? 'px-12 py-3' : 'px-6 py-6'}`}>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-600/10 rounded-lg flex items-center justify-center border border-emerald-500/30 text-emerald-500">
                        <Compass className="w-6 h-6 animate-spin-slow" />
                    </div>
                    <div>
                        <h2 className={`font-bold text-white uppercase tracking-tighter italic leading-none ${isCanvas ? 'text-2xl' : 'text-xl'}`}>A-SCOPE Observation</h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.4em]">Real-time Global Synthesis // CHRONOS v43.0</p>
                    </div>
                </div>

                <div className="flex bg-zinc-900 rounded-xl p-1 border border-zinc-800 shadow-inner overflow-x-auto max-w-full">
                    {(['TERRA', 'REGIO', 'NATIO', 'MICRO', 'EGO'] as const).map((l) => (
                        <button
                            key={l}
                            onClick={() => handleLayerSync(l)}
                            className={`px-6 py-2 rounded-lg text-[10px] font-black font-mono transition-all flex items-center gap-2 whitespace-nowrap uppercase tracking-widest ${layer === l ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
                        >
                            {l === 'TERRA' && <Globe className="w-3 h-3" />}
                            {l === 'REGIO' && <Map className="w-3 h-3" />}
                            {l === 'NATIO' && <Landmark className="w-3 h-3" />}
                            {l === 'MICRO' && <Cpu className="w-3 h-3" />}
                            {l === 'EGO' && <Heart className="w-3 h-3" />}
                            {l}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-[9px] text-zinc-600 font-mono uppercase animate-pulse">Syncing Shard: 0xAF92...</span>
                    {isSyncing && <RefreshCw className="w-4 h-4 text-emerald-500 animate-spin" />}
                </div>
            </div>

            <div className={`flex-1 overflow-y-auto custom-scrollbar bg-black/50 space-y-10 transition-all ${isCanvas ? 'p-16' : 'p-10'}`}>
                
                {/* DYNAMIC LAYER CONTENT */}
                
                {layer === 'TERRA' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-emerald-500/30 transition-all shadow-xl">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Global GDP Delta</p>
                                <p className={`font-black text-white font-mono tracking-tighter italic ${isCanvas ? 'text-6xl' : 'text-4xl'}`}>+{data.data.terra.globalGdpGrowth}%</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-emerald-500 font-bold uppercase">
                                    <Globe className="w-3 h-3" /> Systemic Expansion
                                </div>
                            </div>
                            {data.data.terra.commodityPrices.map((c, i) => (
                                <div key={i} className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-blue-500/30 transition-all shadow-xl">
                                    <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">{c.label}</p>
                                    <p className={`font-black text-white font-mono tracking-tighter italic ${isCanvas ? 'text-6xl' : 'text-4xl'}`}>${c.value.toLocaleString()}</p>
                                    <div className={`mt-4 flex items-center gap-2 text-[9px] font-bold uppercase ${c.trend === 'UP' ? 'text-emerald-500' : 'text-red-500'}`}>
                                        {c.trend === 'UP' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                        {c.trend} SHARD VALUE
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={`bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                             <div className="absolute top-0 right-0 p-10 opacity-5"><Zap className="w-64 h-64 text-emerald-500" /></div>
                             <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Global Interest Rate Matrix (TERRA-0)</h3>
                             {/* VCC: Enhanced landscape height for wide screens */}
                             <div className={`w-full relative z-10 ${isCanvas ? 'h-[500px]' : 'h-80'}`}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data.data.terra.interestRateMatrix}>
                                        <XAxis dataKey="region" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                        <YAxis hide />
                                        <Tooltip cursor={{fill: '#18181b'}} contentStyle={{ backgroundColor: '#000', border: '1px solid #222' }} itemStyle={{color: '#fff', fontSize: '10px'}} />
                                        <Bar dataKey="rate" radius={[8, 8, 0, 0]} barSize={isCanvas ? 80 : 40}>
                                            {data.data.terra.interestRateMatrix.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.rate > 10 ? '#ef4444' : '#10b981'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                             </div>
                        </div>
                    </div>
                )}

                {layer === 'REGIO' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className={`bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                             <div className="absolute top-0 right-0 p-10 opacity-5"><Map className="w-64 h-64 text-blue-500" /></div>
                             <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
                                <div className="flex-1 space-y-6">
                                    <h3 className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] italic">AfCFTA Trade Corridor Volume</h3>
                                    <div className="flex items-baseline gap-4">
                                        <span className={`font-black text-white font-mono tracking-tighter ${isCanvas ? 'text-9xl' : 'text-7xl'}`}>${(data.data.regio.afcftaVolume / 1e9).toFixed(1)}B</span>
                                        <span className="text-zinc-500 text-sm font-mono uppercase">Annualized GTV</span>
                                    </div>
                                    <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-xl">
                                        Observing high-frequency trade flows across the 54 signatory nodes. Systemic friction in regional baskets is being neutralized via Aeternas settlement rails.
                                    </p>
                                </div>
                                <div className={`w-full md:w-96 bg-zinc-900/60 border border-blue-500/20 p-10 rounded-[32px] text-center shadow-inner ${isCanvas ? 'scale-110' : ''}`}>
                                    <p className="text-zinc-600 text-[10px] uppercase font-black mb-4">Regional Stability Index</p>
                                    <div className="text-7xl font-mono font-black text-blue-400">{data.data.regio.regionalStabilityIndex}%</div>
                                    <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-6 overflow-hidden">
                                        <div className="bg-blue-500 h-full shadow-[0_0_15px_rgba(59,130,246,1)] transition-all duration-1000" style={{ width: `${data.data.regio.regionalStabilityIndex}%` }}></div>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {layer === 'NATIO' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                             <div className="bg-zinc-950 border border-red-500/20 rounded-[40px] p-12 relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><Scale className="w-48 h-48 text-red-500" /></div>
                                <h3 className="text-red-500 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">National Debt Clock (NGN Shard)</h3>
                                <div className={`font-black text-white font-mono tracking-tighter tabular-nums leading-none ${isCanvas ? 'text-8xl' : 'text-5xl md:text-6xl'}`}>
                                    ₦{(data.data.natio.debtClockNgn / 1e12).toFixed(2)}T
                                </div>
                                <p className="text-zinc-600 text-[10px] font-mono mt-6 uppercase tracking-widest">Aggregate Public Liability // IPSAS Audited</p>
                             </div>

                             <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 flex flex-col justify-between shadow-2xl">
                                <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Sector Inflation Heatmap</h3>
                                <div className="space-y-8">
                                    {data.data.natio.inflationHeatmap.map((h, i) => (
                                        <div key={i} className="space-y-3">
                                            <div className="flex justify-between text-[10px] font-black uppercase text-zinc-500">
                                                <span>{h.sector}_DELTA</span>
                                                <span className="text-red-500">+{h.value}%</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                                <div className="bg-red-500 h-full" style={{ width: `${(h.value / 40) * 100}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {layer === 'EGO' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className={`bg-gradient-to-br from-emerald-900/20 via-zinc-950 to-black border border-emerald-500/30 rounded-[48px] p-16 relative overflow-hidden shadow-2xl group ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity"><Activity className="w-64 h-64 text-emerald-500" /></div>
                            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                                <div className="flex-1 space-y-6">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                                        <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                                        <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em]">Real-Time Personal 'EGO' Pulse</span>
                                    </div>
                                    <h3 className={`font-black text-white italic uppercase tracking-tighter leading-none ${isCanvas ? 'text-9xl' : 'text-7xl'}`}>
                                        ${data.data.ego.realTimeNetWorth.toLocaleString()}
                                    </h3>
                                    <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-xl">
                                        Your Sovereign Net worth is calculated across 4 multi-rail shards. System identifying <span className="text-emerald-500 font-bold">{data.data.ego.riskExposureScore}% risk exposure</span> based on parallel FX drift.
                                    </p>
                                </div>
                                <div className={`w-full h-64 ${isCanvas ? 'lg:w-[600px]' : 'lg:w-96'}`}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={data.data.ego.pulseHistory}>
                                            <defs>
                                                <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={isCanvas ? 6 : 4} fill="url(#colorPulse)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* INSIGHT BANNER */}
                <div className={`bg-zinc-950 border border-emerald-500/20 rounded-[32px] p-8 flex items-start gap-6 shadow-2xl relative overflow-hidden group ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                     <div className="p-4 bg-emerald-600 rounded-2xl shadow-lg shadow-emerald-900/40 relative z-10 group-hover:scale-110 transition-transform">
                        <BrainCircuit className="w-8 h-8 text-black" />
                     </div>
                     <div className="relative z-10">
                        <h4 className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] mb-2 italic">Chronos Strategic Insight</h4>
                        <p className={`text-zinc-300 font-light italic leading-relaxed ${isCanvas ? 'text-2xl' : 'text-xl'}`}>
                            "{data.chronosInsight}"
                        </p>
                     </div>
                </div>

                {/* EXPORT PANEL */}
                <div className={`pt-10 border-t border-zinc-900 flex justify-between items-center ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> A-SCOPE LOGIC CERTIFIED // HASH: 0xOBS_SHARD_2026
                    </div>
                    <button className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2">
                        <FileCode className="w-4 h-4" /> EXPORT_OBSERVATION_LOG
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AScopeModule;
