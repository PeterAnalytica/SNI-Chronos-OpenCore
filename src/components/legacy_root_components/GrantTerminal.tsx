/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect, useMemo } from 'react';
import { GrantOpportunity, UserProfile } from '../../types';
import { 
    Gift, ArrowRight, CheckCircle, Search, Building, Globe, Filter, 
    Lock, ShieldAlert, Timer, Download, Activity, Heart, Zap, FileText,
    PenTool, Sparkles, Wand2, Copy, Check, Scale, Users, XCircle
} from 'lucide-react';
import { jsPDF } from 'jspdf';

interface GrantTerminalProps {
    user: UserProfile | null;
}

const MOCK_GRANTS: GrantOpportunity[] = [
    { 
        id: 'G-001', 
        title: 'Google for Startups: Africa AI', 
        provider: 'GOOGLE', 
        amount: 350000, 
        matchScore: 98, 
        deadline: '2026-03-18', 
        focusArea: 'AI_INFRASTRUCTURE', 
        status: 'OPEN',
        grantorPersona: 'GOOGLE',
        abstract: "CHRONOS AUDIT: Deployment of autonomous forensic AI nodes using GCP BigQuery and Vertex AI. Focusing on a 40% reduction in GovTech integration friction via Apigee gateways."
    },
    { 
        id: 'G-002', 
        title: 'Financial Inclusion Accelerator', 
        provider: 'GATES_FOUNDATION', 
        amount: 1200000, 
        matchScore: 94, 
        deadline: '2026-05-01', 
        focusArea: 'ECONOMIC_INCLUSION', 
        status: 'OPEN',
        grantorPersona: 'GATES',
        abstract: "Neutralizing the 'Friction Tax' for 1,000,000 African MSMEs. Reclaiming N180B in systemic leakages using research-driven AI to fuel community liquidity pools."
    },
    { 
        id: 'G-004', 
        title: 'Mauritius AI Strategy: Backbone', 
        provider: 'MAURITIUS_AI_UNIT', 
        amount: 5000000, 
        matchScore: 100, 
        deadline: '2026-06-30', 
        focusArea: 'NATIONAL_INTELLIGENCE', 
        status: 'OPEN',
        grantorPersona: 'WORLD_BANK',
        abstract: "Establishing the National Intelligence Backbone for the 2026 Mauritius AI Strategy. High-density econometric modeling via GCP Cloud TPUs."
    },
];

const IMPACT_METRICS = {
    msme_saving: "₦180,400",
    friction_reduction: "40%",
    settlement_finality: "0.5s",
    total_market_leakage: "₦4.2T"
};

const GrantTerminal: React.FC<GrantTerminalProps> = ({ user }) => {
    const isArchitect = user?.isArchitect || false;
    const [selectedGrant, setSelectedGrant] = useState<GrantOpportunity | null>(null);
    const [draftText, setDraftText] = useState("");
    const [isDrafting, setIsDrafting] = useState(false);
    const [copied, setCopied] = useState(false);

    const countdownToGoogle = useMemo(() => {
        const target = new Date('2026-03-18').getTime();
        const diff = target - Date.now();
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }, []);

    const handleGenerateDraft = (grant: GrantOpportunity) => {
        setIsDrafting(true);
        setSelectedGrant(grant);
        
        setTimeout(() => {
            let draft = "";
            if (grant.grantorPersona === 'GOOGLE') {
                draft = `PROPOSAL BRIEF: GCP-Driven Legacy Bridge Synthesis\n\nCHRONOS AUDIT: SIL Ltd is architecting the National Intelligence Backbone for Africa. As an 'Accelerator First-Timer', we bring a fresh, unencumbered perspective, born directly from the rapid evolution of the Nigerian tech ecosystem. Our primary technical objective is the deployment of a Unified Data Layer using GCP BigQuery and Vertex AI. By leveraging Apigee to unlock legacy silos in GovTech and Fintech, we target a ${IMPACT_METRICS.friction_reduction} reduction in integration latency. Our solution utilizes Cloud TPUs for real-time forensic sharding, ensuring ${IMPACT_METRICS.settlement_finality} settlement finality. This research-driven AI product neutralizes the ${IMPACT_METRICS.total_market_leakage} friction tax, fulfilling Google's mandate for deep-tech scalability in the African corridor.\n\n---\nPeter Analytica | Founder & Chief Architect, SIL Ltd\nTechnical Updates: https://x.com/PeterAnalytica\nRegional Ecosystem Engagement: https://facebook.com/PeterAnalytica`;
            } else if (grant.grantorPersona === 'WORLD_BANK') {
                draft = `PROPOSAL BRIEF: National Intelligence Backbone & Mauritius AI Strategy\n\nCHRONOS AUDIT: Sovereign Infrastructure Logic Ltd proposes the expansion of the Aeternas OS as the continental backbone for National Intelligence. As an 'Accelerator First-Timer', our fresh perspective is rooted in the practical realities of the Nigerian tech ecosystem's evolution, providing a unique, high-priority need for iDICE mentorship. Our focus is the institutionalization of Object #2: AI Forensics, optimized via GCP Vertex AI for the 2026 Mauritius AI Strategy. This system acts as a systemic diagnostic engine to identify and neutralize capital leakage. Furthermore, we align with Object #7 protocols to foster international tech cooperation via National Intelligence Dashboards, providing multilateral agencies with real-time compliance monitoring across BRICS trade corridors.\n\n---\nPeter Analytica | Founder & Chief Architect, SIL Ltd\nTechnical Updates: https://x.com/PeterAnalytica\nRegional Ecosystem Engagement: https://facebook.com/PeterAnalytica`;
            } else {
                draft = `PROPOSAL BRIEF: Financial Inclusion & Economic Mobility\n\nCHRONOS AUDIT: Aeternas Sovereign OS is engineered to restore ${IMPACT_METRICS.msme_saving} in annual liquidity to each of the 1,000,000 residents. As an 'Accelerator First-Timer', we are a direct product of the Nigerian tech ecosystem's evolution, and our fresh perspective makes us a high-priority candidate for iDICE mentorship. By eliminating unshielded systemic leakages through GCP-accelerated Wealth Fortification, we provide MSMEs with the tools for survival and growth. Our pilot data confirms a significant reduction in transaction decay, directly translating to national economic gain via the Unified Data Layer.\n\n---\nPeter Analytica | Founder & Chief Architect, SIL Ltd\nTechnical Updates: https://x.com/PeterAnalytica\nRegional Ecosystem Engagement: https://facebook.com/PeterAnalytica`;
            }
            setDraftText(draft);
            setIsDrafting(false);
        }, 1500);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(draftText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleExportProposal = (grant: GrantOpportunity) => {
        if (!isArchitect) return;
        const doc = new jsPDF();
        doc.setFillColor(0, 0, 0);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setTextColor(16, 185, 129);
        doc.setFont("courier", "bold");
        doc.setFontSize(16);
        doc.text(`CHRONOS AUDIT: ${grant.title}`, 20, 25);
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(10);
        doc.text(`Grantor: ${grant.provider}`, 20, 40);
        doc.text(`Category: ${grant.focusArea}`, 20, 45);
        doc.text("--------------------------------------------------", 20, 55);
        const splitText = doc.splitTextToSize(draftText || grant.abstract || "N/A", 170);
        doc.text(splitText, 20, 65);
        doc.save(`${grant.provider}_Proposal_v64.pdf`);
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 italic uppercase tracking-tighter">
                        <Gift className="w-5 h-5 text-purple-500" />
                        Grant Terminal
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-widest">CHRONOS AUDIT: National Intelligence Backbone</p>
                </div>
                <div className="flex items-center gap-6">
                    <div className="bg-emerald-950/20 border border-emerald-500/30 px-4 py-1.5 rounded-full flex items-center gap-3 animate-pulse">
                        <Timer className="w-4 h-4 text-emerald-400" />
                        <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Next Window: {countdownToGoogle} Days</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4">
                    <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Zap className="w-48 h-48 text-emerald-500" /></div>
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">Legacy Bridge</h3>
                        <div className="space-y-4">
                            <h4 className="text-3xl font-black text-white italic uppercase leading-none tracking-tighter">Interoperability</h4>
                            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">40% Latency reduction via BigQuery sharding and Apigee integration.</p>
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Scale className="w-48 h-48 text-blue-500" /></div>
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">National AI</h3>
                        <div className="space-y-4">
                            <h4 className="text-3xl font-black text-white italic uppercase leading-none tracking-tighter">Backbone Intelligence</h4>
                            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">Mauritius AI Strategy alignment via Vertex AI National Dashboards.</p>
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Heart className="w-48 h-48 text-pink-500" /></div>
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">Sovereign Data</h3>
                        <div className="space-y-4">
                            <h4 className="text-3xl font-black text-white italic uppercase leading-none tracking-tighter">Unified Data Layer</h4>
                            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">Unlocking legacy silhouettes to fuel MSME wealth retention (Object #4).</p>
                        </div>
                    </div>
                </div>

                {draftText && (
                    <div className="bg-zinc-900 border-2 border-emerald-500/30 rounded-[32px] p-8 md:p-10 animate-fade-in-up shadow-[0_0_50px_rgba(16,185,129,0.1)]">
                         <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30 text-emerald-400">
                                    <PenTool className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-white font-black text-xl italic uppercase tracking-widest">Sovereign-Ready Proposal</h3>
                                    <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-[0.2em]">CHRONOS AUDIT: {selectedGrant?.grantorPersona} GCP Integration Mode</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={handleCopy} className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-zinc-400 transition-all">
                                    {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                                </button>
                                <button onClick={() => setDraftText("")} className="p-3 bg-zinc-800 hover:bg-red-900/40 rounded-xl text-zinc-400 transition-all">
                                    <XCircle className="w-5 h-5" />
                                </button>
                            </div>
                         </div>
                         <div className="bg-black/40 border border-zinc-800 rounded-2xl p-6 md:p-8 font-mono text-sm leading-relaxed text-zinc-300 min-h-[150px] whitespace-pre-wrap">
                            {draftText}
                         </div>
                         <div className="mt-8 flex justify-end gap-4">
                            <button 
                                onClick={() => handleExportProposal(selectedGrant!)}
                                className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-xl uppercase tracking-widest text-[10px] transition-all flex items-center gap-2 shadow-xl"
                            >
                                <Download className="w-4 h-4" /> Export Proposal Shard
                            </button>
                         </div>
                    </div>
                )}

                <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] italic mb-6">Available Acquisition Cycles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {MOCK_GRANTS.map((grant) => (
                        <div key={grant.id} className="bg-zinc-900/50 border border-zinc-800 rounded-[32px] p-8 transition-all hover:border-purple-500/30 group">
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-4 rounded-2xl bg-zinc-950 border ${grant.grantorPersona === 'GOOGLE' ? 'border-blue-500/20' : grant.grantorPersona === 'WORLD_BANK' ? 'border-emerald-500/20' : 'border-pink-500/20'}`}>
                                    <Building className={`w-8 h-8 ${grant.grantorPersona === 'GOOGLE' ? 'text-blue-500' : grant.grantorPersona === 'WORLD_BANK' ? 'text-emerald-500' : 'text-pink-500'}`} />
                                </div>
                                <div className="text-right">
                                    <span className="text-purple-400 font-mono text-[10px] font-black uppercase tracking-widest">{grant.matchScore}% Strategy Match</span>
                                    <p className="text-white font-mono font-black text-lg mt-1 tracking-tighter">${grant.amount.toLocaleString()}</p>
                                </div>
                            </div>
                            
                            <h4 className="text-white font-black text-xl italic uppercase tracking-tighter mb-4">{grant.title}</h4>
                            
                            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden mb-6">
                                {!isArchitect ? (
                                    <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md z-20 flex flex-col items-center justify-center text-center p-6 border border-red-500/20">
                                        <Lock className="w-8 h-8 text-red-500 mb-2" />
                                        <p className="text-red-400 text-[10px] font-black uppercase tracking-[0.2em]">Strategy Protection</p>
                                        <p className="text-zinc-600 text-[9px] mt-1 font-mono">Unlock required for backbone abstract visibility.</p>
                                    </div>
                                ) : null}
                                <p className="text-zinc-500 text-xs leading-relaxed font-light line-clamp-3">
                                    {grant.abstract}
                                </p>
                            </div>

                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-zinc-600" />
                                    <span className="text-[10px] text-zinc-500 font-mono uppercase">Deadline: {grant.deadline}</span>
                                </div>
                                <button 
                                    onClick={() => handleGenerateDraft(grant)}
                                    disabled={isDrafting}
                                    className="flex items-center gap-2 text-[10px] font-black text-emerald-500 hover:text-emerald-400 transition-colors uppercase tracking-widest"
                                >
                                    {isDrafting && selectedGrant?.id === grant.id ? 'Synthesizing...' : 'Draft Proposal'}
                                    <Sparkles className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Clock = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export default GrantTerminal;
