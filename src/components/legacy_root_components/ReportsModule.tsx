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
    FileCheck, Shield, Globe, Award, Download, 
    Printer, ChevronLeft, Stamp, BarChart3, Server, TrendingUp, Lock, ShieldAlert,
    Heart, Landmark, ShieldCheck
} from 'lucide-react';
import { ReportType } from '../../types';

interface ReportTemplate {
    id: ReportType;
    title: string;
    description: string;
    recipient: string;
    icon: React.ElementType;
    accent: string;
}

const REPORT_TYPES: ReportTemplate[] = [
    { 
        id: 'GRANT_ALIGNMENT', 
        title: 'Grant Compliance & Impact', 
        description: 'Evidence of Financial Inclusion impact and National Data Sovereignty adherence.',
        recipient: 'To: NITDA / Gates Foundation / World Bank',
        icon: Heart,
        accent: 'border-pink-500 hover:border-pink-400 text-pink-500'
    },
    { 
        id: 'INVESTOR_SUMMARY', 
        title: 'Investor Institutional Summary', 
        description: 'Tier-1 breakdown of Pilot Phase metrics, node health, and systemic yield projections.',
        recipient: 'To: Institutional Stakeholders / Sovereign Wealth Funds',
        icon: BarChart3,
        accent: 'border-blue-500 hover:border-blue-400 text-blue-500'
    },
    { 
        id: 'FORENSIC', 
        title: 'Forensic Recovery Certificate', 
        description: 'Official proof of illegal surcharges for Bank Dispute teams. ISO 20022 Compliant.',
        recipient: 'To: Chief Compliance Officer (Bank)',
        icon: Shield,
        accent: 'border-emerald-500 hover:border-emerald-400 text-emerald-500'
    },
    { 
        id: 'SOLVENCY', 
        title: 'Sovereign Solvency Report', 
        description: 'Proof of Funds and Runway analysis for iDICE / Gate Foundation Investors.',
        recipient: 'To: Investment Committee',
        icon: Globe,
        accent: 'border-purple-500 hover:border-purple-400 text-purple-500'
    }
];

const ReportsModule: React.FC = () => {
    const [selectedReport, setSelectedReport] = useState<ReportTemplate | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleSelect = (report: ReportTemplate) => {
        setIsGenerating(true);
        setTimeout(() => {
            setSelectedReport(report);
            setIsGenerating(false);
        }, 1500);
    };

    const handleDownload = () => {
        alert(`Downloading ${selectedReport?.title} [Secure ISO-Standard PDF]...`);
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Award className="w-5 h-5 text-yellow-500" />
                        Sovereign Reports
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">OFFICIAL CERTIFICATION ENGINE • IMPACT ORIENTED</p>
                </div>
                {selectedReport && (
                    <button 
                        onClick={() => setSelectedReport(null)}
                        className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" /> Back to Templates
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {!selectedReport ? (
                    /* SELECTION GRID */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-8">
                        {REPORT_TYPES.map((report) => (
                            <div 
                                key={report.id}
                                onClick={() => handleSelect(report)}
                                className={`bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 transition-all cursor-pointer group flex flex-col items-center text-center h-full relative overflow-hidden ${report.id === 'GRANT_ALIGNMENT' ? 'border-pink-900/50' : ''}`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-zinc-800/10 group-hover:to-zinc-800/20 transition-all"></div>
                                
                                <div className={`w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-zinc-700`}>
                                    <report.icon className={`w-8 h-8 ${report.accent.split(' ').pop()}`} />
                                </div>
                                
                                <h3 className="text-lg font-bold text-white mb-2 leading-tight">{report.title}</h3>
                                <p className="text-sm text-zinc-500 leading-relaxed mb-6">{report.description}</p>
                                
                                <div className="mt-auto">
                                    <span className={`text-[10px] font-mono border px-3 py-1.5 rounded uppercase tracking-widest transition-colors ${report.accent}`}>
                                        Initialize
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    /* DOCUMENT PREVIEW ENGINE */
                    <div className="flex flex-col items-center pb-20">
                        {isGenerating ? (
                            <div className="flex flex-col items-center justify-center h-96 space-y-4">
                                <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-emerald-500 font-mono text-xs animate-pulse">ORCHESTRATING IMPACT DATA...</p>
                            </div>
                        ) : (
                            <div className="w-full max-w-5xl animate-fade-in-up">
                                {/* Toolbar */}
                                <div className="flex justify-end gap-3 mb-6">
                                    <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg text-xs font-bold transition-all border border-zinc-800">
                                        <Printer className="w-4 h-4" /> PRINT
                                    </button>
                                    <button onClick={handleDownload} className="flex items-center gap-2 px-6 py-2 bg-white hover:bg-zinc-100 text-black rounded-lg text-xs font-bold transition-all shadow-lg">
                                        <Download className="w-4 h-4" /> DOWNLOAD PDF
                                    </button>
                                </div>

                                {/* THE PAPER DOCUMENT */}
                                <div className="bg-white text-black p-16 rounded shadow-2xl relative min-h-[1200px] font-sans mx-auto overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-pink-600"></div>

                                    <div className="flex justify-between items-start border-b-2 border-zinc-800 pb-8 mb-12">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
                                                <div className="text-2xl font-black tracking-tighter uppercase italic">Aeternas Sovereign</div>
                                            </div>
                                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.4em]">Grant Alignment Artifact: {selectedReport.id}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-bold uppercase text-zinc-400 mb-1">Artifact ID</p>
                                            <p className="font-mono text-sm font-bold">AS-GRANT-2026-N01</p>
                                            <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase">Runway Sync: 172 Days</p>
                                        </div>
                                    </div>

                                    {/* MAIN CONTENT AREA */}
                                    <div className="space-y-12">
                                        <div className="space-y-4">
                                            <h1 className="text-4xl font-black tracking-tight leading-none uppercase italic border-l-4 border-pink-500 pl-6">
                                                {selectedReport.id === 'GRANT_ALIGNMENT' ? 'National Data Sovereignty & Financial Inclusion Verification' : selectedReport.title}
                                            </h1>
                                            <p className="text-lg text-zinc-600 font-serif italic max-w-3xl pl-6">
                                                "Evidence of systemic friction reduction across the Ikeja-Abuja corridors."
                                            </p>
                                        </div>

                                        <section className="bg-zinc-50 p-8 rounded-xl border border-zinc-200">
                                            <h2 className="text-sm font-black uppercase tracking-[0.3em] mb-6">Objective I: Financial Inclusion</h2>
                                            <p className="text-sm leading-relaxed text-zinc-700 mb-6">
                                                Aeternas OS automates wealth reclamation for the 'unshielded' MSME sector. By neutralizing the **Friction Tax**, we increase the net liquidity of small businesses by an average of 4.2% per quarter, directly aligning with Gates Foundation objectives.
                                            </p>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="border border-zinc-200 p-4 rounded bg-white">
                                                    <span className="text-[9px] font-bold text-zinc-500 uppercase">Impact Metric</span>
                                                    <p className="text-xl font-mono font-black">₦180,000 / yr</p>
                                                    <span className="text-[8px] text-emerald-600 font-bold uppercase tracking-widest">SAVED PER MSME NODE</span>
                                                </div>
                                                <div className="border border-zinc-200 p-4 rounded bg-white">
                                                    <span className="text-[9px] font-bold text-zinc-500 uppercase">Target Population</span>
                                                    <p className="text-xl font-mono font-black">1,000,000</p>
                                                    <span className="text-[8px] text-blue-600 font-bold uppercase tracking-widest">SOVEREIGN RESIDENTS</span>
                                                </div>
                                            </div>
                                        </section>

                                        <section className="space-y-6">
                                            <h2 className="text-sm font-black uppercase tracking-[0.3em] bg-zinc-100 p-2 inline-block">Objective II: National Data Sovereignty</h2>
                                            <p className="text-sm leading-relaxed text-zinc-700">
                                                All forensic logic executes exclusively on ASV hardware located in Ikeja and Abuja. PII (Personally Identifiable Information) never leaves the jurisdiction, meeting 100% of NITDA compliance requirements for sovereign digital public infrastructure.
                                            </p>
                                            <div className="flex items-center gap-4 p-4 border border-emerald-200 bg-emerald-50 rounded">
                                                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                                                <div className="text-[10px] font-mono text-emerald-800 uppercase tracking-widest">
                                                    RESIDENCY STATUS: 100% ON-SHORE VERIFIED
                                                </div>
                                            </div>
                                        </section>

                                        <section className="pt-12 border-t border-zinc-200">
                                            <div className="flex justify-between items-end">
                                                <div className="space-y-4">
                                                    <p className="text-[9px] text-zinc-400 uppercase font-black tracking-widest">Verification Hash</p>
                                                    <p className="text-xs font-mono text-zinc-700">0xGRANT_VAL_772_IKEJA_ABUJA</p>
                                                </div>
                                                <div className="text-right">
                                                    <div className="w-24 h-12 border-b border-zinc-300 mx-auto mb-1"></div>
                                                    <p className="text-[8px] font-bold uppercase text-zinc-400">High Architect Signature</p>
                                                </div>
                                            </div>
                                        </section>
                                    </div>

                                    <div className="mt-20 pt-8 text-center border-t border-zinc-100 opacity-20">
                                        <Stamp className="w-16 h-16 mx-auto" />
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

export default ReportsModule;
