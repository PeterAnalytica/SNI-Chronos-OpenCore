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
    Compass, RefreshCw, Zap, TrendingUp, ShieldCheck, 
    ArrowUpRight, Landmark, Building2, Server, Globe, 
    AlertCircle, Activity, BrainCircuit, Waves, Database,
    FileCode
} from 'lucide-react';
import { 
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
    CartesianGrid, Tooltip, LineChart, Line, Legend
} from 'recharts';
import { AScopeVortexArtifact } from '../../types';
import { queryAScopeVortex } from '../../services/geminiService';

const MOCK_VORTEX: AScopeVortexArtifact = {
    timestamp: Date.now(),
    vortexNodes: [
        { id: '1', label: 'MNO REVENUE', value: 12500000, type: 'MNO', status: 'FLOWING' },
        { id: '2', label: 'GRC COMPLIANCE', value: 1850000, type: 'GRC', status: 'FLOWING' },
        { id: '3', label: 'R&D NODE (OBJ 6)', value: 8500000, type: 'RD_NODE', status: 'FLOWING' }
    ],
    shadowForecast: Array.from({ length: 18 }, (_, i) => ({
        day: i * 10,
        value: 1650 + (i * 20),
        upperBound: 1750 + (i * 25),
        lowerBound: 1550 + (i * 15)
    })),
    otaBuildings: [
        { id: 'b1', name: 'Elite Mfg Hub', npv: 125000000, height: 180, category: 'MFG' },
        { id: 'b2', name: 'Aeternas Shard', npv: 85000000, height: 140, category: 'TECH' },
        { id: 'b3', name: 'Ota Logistics', npv: 45000000, height: 90, category: 'LOGISTICS' },
        { id: 'b4', name: 'Anchor Shard', npv: 195000000, height: 240, category: 'TECH' }
    ],
    chronosDirective: "Vortex logic optimized. NGN/USD shadow forecast projects peak volatility at Day 90. Ota NPV cluster remains high-alpha."
};

const AScopeStandalone: React.FC<{ isCanvas?: boolean }> = ({ isCanvas = false }) => {
    const [data, setData] = useState<AScopeVortexArtifact>(MOCK_VORTEX);
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = async () => {
        setIsSyncing(true);
        try {
            const res = await queryAScopeVortex();
            setData(res);
        } catch (e) {
            console.error("Vortex Sync Failure");
        } finally {
            setIsSyncing(false);
        }
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            {/* Command Header */}
            <div className={`p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex flex-col md:flex-row justify-between items-center z-20 shrink-0 gap-6 transition-all`}>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-600/10 rounded-xl flex items-center justify-center border border-emerald-500/30 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <Waves className="w-7 h-7 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">A-SCOPE: Vortex Logic</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.4em]">Autonomous Data Streaming // Chronos v44.0</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center gap-3">
                         <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                         <span className="text-[10px] text-zinc-400 font-mono font-bold uppercase tracking-widest">Grid Stability: OPTIMAL</span>
                    </div>
                    <button 
                        onClick={handleSync}
                        disabled={isSyncing}
                        className="px-8 py-3 bg-white text-black font-black text-[10px] rounded-xl uppercase tracking-widest shadow-2xl hover:bg-zinc-200 transition-all flex items-center gap-2"
                    >
                        {isSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                        SYNC VORTEX
                    </button>
                </div>
            </div>

            <div className={`flex-1 overflow-y-auto custom-scrollbar p-10 bg-black space-y-12 transition-all ${isCanvas ? 'max-w-[100vw]' : ''}`}>
                
                {/* TOP LAYER: THE LIQUIDITY VORTEX VISUAL */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-12 relative overflow-hidden shadow-2xl group min-h-[500px]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)]"></div>
                        <h3 className="text-emerald-500 font-black text-[10px] uppercase tracking-[0.4em] mb-12 italic flex items-center gap-3">
                            <Zap className="w-4 h-4" /> I. The Liquidity Vortex (MNO {'->'} OBJ 6)
                        </h3>
                        
                        <div className="relative h-full flex items-center justify-center pb-12">
                             {/* SVG VORTEX ANIMATION */}
                             <svg width="400" height="400" viewBox="0 0 400 400" className="relative z-10">
                                <circle cx="200" cy="200" r="180" fill="none" stroke="#18181b" strokeWidth="1" strokeDasharray="5,5" className="animate-[spin_60s_linear_infinite]" />
                                <circle cx="200" cy="200" r="140" fill="none" stroke="#18181b" strokeWidth="1" strokeDasharray="3,3" className="animate-[spin_40s_linear_infinite_reverse]" />
                                
                                {/* Nodes */}
                                {data.vortexNodes.map((node, i) => {
                                    const angle = (i * 120) * (Math.PI / 180);
                                    const x = 200 + 140 * Math.cos(angle);
                                    const y = 200 + 140 * Math.sin(angle);
                                    return (
                                        <g key={node.id}>
                                            <circle cx={x} cy={y} r="35" fill="#000" stroke={node.type === 'RD_NODE' ? '#a855f7' : '#10b981'} strokeWidth="2" className="shadow-lg shadow-emerald-900/40" />
                                            <text x={x} y={y - 5} textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold" className="uppercase font-mono">{node.label}</text>
                                            <text x={x} y={y + 10} textAnchor="middle" fill={node.type === 'RD_NODE' ? '#a855f7' : '#10b981'} fontSize="10" fontWeight="black" className="font-mono">₦{(node.value / 1e6).toFixed(1)}M</text>
                                        </g>
                                    );
                                })}

                                {/* Path Animation (Flow) */}
                                <path d="M 200,60 A 140,140 0 1,1 200,340 A 140,140 0 1,1 200,60" fill="none" stroke="url(#vortexGradient)" strokeWidth="4" strokeDasharray="10, 20" className="animate-[dash_10s_linear_infinite]" />
                                
                                <defs>
                                    <linearGradient id="vortexGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#10b981" />
                                        <stop offset="100%" stopColor="#a855f7" />
                                    </linearGradient>
                                </defs>
                             </svg>
                             
                             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">Vortex Center</span>
                                <span className="text-3xl font-black text-white italic tracking-tighter">RESTORED</span>
                             </div>
                        </div>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-12 shadow-2xl flex flex-col justify-between overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-12 opacity-5"><TrendingUp className="w-64 h-64 text-blue-500" /></div>
                        <div>
                            <h3 className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] mb-12 italic flex items-center gap-3">
                                <TrendingUp className="w-4 h-4" /> II. 180-Day Shadow Forecast (USD/NGN)
                            </h3>
                            <div className="h-72 w-full relative z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data.shadowForecast}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="day" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `D+${val}`} />
                                        <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222' }} itemStyle={{color: '#fff'}} />
                                        <Area type="monotone" dataKey="upperBound" stroke="none" fill="#3b82f6" fillOpacity={0.05} />
                                        <Area type="monotone" dataKey="lowerBound" stroke="none" fill="#3b82f6" fillOpacity={0.05} />
                                        <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={4} fill="url(#colorValue)" dot={false} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-900/10 border border-blue-500/20 rounded-3xl relative z-10">
                             <div className="flex justify-between items-center text-[10px] font-black uppercase text-blue-400 mb-2">
                                <span>Shadow Projection Index</span>
                                <span>Confidence: 94.2%</span>
                             </div>
                             <p className="text-zinc-500 text-sm font-light italic">
                                "Forecast overlay indicates NGN recovery corridors as local ASV sharding increases domestic processing speed."
                             </p>
                        </div>
                    </div>
                </div>

                {/* BOTTOM LAYER: THE OTA 3D VALUE-ADDED MAP */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-[56px] p-16 relative overflow-hidden shadow-2xl">
                     <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity"><Building2 className="w-80 h-80 text-emerald-500" /></div>
                     <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                                <Landmark className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em]">Ota Industrial Corridor 3D NPV Map</span>
                            </div>
                            <h3 className="text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
                                Building Height <br/> <span className="text-emerald-500">= NPV Logic</span>
                            </h3>
                            <p className="text-zinc-500 text-xl font-light leading-relaxed max-w-xl">
                                Mapping real-world business health through physical building height. NPV is calculated via high-frequency transaction shards at the local Ota node.
                            </p>
                        </div>

                        {/* ISOMETRIC BUILDING VISUALIZER */}
                        <div className="w-full md:w-[600px] h-[300px] flex items-end justify-center gap-10 perspective-1000 relative">
                             {data?.otaBuildings?.map((b, i) => (
                                 <div key={b.id} className="group relative flex flex-col items-center">
                                     <div 
                                        className={`w-12 md:w-20 transition-all duration-1000 shadow-2xl relative ${b.category === 'TECH' ? 'bg-emerald-600' : b.category === 'MFG' ? 'bg-blue-600' : 'bg-zinc-700'}`}
                                        style={{ height: `${b.height}px`, transform: 'rotateX(30deg) rotateY(-45deg)' }}
                                     >
                                         <div className="absolute -top-10 left-0 w-full text-center text-[9px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                             {b.name}<br/>
                                             <span className="text-emerald-400">₦{(b.npv/1e6).toFixed(0)}M NPV</span>
                                         </div>
                                         {/* Roof */}
                                         <div className={`absolute -top-[20px] left-0 w-full h-[20px] transform-gpu origin-bottom ${b.category === 'TECH' ? 'bg-emerald-400' : b.category === 'MFG' ? 'bg-blue-400' : 'bg-zinc-500'}`} style={{ transform: 'rotateX(90deg)' }}></div>
                                     </div>
                                     <span className="text-[8px] text-zinc-700 font-mono mt-4 uppercase tracking-[0.3em]">{b.category}</span>
                                 </div>
                             ))}
                             {/* Grid Lines */}
                             <div className="absolute bottom-0 w-full h-px bg-zinc-900 shadow-[0_0_20px_rgba(255,255,255,0.05)]"></div>
                        </div>
                     </div>
                </div>

                {/* INSIGHT BAR */}
                <div className="bg-zinc-950 border border-emerald-500/20 rounded-[32px] p-8 flex items-start gap-6 shadow-2xl relative overflow-hidden group">
                     <div className="p-4 bg-emerald-600 rounded-2xl shadow-lg shadow-emerald-900/40 relative z-10 group-hover:scale-110 transition-transform">
                        <BrainCircuit className="w-8 h-8 text-black" />
                     </div>
                     <div className="relative z-10">
                        <h4 className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] mb-2 italic">Chronos Strategic Directive</h4>
                        <p className="text-zinc-300 text-xl font-light italic leading-relaxed">
                            "{data.chronosDirective}"
                        </p>
                     </div>
                </div>

                {/* EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> A-SCOPE VORTEX CERTIFIED // HASH: 0xVORT_2026
                    </div>
                    <button className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2">
                        <FileCode className="w-4 h-4" /> EXPORT_VORTEX_ARTIFACT
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AScopeStandalone;
