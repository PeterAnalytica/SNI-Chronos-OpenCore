/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { Power, Zap, Sun, Battery, Activity, Fuel, ThermometerSun, Wind } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, Tooltip, BarChart, Bar, XAxis } from 'recharts';

const ENERGY_DATA = [
    { time: '06:00', grid: 0, solar: 5, gen: 95 },
    { time: '09:00', grid: 20, solar: 40, gen: 40 },
    { time: '12:00', grid: 10, solar: 80, gen: 10 },
    { time: '15:00', grid: 0, solar: 75, gen: 25 },
    { time: '18:00', grid: 45, solar: 10, gen: 45 },
    { time: '21:00', grid: 80, solar: 0, gen: 20 },
];

const EnergyOps: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Power className="w-5 h-5 text-yellow-500" />
                        Grid Ops (Extreme Resilience)
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">ENERGY TARIFF: ₦217/kWh • SOLAR ROI: 14 MONTHS</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase">Resilience Status:</span>
                    <span className="text-sm text-yellow-400 font-bold flex items-center gap-1">
                        <ThermometerSun className="w-4 h-4" /> THERMAL_LOCKED (40°C+)
                    </span>
                </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                
                {/* Real-World Prudence Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                             <Sun className="w-16 h-16 text-yellow-500" />
                        </div>
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-zinc-400 text-xs font-bold uppercase">Solar Independence</h3>
                        </div>
                        <p className="text-3xl font-bold text-white font-mono">85%</p>
                        <p className="text-[10px] text-emerald-400 mt-2 font-black uppercase">OpEx Reduction Verified</p>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-zinc-400 text-xs font-bold uppercase">CUE (Carbon Usage)</h3>
                            <Wind className="w-5 h-5 text-blue-400" />
                        </div>
                        <p className="text-3xl font-bold text-white font-mono">0.14</p>
                        <p className="text-[10px] text-zinc-500 mt-2 italic">SDG 13 Compliance: TIER-A</p>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-zinc-400 text-xs font-bold uppercase">Cost Avoidance</h3>
                            <Activity className="w-5 h-5 text-emerald-500" />
                        </div>
                        <p className="text-3xl font-bold text-white font-mono">₦12.5M <span className="text-sm text-zinc-500">/ yr</span></p>
                        <p className="text-[10px] text-zinc-500 mt-2 italic">Based on Band A tariff evasion.</p>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-zinc-400 text-xs font-bold uppercase">PUE Telemetry</h3>
                            <Zap className="w-5 h-5 text-blue-500" />
                        </div>
                        <p className="text-3xl font-bold text-white font-mono">1.12</p>
                        <p className="text-[10px] text-blue-400 mt-2 font-black uppercase">Liquid-to-Chip Active</p>
                    </div>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 h-80">
                    <h3 className="text-white font-bold text-sm mb-4">Autonomous Energy Shifting (24h)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={ENERGY_DATA}>
                            <defs>
                                <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#eab308" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="time" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }} />
                            <Area type="monotone" dataKey="solar" stackId="1" stroke="#eab308" fill="url(#colorSolar)" />
                            <Area type="monotone" dataKey="gen" stackId="1" stroke="#f97316" fill="#f97316" fillOpacity={0.2} />
                            <Area type="monotone" dataKey="grid" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default EnergyOps;
