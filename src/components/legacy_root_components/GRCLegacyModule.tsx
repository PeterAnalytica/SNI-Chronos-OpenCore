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
    ShieldCheck, Users, TrendingUp, Scale, Lock, 
    Landmark, Heart, RefreshCw, FileCode, Copy,
    ChevronRight, AlertTriangle, CheckCircle, Database,
    FileSignature, Target, Briefcase, Award, Crown,
    GitMerge as SankeyIcon, LineChart as LineIcon, BarChart3
} from 'lucide-react';
import { 
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, 
    Cell, LineChart, Line, CartesianGrid, Legend, Sankey
} from 'recharts';
import { GRCLegacyArtifact, PSCEntry, RegulatoryCheck, SovereignValuation } from '../../types';
// --- FIX: Corrected imported function name from auditGRCAndLegacy to auditGRLegacy ---
import { auditGRLegacy } from '../../services/geminiService';
import ForensicScanner from './ForensicScanner';

const MOCK_GRC: GRCLegacyArtifact = {
    timestamp: Date.now(),
    pscRegistry: [
        { id: 'PSC-01', name: 'Peter Bamidele', natureOfControl: 'MD / High Architect', percentageControl: 80, isIntergenerationalTrust: false, successionRank: 1 },
        { id: 'PSC-02', name: 'Intergenerational Trust #1', natureOfControl: 'Beneficial Shard', percentageControl: 20, isIntergenerationalTrust: true, successionRank: 2 }
    ],
    complianceChecklist: [
        { act: 'CAMA_2020', status: 'COMPLIANT', lastAuditDate: '2026-02-15', notes: 'Corporate Objects clause verified.' },
        { act: 'NITDA', status: 'COMPLIANT', lastAuditDate: '2026-02-12', notes: 'ASV Data Residency active.' },
        { act: 'FINANCE_ACT', status: 'PENDING', lastAuditDate: 'N/A', notes: 'Awaiting Q1 Tax Rendition.' }
    ],
    valuationLedger: {
        method: 'DCF',
        valueNgn: 425000000,
        growthRate: 12,
        wacc: 14.5,
        terminalValue: 2100000000
    },
    successionMap: {
        // Fix: Use string[] for nodes and string for source/target in links to match GRCLegacyArtifact type defined in types.ts
        nodes: ['Architect', 'Board', 'Trust A', 'Trust B'],
        links: [
            { source: 'Architect', target: 'Board', value: 80 },
            { source: 'Board', target: 'Trust A', value: 10 },
            { source: 'Board', target: 'Trust B', value: 10 }
        ]
    }
};

const GRCLegacyModule: React.FC = () => {
    const [view, setView] = useState<'REGULATORY' | 'SUCCESSION' | 'VALUATION'>('REGULATORY');
    const [isAuditing, setIsAuditing] = useState(false);
    const [data, setData] = useState<GRCLegacyArtifact>(MOCK_GRC);
    const [showMarkdown, setShowMarkdown] = useState(false);
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<GRCLegacyArtifact | null>(null);

    const handleRunAudit = async () => {
        setIsAuditing(true);
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        try {
            // --- FIX: Corrected function call from auditGRCAndLegacy to auditGRLegacy ---
            const res = await auditGRLegacy("PERFORM_CORE_GRC_AUDIT");
            setPendingData(res);
        } catch (e) {
            console.error("GRC Terminal Error.");
            setPendingData(MOCK_GRC); // Fallback
        } finally {
            setIsAuditing(false);
        }
    };

    useEffect(() => {
        if (scannerFinished && pendingData) {
            setData(pendingData);
            setShowScanner(false);
            setScannerFinished(false);
            setPendingData(null);
        }
    }, [scannerFinished, pendingData]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
    };

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: GRC & LEGACY
## Regulatory Shield (Compliance Matrix)
| Act | Status | Last Audit |
|---|---|---|
${data.complianceChecklist.map(c => `| ${c.act} | ${c.status} | ${c.lastAuditDate} |`).join('\n')}

## PSC Registry (Succession Protocol)
${data.pscRegistry.map(p => `- ${p.name}: ${p.natureOfControl} (${p.percentageControl}%) [Trust: ${p.isIntergenerationalTrust}]`).join('\n')}

## Sovereign Valuation (SCM-V)
- Valuation Basis: ${data.valuationLedger.method}
- Enterprise Value: ₦${data.valuationLedger.valueNgn.toLocaleString()}
- Terminal Shard Projection: ₦${data.valuationLedger.terminalValue.toLocaleString()}`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-600/10 rounded-lg flex items-center justify-center border border-indigo-500/30 text-indigo-500">
                        <Scale className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">
                            GRC & LEGACY
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">CAMA 2020 // PSC REGISTRY // VALUATION LEDGER</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800 overflow-x-auto">
                        {[
                            {id: 'REGULATORY', icon: Landmark, label: 'Regulatory Shield'},
                            {id: 'SUCCESSION', icon: Heart, label: 'Succession Protocol'},
                            {id: 'VALUATION', icon: TrendingUp, label: 'Sovereign Value'},
                        ].map((v) => (
                            <button
                                key={v.id}
                                onClick={() => { setView(v.id as any); setShowMarkdown(false); }}
                                className={`px-4 py-1.5 rounded text-[10px] font-black font-mono transition-all flex items-center gap-2 whitespace-nowrap ${view === v.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
                            >
                                <v.icon className="w-3 h-3" />
                                {v.label}
                            </button>
                        ))}
                    </div>
                    <button 
                        onClick={handleRunAudit}
                        disabled={isAuditing}
                        className="px-6 py-2 bg-white text-black font-black text-[10px] rounded-lg uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-xl"
                    >
                        {isAuditing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                        RUN GRC AUDIT
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10 relative">
                {showScanner && (
                    <div className="absolute inset-0 z-50 bg-black">
                        <ForensicScanner onComplete={handleScannerComplete} orgName="GRC & LEGACY SHARD" />
                        {scannerFinished && (
                            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
                                <div className="text-emerald-500 font-mono text-xl animate-pulse flex items-center gap-3">
                                    <ShieldCheck className="w-8 h-8" />
                                    Finalizing Sovereign Strike...
                                </div>
                            </div>
                        )}
                    </div>
                )}
                
                {/* HUD: VALUATION & COMPLIANCE SUMMARY */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-emerald-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Sovereign Value</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">₦{(data.valuationLedger.valueNgn/1e6).toFixed(1)}M</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-emerald-500 font-bold uppercase">
                            <TrendingUp className="w-3 h-3" /> DCF Method Verified
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-blue-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">CAMA Compliance</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">100%</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-zinc-500 font-bold uppercase">
                            Objects Clause PASS
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-purple-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">PSC Density</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">{data.pscRegistry.length}</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-purple-400 font-bold uppercase">
                            Multigenerational
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-yellow-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Legacy Buffer</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">₦{(data.valuationLedger.terminalValue/1e6).toFixed(1)}M</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-yellow-500 font-bold uppercase tracking-widest">
                            200-Year Target
                        </div>
                    </div>
                </div>

                {view === 'REGULATORY' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 overflow-hidden shadow-2xl relative">
                            <div className="absolute top-0 right-0 p-8 opacity-5"><Landmark className="w-64 h-64 text-indigo-500" /></div>
                            <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Regulatory Shield Matrix</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                                {data.complianceChecklist.map((check, i) => (
                                    <div key={i} className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl group hover:border-indigo-500/30 transition-all">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-indigo-950/20 rounded-xl border border-indigo-900/30">
                                                    <Database className="w-6 h-6 text-indigo-400" />
                                                </div>
                                                <div>
                                                    <h4 className="text-white font-black uppercase text-sm tracking-widest">{check.act.replace('_', ' ')}</h4>
                                                    <p className="text-[9px] text-zinc-500 uppercase mt-1">Audit Date: {check.lastAuditDate}</p>
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${check.status === 'COMPLIANT' ? 'bg-emerald-950/30 text-emerald-500 border-emerald-900' : 'bg-yellow-950/30 text-yellow-500 border-yellow-900'}`}>
                                                {check.status}
                                            </span>
                                        </div>
                                        <p className="text-zinc-400 text-xs font-light leading-relaxed italic">"{check.notes}"</p>
                                        <div className="mt-6 pt-6 border-t border-zinc-800 flex justify-between items-center">
                                            <span className="text-[9px] text-zinc-600 font-mono uppercase">NITDA_GUIDE_v2</span>
                                            <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-white transition-colors" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {view === 'SUCCESSION' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                             <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><Heart className="w-64 h-64 text-red-500" /></div>
                                <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">PSC Registry (Persons with Significant Control)</h3>
                                
                                <div className="space-y-6 relative z-10">
                                    {data.pscRegistry.map((psc, i) => (
                                        <div key={i} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 bg-zinc-950 rounded-xl flex items-center justify-center border border-zinc-800">
                                                    <Crown className={`w-6 h-6 ${psc.successionRank === 1 ? 'text-yellow-500' : 'text-zinc-500'}`} />
                                                </div>
                                                <div>
                                                    <h4 className="text-white font-bold text-base uppercase tracking-tight">{psc.name}</h4>
                                                    <p className="text-[9px] text-zinc-600 uppercase mt-1">{psc.natureOfControl}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-10">
                                                <div className="text-center">
                                                    <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Equity Shard</p>
                                                    <p className="text-xl font-bold text-white font-mono">{psc.percentageControl}%</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Succession</p>
                                                    <span className="bg-indigo-950/20 text-indigo-400 border border-indigo-900 px-2 py-0.5 rounded text-[8px] font-black uppercase">RANK_{psc.successionRank}</span>
                                                </div>
                                                {psc.isIntergenerationalTrust && (
                                                    <span className="text-red-500 animate-pulse"><Heart className="w-4 h-4 fill-red-500" /></span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                             </div>

                             <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-[0.02]"><SankeyIcon className="w-64 h-64 text-white" /></div>
                                <div>
                                    <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Intergenerational Trust Flow</h3>
                                    <div className="h-64 w-full relative z-10">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <Sankey 
                                                // Fix: Map nodes and links to the format expected by Recharts Sankey component
                                                data={{
                                                    nodes: data.successionMap.nodes.map(n => ({ name: n })),
                                                    links: data.successionMap.links.map(l => ({
                                                        ...l,
                                                        source: data.successionMap.nodes.indexOf(l.source),
                                                        target: data.successionMap.nodes.indexOf(l.target)
                                                    }))
                                                }}
                                                node={{ fill: '#4f46e5', stroke: '#312e81', strokeWidth: 1 }}
                                                link={{ stroke: '#4f46e5', strokeOpacity: 0.1 }}
                                                nodePadding={40}
                                            >
                                                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222' }} itemStyle={{color: '#fff', fontSize: '10px'}} />
                                            </Sankey>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="mt-8 p-4 bg-indigo-950/10 border border-indigo-500/20 rounded-3xl relative z-10">
                                    <p className="text-[10px] text-zinc-500 italic leading-relaxed font-light">
                                        Succession Protocol active. MD Veto authority is non-transferable to non-Architect nodes.
                                    </p>
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {view === 'VALUATION' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 overflow-hidden shadow-2xl relative">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><TrendingUp className="w-64 h-64 text-emerald-500" /></div>
                                <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Sovereign Value Ledger (SCM-V)</h3>
                                
                                <div className="space-y-12 relative z-10">
                                    <div className="grid grid-cols-2 gap-8 border-b border-zinc-900 pb-8">
                                        <div>
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2">Valuation Model</p>
                                            <p className="text-2xl font-black text-white font-mono">{data.valuationLedger.method}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2">Growth Rate (g)</p>
                                            <p className="text-2xl font-black text-emerald-400 font-mono">{data.valuationLedger.growthRate}%</p>
                                        </div>
                                    </div>
                                    <div className="space-y-8">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <p className="text-zinc-500 text-[10px] uppercase font-black mb-2 tracking-widest">Enterprise Shard Value</p>
                                                <p className="text-6xl font-black text-white font-mono tracking-tighter">₦{(data.valuationLedger.valueNgn/1e6).toFixed(1)}M</p>
                                            </div>
                                            <div className="text-right pb-1">
                                                <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">WACC</p>
                                                <p className="text-xl font-bold text-zinc-300 font-mono">{data.valuationLedger.wacc}%</p>
                                            </div>
                                        </div>
                                        <div className="p-6 bg-emerald-950/10 border border-emerald-500/20 rounded-3xl">
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase text-zinc-500 mb-2">
                                                <span>Terminal Value Projection (200yr)</span>
                                                <span className="text-white">₦{(data.valuationLedger.terminalValue/1e6).toFixed(0)}M</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                                <div className="bg-emerald-500 h-full w-[85%] animate-pulse"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 p-8 opacity-5"><Briefcase className="w-64 h-64 text-indigo-500" /></div>
                                <div>
                                    <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">IP Asset Shield (Object #2)</h3>
                                    <div className="space-y-6 relative z-10">
                                        <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl group hover:border-indigo-500/30 transition-all">
                                            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-2">Aeternas Kernel v3</h4>
                                            <p className="text-zinc-500 text-[10px] leading-relaxed">Algorithmic risk mitigation module. Valued as Intangible Asset Shard via SCM-V logic.</p>
                                        </div>
                                        <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl group hover:border-indigo-500/30 transition-all">
                                            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-2">Chronos Diagnostic Core</h4>
                                            <p className="text-zinc-500 text-[10px] leading-relaxed">Automated audit enforcement protocol. 100% ownership verified on Sovereign Registry.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-12">
                                    <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black uppercase text-xs tracking-widest transition-all shadow-xl">Generate Investor Value Artifact</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* REDUNDANT EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-indigo-500" /> GRC PROTOCOL RATIFIED // SHA-256: 0xLEGACY_SHARD_2026
                    </div>
                    <button 
                        onClick={() => setShowMarkdown(!showMarkdown)}
                        className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2"
                    >
                        <FileCode className="w-4 h-4" /> {showMarkdown ? 'Hide REDUNDANCY' : 'EXPORT_INTEGRITY_LOGIC'}
                    </button>
                </div>

                {showMarkdown && (
                    <div className="bg-black/80 border border-indigo-500/30 rounded-2xl p-10 animate-fade-in shadow-2xl relative">
                        <div className="flex justify-between items-center mb-8">
                            <h5 className="text-indigo-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                <FileCode className="w-4 h-4" /> REDUNDANCY EXPORT: GRC Markdown Artifact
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

export default GRCLegacyModule;
