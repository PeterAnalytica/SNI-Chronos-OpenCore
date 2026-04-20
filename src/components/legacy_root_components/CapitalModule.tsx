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
    TrendingUp, ShieldCheck, Zap, Lock, Info, Landmark, Percent, ChevronRight 
} from 'lucide-react';
import { CreditOffer } from '../../types';
import { ResponsiveContainer, RadialBarChart, RadialBar, Tooltip } from 'recharts';

const MOCK_OFFERS: CreditOffer[] = [
    { id: '1', provider: 'AETERNAS_LIQUIDITY', amountLimit: 150000, interestRate: 4.5, termMonths: 12, status: 'AVAILABLE', requirements: ['Audit Score > 90', '6 Mo. Runway'] },
    { id: '2', provider: 'DEFI_POOL', amountLimit: 500000, interestRate: 8.2, termMonths: 24, status: 'LOCKED', requirements: ['Crypto Collateral', 'Sovereign ID Verified'] },
    { id: '3', provider: 'TRADFI_PARTNER', amountLimit: 1000000, interestRate: 12.5, termMonths: 36, status: 'LOCKED', requirements: ['Full Tax Clearance', 'Director KYC'] },
];

const CapitalModule: React.FC = () => {
    const [auditScore] = useState(94); // Mock score from system
    const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

    const gaugeData = [
        { name: 'Risk', value: 100, fill: '#27272a' },
        { name: 'Score', value: auditScore, fill: '#10b981' }
    ];

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Landmark className="w-5 h-5 text-emerald-500" />
                        Sovereign Capital
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">AUDIT-BACKED LIQUIDITY FACILITY</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase">Liquidity Pool:</span>
                    <span className="text-sm text-emerald-400 font-bold">$42.5M AVAILABLE</span>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* Hero Section: The Score-to-Cash Converter */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Gauge Card */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4">
                            <ShieldCheck className="w-6 h-6 text-emerald-500 opacity-50" />
                        </div>
                        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Credit Eligibility</h3>
                        <div className="h-48 w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadialBarChart 
                                    innerRadius="70%" 
                                    outerRadius="100%" 
                                    barSize={10} 
                                    data={gaugeData} 
                                    startAngle={180} 
                                    endAngle={0}
                                >
                                    <RadialBar background dataKey="value" cornerRadius={10} />
                                </RadialBarChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                                <span className="text-5xl font-bold text-white font-mono">{auditScore}</span>
                                <span className="text-emerald-400 text-xs font-bold uppercase mt-1">Prime Status</span>
                            </div>
                        </div>
                        <p className="text-center text-xs text-zinc-500 max-w-[200px]">
                            Your Justice 50 forensic score qualifies you for Prime Rates.
                        </p>
                    </div>

                    {/* Active Line Card */}
                    <div className="col-span-2 bg-gradient-to-br from-emerald-900/20 to-black border border-emerald-500/20 rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1)_0%,transparent_60%)]"></div>
                        
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <h3 className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                                    <Zap className="w-4 h-4" /> Instant Draw Facility
                                </h3>
                                <p className="text-zinc-400 text-xs">Revolving credit based on real-time cashflow.</p>
                            </div>
                            <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded text-emerald-400 text-xs font-bold font-mono animate-pulse">
                                PRE-APPROVED
                            </div>
                        </div>

                        <div className="relative z-10 mt-8">
                            <div className="flex items-baseline gap-2">
                                <span className="text-6xl font-bold text-white font-mono">$150,000</span>
                                <span className="text-zinc-500 font-mono">.00</span>
                            </div>
                            <div className="w-full bg-zinc-800 h-2 rounded-full mt-4 overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[0%] group-hover:w-[10%] transition-all duration-1000"></div>
                            </div>
                            <div className="flex justify-between mt-2 text-xs text-zinc-500 font-mono">
                                <span>0% UTILIZED</span>
                                <span>4.5% APR</span>
                            </div>
                        </div>

                        <div className="relative z-10 mt-6 flex gap-4">
                            <button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2">
                                Withdraw to Treasury <ChevronRight className="w-4 h-4" />
                            </button>
                            <button className="px-6 py-3 border border-zinc-700 hover:border-zinc-500 text-white rounded-lg transition-all font-mono text-xs">
                                View Terms
                            </button>
                        </div>
                    </div>
                </div>

                {/* Offer Grid */}
                <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <Percent className="w-4 h-4 text-emerald-500" /> Marketplace Offers
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {MOCK_OFFERS.map((offer) => (
                        <div 
                            key={offer.id} 
                            onClick={() => offer.status === 'AVAILABLE' && setSelectedOffer(offer.id)}
                            className={`border rounded-xl p-6 transition-all cursor-pointer relative overflow-hidden ${offer.status === 'AVAILABLE' ? 'bg-zinc-900/50 border-zinc-700 hover:border-emerald-500/50 hover:bg-zinc-900' : 'bg-zinc-950 border-zinc-800 opacity-70'}`}
                        >
                            {offer.status === 'LOCKED' && (
                                <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex items-center justify-center z-20">
                                    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-lg text-zinc-400 text-xs font-bold">
                                        <Lock className="w-3 h-3" /> LOCKED
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-white font-bold text-sm">{offer.provider.replace('_', ' ')}</h4>
                                    <span className="text-[10px] text-zinc-500 font-mono">{offer.termMonths} MONTH TERM</span>
                                </div>
                                <div className={`text-xl font-bold font-mono ${offer.status === 'AVAILABLE' ? 'text-emerald-400' : 'text-zinc-600'}`}>
                                    {offer.interestRate}%
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Limit</p>
                                    <p className="text-2xl font-mono text-white">${offer.amountLimit.toLocaleString()}</p>
                                </div>

                                <div className="space-y-2">
                                    {offer.requirements.map((req, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs text-zinc-400">
                                            <div className={`w-1.5 h-1.5 rounded-full ${offer.status === 'AVAILABLE' ? 'bg-emerald-500' : 'bg-zinc-700'}`}></div>
                                            {req}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CapitalModule;
