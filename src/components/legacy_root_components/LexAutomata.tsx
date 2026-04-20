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
// Added FileCheck and AlertTriangle to fix find name errors on lines 143 and 169
import { Gavel, FileText, CheckCircle, Scale, Download, Printer, ShieldCheck, PenTool, Globe, Briefcase, Lock, AlertCircle, RefreshCw, ScrollText, Landmark, Beaker, FileBadge, UserPlus, Users, Heart, Rocket, ShieldAlert, BrainCircuit, ShieldAlert as ShieldAlertIcon, FileCheck, AlertTriangle, Activity } from 'lucide-react';
import { ContractProposal, ContractVettingResult } from '../../types';
import { vetContractProposal } from '../../services/geminiService';
import ForensicScanner from './ForensicScanner';

const CONTRACT_TEMPLATES = [
    { id: 'MGEN-BRD', title: 'Multigenerational Board Resolution', desc: 'Mandatory for 80/20 MD-ED authority logic. Honors MD Veto power.' },
    { id: 'ED-GZ-MAND', title: 'Gen-Z Interface Mandate', desc: 'Official directive authorizing ED to lead Digital Outreach & Creator Economy modules.' },
    { id: 'ST-LBL', title: 'Startup Label Application', desc: 'Official filing for R&D tax incentives and startup act compliance.' },
    { id: 'IP-REG', title: 'Intangible Asset Registry', desc: 'Digital record of proprietary algorithmic logic and copyright shards.' },
];

const OGUN_PROPOSAL: ContractProposal = {
    id: "DEMO-OGUN-001",
    partnerName: "Foreign DPI Partner",
    projectTitle: "Identity Rails Implementation",
    valueUsd: 200000,
    terms: "100% Payment on Completion",
    ledgerType: "PROPRIETARY",
    jurisdiction: "Ogun State, NG",
    status: "UNDER_VETTING"
};

const LexAutomata: React.FC<{ triggerAlert?: (msg: string) => void }> = ({ triggerAlert }) => {
    const [view, setView] = useState<'TEMPLATES' | 'NEGOTIATION'>('TEMPLATES');
    const [generating, setGenerating] = useState(false);
    const [vettingResult, setVettingResult] = useState<ContractVettingResult | null>(null);
    const [isVetting, setIsVetting] = useState(false);
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<ContractVettingResult | null>(null);

    const handleRunVetting = async () => {
        setIsVetting(true);
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        if (triggerAlert) {
            triggerAlert("LEX AUTOMATA: Initiating Strategic Vetting of 'Ogun State Identity Rails' proposal. Chronos is cross-referencing terms against the Nigeria Tax Reform Act 2026 and NDPR 2.0. Adverse findings will be highlighted in the audit dashboard.");
        }
        try {
            const res = await vetContractProposal(JSON.stringify(OGUN_PROPOSAL));
            setPendingData(res);
        } catch (e) {
            console.error("Vetting failure.");
        } finally {
            setIsVetting(false);
        }
    };

    useEffect(() => {
        if (scannerFinished && pendingData) {
            setVettingResult(pendingData);
            setShowScanner(false);
            setScannerFinished(false);
            setPendingData(null);
        }
    }, [scannerFinished, pendingData]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Gavel className="w-5 h-5 text-orange-500" />
                        Lex Automata
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">Institutional Shards & Strategic Vetting</p>
                </div>
                <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                    <button onClick={() => setView('TEMPLATES')} className={`px-4 py-1.5 rounded text-[10px] font-black uppercase transition-all ${view === 'TEMPLATES' ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500'}`}>Templates</button>
                    <button onClick={() => setView('NEGOTIATION')} className={`px-4 py-1.5 rounded text-[10px] font-black uppercase transition-all ${view === 'NEGOTIATION' ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500'}`}>Strategic Vetting</button>
                </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                {view === 'TEMPLATES' ? (
                    <div className="space-y-6">
                        <div className="bg-zinc-950 border border-orange-500/20 p-8 rounded-[32px] mb-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5"><Scale className="w-32 h-32 text-orange-500" /></div>
                            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                                <div className="w-20 h-20 bg-orange-500/10 rounded-[24px] flex items-center justify-center border border-orange-500/30">
                                    <Lock className="w-10 h-10 text-orange-400" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none">Multigenerational Authority Engine</h3>
                                    <p className="text-zinc-400 text-sm mt-3 font-light leading-relaxed">
                                        Enforcing **Strategically Lean Governance**. Artifacts now require MD multi-sig and honor the absolute 'Veto Power' on core infrastructure.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {CONTRACT_TEMPLATES.map((tpl) => (
                                <div key={tpl.id} className="p-6 rounded-3xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-600 transition-all group flex flex-col justify-between h-72">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-3 rounded-xl bg-zinc-800 text-zinc-400 group-hover:text-white transition-colors">
                                            <ScrollText className="w-6 h-6" />
                                        </div>
                                        <span className="text-[9px] font-black font-mono border border-zinc-700 text-zinc-500 px-2 py-1 rounded-full uppercase tracking-widest">TEMPLATE</span>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-base font-black text-white mb-2 uppercase tracking-tight italic">{tpl.title}</h3>
                                        <p className="text-[11px] text-zinc-500 mb-6 leading-relaxed font-light">{tpl.desc}</p>
                                    </div>
                                    <button className="w-full py-3 bg-zinc-950 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl text-[9px] font-black uppercase transition-all flex items-center justify-center gap-2">
                                        <FileText className="w-4 h-4" /> Initialize Artifact
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* STRATEGIC VETTING VIEW */
                    <div className="max-w-5xl mx-auto space-y-10 animate-fade-in-up">
                        {showScanner ? (
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex items-center justify-center">
                                <ForensicScanner 
                                    onComplete={handleScannerComplete} 
                                    orgName="Ogun State Identity Rails" 
                                />
                            </div>
                        ) : scannerFinished ? (
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex flex-col items-center justify-center space-y-6 animate-fade-in-up">
                                <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse">
                                    <CheckCircle className="w-12 h-12 text-emerald-500" />
                                </div>
                                <h3 className="text-2xl font-black text-white tracking-widest uppercase">Vetting Complete</h3>
                                <p className="text-zinc-400 text-center max-w-md">Chronos has finalized the strategic analysis. Compiling final report...</p>
                            </div>
                        ) : (
                         <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl">
                             <div className="absolute top-0 right-0 p-10 opacity-5"><BrainCircuit className="w-64 h-64 text-indigo-500" /></div>
                             <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
                                <div className="flex-1 space-y-6">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-full">
                                        <ShieldAlert className="w-4 h-4 text-indigo-400" />
                                        <span className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em]">Strategic Vetting Engine</span>
                                    </div>
                                    <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">Ogun State Identity Rails</h3>
                                    <p className="text-zinc-500 text-sm font-light leading-relaxed max-w-2xl">
                                        Partner: <span className="text-white font-bold">Foreign DPI Provider</span> • Value: <span className="text-white font-bold">$200,000.00</span>
                                        <br/>Terms: <span className="text-red-500 font-bold italic">100% on Completion</span> • Ledger: <span className="text-red-500 font-bold italic">Proprietary (Off-UGA)</span>
                                    </p>
                                    <div className="flex gap-4 pt-4">
                                        <button 
                                            onClick={handleRunVetting}
                                            disabled={isVetting}
                                            className="px-10 py-4 bg-white text-black font-black rounded-xl uppercase tracking-widest text-xs shadow-2xl hover:bg-zinc-200 transition-all flex items-center gap-3"
                                        >
                                            {isVetting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                                            {isVetting ? 'VETTING_PROTOCOL_ACTIVE' : 'RUN CHRONOS VETTING'}
                                        </button>
                                        <button 
                                            onClick={() => triggerAlert?.("INGESTION: Please upload the contract artifact (PDF/DOCX). Chronos will perform a 'Forensic Strategic Scan' to identify hidden liabilities and regulatory non-compliance shards.")}
                                            className="px-6 py-4 bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl uppercase tracking-widest text-xs transition-all flex items-center gap-3"
                                        >
                                            <Rocket className="w-4 h-4" /> Upload Custom Contract
                                        </button>
                                    </div>
                                </div>

                                {/* Statement of Non-Permissible Activities (SNPA) */}
                                <div className="w-full md:w-96 bg-zinc-950 border border-zinc-800 p-6 rounded-[32px] shadow-inner flex flex-col">
                                    <h4 className="text-zinc-500 font-black text-[10px] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                        <ShieldAlertIcon className="w-4 h-4 text-red-500" /> Statement of Non-Permissible Activities (SNPA)
                                    </h4>
                                    <ul className="space-y-3 text-[10px] font-mono text-zinc-400 flex-1 overflow-y-auto custom-scrollbar pr-2">
                                        <li className="flex gap-2 items-start"><AlertTriangle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" /> No offshore data routing without explicit CBN waiver.</li>
                                        <li className="flex gap-2 items-start"><AlertTriangle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" /> No unverified third-party API access to Sovereign Vault.</li>
                                        <li className="flex gap-2 items-start"><AlertTriangle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" /> No non-PAPSS settlement for intra-African grants.</li>
                                        <li className="flex gap-2 items-start"><AlertTriangle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" /> No deployment of non-audited LLMs for TechReg decisions.</li>
                                        <li className="flex gap-2 items-start"><AlertTriangle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" /> Mandatory real-time CBN AML/CFT/CPF detection on all transactions.</li>
                                    </ul>
                                </div>

                                {vettingResult && (
                                    <div className="w-full md:w-80 bg-zinc-900/60 border border-red-500/20 p-8 rounded-[32px] text-center shadow-inner animate-fade-in flex flex-col items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iMC4wNSIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjwvc3ZnPg==')] pointer-events-none" />
                                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-4 tracking-widest italic z-10 flex items-center gap-2">
                                            <Activity className="w-3 h-3 text-red-500" /> Chronos Trust Score
                                        </p>
                                        
                                        {/* Dynamic SVG Trust Score */}
                                        <div className="relative w-32 h-32 flex items-center justify-center z-10">
                                            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                                                <circle cx="64" cy="64" r="56" className="stroke-current text-zinc-800" strokeWidth="8" fill="none" />
                                                <circle 
                                                    cx="64" cy="64" r="56" 
                                                    className={`stroke-current ${vettingResult.integrityScore >= 90 ? 'text-emerald-500' : vettingResult.integrityScore >= 70 ? 'text-yellow-500' : 'text-red-500'} transition-all duration-1000 ease-out`} 
                                                    strokeWidth="8" fill="none" 
                                                    strokeDasharray="351.86" 
                                                    strokeDashoffset={351.86 - (351.86 * vettingResult.integrityScore) / 100} 
                                                />
                                            </svg>
                                            <div className="text-4xl font-mono font-black text-white">{vettingResult.integrityScore}<span className="text-lg text-zinc-500">%</span></div>
                                        </div>

                                        <div className="mt-6 flex flex-col items-center z-10">
                                            <span className={`px-4 py-1 rounded-full text-[10px] font-black border uppercase tracking-widest ${vettingResult.integrityScore >= 90 ? 'border-emerald-500 bg-emerald-950 text-emerald-500' : vettingResult.integrityScore >= 70 ? 'border-yellow-500 bg-yellow-950 text-yellow-500' : 'border-red-500 bg-red-950 text-red-500'}`}>
                                                {vettingResult.verdict}
                                            </span>
                                        </div>
                                    </div>
                                )}
                             </div>
                        </div>
                        )}

                        {vettingResult && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[32px] shadow-2xl relative overflow-hidden">
                                        {/* Added FileCheck to imports to fix error on line 143 */}
                                        <div className="absolute top-0 right-0 p-4 opacity-5"><FileCheck className="w-32 h-32 text-emerald-500" /></div>
                                        <h4 className="text-emerald-500 font-black text-xs uppercase tracking-[0.3em] mb-8 italic">Chronos Strategic Briefing</h4>
                                        <div className="prose prose-invert max-w-none font-mono text-sm leading-relaxed text-zinc-300">
                                            "{vettingResult.chronosRecommendation}"
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {vettingResult.gateAnalyses.map((gate, i) => (
                                            <div key={i} className={`p-8 rounded-[32px] border bg-zinc-900/40 relative overflow-hidden ${gate.status === 'ADVERSE' ? 'border-red-900/30' : 'border-zinc-800'}`}>
                                                <div className="flex justify-between items-start mb-6">
                                                    <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest">{gate.standard}</span>
                                                    {gate.status === 'ADVERSE' ? <ShieldAlertIcon className="w-5 h-5 text-red-500" /> : <ShieldCheck className="w-5 h-5 text-emerald-500" />}
                                                </div>
                                                <h5 className="text-white font-black text-sm uppercase tracking-tight mb-2">{gate.label}</h5>
                                                <p className="text-zinc-500 text-[11px] leading-relaxed font-light italic">"{gate.judgment}"</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[32px] flex flex-col">
                                    <h4 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">Adverse Findings</h4>
                                    <div className="space-y-6">
                                        {vettingResult.adverseFindings.map((finding, i) => (
                                            <div key={i} className="flex gap-4 items-start p-4 bg-red-950/10 border border-red-900/20 rounded-2xl">
                                                {/* Added AlertTriangle to imports to fix error on line 169 */}
                                                <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                                <p className="text-[11px] text-red-200/80 leading-relaxed font-mono">{finding}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-auto pt-10">
                                        <button className="w-full py-4 border border-zinc-800 text-zinc-500 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Generate Counter-Proposal</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LexAutomata;
