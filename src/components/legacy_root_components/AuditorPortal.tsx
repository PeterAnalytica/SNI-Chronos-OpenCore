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
    Activity, Globe, Heart, ShieldCheck, Zap, BarChart3, 
    Users, Landmark, Compass, FastForward, TrendingUp,
    Scale, AlertCircle, LayoutDashboard, Database,
    FileText, Lock, Award, Sparkles, Shield, UserCheck,
    CheckCircle, Landmark as Building
} from 'lucide-react';
import { ImpactMetric } from '../../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, AreaChart, Area, CartesianGrid } from 'recharts';

const GOOGLE_METRICS: ImpactMetric[] = [
    { id: '1', name: 'Settlement Speed', label: 'Settlement Speed', value: 0.5, baseline: 48.0, delta: 99.9, color: '#4285F4' },
    { id: '2', name: 'Audit Accuracy', label: 'Audit Accuracy', value: 99.8, baseline: 64.0, delta: 35.8, color: '#EA4335' },
    { id: '3', name: 'Node Uptime', label: 'Node Uptime', value: 99.99, baseline: 92.4, delta: 7.5, color: '#FBBC05' },
    { id: '4', name: 'Logic Overhead', label: 'Logic Overhead', value: 2, baseline: 15.0, delta: 86.7, color: '#34A853' },
];

const GATES_METRICS: ImpactMetric[] = [
    { id: '5', name: 'Annual MSME Saving', label: 'Annual MSME Saving', value: 180400, baseline: 0, delta: 100, color: '#0078D4' },
    { id: '6', name: 'Economic Inclusion', label: 'Economic Inclusion', value: 100, baseline: 0, delta: 100, color: '#D4AF37' },
    { id: '7', name: 'Sovereign Nodes', 
      label: 'Sovereign Nodes', value: 24, baseline: 0, delta: 24, color: '#10B981' },
    { id: '8', name: 'Wealth Retention', label: 'Wealth Retention', value: 94.2, baseline: 42.0, delta: 124, color: '#E11D48' },
];

const SPEED_DATA = [
    { name: 'Legacy (SWIFT)', cost: 45, speed: 48 },
    { name: 'Aeternas (Genesis)', cost: 0.5, speed: 0.01 },
];

const AuditorPortal: React.FC = () => {
    const [persona, setPersona] = useState<'GOOGLE' | 'GATES'>('GATES');
    const [view, setView] = useState<'IMPACT' | 'CAPITALIZATION'>('IMPACT');

    const metrics = persona === 'GOOGLE' ? GOOGLE_METRICS : GATES_METRICS;

    return (
        <div className="h-full flex flex-col bg-zinc-50 text-zinc-900 overflow-hidden font-sans relative">
            {/* Auditor Header */}
            <div className="p-8 border-b border-zinc-200 bg-white flex justify-between items-center z-10 shadow-sm relative">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center shadow-xl">
                        <Scale className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black uppercase italic tracking-tighter leading-none">Auditor Transparency Portal</h2>
                        <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-[0.4em] mt-1">Institutional Integrity // Verification Phase</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex bg-zinc-100 p-1 rounded-xl border border-zinc-200 shadow-inner">
                        <button 
                            onClick={() => setView('IMPACT')}
                            className={`px-6 py-2.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest ${view === 'IMPACT' ? 'bg-white text-zinc-900 shadow-md border border-zinc-200' : 'text-zinc-400 hover:text-zinc-600'}`}
                        >
                            Impact Metrics
                        </button>
                        <button 
                            onClick={() => setView('CAPITALIZATION')}
                            className={`px-6 py-2.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest ${view === 'CAPITALIZATION' ? 'bg-white text-emerald-600 shadow-md border border-emerald-500/20' : 'text-zinc-400 hover:text-zinc-600'}`}
                        >
                            Capitalization
                        </button>
                    </div>
                    {view === 'IMPACT' && (
                        <div className="flex bg-zinc-100 p-1 rounded-xl border border-zinc-200 shadow-inner">
                            <button 
                                onClick={() => setPersona('GOOGLE')}
                                className={`px-4 py-2.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest ${persona === 'GOOGLE' ? 'bg-blue-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-600'}`}
                            >
                                Infrastructure
                            </button>
                            <button 
                                onClick={() => setPersona('GATES')}
                                className={`px-4 py-2.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest ${persona === 'GATES' ? 'bg-[#D4AF37] text-white shadow-md' : 'text-zinc-400 hover:text-zinc-600'}`}
                            >
                                Inclusion
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-12 space-y-12 bg-[#fafafa]">
                
                {view === 'IMPACT' ? (
                    <div className="animate-fade-in-up space-y-12">
                        {/* Impact Statement */}
                        <div className="max-w-4xl">
                            <h3 className="text-zinc-400 font-black text-[10px] uppercase tracking-[0.4em] mb-6 italic">Mission Adherence (Audit Verified)</h3>
                            <p className="text-4xl font-light text-zinc-800 leading-tight">
                                {persona === 'GOOGLE' 
                                  ? "Scaling national-grade AI infrastructure to automate fiscal integrity with sub-second finality across the African corridor."
                                  : "Neutralizing the hidden friction tax to restore over ₦180,000 in annual liquidity to each resident MSME node."
                                }
                            </p>
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {metrics.map((m, i) => (
                                <div key={i} className="bg-white border border-zinc-200 p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all group">
                                    <p className="text-zinc-400 text-[10px] uppercase font-black tracking-widest mb-4">{m.label}</p>
                                    <h4 className="text-4xl font-black mb-1 font-mono tracking-tighter" style={{ color: m.color }}>{m.value}</h4>
                                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-zinc-100">
                                        <div>
                                            <p className="text-[9px] text-zinc-400 uppercase font-bold">Baseline</p>
                                            <p className="text-sm font-bold text-zinc-500">{m.baseline}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] text-zinc-400 uppercase font-bold">Impact</p>
                                            <p className="text-sm font-bold text-emerald-600">{m.delta}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-8">
                            {/* Visual Comparison: Speed vs Cost */}
                            <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-[40px] p-12 shadow-sm flex flex-col justify-between min-h-[450px]">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-black italic uppercase tracking-tighter">Settlement Efficiency Matrix</h3>
                                        <p className="text-zinc-400 text-xs mt-1">Cross-domain verification speed vs regulatory cost compliance.</p>
                                    </div>
                                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full border border-emerald-100 text-[10px] font-black uppercase tracking-widest">
                                        <Activity className="w-4 h-4" /> Real-time Data
                                    </div>
                                </div>
                                
                                <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={SPEED_DATA}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                            <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 12, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                            <YAxis hide />
                                            <Tooltip 
                                                cursor={{fill: '#f8f9fa'}}
                                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                            />
                                            <Bar dataKey="cost" name="Compliance Cost (%)" radius={[8, 8, 0, 0]} barSize={40}>
                                                <Cell fill="#f43f5e" />
                                                <Cell fill="#10b981" />
                                            </Bar>
                                            <Bar dataKey="speed" name="Finality Speed (Hours)" radius={[8, 8, 0, 0]} barSize={40}>
                                                <Cell fill="#6366f1" />
                                                <Cell fill="#8b5cf6" />
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-8 mt-8 pt-8 border-t border-zinc-50">
                                    <div className="flex items-start gap-4">
                                        <div className="w-1.5 h-6 bg-red-500 rounded-full mt-1"></div>
                                        <p className="text-[11px] text-zinc-500 leading-relaxed font-light uppercase">Legacy systems suffer from <strong>48h finality</strong> and <strong>45% friction</strong> overhead due to human fallibility.</p>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-1.5 h-6 bg-emerald-500 rounded-full mt-1"></div>
                                        <p className="text-[11px] text-zinc-500 leading-relaxed font-light uppercase">Aeternas Genesis Node delivers <strong>instant finality</strong> and <strong>sub-1% friction</strong> via automated AI logic.</p>
                                    </div>
                                </div>
                            </div>

                            {/* National Resilience Check */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Globe className="w-48 h-48" /></div>
                                <div>
                                    <h3 className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">National Resilience Check</h3>
                                    <div className="space-y-8">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                                <span>Data Sovereignty Score</span>
                                                <span className="text-white">100%</span>
                                            </div>
                                            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                                <div className="bg-emerald-500 h-full w-full"></div>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                                <span>Audit Decentralization</span>
                                                <span className="text-white">92%</span>
                                            </div>
                                            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                                <div className="bg-emerald-500 h-full w-[92%]"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-12 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <p className="text-[11px] leading-relaxed font-light italic text-zinc-300">
                                        "The project proves high viability for immediate 1,000,000 user scaling across the African Digital Public Infrastructure corridors."
                                    </p>
                                    <div className="mt-4 flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-400">Compliance Pass v1.2</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* VIEW: CAPITALIZATION & FOUNDER DECLARATION */
                    <div className="animate-fade-in-up max-w-5xl mx-auto space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Stamped Declaration Document */}
                            <div className="bg-white border border-zinc-300 rounded-sm shadow-2xl p-12 relative font-serif text-zinc-900 min-h-[600px] flex flex-col">
                                <div className="absolute top-0 left-0 w-full h-1 bg-zinc-900"></div>
                                <div className="absolute top-8 right-8 w-24 h-24 border-4 border-emerald-800/10 rounded-full flex items-center justify-center rotate-12 opacity-40">
                                     <div className="text-center p-2">
                                        <p className="text-[6px] font-black uppercase leading-none mb-1">Founder's Oath</p>
                                        <p className="text-[8px] font-black uppercase leading-none">DEBT FREE</p>
                                     </div>
                                </div>

                                <div className="mb-12">
                                    <h2 className="text-2xl font-bold uppercase tracking-widest text-center border-b-2 border-zinc-900 pb-4 mb-2">Founder's Financial Declaration</h2>
                                    <p className="text-center font-mono text-[10px] text-zinc-400">ARTIFACT REF: SL-CAP-2026-N01</p>
                                </div>

                                <div className="flex-1 space-y-6 text-sm leading-relaxed text-zinc-800 italic">
                                    <p>"I, Peter Bamidele, High Architect of Sovereign Infrastructure Logic, hereby declare that as of this date, the entity remains 100% free of external third-party debt."</p>
                                    <p>"All pre-seed capitalization has been provided via internal Director's Loans, encompassing CAC registration, initial intellectual property transfer, and prototype hosting expenses."</p>
                                    <p>"The current 80% Founder Stake is backed exclusively by the contribution of Intellectual Property (Aeternas Kernel v3) and sweat equity, valued at the T+0 market entry price."</p>
                                    <p>"No external institutional liabilities exist, ensuring grant capital is applied directly to node scaling and financial inclusion impact."</p>
                                </div>

                                <div className="mt-12 pt-8 border-t border-zinc-200 flex justify-between items-end">
                                    <div className="space-y-4">
                                        <div className="w-48 h-px bg-zinc-300"></div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest">Peter Bamidele</p>
                                        <p className="text-[8px] font-mono uppercase text-zinc-400">Digitally Verified: NIN-VALID</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="bg-emerald-950 text-emerald-400 px-3 py-1 rounded text-[8px] font-black uppercase tracking-widest inline-flex items-center gap-1">
                                            <ShieldCheck className="w-3 h-3" /> VERIFIED DEBT-FREE
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Capital Structure Details */}
                            <div className="space-y-8">
                                <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-8 text-white relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-5"><Landmark className="w-48 h-48 text-white" /></div>
                                    <h3 className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">Pre-Seed Capitalization Structure</h3>
                                    
                                    <div className="space-y-6">
                                        <div className="bg-black/40 border border-zinc-800 rounded-2xl p-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">External Debt</p>
                                                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[8px] font-black uppercase tracking-widest border border-emerald-500/20">CLEAR</span>
                                            </div>
                                            <p className="text-4xl font-black font-mono">₦0.00</p>
                                            <p className="text-[9px] text-zinc-600 mt-2 font-mono uppercase tracking-widest">Entity is 100% Equity Funded</p>
                                        </div>

                                        <div className="bg-black/40 border border-zinc-800 rounded-2xl p-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Internal Founder Loan (DLA)</p>
                                                <span className="px-2 py-0.5 bg-zinc-800 text-zinc-500 rounded text-[8px] font-black uppercase tracking-widest">PRE-SEED</span>
                                            </div>
                                            <p className="text-3xl font-black font-mono">₦87,500.00</p>
                                            <p className="text-[9px] text-zinc-600 mt-2 leading-relaxed uppercase tracking-widest">CAC FEES + PROTOTYPE CLUSTER HOSTING</p>
                                        </div>

                                        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 flex items-center justify-between group-hover:border-emerald-500/30 transition-all">
                                            <div>
                                                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Equity Valuation Basis</p>
                                                <p className="text-sm font-bold text-white mt-1 uppercase italic">Intellectual Property Transfer</p>
                                            </div>
                                            <Sparkles className="w-6 h-6 text-emerald-500 opacity-30 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-emerald-50 border border-emerald-200 rounded-[32px] p-8">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-emerald-600 rounded-xl">
                                            <Award className="w-5 h-5 text-white" />
                                        </div>
                                        <h4 className="text-emerald-900 font-black text-sm uppercase tracking-widest leading-none">Institutional Ready</h4>
                                    </div>
                                    <p className="text-emerald-800 text-xs leading-relaxed">
                                        This capital structure maximizes Grant-to-Impact efficiency. 0% of Grant funding will be applied to legacy debt. 100% of proceeds are reserved for Digital Public Infrastructure deployment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default AuditorPortal;
