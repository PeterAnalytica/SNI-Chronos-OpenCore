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
    LayoutDashboard, Radio, Activity, AlertTriangle, 
    ArrowUpRight, BarChart3, ShieldCheck, RefreshCw,
    BrainCircuit, Zap, Globe, FileCode, Copy,
    Compass, Landmark, Info, Signal, PowerOff, Sparkles, Map
} from 'lucide-react';
import { MISArtifact, FlashReport } from '../../types';
import { queryMISIntelligence } from '../../services/geminiService';

const MOCK_MIS: MISArtifact = {
    timestamp: Date.now(),
    flashReports: [
        { id: 'F-1', category: 'LIQUIDITY', title: 'Asset Yield Surge', content: 'Inflow from Ota Industrial Node +14% against budget benchmark.', impactLevel: 'MODERATE' },
        { id: 'F-2', category: 'FORENSIC', title: 'Critical Stamp Duty Breach', content: 'Unidentified ₦50 levy detected on sub-10k transfers at Ikeja Node.', impactLevel: 'CRITICAL' },
        { id: 'F-3', category: 'MILESTONE', title: 'DPI Protocol Handover', status: 'SUCCESS', content: 'Object #1 software shards successfully synchronized with Aeternas Sovereign Vault (ASV).', impactLevel: 'INFO' } as any
    ],
    predictiveInsight: { 
        action: 'SCALE', 
        reasoning: 'Stable liquidity in BRICS Unit shards and positive NPV on Ota project favor immediate expansion to Abuja Node.', 
        confidence: 0.94 
    },
    dataIntegrityFlow: [
        { module: 'UGA (Accounting)', status: 'SYNCED' },
        { module: 'GRC (Compliance)', status: 'SYNCED' },
        { module: 'OPFIN (Operations)', status: 'DRIFT' },
        { module: 'PM (Performance)', status: 'SYNCED' }
    ]
};

const MISModule: React.FC = () => {
    const [data, setData] = useState<MISArtifact>(MOCK_MIS);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showMarkdown, setShowMarkdown] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            const res = await queryMISIntelligence("SCAN_GLOBAL_SYSTEM_STATUS");
            setData(res);
        } catch (e) {
            console.error("MIS Error.");
        } finally {
            setIsRefreshing(false);
        }
    };

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: MIS Command Brief
## FLASH REPORTS (Tactical Status)
${data.flashReports.map(f => `- [${f.category}] ${f.title}: ${f.content} (Impact: ${f.impactLevel})`).join('\n')}

## PREDICTIVE INTELLIGENCE (Strategic Command)
- Action Directive: ${data.predictiveInsight.action}
- Confidence: ${Math.round(data.predictiveInsight.confidence * 100)}%
- Logic Basis: ${data.predictiveInsight.reasoning}

## DATA INTEGRITY MATRIX
${data.dataIntegrityFlow.map(d => `- ${d.module}: ${d.status}`).join('\n')}

REPORT COMPLETE. READY FOR COPY/EXPORT TO PDF/XLSX.`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-600/10 rounded-lg flex items-center justify-center border border-blue-500/30 text-blue-500">
                        <Compass className="w-6 h-6 animate-spin-slow" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">
                            Command Centre (MIS)
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">Sovereign Intelligence Synthesizer // CHRONOS v41.0</p>
                    </div>
                </div>
                <button 
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="px-6 py-2 bg-zinc-900 border border-zinc-700 text-white font-black text-[10px] rounded-lg uppercase tracking-widest hover:bg-zinc-800 transition-all flex items-center gap-2"
                >
                    {isRefreshing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Signal className="w-4 h-4" />}
                    SYNC INTELLIGENCE
                </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10">
                
                {/* PREDICTIVE INSIGHT HERO */}
                <div className="bg-zinc-950 border border-blue-500/20 rounded-[48px] p-12 relative overflow-hidden shadow-2xl group">
                    <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity"><BrainCircuit className="w-64 h-64 text-blue-500" /></div>
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10">
                         <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-full">
                                <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
                                <span className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em]">Predictive Decision Support</span>
                            </div>
                            <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-none">
                                Directive: <span className={data.predictiveInsight.action === 'SCALE' ? 'text-emerald-500' : 'text-yellow-500'}>{data.predictiveInsight.action}</span>
                            </h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-3xl">
                                {data.predictiveInsight.reasoning}
                            </p>
                         </div>
                         <div className="w-full lg:w-72 bg-zinc-900/60 border border-zinc-800 p-10 rounded-[40px] text-center shadow-inner">
                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2 tracking-widest">Confidence Score</p>
                            <div className="text-6xl font-mono font-black text-blue-400">{Math.round(data.predictiveInsight.confidence * 100)}%</div>
                            <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-6 overflow-hidden">
                                <div className="bg-blue-500 h-full shadow-[0_0_15px_rgba(59,130,246,1)] transition-all duration-1000" style={{ width: `${data.predictiveInsight.confidence * 100}%` }}></div>
                            </div>
                         </div>
                    </div>
                </div>

                {/* FLASH REPORTS */}
                <div className="space-y-6">
                    <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                        <Radio className="w-4 h-4 text-emerald-500 animate-pulse" /> Tactical Flash Stream
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {data.flashReports.map((report) => (
                            <div key={report.id} className={`p-8 rounded-[32px] border bg-zinc-950 relative overflow-hidden group transition-all ${report.impactLevel === 'CRITICAL' ? 'border-red-500/30 hover:border-red-500' : 'border-zinc-800 hover:border-zinc-700'}`}>
                                <div className="flex justify-between items-start mb-6">
                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${report.impactLevel === 'CRITICAL' ? 'bg-red-950 text-red-500 border-red-900' : 'bg-zinc-900 text-zinc-500 border-zinc-800'}`}>
                                        {report.category}
                                    </span>
                                    {report.impactLevel === 'CRITICAL' && <AlertTriangle className="w-4 h-4 text-red-500 animate-bounce" />}
                                </div>
                                <h4 className="text-white font-bold text-lg leading-tight uppercase tracking-tight mb-4">{report.title}</h4>
                                <p className="text-zinc-500 text-sm leading-relaxed font-light">{report.content}</p>
                                <div className="mt-6 pt-6 border-t border-zinc-900 flex justify-end">
                                    <button className="text-[9px] text-zinc-600 hover:text-white uppercase font-black tracking-widest flex items-center gap-1 transition-all">
                                        ANALYZE IMPACT <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* INTEGRITY MAP & DATA FLOW */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Map className="w-64 h-64 text-emerald-500" /></div>
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Cross-Module Data Integrity</h3>
                        <div className="grid grid-cols-2 gap-8 relative z-10">
                            {data.dataIntegrityFlow.map((flow, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl group-hover:border-zinc-700 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-2 h-12 rounded-full ${flow.status === 'SYNCED' ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'}`}></div>
                                        <div>
                                            <p className="text-white font-bold text-sm uppercase tracking-tight">{flow.module}</p>
                                            <p className="text-[9px] text-zinc-600 uppercase font-mono mt-1">LATENCY: 12ms</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-black uppercase ${flow.status === 'SYNCED' ? 'text-emerald-500' : 'text-yellow-500'}`}>{flow.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between">
                        <div>
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">Market Intelligence Shard</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-zinc-500 uppercase font-bold">CBN MPC Rate</span>
                                    <span className="text-white font-mono">22.75%</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-zinc-500 uppercase font-bold">BRICS UNIT / USD</span>
                                    <span className="text-white font-mono">$1.04</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-zinc-500 uppercase font-bold">Parallel Market Delta</span>
                                    <span className="text-red-500 font-mono">+12.4%</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12 bg-blue-900/10 border border-blue-500/20 p-6 rounded-3xl">
                            <p className="text-[9px] text-blue-400 font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                                <Landmark className="w-4 h-4" /> Policy Alignment
                            </p>
                            <p className="text-[10px] text-zinc-500 italic leading-relaxed">
                                System identifies "Fiscal Drift" in OPFIN due to FX volatility. Pivot recommended for Treasury Shards.
                            </p>
                        </div>
                    </div>
                </div>

                {/* EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-blue-500" /> MIS INTEGRITY SEAL // SHA-256: 0xINTEL_SHARD_2026
                    </div>
                    <button 
                        onClick={() => setShowMarkdown(!showMarkdown)}
                        className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2"
                    >
                        <FileCode className="w-4 h-4" /> {showMarkdown ? 'Hide REDUNDANCY' : 'EXPORT_INTEGRITY_LOGIC'}
                    </button>
                </div>

                {showMarkdown && (
                    <div className="bg-black/80 border border-blue-500/30 rounded-2xl p-10 animate-fade-in shadow-2xl relative">
                        <div className="flex justify-between items-center mb-8">
                            <h5 className="text-blue-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                <FileCode className="w-4 h-4" /> REDUNDANCY EXPORT: MIS Markdown Brief
                            </h5>
                            <button 
                                onClick={() => navigator.clipboard.writeText(markdownExport)}
                                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded text-[10px] font-black hover:bg-zinc-700 transition-all border border-zinc-700"
                            >
                                <Copy className="w-3 h-3" /> COPY MARKDOWN
                            </button>
                        </div>
                        <pre className="text-zinc-400 font-mono text-xs whitespace-pre-wrap leading-relaxed select-all">
                            {markdownExport}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MISModule;
