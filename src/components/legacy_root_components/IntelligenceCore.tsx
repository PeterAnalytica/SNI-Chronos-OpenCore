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
    BrainCircuit, Activity, Scale, Globe, ShieldAlert, 
    ArrowUpRight, ArrowDownRight, Zap, Target, Eye, RefreshCw,
    Shield, Coins, TrendingUp, Lock
} from 'lucide-react';
import { OracleInsight, MacroIndicator, OracleMode } from '../../types';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';

const MOCK_INSIGHTS: OracleInsight[] = [
    { id: '1', timestamp: Date.now(), mode: 'REGULATORY', confidenceScore: 99.8, sovereignCitation: 'Finance Act 2026, Section 45(b)', headline: 'Illegal Stamp Duty Surcharge Detected', impactLevel: 'CRITICAL', vector: 'NEGATIVE', payload: 'Pattern match confirms unauthorized ₦50 deduction on inflows < ₦10,000.' },
    { id: '2', timestamp: Date.now() - 3600000, mode: 'PREDICTIVE', confidenceScore: 88.5, headline: 'Liquidity Crunch Imminent (Lagos Node)', impactLevel: 'MODERATE', vector: 'NEGATIVE', payload: 'Inter-bank lending rates spiked 45bps. Suggest increasing Wealth Fortification reserves.' },
];

const IntelligenceCore: React.FC = () => {
    const [mode, setMode] = useState<OracleMode>('STRATEGIC');
    const [insights] = useState<OracleInsight[]>(MOCK_INSIGHTS);
    const [macroData, setMacroData] = useState<MacroIndicator[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchLiveMarketData = () => {
        setIsLoading(true);
        setTimeout(() => {
            const randomFlux = (base: number) => base + (Math.random() * base * 0.05 * (Math.random() > 0.5 ? 1 : -1));
            setMacroData([
                { label: 'Devaluation Delta', value: randomFlux(12.5), trend: 'UP', correlation: 'Critical' },
                { label: 'Parallel FX (USD)', value: randomFlux(1820.00), trend: 'UP', correlation: 'High' },
                { label: 'MPC Rate', value: 22.75, trend: 'UP', correlation: 'Lagging' },
                { label: 'Optimization Efficiency', value: 94.2, trend: 'UP', correlation: 'Optimal' },
            ]);
            setIsLoading(false);
        }, 1000);
    };

    useEffect(() => {
        fetchLiveMarketData();
        const interval = setInterval(fetchLiveMarketData, 30000);
        return () => clearInterval(interval);
    }, []);

    const radarData = [
        { subject: 'Liquidity', A: 120, fullMark: 150 },
        { subject: 'Compliance', A: 98, fullMark: 150 },
        { subject: 'Sovereignty', A: 86, fullMark: 150 },
        { subject: 'Yield', A: 99, fullMark: 150 },
        { subject: 'Risk Diagnostics', A: 45, fullMark: 150 },
        { subject: 'ESG', A: 65, fullMark: 150 },
    ];

    return (
        <div className="flex flex-col h-full bg-[#050505] animate-fade-in-up overflow-hidden font-sans text-zinc-100">
            <div className="flex border-b border-zinc-800 bg-zinc-950/80 p-6 justify-between items-center z-10 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                        <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping"></div>
                        <BrainCircuit className="w-6 h-6 text-emerald-500 relative z-10" />
                    </div>
                    <div>
                        <h2 className="text-white font-black tracking-widest text-lg uppercase flex items-center gap-2 italic">
                            Aeternas Oracle
                            <span className="text-[10px] bg-emerald-950/30 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-black">SYNCED</span>
                        </h2>
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.2em]">Pillar VII: Asset Optimization Logic</p>
                    </div>
                </div>
                
                <div className="flex gap-4 items-center">
                    <div className="flex bg-zinc-950 rounded-lg p-1 border border-zinc-800 shadow-inner">
                        {(['STRATEGIC', 'FORENSIC', 'PREDICTIVE'] as OracleMode[]).map((m) => (
                            <button
                                key={m}
                                onClick={() => setMode(m)}
                                className={`px-4 py-1.5 rounded text-[10px] font-black font-mono transition-all ${mode === m ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                <div className="bg-gradient-to-r from-red-950/20 via-zinc-950 to-emerald-950/20 border border-zinc-800 rounded-3xl p-8 mb-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)]"></div>
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 relative z-10">
                        <div className="space-y-1">
                            <h3 className="text-emerald-400 text-sm font-black uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5" /> Wealth Fortification Status
                            </h3>
                            <div className="flex items-baseline gap-4">
                                <span className="text-6xl font-black text-white font-mono tracking-tighter">$1,242,500</span>
                                <span className="text-emerald-500 text-xl font-black italic uppercase">Fortified</span>
                            </div>
                            <p className="text-zinc-500 text-sm font-light max-w-xl">
                                System autonomously fortification shards of ₦2.1B in operational capital across global nodes to buffer against market decay.
                            </p>
                        </div>
                        <div className="w-full md:w-64 space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-zinc-600 uppercase tracking-widest font-black">Fortification Buffer</span>
                                <span className="text-emerald-400 font-bold">94.2%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                                <div className="bg-emerald-500 h-full w-[94.2%] shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                            </div>
                            <button className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-xl text-[9px] uppercase tracking-widest transition-all">
                                Adjust Fortification Parameters
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center">
                        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Sovereign Asset Logic Matrix</h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                    <PolarGrid stroke="#27272a" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 10, fontFamily: 'monospace' }} />
                                    <Radar name="Aeternas" dataKey="A" stroke="#10b981" strokeWidth={2} fill="#10b981" fillOpacity={0.2} />
                                    <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} itemStyle={{color: '#fff'}} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                        {macroData.map((macro, idx) => (
                            <div key={idx} className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between group hover:border-emerald-500/30 transition-all">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-zinc-500 text-[9px] uppercase tracking-[0.3em] font-black">{macro.label}</p>
                                        <h4 className="text-3xl font-black text-white font-mono mt-2 tabular-nums">
                                            {macro.label.includes('FX') ? '₦' : ''}{macro.value.toLocaleString(undefined, {minimumFractionDigits: 1, maximumFractionDigits: 1})}
                                            {macro.label.includes('Rate') || macro.label.includes('Efficiency') || macro.label.includes('Delta') ? '%' : ''}
                                        </h4>
                                    </div>
                                    <div className={`p-3 rounded-xl ${macro.trend === 'UP' ? 'bg-red-900/10 text-red-500 border border-red-900/30' : 'bg-emerald-900/10 text-emerald-500 border border-emerald-900/30'}`}>
                                        {macro.trend === 'UP' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-zinc-900 flex justify-between items-center">
                                    <span className="text-[9px] text-zinc-700 font-mono uppercase font-bold">{macro.correlation} correlation</span>
                                    <TrendingUp className="w-4 h-4 text-zinc-800 group-hover:text-emerald-500 transition-colors" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 border-t border-zinc-800 pt-6 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <Lock className="w-3 h-3" /> ZKP Verified Ledger Proof: 0x992_PROX_77
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-[9px] text-zinc-500 hover:text-white font-black uppercase tracking-widest">Generate Fortification Intel Pack</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default IntelligenceCore;
