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
    BarChart3, RefreshCw, Zap, TrendingUp, ShieldCheck, 
    Landmark, Building2, Map, Activity, 
    BrainCircuit, FileCode, Copy, Compass, Scale, Layout,
    Globe, Database, ArrowRight, Eye, Layers
} from 'lucide-react';
import { OtaBriefArtifact } from '../../types';
import { queryOtaBrief } from '../../services/geminiService';

const MOCK_OTA: OtaBriefArtifact = {
    timestamp: Date.now(),
    ledger: Array.from({ length: 5 }, (_, i) => ({
        year: (2026 + i).toString(),
        revenue: 125000000 + (i * 45000000),
        opex: 42000000 + (i * 5000000),
        taxFirs: 32000000 + (i * 12000000),
        ebitda: 83000000 + (i * 40000000),
        netProfit: 51000000 + (i * 28000000),
        workingCapital: 18500000 + (i * 6200000),
        dscr: 2.4 + (i * 0.15),
        npv: 485000000 + (i * 145000000),
        roi: 4.8 + (i * 0.9)
    })),
    buildings: [
        { id: 'o1', name: 'Anchor Mfg Hub', npv: 450000000, height: 180, x: 20, y: 30 },
        { id: 'o2', name: 'Logistics Shard', npv: 210000000, height: 110, x: 60, y: 45 },
        { id: 'o3', name: 'DPI Control Core', npv: 890000000, height: 320, x: 40, y: 70 },
        { id: 'o4', name: 'MSME Node B', npv: 125000000, height: 75, x: 80, y: 20 }
    ],
    chronosAnalysis: "OTA-STRAT-BRIEF-v45: Industrial corridor demonstrates high-frequency fiscal maturity. Re-allocation logic from MNO liquidity shards into Ota R&D (Object #6) is verified. Shadow forecast indicates ROI acceleration in Year 3."
};

const OtaBriefModule: React.FC<{ isCanvas?: boolean }> = ({ isCanvas = false }) => {
    const [data, setData] = useState<OtaBriefArtifact>(MOCK_OTA);
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = async () => {
        setIsSyncing(true);
        try {
            const res = await queryOtaBrief();
            setData(res);
        } catch (e) {
            console.error("Brief Sync failure.");
        } finally {
            setIsSyncing(false);
        }
    };

    const formatNgn = (val: number) => {
        return `₦${(val/1e6).toFixed(1)}M`;
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            {/* Command Header */}
            <div className={`p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex flex-col md:flex-row justify-between items-center z-20 shrink-0 gap-6 transition-all`}>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center border border-blue-500/30 text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                        <Map className="w-7 h-7 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Ota Strategic Brief</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.4em]">Landscape-Oriented Strategic Datasheet // Chronos v45.0</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center gap-3">
                         <Activity className="w-4 h-4 text-blue-500 animate-pulse" />
                         <span className="text-[10px] text-zinc-400 font-mono font-bold uppercase tracking-widest">NPV Peak: {formatNgn(Math.max(...data.ledger.map(l => l.npv)))}</span>
                    </div>
                    <button 
                        onClick={handleSync}
                        disabled={isSyncing}
                        className="px-8 py-3 bg-white text-black font-black text-[10px] rounded-xl uppercase tracking-widest shadow-2xl hover:bg-zinc-200 transition-all flex items-center gap-2"
                    >
                        {isSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Layout className="w-4 h-4" />}
                        SYNC STRATEGY
                    </button>
                </div>
            </div>

            <div className={`flex-1 overflow-y-auto custom-scrollbar bg-black space-y-12 transition-all ${isCanvas ? 'p-16' : 'p-8'}`}>
                
                {/* 10-COLUMN DATA SHEET (LANDSCAPE MODE) */}
                <div className="space-y-6">
                    <h3 className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                        <BarChart3 className="w-4 h-4" /> I. 10-Column Econometric Data Series (Ikeja-Ota Axis)
                    </h3>
                    
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl group border-l-4 border-l-blue-600">
                         <div className="bg-zinc-900/40 p-4 border-b border-zinc-800 flex justify-between items-center">
                            <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-widest flex items-center gap-2">
                                <Database className="w-3 h-3" /> STRAT_BRIEF_OTA_001.csv
                            </span>
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500/20 border border-red-500/40"></div>
                                <div className="w-2 h-2 rounded-full bg-yellow-500/20 border border-yellow-500/40"></div>
                                <div className="w-2 h-2 rounded-full bg-emerald-500/20 border border-emerald-500/40"></div>
                            </div>
                         </div>
                         <div className="overflow-x-auto custom-scrollbar scrollbar-horizontal">
                            <table className="w-full text-left text-[11px] font-mono whitespace-nowrap min-w-[1400px]">
                                <thead className="bg-black/80 text-zinc-500 uppercase tracking-widest border-b border-zinc-900">
                                    <tr>
                                        <th className="px-10 py-5 font-black text-blue-500 border-r border-zinc-900">YEAR</th>
                                        <th className="px-10 py-5 font-black">REVENUE</th>
                                        <th className="px-10 py-5 font-black">OPEX</th>
                                        <th className="px-10 py-5 font-black text-red-500/80">TAX (FIRS)</th>
                                        <th className="px-10 py-5 font-black">EBITDA</th>
                                        <th className="px-10 py-5 font-black">NET PROFIT</th>
                                        <th className="px-10 py-5 font-black">WORKING CAPITAL</th>
                                        <th className="px-10 py-5 font-black">DSCR</th>
                                        <th className="px-10 py-5 font-black text-emerald-500">NPV</th>
                                        <th className="px-10 py-5 font-black text-blue-400">ROI (%)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-900 bg-black/40">
                                    {data.ledger.map((row, i) => (
                                        <tr key={i} className="hover:bg-blue-500/5 transition-colors group">
                                            <td className="px-10 py-6 text-blue-400 font-black italic border-r border-zinc-900">{row.year}</td>
                                            <td className="px-10 py-6 text-zinc-300">{formatNgn(row.revenue)}</td>
                                            <td className="px-10 py-6 text-zinc-500">{formatNgn(row.opex)}</td>
                                            <td className="px-10 py-6 text-red-500/70">{formatNgn(row.taxFirs)}</td>
                                            <td className="px-10 py-6 text-zinc-300 font-bold">{formatNgn(row.ebitda)}</td>
                                            <td className="px-10 py-6 text-white font-black">{formatNgn(row.netProfit)}</td>
                                            <td className="px-10 py-6 text-zinc-500">{formatNgn(row.workingCapital)}</td>
                                            <td className="px-10 py-6 text-zinc-400 font-mono">{row.dscr}x</td>
                                            <td className="px-10 py-6 text-emerald-400 font-black text-base">{formatNgn(row.npv)}</td>
                                            <td className="px-10 py-6 text-blue-400 font-black text-base">{row.roi}x</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                         </div>
                         <div className="bg-zinc-900/20 p-3 border-t border-zinc-800 text-[9px] text-zinc-700 font-mono italic">
                            [WIDE_VIEW_PROTOCOL]: Horizontal scroll enabled for landscape econometric perception.
                         </div>
                    </div>
                </div>

                {/* THE WELLA FACTOR: A-SCOPE CANVAS 3D HEATMAP */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-[56px] p-16 relative overflow-hidden shadow-2xl">
                     <div className="absolute top-0 right-0 p-12 opacity-5"><Globe className="w-80 h-80 text-blue-500" /></div>
                     <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
                        <div className="flex-1 space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-full">
                                <Layers className="w-4 h-4 text-blue-400" />
                                <span className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em]">A-SCOPE Canvas Rendering: 'The Wella Factor'</span>
                            </div>
                            <h3 className="text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
                                3D NPV <br/> <span className="text-blue-500">Spatial Heatmap</span>
                            </h3>
                            <p className="text-zinc-500 text-xl font-light leading-relaxed max-w-xl">
                                Mapping the Ota Industrial Corridor where building verticality is a live function of Net Present Value. 
                                <span className="text-white font-bold block mt-4 italic">"Vertical height = Real-world fiscal strength."</span>
                            </p>
                            
                            <div className="space-y-4 pt-4">
                                <div className="flex items-center gap-4 text-zinc-400">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,1)]"></div>
                                    <p className="text-xs font-mono uppercase tracking-widest"><span className="text-white font-bold">X-Axis:</span> Geographical Latitude Shard</p>
                                </div>
                                <div className="flex items-center gap-4 text-zinc-400">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,1)]"></div>
                                    <p className="text-xs font-mono uppercase tracking-widest"><span className="text-white font-bold">Y-Axis:</span> Geographical Longitude Shard</p>
                                </div>
                                <div className="flex items-center gap-4 text-zinc-400">
                                    <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,1)]"></div>
                                    <p className="text-xs font-mono uppercase tracking-widest"><span className="text-white font-bold">Z-Axis (Height):</span> Net Present Value (NPV) Shard</p>
                                </div>
                            </div>
                        </div>

                        {/* ISOMETRIC BUILDING VISUALIZER */}
                        <div className="w-full md:w-[700px] h-[500px] bg-zinc-900/30 border border-zinc-800 rounded-[40px] flex items-center justify-center perspective-1000 relative shadow-inner overflow-hidden">
                             <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:50px_50px] opacity-10" style={{ transform: 'rotateX(60deg) rotateZ(45deg) scale(2.5)' }}></div>
                             
                             <div className="relative w-full h-full flex items-center justify-center" style={{ transform: 'rotateX(60deg) rotateZ(-45deg)' }}>
                                {data.buildings.map((b) => (
                                    <div 
                                        key={b.id} 
                                        className="absolute group transition-all duration-1000 hover:scale-110"
                                        style={{ top: `${b.y}%`, left: `${b.x}%` }}
                                    >
                                        <div 
                                            className="w-20 bg-blue-600 relative shadow-[0_0_60px_rgba(59,130,246,0.4)] border border-blue-400/50"
                                            style={{ height: `${b.height}px` }}
                                        >
                                            {/* Roof */}
                                            <div className="absolute -top-[20px] left-0 w-20 h-20 bg-blue-400 border border-blue-300" style={{ transform: 'translateY(10px) rotateX(-90deg)' }}></div>
                                            
                                            {/* Facade Text (Vertical) */}
                                            <div className="absolute top-1/2 left-0 w-full text-center rotate-90 whitespace-nowrap overflow-hidden">
                                                 <span className="text-[7px] font-black text-blue-900/40 uppercase tracking-widest">{b.name}</span>
                                            </div>

                                            {/* Tooltip */}
                                            <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white text-black px-5 py-3 rounded-xl text-[10px] font-black uppercase opacity-0 group-hover:opacity-100 transition-all shadow-2xl whitespace-nowrap z-50 pointer-events-none">
                                                {b.name} <br/>
                                                <span className="text-blue-600 text-xs">{formatNgn(b.npv)} NPV</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                             </div>
                             
                             {/* Canvas UI Overlays */}
                             <div className="absolute bottom-8 right-8 flex gap-4">
                                <button className="p-4 bg-black/60 border border-zinc-700 rounded-full text-zinc-500 hover:text-white transition-all"><RefreshCw className="w-5 h-5"/></button>
                                <button className="p-4 bg-black/60 border border-zinc-700 rounded-full text-zinc-500 hover:text-white transition-all"><Eye className="w-5 h-5"/></button>
                             </div>
                             <div className="absolute top-8 left-8">
                                <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-[0.4em] bg-black/60 px-4 py-2 rounded-full border border-zinc-800">
                                    CANVAS_STATE: RENDERING_WELLA_HEATMAP
                                </span>
                             </div>
                        </div>
                     </div>
                </div>

                {/* STRATEGIC INSIGHT */}
                <div className="bg-zinc-950 border border-blue-500/20 rounded-[32px] p-10 flex items-start gap-8 shadow-2xl relative overflow-hidden group">
                     <div className="p-5 bg-blue-600 rounded-2xl shadow-lg shadow-blue-900/40 relative z-10 group-hover:scale-110 transition-transform">
                        <BrainCircuit className="w-10 h-10 text-black" />
                     </div>
                     <div className="relative z-10">
                        <h4 className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] mb-3 italic">Chronos Strategic Briefing</h4>
                        <p className={`text-zinc-300 text-2xl font-light italic leading-relaxed`}>
                            "{data.chronosAnalysis}"
                        </p>
                     </div>
                </div>

                {/* EXPORT PANEL */}
                <div className={`pt-10 border-t border-zinc-900 flex justify-between items-center`}>
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-blue-500" /> ARTIFACT SECURED // CERT: 0xSTRAT_OTA_2026
                    </div>
                    <div className="flex gap-4">
                        <button className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2">
                            <FileCode className="w-4 h-4" /> EXPORT_STRATEGY_LEDGER
                        </button>
                        <button className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2">
                            <ArrowRight className="w-4 h-4" /> INITIATE_ABUJA_LINK
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OtaBriefModule;
