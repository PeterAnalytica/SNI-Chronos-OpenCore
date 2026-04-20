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
    AlertOctagon, TrendingDown, Thermometer, ShieldAlert, 
    ArrowRightLeft, Sliders, Activity, RefreshCw, Scale, BrainCircuit
} from 'lucide-react';
import { Scenario, ExposureMetric } from '../../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ReferenceLine } from 'recharts';

const MOCK_EXPOSURE: ExposureMetric[] = [
    { id: '1', value: 85, category: 'FX_EXPOSURE', score: 85, trend: 'WORSENING', details: 'Baseline floor set at ₦1,500/USD. High dependency on imported hardware.' },
    { id: '2', value: 32, category: 'COUNTERPARTY', score: 32, trend: 'STABLE', details: 'Top 3 Vendors have healthy credit scores.' },
    { id: '3', value: 45, category: 'REGULATORY', score: 45, trend: 'IMPROVING', details: 'Asset Optimization Logic reducing liability.' },
    { id: '4', value: 12, category: 'INFRASTRUCTURE', score: 12, trend: 'STABLE', details: 'Sovereign OCI Vault redundancy active.' },
];

const RiskCitadel: React.FC = () => {
    const [fxRate, setFxRate] = useState(1500); 
    const [inflation, setInflation] = useState(16.5); 
    
    const baseRunwayMonths = 18;
    const impactFx = Math.max(0, (fxRate - 1500) / 100); 
    const impactInflation = Math.max(0, (inflation - 16.5) / 5); 
    
    const projectedRunway = Math.max(0, baseRunwayMonths - impactFx - impactInflation);
    const capitalErosion = (impactFx + impactInflation) * 15000; 

    const scenarioData = [
        { name: 'Baseline', months: baseRunwayMonths, type: 'BASE' },
        { name: 'Stressed', months: projectedRunway, type: 'STRESS' },
    ];

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Scale className="w-5 h-5 text-red-500" />
                        Forensic Risk Logic (Object #2)
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">SYSTEMIC DIAGNOSTIC • CHRONOS AI FORENSICS</p>
                </div>
                <div className="flex items-center gap-2 bg-red-950/20 border border-red-500/30 px-3 py-1.5 rounded-lg">
                    <Thermometer className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-400 font-bold uppercase tracking-widest">Diagnostic Pulse: DEFCON 4</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
                        <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                            <Sliders className="w-4 h-4 text-emerald-500" /> Stress Simulation
                        </h3>
                        <p className="text-xs text-zinc-500 mb-6 italic">Object #2: Identifying systemic friction via forensic extrapolation.</p>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="text-zinc-300 uppercase tracking-widest font-black text-[9px]">Exchange Floor</span>
                                    <span className="text-emerald-400 font-mono">₦{fxRate}</span>
                                </div>
                                <input 
                                    type="range" min="1500" max="3000" step="10" 
                                    value={fxRate} onChange={(e) => setFxRate(Number(e.target.value))}
                                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="text-zinc-300 uppercase tracking-widest font-black text-[9px]">Inflationary Shock</span>
                                    <span className="text-red-400 font-mono">{inflation}%</span>
                                </div>
                                <input 
                                    type="range" min="16.5" max="60" step="0.5" 
                                    value={inflation} onChange={(e) => setInflation(Number(e.target.value))}
                                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-red-500"
                                />
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-zinc-800">
                            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                                <BrainCircuit className="w-4 h-4 text-purple-500" />
                                <span className="uppercase tracking-widest text-[9px] font-black">Algorithmic Risk Mitigation</span>
                            </div>
                            <p className="text-2xl font-bold text-white font-mono text-red-500">
                                -${capitalErosion.toLocaleString()} <span className="text-[10px] text-zinc-600 block">Systemic Leakage Projection</span>
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-2 bg-black border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Resilience Horizon</h3>
                                <p className="text-3xl font-bold text-white font-mono mt-2 uppercase tracking-tighter italic">
                                    {projectedRunway.toFixed(1)} <span className="text-lg text-zinc-500">Months of Fortification</span>
                                </p>
                            </div>
                            <button 
                                onClick={() => {setFxRate(1500); setInflation(16.5);}}
                                className="text-[9px] bg-zinc-900 hover:bg-zinc-800 text-zinc-500 px-3 py-1.5 rounded flex items-center gap-2 transition-all border border-zinc-700 uppercase font-black tracking-widest"
                            >
                                <RefreshCw className="w-3 h-3" /> Reset Diagnostic
                            </button>
                        </div>

                        <div className="h-64 w-full mt-6">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={scenarioData} layout="vertical" margin={{ left: 20 }}>
                                    <XAxis type="number" hide domain={[0, 24]} />
                                    <YAxis type="category" dataKey="name" tick={{ fill: '#a1a1aa', fontSize: 12, fontFamily: 'monospace' }} width={80} />
                                    <Tooltip 
                                        cursor={{fill: '#27272a'}}
                                        contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }}
                                    />
                                    <Bar dataKey="months" barSize={40} radius={[0, 4, 4, 0]}>
                                        {scenarioData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.type === 'BASE' ? '#27272a' : (entry.months < 6 ? '#ef4444' : '#f59e0b')} />
                                        ))}
                                    </Bar>
                                    <ReferenceLine x={6} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: 'SYSTEMIC CRITICAL', fill: '#ef4444', fontSize: 10, fontWeight: 900 }} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskCitadel;
