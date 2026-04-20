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
    ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
    ResponsiveContainer, Sankey, ScatterChart, Scatter, ZAxis, Cell, Area, BarChart, Legend, AreaChart
} from 'recharts';
import { 
    ShieldAlert, ShieldCheck, HelpCircle, Activity, 
    ArrowRightLeft, AlertTriangle, Layers, Search, Target,
    FlaskConical, TrendingUp, CheckCircle, XCircle, History,
    FastForward, Sparkles, Globe, Coins, Shield, Landmark, Zap
} from 'lucide-react';
import ForensicScanner from './ForensicScanner';

const SANKEY_DATA = {
    nodes: [{ name: 'Inflow' }, { name: 'Ops' }, { name: 'Tax' }, { name: 'Reserve' }, { name: 'Leakage' }, { name: 'Trade' }],
    links: [
        { source: 0, target: 1, value: 450 }, { source: 0, target: 2, value: 120 }, { source: 0, target: 3, value: 200 }, { source: 0, target: 4, value: 35 }, { source: 0, target: 5, value: 150 },
    ]
};

const TREND_DATA = [
    { time: '00:00', liquidity: 400000000 },
    { time: '04:00', liquidity: 300000000 },
    { time: '08:00', liquidity: 600000000 },
    { time: '12:00', liquidity: 800000000 },
    { time: '16:00', liquidity: 500000000 },
    { time: '20:00', liquidity: 700000000 },
    { time: '23:59', liquidity: 900000000 },
];

const FORESIGHT_DATA = [
    { year: '2026', baseline: 100, optimized: 100 },
    { year: '2027', baseline: 105, optimized: 118 },
    { year: '2028', baseline: 110, optimized: 142 },
    { year: '2029', baseline: 115, optimized: 175 },
    { year: '2030', baseline: 120, optimized: 215 },
    { year: '2031', baseline: 125, optimized: 260 },
];

const SovereignAnalytics: React.FC = () => {
    const [view, setView] = useState<'FORENSIC' | 'GROWTH_LAB' | 'TIME_TRAVEL'>('FORENSIC');
    const [travelMode, setTravelMode] = useState<'HINDSIGHT' | 'FORESIGHT'>('HINDSIGHT');
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<any>(null);
    const [logicApplied, setLogicApplied] = useState(false);

    const handleApplyLogic = () => {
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
            setLogicApplied(true);
            setTimeout(() => {
                setShowScanner(false);
                setScannerFinished(false);
                setPendingData(null);
            }, 3000);
        }
    }, [scannerFinished, pendingData]);

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 italic uppercase">
                        <Activity className="w-5 h-5 text-[#d4af37]" />
                        Intelligence Cockpit
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1 tracking-widest uppercase">
                        {view === 'TIME_TRAVEL' ? 'Digital Twin Projection Engine' : 'Forensic Data Mapping'}
                    </p>
                </div>
                
                <div className="flex gap-4">
                    <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800 shadow-xl">
                        {(['FORENSIC', 'GROWTH_LAB', 'TIME_TRAVEL'] as const).map(v => (
                            <button 
                                key={v}
                                onClick={() => setView(v)}
                                className={`px-4 py-2 rounded text-[10px] font-bold font-mono transition-all flex items-center gap-2 ${view === v ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                            >
                                {v.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                
                {view === 'TIME_TRAVEL' && (
                    <div className="space-y-8 animate-fade-in-up">
                        <div className="flex justify-center">
                            <div className="flex bg-zinc-900 rounded-full p-1 border border-zinc-800 shadow-2xl">
                                <button 
                                    onClick={() => setTravelMode('HINDSIGHT')}
                                    className={`px-8 py-3 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${travelMode === 'HINDSIGHT' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                                >
                                    <History className="w-4 h-4" /> HINDSIGHT
                                </button>
                                <button 
                                    onClick={() => setTravelMode('FORESIGHT')}
                                    className={`px-8 py-3 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${travelMode === 'FORESIGHT' ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                                >
                                    <FastForward className="w-4 h-4" /> FORESIGHT (5YR)
                                </button>
                            </div>
                        </div>

                        {travelMode === 'HINDSIGHT' ? (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-[32px] flex flex-col items-center text-center">
                                    <div className="p-4 bg-emerald-500/10 rounded-full mb-6 border border-emerald-500/30">
                                        <Layers className="w-8 h-8 text-emerald-500" />
                                    </div>
                                    <h4 className="text-white font-bold text-xl mb-2">Audited History</h4>
                                    <p className="text-zinc-500 text-sm leading-relaxed mb-6">Historical capital recovery path since Grid Node establishment.</p>
                                    <div className="text-3xl font-mono text-white font-black">₦452,500,000</div>
                                    <span className="text-[10px] text-emerald-500 font-mono mt-2 uppercase tracking-widest">Total Recovery to Date</span>
                                </div>
                                <div className="md:col-span-2 bg-zinc-950 border border-zinc-900 p-8 rounded-[32px] h-[400px]">
                                    <h3 className="text-white font-bold text-sm mb-6 flex items-center gap-2 uppercase tracking-widest">Macro Buffer Efficiency (24-Month Loop)</h3>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={TREND_DATA}>
                                            <defs>
                                                <linearGradient id="colorLiq" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                                            <XAxis dataKey="time" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                            <YAxis hide />
                                            <RechartsTooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a' }} />
                                            <Area type="monotone" dataKey="liquidity" stroke="#10b981" fill="url(#colorLiq)" strokeWidth={3} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="bg-gradient-to-br from-purple-900/20 via-zinc-950 to-black border border-purple-500/20 p-10 rounded-[40px] relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <Sparkles className="w-48 h-48 text-purple-500" />
                                    </div>
                                    <div className="relative z-10 mb-8">
                                        <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">5-Year Growth Digital Twin</h3>
                                        <p className="text-zinc-400 max-w-xl leading-relaxed">Omni-Mind simulation projecting Sovereign Wealth growth through 100% Audit Adherence vs. Legacy baseline.</p>
                                    </div>
                                    <div className="h-[400px] w-full relative z-10">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <ComposedChart data={FORESIGHT_DATA}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                                <XAxis dataKey="year" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                                                <RechartsTooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #444' }} />
                                                <Line type="monotone" dataKey="baseline" stroke="#52525b" strokeWidth={2} strokeDasharray="5 5" name="Legacy Baseline" dot={false} />
                                                <Area type="monotone" dataKey="optimized" stroke="#a855f7" fill="#a855f7" fillOpacity={0.1} strokeWidth={4} name="Sovereign Optimized" />
                                            </ComposedChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[32px]">
                                        <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Compound Delta</p>
                                        <div className="text-5xl font-bold text-purple-400 font-mono">+135%</div>
                                        <p className="text-zinc-400 text-xs mt-3 italic leading-relaxed">Projected equity lift by 2031 through automated fiscal reorganization.</p>
                                    </div>
                                    <div className="md:col-span-2 p-8 bg-zinc-900/50 border border-zinc-800 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6">
                                        <div className="flex items-center gap-6">
                                            <div className="p-4 bg-purple-900/30 rounded-2xl border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                                                <Landmark className="w-8 h-8 text-purple-400" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold text-lg uppercase italic leading-none">Oracle Strategic Alignment</h4>
                                                <p className="text-zinc-500 text-sm mt-2 max-w-sm">Move 22% of 2027 Inflows into BRICS-UNIT Shards to buffer against predicted G7 currency volatility.</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={handleApplyLogic}
                                            className="px-8 py-4 bg-white text-black font-black text-[11px] rounded-xl uppercase tracking-widest shadow-2xl hover:scale-105 transition-transform"
                                        >
                                            {logicApplied ? 'Logic Applied' : 'Apply Logic'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {showScanner && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
                                <div className="w-full max-w-3xl">
                                    {!scannerFinished ? (
                                        <ForensicScanner 
                                            onComplete={() => setScannerFinished(true)} 
                                            orgName="Oracle Strategic Alignment" 
                                        />
                                    ) : (
                                        <div className="bg-zinc-950 border border-emerald-500/30 rounded-2xl p-8 text-center animate-fade-in-up">
                                            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <CheckCircle className="w-8 h-8 text-emerald-500" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2">Logic Applied Successfully</h3>
                                            <p className="text-zinc-400 text-sm">Strategic alignment has been updated.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {view === 'FORENSIC' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
                         {/* Macro Pulse / Devaluation Shield */}
                         <div className="bg-zinc-950 border border-zinc-900 rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden group min-h-[450px]">
                             <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-transparent to-blue-500"></div>
                             <div className="absolute top-0 right-0 p-8 opacity-5"><Globe className="w-48 h-48" /></div>
                             
                             <div className="relative z-10">
                                 <h3 className="text-white font-black text-2xl italic uppercase tracking-tighter mb-1 flex items-center gap-3 leading-none">
                                     <Zap className="w-6 h-6 text-yellow-400" /> Macro Pulse
                                 </h3>
                                 <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em] mb-12">Pillar III: Hybrid Liquidity Routing</p>
                                 
                                 <div className="space-y-8">
                                     <div className="flex justify-between items-end">
                                         <div>
                                             <p className="text-zinc-500 text-[10px] font-bold uppercase mb-2">NGN Real Decay (24h)</p>
                                             <p className="text-3xl font-bold text-red-500 font-mono">-1.42%</p>
                                         </div>
                                         <div className="text-right">
                                             <p className="text-zinc-500 text-[10px] font-bold uppercase mb-2">Aeternas Buffer</p>
                                             <p className="text-3xl font-bold text-emerald-400 font-mono">+1.20%</p>
                                         </div>
                                     </div>
                                     <div className="w-full bg-zinc-900 h-3 rounded-full overflow-hidden border border-zinc-800 shadow-inner">
                                         <div className="bg-gradient-to-r from-emerald-500 to-blue-500 h-full w-[85%] shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                                     </div>
                                     <div className="p-4 bg-black/60 border border-emerald-500/20 rounded-2xl">
                                         <p className="text-xs text-emerald-400 font-mono leading-relaxed italic">
                                             SHIELDING ACTIVE: Re-routed ₦14.2M to Gold/USDT Shards at 08:00 UTC. 
                                             <br/><span className="text-white font-black">NET LOSS PREVENTED: ₦170,400.00</span>
                                         </p>
                                     </div>
                                 </div>
                             </div>

                             <div className="mt-8 pt-6 border-t border-zinc-900 relative z-10 flex justify-between items-center">
                                 <div className="flex items-center gap-2">
                                     <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                     <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Hedge Logic Synced</span>
                                 </div>
                                 <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-widest">Oracle Ping: 14ms</span>
                             </div>
                         </div>

                         {/* Capital Flow */}
                         <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 h-[450px] flex flex-col relative overflow-hidden shadow-2xl">
                             <div className="flex justify-between items-center mb-8 relative z-10">
                                 <div>
                                    <h3 className="text-white font-black text-xl italic uppercase tracking-tighter">Live Liquidity Sharding</h3>
                                    <p className="text-zinc-600 font-mono text-[9px] uppercase tracking-[0.4em] mt-1">Autonomous Settlement Matrix</p>
                                 </div>
                                 <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
                                     <Activity className="w-3 h-3 text-emerald-500 animate-pulse" />
                                     <span className="text-[9px] text-zinc-500 font-mono uppercase font-bold">Flow_Vis_v2.1</span>
                                 </div>
                             </div>
                             <div className="flex-1 relative z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <Sankey 
                                        data={SANKEY_DATA} 
                                        node={{ fill: '#0a0a0a', stroke: '#d4af37', strokeWidth: 1 }} 
                                        link={{ stroke: '#d4af37', strokeOpacity: 0.2 }} 
                                        nodePadding={60}
                                    >
                                        <RechartsTooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} itemStyle={{color: '#fff', fontSize: '10px'}} />
                                    </Sankey>
                                </ResponsiveContainer>
                             </div>
                         </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SovereignAnalytics;
