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
    Leaf, Wind, Droplets, Trees, Globe, ShieldCheck, 
    ArrowUpRight, BarChart3, Recycle 
} from 'lucide-react';
import { CarbonCreditListing, ESGMetrics } from '../../types';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const MOCK_METRICS: ESGMetrics = {
    carbonFootprintTonnes: 124.5,
    netZeroProgress: 45,
    offsetsRetired: 56.0,
    sustainabilityScore: 78,
    lastAuditDate: '2026-02-15'
};

const MOCK_LISTINGS: CarbonCreditListing[] = [
    { id: '1', project: 'Amazon Rainforest Protection', location: 'Brazil', type: 'FORESTRY', pricePerTon: 12.50, availableTons: 5000, certification: 'VERRA', vintage: '2025' },
    { id: '2', project: 'Sahara Solar Farm', location: 'Morocco', type: 'RENEWABLE', pricePerTon: 8.20, availableTons: 12000, certification: 'GOLD_STANDARD', vintage: '2026' },
    { id: '3', project: 'Mangrove Restoration', location: 'Nigeria', type: 'BLUE_CARBON', pricePerTon: 18.00, availableTons: 2500, certification: 'VERRA', vintage: '2025' },
    { id: '4', project: 'Direct Air Capture Plant', location: 'Iceland', type: 'DIRECT_CAPTURE', pricePerTon: 85.00, availableTons: 500, certification: 'GOLD_STANDARD', vintage: '2026' },
];

const TerraformModule: React.FC = () => {
    const [metrics] = useState<ESGMetrics>(MOCK_METRICS);

    const footprintData = [
        { name: 'Logistics', value: 45, color: '#f59e0b' }, // Amber
        { name: 'Energy (Server)', value: 30, color: '#ef4444' }, // Red
        { name: 'Travel', value: 15, color: '#3b82f6' }, // Blue
        { name: 'Ops', value: 10, color: '#10b981' }, // Green
    ];

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Leaf className="w-5 h-5 text-emerald-500" />
                        Terraform Module
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">ESG SOVEREIGNTY • CARBON LEDGER • NET ZERO</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase">Compliance Status:</span>
                    <span className="text-sm text-emerald-400 font-bold flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" /> VERIFIED
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* Hero Metrics */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Footprint Visualizer */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Carbon Footprint Analysis</h3>
                        <div className="flex items-center justify-between h-48">
                            <div className="h-full w-1/2">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie 
                                            data={footprintData} 
                                            cx="50%" cy="50%" 
                                            innerRadius={40} 
                                            outerRadius={60} 
                                            paddingAngle={5} 
                                            dataKey="value"
                                        >
                                            {footprintData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }}
                                            itemStyle={{ color: '#fff', fontSize: '12px' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="w-1/2 space-y-3 pl-4 border-l border-zinc-800">
                                <div className="text-3xl font-bold text-white font-mono">
                                    {metrics.carbonFootprintTonnes} <span className="text-sm text-zinc-500">tCO2e</span>
                                </div>
                                <p className="text-xs text-zinc-400 leading-snug">
                                    Estimated from ledger activity (Fuel, Flights, Server Utility).
                                </p>
                                <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-500">
                                    <Recycle className="w-3 h-3" />
                                    <span>{metrics.offsetsRetired}t RETIRED</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Net Zero Progress */}
                    <div className="bg-gradient-to-br from-emerald-900/20 to-black border border-emerald-500/20 rounded-xl p-8 flex flex-col justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1)_0%,transparent_60%)]"></div>
                        <h3 className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-2 relative z-10">Net Zero Target</h3>
                        
                        <div className="relative z-10 mt-4">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-5xl font-bold text-white font-mono">{metrics.netZeroProgress}%</span>
                                <span className="text-zinc-500 text-xs font-mono mb-1">TO GOAL</span>
                            </div>
                            <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[45%] group-hover:w-[48%] transition-all duration-1000"></div>
                            </div>
                            <p className="text-xs text-zinc-500 mt-4 leading-relaxed">
                                Accelerate your progress by retiring high-quality carbon credits directly from the Terraform Marketplace.
                            </p>
                        </div>
                    </div>

                    {/* Impact Score */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
                        <div>
                            <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">Sustainability Score</h3>
                            <div className="text-4xl font-bold text-white font-mono">{metrics.sustainabilityScore}/100</div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3 p-2 bg-zinc-950 rounded border border-zinc-800">
                                <Globe className="w-4 h-4 text-blue-500" />
                                <div className="text-xs">
                                    <p className="text-zinc-300 font-bold">UN SDG Compliance</p>
                                    <p className="text-zinc-600">Aligned with Goal 13 (Climate Action)</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-2 bg-zinc-950 rounded border border-zinc-800">
                                <BarChart3 className="w-4 h-4 text-purple-500" />
                                <div className="text-xs">
                                    <p className="text-zinc-300 font-bold">Reporting Ready</p>
                                    <p className="text-zinc-600">IFRS S2 Disclosure Format</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Marketplace */}
                <div className="mb-6 flex justify-between items-end">
                    <h3 className="text-white font-bold text-sm flex items-center gap-2">
                        <Globe className="w-4 h-4 text-emerald-500" /> Tokenized Carbon Marketplace
                    </h3>
                    <button className="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
                        View Registry <ArrowUpRight className="w-3 h-3" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    {MOCK_LISTINGS.map((item) => (
                        <div key={item.id} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 hover:border-emerald-500/30 transition-all group cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                {item.type === 'FORESTRY' && <Trees className="w-16 h-16 text-emerald-500" />}
                                {item.type === 'RENEWABLE' && <Wind className="w-16 h-16 text-yellow-500" />}
                                {item.type === 'BLUE_CARBON' && <Droplets className="w-16 h-16 text-blue-500" />}
                                {item.type === 'DIRECT_CAPTURE' && <Recycle className="w-16 h-16 text-zinc-500" />}
                            </div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-3">
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                                        item.type === 'FORESTRY' ? 'bg-emerald-900/30 text-emerald-400 border-emerald-900/50' :
                                        item.type === 'RENEWABLE' ? 'bg-yellow-900/30 text-yellow-400 border-yellow-900/50' :
                                        item.type === 'BLUE_CARBON' ? 'bg-blue-900/30 text-blue-400 border-blue-900/50' :
                                        'bg-zinc-800 text-zinc-400 border-zinc-700'
                                    }`}>
                                        {item.type.replace('_', ' ')}
                                    </span>
                                    <span className="text-[9px] text-zinc-500 font-mono">{item.vintage}</span>
                                </div>

                                <h4 className="text-white font-bold text-sm mb-1 leading-tight h-10">{item.project}</h4>
                                <p className="text-xs text-zinc-500 mb-4">{item.location}</p>

                                <div className="flex justify-between items-end border-t border-zinc-800 pt-3">
                                    <div>
                                        <p className="text-[10px] text-zinc-500 uppercase">Price / Ton</p>
                                        <p className="text-lg font-bold text-white font-mono">${item.pricePerTon.toFixed(2)}</p>
                                    </div>
                                    <button className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded shadow-lg shadow-emerald-500/20 transition-colors">
                                        Offset
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default TerraformModule;
