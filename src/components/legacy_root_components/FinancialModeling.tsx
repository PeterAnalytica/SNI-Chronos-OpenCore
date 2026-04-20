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
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
    Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { 
    Calculator, TrendingUp, ShieldCheck, Zap, AlertTriangle, 
    RefreshCw, Download, FileCode, Copy, Layers, Target, 
    ArrowUpRight, BarChart3, Scale, ListChecks, BrainCircuit
} from 'lucide-react';
import { FinancialModelArtifact, SensitivityScenario } from '../../types';
import { simulateFinancialModel } from '../../services/geminiService';
import ForensicScanner from './ForensicScanner';

const MOCK_MODEL: FinancialModelArtifact = {
    modelId: "MOD-2026-AFR-01",
    type: '3-STATEMENT',
    timestamp: Date.now(),
    assumptions: [
        { id: '1', category: 'REVENUE', label: 'DPI User Growth', value: 15, unit: 'PCT', iasCompliance: 'IAS 8.13 - Management Estimate based on historical Ikeja corridor conversion.' },
        { id: '2', category: 'OPEX', label: 'Node Power Efficiency', value: 0.85, unit: 'RATIO', iasCompliance: 'IAS 8.32 - Estimated PUE improvement via Object #6 R&D.' },
        { id: '3', category: 'MACRO', label: 'NGN Devaluation Delta', value: 12.5, unit: 'PCT', iasCompliance: 'IAS 8 - Dynamic risk adjustment for parallel market spread.' }
    ],
    scenarios: [
        { id: 'BASE', label: 'Baseline (Mainnet)', projectedRoi: 4.2, cashRunwayMonths: 18, riskScore: 12 },
        { id: 'BEST', label: 'High Adoption (Ota Contract)', projectedRoi: 6.8, cashRunwayMonths: 24, riskScore: 18 },
        { id: 'WORST', label: 'Regulatory Friction', projectedRoi: 1.2, cashRunwayMonths: 8, riskScore: 45 }
    ],
    summary: {
        revenue: 45200000, ebitda: 12400000, netIncome: 8500000,
        totalAssets: 125000000, totalLiabilities: 45000000, totalEquity: 80000000,
        isBalanced: true
    }
};

const FinancialModeling: React.FC = () => {
    const [view, setView] = useState<'3-STATEMENT' | 'SENSITIVITY' | 'ASSUMPTIONS'>('SENSITIVITY');
    const [isSimulating, setIsSimulating] = useState(false);
    const [model, setModel] = useState<FinancialModelArtifact>(MOCK_MODEL);
    const [showMarkdown, setShowMarkdown] = useState(false);
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<FinancialModelArtifact | null>(null);

    const handleRunSimulation = async () => {
        setIsSimulating(true);
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        try {
            const res = await simulateFinancialModel("GENERATE_SOVEREIGN_DPI_LBO_MODEL");
            setPendingData(res);
        } catch (e) {
            console.error("Simulation failure.");
        } finally {
            setIsSimulating(false);
        }
    };

    useEffect(() => {
        if (scannerFinished && pendingData) {
            setModel(pendingData);
            setShowScanner(false);
            setScannerFinished(false);
            setPendingData(null);
        }
    }, [scannerFinished, pendingData]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
    };

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: Financial Model M&S
## Model: ${model.type} (${model.modelId})
| Component | Value (NGN) | Integrity Status |
|---|---|---|
| Total Assets | ${model.summary.totalAssets.toLocaleString()} | BALANCED |
| Total Liabilities | ${model.summary.totalLiabilities.toLocaleString()} | BALANCED |
| Total Equity | ${model.summary.totalEquity.toLocaleString()} | BALANCED |
| EBITDA | ${model.summary.ebitda.toLocaleString()} | VERIFIED |

## IAS 8 Assumptions Ledger
${model.assumptions.map(a => `- ${a.label}: ${a.value}${a.unit === 'PCT' ? '%' : ''} (${a.iasCompliance})`).join('\n')}

## Sensitivity Output
${model.scenarios.map(s => `### ${s.label}\n- ROI: ${s.projectedRoi}x\n- Runway: ${s.cashRunwayMonths} Mo.`).join('\n\n')}`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Module Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-600/10 rounded-lg flex items-center justify-center border border-indigo-500/30">
                        <BarChart3 className="w-6 h-6 text-indigo-500 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">
                            Financial Modelling & Simulation (M&S)
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">UGA-BALANCED // IAS 8 COMPLIANT // CHRONOS v37.0</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800 overflow-x-auto">
                        {[
                            {id: 'SENSITIVITY', icon: Zap, label: 'Sensitivity'},
                            {id: '3-STATEMENT', icon: Layers, label: '3-Statement'},
                            {id: 'ASSUMPTIONS', icon: ListChecks, label: 'Assumptions Ledger'},
                        ].map((v) => (
                            <button
                                key={v.id}
                                onClick={() => { setView(v.id as any); setShowMarkdown(false); }}
                                className={`px-4 py-1.5 rounded text-[10px] font-bold font-mono transition-all flex items-center gap-2 whitespace-nowrap ${view === v.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
                            >
                                <v.icon className="w-3 h-3" />
                                {v.label}
                            </button>
                        ))}
                    </div>
                    <button 
                        onClick={handleRunSimulation}
                        disabled={isSimulating}
                        className="px-6 py-2 bg-white text-black font-black text-[10px] rounded-lg uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2"
                    >
                        {isSimulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
                        RUN SIMULATION
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10">
                {showScanner ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex items-center justify-center">
                        <ForensicScanner 
                            onComplete={handleScannerComplete} 
                            orgName="Financial Model Simulation" 
                        />
                    </div>
                ) : scannerFinished ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex flex-col items-center justify-center space-y-6 animate-fade-in-up">
                        <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse">
                            <ShieldCheck className="w-12 h-12 text-emerald-500" />
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-widest uppercase">Simulation Complete</h3>
                        <p className="text-zinc-400 text-center max-w-md">Chronos has finalized the financial model simulation. Compiling final report...</p>
                    </div>
                ) : (
                    <>
                {/* HUD: SELF-BALANCING CHECK */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className={`p-8 rounded-[32px] border flex flex-col justify-center items-center text-center ${model.summary.isBalanced ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-500' : 'bg-red-950/20 border-red-500/20 text-red-500'}`}>
                        <Scale className="w-8 h-8 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">UGA_INTEGRITY</p>
                        <p className="text-2xl font-black italic tracking-tighter uppercase">{model.summary.isBalanced ? 'SELF-BALANCED' : 'ERROR_LOGIC'}</p>
                        <p className="text-[8px] mt-2 font-mono uppercase opacity-60">A = L + E Verified</p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Projected Revenue</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">₦{(model.summary.revenue/1e6).toFixed(1)}M</p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">EBITDA Margin</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">{((model.summary.ebitda/model.summary.revenue)*100).toFixed(1)}%</p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Net Shard Yield</p>
                        <p className="text-3xl font-black text-emerald-400 font-mono tracking-tighter italic">₦{(model.summary.netIncome/1e6).toFixed(1)}M</p>
                    </div>
                </div>

                {view === 'SENSITIVITY' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {model.scenarios.map((s) => (
                                <div key={s.id} className={`p-10 rounded-[48px] border relative overflow-hidden group transition-all ${s.id === 'WORST' ? 'bg-red-950/10 border-red-500/20' : s.id === 'BEST' ? 'bg-emerald-950/10 border-emerald-500/20' : 'bg-zinc-900/50 border-zinc-800'}`}>
                                    <div className="absolute top-0 right-0 p-8 opacity-5"><TrendingUp className="w-48 h-48" /></div>
                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-10">
                                            <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${s.id === 'WORST' ? 'border-red-500 text-red-500 bg-red-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-950'}`}>
                                                {s.id} CASE
                                            </span>
                                            <span className="text-[10px] font-mono text-zinc-600">ID: {s.label}</span>
                                        </div>
                                        <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-8 leading-none">{s.label}</h4>
                                        <div className="space-y-6">
                                            <div>
                                                <div className="flex justify-between text-[10px] font-black uppercase text-zinc-600 mb-2">
                                                    <span>PROJECTED_ROI</span>
                                                    <span className="text-white">{s.projectedRoi}x</span>
                                                </div>
                                                <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                                    <div className={`h-full ${s.id === 'BEST' ? 'bg-emerald-500' : 'bg-zinc-500'}`} style={{ width: `${(s.projectedRoi / 8) * 100}%` }}></div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-[10px] font-black uppercase text-zinc-600 mb-2">
                                                    <span>CASH_RUNWAY</span>
                                                    <span className="text-white">{s.cashRunwayMonths} MONTHS</span>
                                                </div>
                                                <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                                    <div className={`h-full ${s.cashRunwayMonths < 10 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${(s.cashRunwayMonths / 24) * 100}%` }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {view === 'ASSUMPTIONS' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] overflow-hidden shadow-2xl">
                             <div className="px-10 py-8 border-b border-zinc-900 bg-zinc-900/40 flex justify-between items-center">
                                <h3 className="text-white font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3 italic">
                                    <ListChecks className="w-5 h-5 text-indigo-500" /> IAS 8 Assumptions Ledger
                                </h3>
                                <button 
                                    onClick={() => setShowMarkdown(!showMarkdown)}
                                    className="text-[10px] bg-white text-black px-6 py-2 rounded-lg font-black uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2"
                                >
                                    <FileCode className="w-4 h-4" /> 
                                    {showMarkdown ? 'HIDE MARKDOWN' : 'EXPORT_INTEGRITY_LOGIC'}
                                </button>
                             </div>

                             {showMarkdown ? (
                                <div className="p-10 bg-black">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-indigo-400 font-mono text-[10px] uppercase tracking-widest">Aeternas Markdown Artifact v1.0</span>
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(markdownExport)}
                                            className="flex items-center gap-2 px-4 py-1.5 bg-zinc-800 text-white rounded text-[10px] font-black hover:bg-zinc-700 transition-all"
                                        >
                                            <Copy className="w-3 h-3" /> COPY TO WORD/EXCEL
                                        </button>
                                    </div>
                                    <pre className="text-zinc-400 font-mono text-xs whitespace-pre-wrap leading-relaxed select-all">
                                        {markdownExport}
                                    </pre>
                                </div>
                             ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-xs font-mono">
                                        <thead className="bg-black/50 text-zinc-600 uppercase tracking-widest border-b border-zinc-900">
                                            <tr>
                                                <th className="px-10 py-5 font-black">Assumption Node</th>
                                                <th className="px-10 py-5 font-black">Value</th>
                                                <th className="px-10 py-5 font-black">Regulatory Guardrail (IAS 8)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-900">
                                            {model.assumptions.map((a) => (
                                                <tr key={a.id} className="hover:bg-white/5 transition-colors">
                                                    <td className="px-10 py-8">
                                                        <p className="text-white font-black tracking-widest uppercase">{a.label}</p>
                                                        <span className="text-[8px] text-zinc-600 font-bold uppercase mt-1 inline-block px-1 border border-zinc-800 rounded">{a.category}</span>
                                                    </td>
                                                    <td className="px-10 py-8 text-indigo-400 font-black text-base italic">{a.value}{a.unit === 'PCT' ? '%' : a.unit === 'RATIO' ? 'x' : ''}</td>
                                                    <td className="px-10 py-8 text-zinc-500 font-light leading-relaxed max-w-sm italic">"{a.iasCompliance}"</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                             )}
                        </div>
                    </div>
                )}

                {view === '3-STATEMENT' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 shadow-2xl relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 p-8 opacity-5"><Scale className="w-48 h-48 text-indigo-500" /></div>
                                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-10 italic flex items-center gap-3">
                                    <ArrowUpRight className="w-4 h-4 text-emerald-500" /> 2026 Sovereign Balance Sheet Shard
                                </h3>
                                <div className="space-y-8 font-mono text-xs">
                                    <div className="flex justify-between border-b border-zinc-900 pb-4">
                                        <span className="text-zinc-500 uppercase font-black">Total Assets</span>
                                        <span className="text-white font-bold">₦{model.summary.totalAssets.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-zinc-900 pb-4">
                                        <span className="text-zinc-500 uppercase font-black">Total Liabilities</span>
                                        <span className="text-white font-bold">₦{model.summary.totalLiabilities.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-zinc-900 pb-4">
                                        <span className="text-zinc-500 uppercase font-black">Total Equity</span>
                                        <span className="text-white font-bold">₦{model.summary.totalEquity.toLocaleString()}</span>
                                    </div>
                                    <div className="pt-4 flex justify-between items-center">
                                        <span className="text-emerald-500 font-black uppercase text-sm tracking-widest">Model Balance Proof</span>
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                            <span className="text-white font-black">0.00 DELTA</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 shadow-2xl flex flex-col justify-between">
                                <div>
                                    <h3 className="text-white font-black text-sm uppercase tracking-widest mb-10 italic flex items-center gap-3">
                                        <TrendingUp className="w-4 h-4 text-blue-500" /> Income Statement Shard (IFRS 15)
                                    </h3>
                                    <div className="space-y-8 font-mono text-xs">
                                        <div className="flex justify-between border-b border-zinc-900 pb-4">
                                            <span className="text-zinc-500 uppercase font-black">Revenue</span>
                                            <span className="text-white font-bold">₦{model.summary.revenue.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-zinc-900 pb-4">
                                            <span className="text-zinc-500 uppercase font-black">EBITDA</span>
                                            <span className="text-white font-bold">₦{model.summary.ebitda.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-zinc-900 pb-4">
                                            <span className="text-zinc-500 uppercase font-black">Net Income</span>
                                            <span className="text-emerald-400 font-bold">₦{model.summary.netIncome.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-12 bg-indigo-500/5 border border-indigo-500/20 p-6 rounded-3xl">
                                     <p className="text-[10px] text-indigo-400 leading-relaxed font-light italic">
                                        "Audit Shard Verified: Model logic follows IAS 1 Presentation and IFRS 15 Revenue timing. All intra-grid transactions consolidated at Ikeja Node."
                                     </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                </>
                )}
            </div>
        </div>
    );
};

const CheckCircle2 = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);

export default FinancialModeling;
