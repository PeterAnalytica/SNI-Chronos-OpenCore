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
    Briefcase, PieChart as PieIcon, FileText, CheckCircle, 
    Shield, Users, Lock, ChevronRight, PenTool, Download, Printer, Award, Fingerprint, Clock,
    Scale, AlertCircle, ChevronUp, ScrollText, RefreshCw, Star, Globe, Beaker, Zap, User, UserCheck, Heart, ShieldAlert, Rocket,
    ShieldCheck
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { Shareholder, BoardResolution } from '../../types';

const MOCK_CAP_TABLE: Shareholder[] = [
    { id: '1', name: 'Peter Bamidele (Architect / MD)', class: 'COMMON', shares: 800000, ownershipPct: 80, vested: true },
    { id: '2', name: 'Emerging Executive (Executive Director)', class: 'COMMON', shares: 200000, ownershipPct: 20, vested: true },
];

const MOCK_RESOLUTIONS: BoardResolution[] = [
    { id: 'RES-2026-01', title: 'Board Resolution: Ratification of Multigenerational Governance Structure', date: '2026-02-15', status: 'PASSED', votesFor: 2, votesAgainst: 0, hash: '0x99...aa' },
    { id: 'RES-2026-08', title: 'Board Resolution: Confirm MD Veto Power on DPI Logic & Infrastructure', date: '2026-03-10', status: 'PASSED', votesFor: 2, votesAgainst: 0, hash: '0xEE...11' },
    { id: 'RES-2026-09', title: 'Board Resolution: Designate Executive Director as Lead for Gen-Z Interface Modules', date: '2026-03-11', status: 'PASSED', votesFor: 2, votesAgainst: 0, hash: '0xFF...22' },
    { id: 'RES-2026-10', title: 'Board Resolution: Initialize Object #6 Training Pipeline for Emerging Executive', date: '2026-03-12', status: 'PASSED', votesFor: 2, votesAgainst: 0, hash: '0x00...33' },
];

const MASTER_OBJECTS = [
    { id: 1, title: 'DPI Gateway', desc: 'Digital Public Infrastructure (World Bank Anchor)', type: 'SERVICE' },
    { id: 2, title: 'AI Forensics', desc: 'Chronos Surcharge Recovery Engine', type: 'SERVICE' },
    { id: 3, title: 'HCM Tech', desc: 'Global Payroll & Tax Orchestration', type: 'SERVICE' },
    { id: 4, title: 'Identity Logic', desc: 'Sovereign ID Shards & PII Protection', type: 'SERVICE' },
    { id: 5, title: 'Capacity Building', desc: 'Institutional Academy & Training', type: 'SERVICE' },
    { id: 6, title: 'RD_LAB', desc: 'Succession & Training (Object #6)', type: 'INNOVATION' },
];

const GovernanceDashboard: React.FC = () => {
    const [generatingRegister, setGeneratingRegister] = useState(false);
    
    const capTableData = MOCK_CAP_TABLE.map(s => ({ name: s.name, value: s.ownershipPct }));
    const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

    const handleGenerateRegister = () => {
        setGeneratingRegister(true);
        setTimeout(() => {
            setGeneratingRegister(false);
            alert("Digital 'Register of Members' Generated. Multigenerational Board certified.");
        }, 2000);
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-indigo-500" />
                        Aeternas Boardroom
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest font-black">Governance v3.0 // MULTIGENERATIONAL_FINAL</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase">Strategic Status:</span>
                    <span className="text-sm text-emerald-500 font-bold flex items-center gap-1 uppercase">
                        <ShieldCheck className="w-4 h-4" /> iDICE COMPLIANT
                    </span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                
                {/* HIERARCHY HUD */}
                <div className="bg-zinc-900/30 border border-indigo-500/20 rounded-[32px] p-10 relative overflow-hidden group shadow-2xl">
                     <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Scale className="w-48 h-48 text-indigo-500" /></div>
                     <div className="flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10">
                         <div className="flex-1">
                             <h3 className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.4em] mb-4 italic flex items-center gap-2">
                                 <Users className="w-4 h-4" /> Multigenerational Board Nodes
                             </h3>
                             <div className="space-y-4">
                                 <h4 className="text-3xl font-black text-white italic uppercase leading-tight tracking-tighter">Strategically Lean Governance</h4>
                                 <p className="text-zinc-500 text-sm font-light leading-relaxed max-w-xl">
                                     The Board is optimized for long-term sustainability. <span className="text-white font-bold">Peter Bamidele (MD)</span> holds Veto Power over core DPI logic, while the <span className="text-white font-bold">Executive Director (Emerging Executive)</span> leads our Gen-Z Interface strategy and outreach.
                                 </p>
                             </div>
                             <div className="mt-8 flex gap-3">
                                 <div className="px-4 py-1.5 bg-emerald-950/40 border border-emerald-500/30 rounded-full flex items-center gap-2">
                                     <UserCheck className="w-3 h-3 text-emerald-400" />
                                     <span className="text-[9px] text-emerald-200 font-black uppercase tracking-widest">MD Veto Authority Active</span>
                                 </div>
                                 <div className="px-4 py-1.5 bg-purple-950/40 border border-purple-500/30 rounded-full flex items-center gap-2">
                                     <Rocket className="w-3 h-3 text-purple-400" />
                                     <span className="text-[9px] text-purple-200 font-black uppercase tracking-widest">Gen-Z Interface Lead: ED</span>
                                 </div>
                             </div>
                         </div>

                         {/* Objects Visualizer */}
                         <div className="grid grid-cols-2 gap-3 w-full lg:w-[400px]">
                             {MASTER_OBJECTS.map((obj) => (
                                 <div key={obj.id} className={`p-3 rounded-xl border flex flex-col justify-between h-24 ${obj.id === 6 ? 'bg-purple-950/20 border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.1)]' : obj.id === 1 ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-zinc-900 border-zinc-800'}`}>
                                     <div className="flex justify-between items-start">
                                         <span className="text-[9px] font-black text-zinc-500 font-mono">OBJ_{obj.id}</span>
                                         {obj.id === 1 && <Globe className="w-3 h-3 text-emerald-500" />}
                                         {obj.id === 6 && <Beaker className="w-3 h-3 text-purple-500 animate-pulse" />}
                                     </div>
                                     <div>
                                         <p className="text-[10px] font-black text-white uppercase tracking-tight">{obj.title}</p>
                                         <p className="text-[7px] text-zinc-500 uppercase mt-0.5">{obj.type}</p>
                                     </div>
                                 </div>
                             ))}
                         </div>
                     </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Cap Table Visualization */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-[32px] p-8 flex flex-col relative overflow-hidden">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-white font-bold text-sm flex items-center gap-3">
                                <PieIcon className="w-4 h-4 text-indigo-500" /> Multigenerational Shards (80/20)
                            </h3>
                            <span className="text-[10px] text-zinc-500 font-mono uppercase">Strategically Lean Structure</span>
                        </div>
                        
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="h-56 w-56 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={capTableData} innerRadius={70} outerRadius={95} paddingAngle={8} dataKey="value">
                                            {capTableData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-[9px] text-zinc-600 uppercase font-black">Stability</span>
                                    <span className="text-lg font-black text-white font-mono leading-none">80/20</span>
                                </div>
                            </div>
                            
                            <div className="flex-1 space-y-4 w-full">
                                {MOCK_CAP_TABLE.map((s, i) => (
                                    <div key={s.id} className="p-4 bg-black/40 rounded-2xl border border-zinc-800/50 flex justify-between items-center group hover:border-zinc-600 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-2 h-10 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                            <div>
                                                <span className="text-zinc-200 block font-bold text-xs uppercase italic tracking-tighter">{s.name}</span>
                                                <span className="text-[8px] text-zinc-600 uppercase tracking-widest font-mono">{s.vested ? 'DIRECTOR NODE' : 'PENDING'}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-white font-black text-xl font-mono block leading-none">{s.ownershipPct}%</span>
                                            <span className="text-zinc-700 font-mono text-[9px] mt-1 block tracking-tighter">{s.shares.toLocaleString()} SHARDS</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Resolutions */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-[32px] p-8 flex flex-col">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-white font-bold text-sm flex items-center gap-3 uppercase tracking-widest">
                                <FileText className="w-5 h-5 text-indigo-400" /> Strategic Resolutions
                            </h3>
                        </div>
                        <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
                            {MOCK_RESOLUTIONS.map(res => (
                                <div key={res.id} className="p-5 bg-black/40 rounded-[20px] border border-zinc-800/60 flex items-start gap-4 group hover:border-indigo-500/30 transition-all">
                                    <div className="mt-1 p-2 bg-indigo-950/20 rounded-lg">
                                        <CheckCircle className="w-4 h-4 text-indigo-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-zinc-200 text-xs font-black leading-tight uppercase italic group-hover:text-white transition-colors">{res.title}</h4>
                                        <div className="flex justify-between items-center mt-3">
                                            <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-[0.3em] font-bold">{res.date}</span>
                                            <span className="text-[9px] text-zinc-800 font-mono bg-zinc-950 px-2 py-0.5 rounded-full border border-zinc-900 group-hover:text-indigo-400 transition-colors">#{res.hash.substring(2,8)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GovernanceDashboard;
