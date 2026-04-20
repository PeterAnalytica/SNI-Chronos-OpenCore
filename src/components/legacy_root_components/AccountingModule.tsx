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
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie, ComposedChart, Line, Legend, ReferenceLine
} from 'recharts';
import { 
  TrendingUp, DollarSign, FileText, AlertOctagon, Calendar, ArrowRight, 
  Search, Filter, Download, CheckCircle, XCircle, Clock, Layers, Globe, 
  ShieldCheck, Calculator, TrendingDown, Target, Zap, Sliders, Landmark, Coins,
  Crown, Award, Landmark as Building, Timer, Activity, Heart, Shield, Compass,
  BrainCircuit, ArrowUpRight, Scale, BookOpen, FileDigit, ListChecks,
  PieChart as PieIcon, LineChart as LineIcon, BarChart3, Leaf, FastForward,
  Fingerprint, ShieldAlert, Gavel, FileCheck, ShieldX, Gavel as GavelIcon,
  AlertTriangle, ShieldAlert as ShieldAlertIcon, RefreshCw, Copy, FileCode, UploadCloud
} from 'lucide-react';
import { LedgerEntry, LedgerStatus, PaymentRail, AccountingStandard, BudgetForecast, FiscalGateResult, BudgetTemplate, VarianceReport, ContractProposal, ContractVettingResult } from '../../types';
import { vetContractProposal } from '../../services/geminiService';
import OmniIngestWidget from './OmniIngestWidget';

const MOCK_BUDGET: BudgetTemplate = {
    year: 2026,
    standard: "IFRS/IPSAS Parallel",
    revenuePillars: [
        { category: 'DPI Licensing', q1: 12000000, q2: 15000000, q3: 20000000, q4: 25000000 },
        { category: 'Forensic Fees', q1: 5000000, q2: 8000000, q3: 12000000, q4: 15000000 },
        { category: 'R&D Grants', q1: 25000000, q2: 50000000, q3: 10000000, q4: 5000000 }
    ],
    expenditureNodes: [
        { node: 'Technical Operations', logic: 'ZBB', targetPct: 30, forensicScanEnabled: true },
        { node: 'Marketing & CRM', logic: 'PERFORMANCE', targetPct: 15, forensicScanEnabled: true },
        { node: 'Legal & IP', logic: 'RISK', targetPct: 10, forensicScanEnabled: true },
        { node: 'Aeternas OS R&D', logic: 'VALUE', targetPct: 25, forensicScanEnabled: true }
    ]
};

const MOCK_VARIANCE: VarianceReport[] = [
    { period: "Feb 2026", category: "DPI Licensing", budgeted: 12000000, actual: 10500000, varianceAmount: -1500000, variancePct: 12.5, type: 'ADVERSE', forensicTriggered: true },
    { period: "Feb 2026", category: "Forensic Fees", budgeted: 5000000, actual: 5200000, varianceAmount: 200000, variancePct: 4, type: 'FAVORABLE', forensicTriggered: false },
    { period: "Feb 2026", category: "Tech Ops", budgeted: 3600000, actual: 3800000, varianceAmount: -200000, variancePct: 5.5, type: 'ADVERSE', forensicTriggered: false }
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

import { getBudgetTemplate, getVarianceReports } from '../../services/accountingService';
// ... (rest of imports)

const AccountingModule: React.FC = () => {
    const [view, setView] = useState<'UGA_HEART' | 'MASTER_BUDGET' | 'VARIANCE_HUB' | 'STRATEGIC_VETTING' | 'INGESTION'>('MASTER_BUDGET');
    const [budget, setBudget] = useState<any>(null);
    const [variances, setVariances] = useState<any[]>([]);
    const [vettingResult, setVettingResult] = useState<ContractVettingResult | null>(null);
    const [isVetting, setIsVetting] = useState(false);
    const [showMarkdown, setShowMarkdown] = useState(false);

    useEffect(() => {
        async function fetchData() {
            const budgetData = await getBudgetTemplate(2026);
            setBudget(budgetData);
            const varianceData = await getVarianceReports("Feb 2026");
            setVariances(varianceData || []);
        }
        fetchData();
    }, []);

    const handleRunVetting = async () => {
        setIsVetting(true);
        try {
            const res = await vetContractProposal(JSON.stringify(OGUN_PROPOSAL));
            setVettingResult(res);
        } catch (e) {
            console.error("Vetting failure.");
        } finally {
            setIsVetting(false);
        }
    };

    const budgetAllocationData = budget?.expenditureNodes?.map((n: any) => ({ name: n.node, value: n.targetPct })) || [];
    const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

    const markdownRendition = `# EXPORT_INTEGRITY_LOGIC: UGA Heart Artifact
## Reporting Standard: IFRS 15 / IAS 16
| Category | Value (NGN) | Logic Status |
|---|---|---|
| Operating Revenue | 45,200,000.00 | Verified |
| Revaluation Surplus | 2,100,000.00 | Verified |
| Impairment Loss | (0.00) | PASS |
| Net Sovereign Shard | 34,900,000.00 | ANCHORED |

## Strategic Evaluation
Chronos has verified the 10% Adverse Threshold against the 2026 Master Budget. Integrity Score remains at 99.2%.`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Module Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-600/10 rounded-lg flex items-center justify-center border border-emerald-500/30">
                        <Scale className="w-6 h-6 text-emerald-500 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">
                            Fiscal Foresight 2026
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">Grant-Ready Benchmarking // Chronos v36.0</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                        {[
                            {id: 'MASTER_BUDGET', icon: Target, label: 'Master Budget'},
                            {id: 'VARIANCE_HUB', icon: AlertOctagon, label: 'Variance Hub'},
                            {id: 'STRATEGIC_VETTING', icon: GavelIcon, label: 'Contract Vetting'},
                            {id: 'UGA_HEART', icon: Activity, label: 'UGA Heart'},
                            {id: 'INGESTION', icon: UploadCloud, label: 'Data Ingestion'},
                        ].map((v) => (
                            <button
                                key={v.id}
                                onClick={() => { setView(v.id as any); setShowMarkdown(false); }}
                                className={`px-4 py-1.5 rounded text-[10px] font-bold font-mono transition-all flex items-center gap-2 ${view === v.id ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
                            >
                                <v.icon className="w-3 h-3" />
                                {v.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-black/50">
                
                {view === 'INGESTION' && (
                    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                        <OmniIngestWidget 
                            targetModule="ACCOUNTING_LEDGER" 
                            onIngestComplete={(data) => console.log('Ingested:', data)} 
                        />
                        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
                            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4">Ingestion History</h4>
                            <div className="space-y-4">
                                {[
                                    { file: 'Q1_Bank_Statements.csv', status: 'PROCESSED', time: '10 mins ago', type: 'CSV' },
                                    { file: 'Vendor_Invoices_Batch.pdf', status: 'PROCESSED', time: '1 hour ago', type: 'PDF' },
                                    { file: 'Expense_Receipts.jpg', status: 'PROCESSED', time: '2 hours ago', type: 'IMAGE' },
                                    { file: 'Board_Meeting_Audio.mp3', status: 'ANALYZED', time: '1 day ago', type: 'AUDIO' }
                                ].map((log, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-zinc-800 rounded-lg">
                                                <FileText className="w-4 h-4 text-zinc-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{log.file}</p>
                                                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{log.type} • {log.time}</p>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                                            {log.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                
                {view === 'STRATEGIC_VETTING' && (
                    <div className="space-y-10 animate-fade-in-up max-w-6xl mx-auto">
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl">
                             <div className="absolute top-0 right-0 p-10 opacity-5"><GavelIcon className="w-64 h-64 text-indigo-500" /></div>
                             <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
                                <div className="flex-1 space-y-6">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-full">
                                        <ShieldAlert className="w-4 h-4 text-indigo-400" />
                                        <span className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em]">Strategic Contract Vetting Engine</span>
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
                                            {isVetting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
                                            {isVetting ? 'VETTING_PROTOCOL_ACTIVE' : 'RUN CHRONOS VETTING'}
                                        </button>
                                    </div>
                                </div>

                                {vettingResult && (
                                    <div className="w-full md:w-80 bg-zinc-900/60 border border-red-500/20 p-8 rounded-[32px] text-center shadow-inner animate-fade-in">
                                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-2 tracking-widest italic">Integrity Score</p>
                                        <div className={`text-6xl font-mono font-black ${vettingResult.integrityScore < 50 ? 'text-red-500' : 'text-emerald-500'}`}>{vettingResult.integrityScore}%</div>
                                        <div className="mt-6 flex flex-col items-center">
                                            <span className={`px-4 py-1 rounded-full text-[10px] font-black border uppercase tracking-widest ${vettingResult.verdict === 'REJECT' ? 'bg-red-950 text-red-500 border-red-500' : 'bg-yellow-950 text-yellow-500 border-yellow-500'}`}>
                                                {vettingResult.verdict}
                                            </span>
                                        </div>
                                    </div>
                                )}
                             </div>
                        </div>

                        {vettingResult && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[32px] shadow-2xl relative overflow-hidden">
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
                                    <h4 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">Adverse Logic Breakdown</h4>
                                    <div className="space-y-6">
                                        {vettingResult.adverseFindings.map((finding, i) => (
                                            <div key={i} className="flex gap-4 items-start p-4 bg-red-950/10 border border-red-900/20 rounded-2xl">
                                                <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                                <p className="text-[11px] text-red-200/80 leading-relaxed font-mono">{finding}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-auto pt-10">
                                        <button className="w-full py-4 border border-zinc-800 text-zinc-500 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Generate Counter-Proposal Artifact</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {view === 'MASTER_BUDGET' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-2xl">
                                <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1 italic">Reporting Standard</p>
                                <p className="text-xl font-bold text-white font-mono tracking-tighter uppercase">{budget?.standard || 'N/A'}</p>
                                <span className="text-[8px] text-emerald-500 font-bold uppercase mt-2 block">Grant-Ready Approved</span>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl">
                                <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1 italic">Liquidity Target</p>
                                <p className="text-xl font-bold text-white font-mono tracking-tighter">2:1</p>
                                <span className="text-[8px] text-zinc-500 uppercase mt-2 block">Economic Shock Buffer</span>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl">
                                <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1 italic">ZBB Compliance</p>
                                <p className="text-xl font-bold text-emerald-400 font-mono tracking-tighter">100%</p>
                                <span className="text-[8px] text-zinc-500 uppercase mt-2 block">Zero-Based Logic</span>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl">
                                <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1 italic">Target ESG Score</p>
                                <p className="text-xl font-bold text-blue-400 font-mono tracking-tighter">94/100</p>
                                <span className="text-[8px] text-zinc-500 uppercase mt-2 block">Impact Verified</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl group">
                                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><Landmark className="w-64 h-64 text-emerald-500" /></div>
                                <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic flex items-center gap-3">
                                    <Scale className="w-4 h-4 text-emerald-500" /> 2026 Master Revenue Pillars (IFRS 15)
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-xs font-mono">
                                        <thead className="bg-black/50 text-zinc-600 uppercase tracking-widest border-b border-zinc-900">
                                            <tr>
                                                <th className="px-6 py-4 font-bold">Revenue Category</th>
                                                <th className="px-6 py-4 font-bold text-right">Q1 (Setup)</th>
                                                <th className="px-6 py-4 font-bold text-right">Q2 (Deployment)</th>
                                                <th className="px-6 py-4 font-bold text-right">Q3 (Scaling)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-900">
                                            {budget?.revenuePillars?.map((rev: any, i: number) => (
                                                <tr key={i} className="hover:bg-white/5 transition-colors">
                                                    <td className="px-6 py-6 text-white font-bold italic uppercase">{rev.category}</td>
                                                    <td className="px-6 py-6 text-right text-zinc-300">₦{(rev.q1/1e6).toFixed(1)}M</td>
                                                    <td className="px-6 py-6 text-right text-zinc-300">₦{(rev.q2/1e6).toFixed(1)}M</td>
                                                    <td className="px-6 py-6 text-right text-emerald-500 font-black">₦{(rev.q3/1e6).toFixed(1)}M</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col items-center justify-between">
                                <div className="w-full text-center">
                                    <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic">ZBB Allocation Sharding</h3>
                                    <div className="h-64 w-full relative">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie data={budgetAllocationData} innerRadius={60} outerRadius={85} paddingAngle={10} dataKey="value">
                                                    {budgetAllocationData.map((entry: any, index: number) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a' }} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                            <span className="text-[8px] text-zinc-500 uppercase font-black">Burden-Lift</span>
                                            <span className="text-xl font-bold text-white font-mono">100%</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full space-y-4 pt-6 border-t border-zinc-900">
                                    {MOCK_BUDGET.expenditureNodes.map((node, i) => (
                                        <div key={i} className="flex justify-between items-center text-[10px] font-mono">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                                <span className="text-zinc-400 uppercase">{node.node}</span>
                                            </div>
                                            <span className="text-white font-bold">{node.targetPct}%</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'VARIANCE_HUB' && (
                    <div className="space-y-10 animate-fade-in-up">
                        {/* ADVERSE VARIANCE ALERTS */}
                        <div className="space-y-4">
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.5em] mb-4 italic flex items-center gap-3">
                                <ShieldAlertIcon className="w-4 h-4 text-red-500 animate-pulse" /> 10% Adverse Threshold Monitoring
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {MOCK_VARIANCE.filter(v => v.type === 'ADVERSE' && v.variancePct >= 10).map((v, i) => (
                                    <div key={i} className="bg-red-950/10 border border-red-900/40 p-8 rounded-[32px] flex items-center justify-between relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                                            <ShieldX className="w-32 h-32 text-red-500" />
                                        </div>
                                        <div className="relative z-10 space-y-2">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-900/30 border border-red-500/30 rounded-full text-red-400 text-[10px] font-black uppercase tracking-widest">
                                                <AlertOctagon className="w-3 h-3" /> ADVERSE_LOGIC_TRIGGER
                                            </div>
                                            <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">{v.category} Breach</h4>
                                            <p className="text-zinc-500 text-sm font-light leading-relaxed max-w-sm">
                                                Chronos detected a <span className="text-red-500 font-bold">{v.variancePct}% variance</span>. Forensic diagnostic initialized for Ikea Hub Node.
                                            </p>
                                        </div>
                                        <div className="text-right relative z-10">
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Impact</p>
                                            <p className="text-3xl font-bold text-red-500 font-mono">₦{(v.varianceAmount/1e6).toFixed(1)}M</p>
                                            <button className="mt-4 px-6 py-2 bg-red-600 text-white text-[9px] font-black uppercase tracking-widest rounded-lg shadow-xl hover:bg-red-500 transition-all">Execute Re-Allocation</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] overflow-hidden shadow-2xl">
                            <div className="px-10 py-8 border-b border-zinc-900 bg-zinc-900/40 flex justify-between items-center">
                                <h3 className="text-white font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3">
                                    <Calculator className="w-5 h-5 text-emerald-500" /> 30-Day Variance Hub (Actual vs Budget)
                                </h3>
                                <button className="text-[10px] bg-white text-black px-6 py-2 rounded-lg font-black uppercase tracking-widest hover:bg-zinc-200 transition-all">Download AfDB Audit Pack</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs font-mono">
                                    <thead className="bg-black/50 text-zinc-600 uppercase tracking-widest border-b border-zinc-900">
                                        <tr>
                                            <th className="px-10 py-5 font-black">Fiscal Category</th>
                                            <th className="px-10 py-5 font-black text-right">Budgeted</th>
                                            <th className="px-10 py-5 font-black text-right">Actual Inflow</th>
                                            <th className="px-10 py-5 font-black text-right">Variance (%)</th>
                                            <th className="px-10 py-5 text-center font-black">Gate Result</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-900">
                                        {MOCK_VARIANCE.map((v, i) => (
                                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                                <td className="px-10 py-6 text-zinc-300 font-bold uppercase tracking-tight">{v.category}</td>
                                                <td className="px-10 py-6 text-right text-zinc-500">₦{(v.budgeted/1e6).toFixed(1)}M</td>
                                                <td className="px-10 py-6 text-right text-white font-black">₦{(v.actual/1e6).toFixed(1)}M</td>
                                                <td className={`px-10 py-6 text-right font-black text-base ${v.type === 'ADVERSE' ? 'text-red-500' : 'text-emerald-500'}`}>
                                                    {v.type === 'ADVERSE' ? '-' : '+'}{v.variancePct}%
                                                </td>
                                                <td className="px-10 py-6 text-center">
                                                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${v.type === 'ADVERSE' ? 'bg-red-950/30 text-red-500 border border-red-900/50' : 'bg-emerald-950/30 text-emerald-500 border border-emerald-900/50'}`}>
                                                        {v.type === 'ADVERSE' && v.variancePct >= 10 ? <ShieldAlert className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                                                        {v.type === 'ADVERSE' && v.variancePct >= 10 ? 'ADVERSE_LOGIC' : 'BENCHMARK_OK'}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'UGA_HEART' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl group">
                                 <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><Globe className="w-64 h-64 text-emerald-500" /></div>
                                 <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-4 italic">Global Rendition Artifact</h3>
                                            <h4 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">Grant-Ready Statement of Fiscal Truth</h4>
                                        </div>
                                        <div className="text-right">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-900/20 text-blue-400 border border-blue-500/30`}>
                                                World Bank Aligned
                                            </span>
                                        </div>
                                    </div>

                                    {showMarkdown ? (
                                        <div className="bg-black/80 border border-emerald-500/30 rounded-2xl p-8 animate-fade-in">
                                            <div className="flex justify-between items-center mb-6">
                                                <h5 className="text-emerald-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                                    <FileCode className="w-4 h-4" /> EXPORT_INTEGRITY_LOGIC: Markdown Fallback
                                                </h5>
                                                <button 
                                                    onClick={() => navigator.clipboard.writeText(markdownRendition)}
                                                    className="flex items-center gap-2 px-4 py-1.5 bg-zinc-800 text-white rounded-lg text-[10px] font-bold hover:bg-zinc-700 transition-colors"
                                                >
                                                    <Copy className="w-3 h-3" /> COPY MARKDOWN
                                                </button>
                                            </div>
                                            <pre className="text-zinc-400 font-mono text-xs whitespace-pre-wrap leading-relaxed select-all">
                                                {markdownRendition}
                                            </pre>
                                            <button 
                                                onClick={() => setShowMarkdown(false)}
                                                className="mt-6 text-[9px] text-zinc-600 hover:text-white uppercase font-black tracking-widest transition-all"
                                            >
                                                Back to Visual Interface
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="prose prose-invert max-w-none text-sm font-mono text-zinc-400 space-y-4">
                                            <div className="grid grid-cols-2 border-b border-zinc-900 pb-2">
                                                <span className="text-zinc-500 uppercase">Operating Revenue (IFRS 15)</span>
                                                <span className="text-right text-white font-bold">₦45,200,000.00</span>
                                            </div>
                                            <div className="grid grid-cols-2 border-b border-zinc-900 pb-2">
                                                <span className="text-zinc-500 uppercase">Asset Revaluation Surplus (IAS 16)</span>
                                                <span className="text-right text-emerald-500">₦2,100,000.00</span>
                                            </div>
                                            <div className="grid grid-cols-2 pt-4">
                                                <span className="text-emerald-500 font-black uppercase">Net Sovereign Wealth Shard</span>
                                                <span className="text-right text-emerald-400 font-black text-lg">₦34,900,000.00</span>
                                            </div>
                                        </div>
                                    )}

                                    {!showMarkdown && (
                                        <div className="mt-12 flex gap-4">
                                            <button className="px-8 py-3 bg-white text-black font-black text-[10px] rounded-full uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2">
                                                <FileCheck className="w-4 h-4" /> Download IMF-Ready Pack
                                            </button>
                                            <button 
                                                onClick={() => setShowMarkdown(true)}
                                                className="px-8 py-3 border border-zinc-800 text-zinc-500 font-black text-[10px] rounded-full uppercase tracking-widest hover:text-white transition-all flex items-center gap-2"
                                            >
                                                <FileCode className="w-4 h-4" /> View Markdown Artifact
                                            </button>
                                        </div>
                                    )}
                                 </div>
                            </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AccountingModule;
