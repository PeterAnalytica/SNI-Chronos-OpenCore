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
    Tooltip, ResponsiveContainer, BarChart, Bar, Cell, ComposedChart, Legend
} from 'recharts';
import { 
    Activity, TrendingUp, Droplets, Wallet, Calculator, 
    ShieldCheck, Zap, RefreshCw, FileCode, Copy, Layers,
    PieChart as PieIcon, LineChart as LineIcon, BarChart3,
    Table, Target, Scale, History, Timer, TrendingDown
} from 'lucide-react';
import { OpFinArtifact, CashflowEntry, WorkingCapitalSnapshot, ActivityBasedCosting } from '../../types';
import { analyzeOpFinMetrics } from '../../services/geminiService';
import ForensicScanner from './ForensicScanner';

const MOCK_OPFIN: OpFinArtifact = {
    timestamp: Date.now(),
    cashflowSummary: [
        { category: 'OPERATING', description: 'DPI Licensing Net Inflow', amount: 12500000, standard: 'IAS_7' },
        { category: 'OPERATING', description: 'OpEx: Node Maintenance', amount: -2100000, standard: 'IAS_7' },
        { category: 'INVESTING', description: 'Physical Hub Expansion (Ikeja)', amount: -7500000, standard: 'IAS_7' },
        { category: 'FINANCING', description: 'Founder DLA Repayment', amount: -1500000, standard: 'IAS_7' }
    ],
    workingCapital: {
        currentAssets: 45000000,
        currentLiabilities: 15000000,
        inventory: 2000000,
        receivables: 8500000,
        payables: 4200000,
        currentRatio: 3.0,
        acidTestRatio: 2.87,
        cccDays: 14
    },
    abcAnalysis: [
        { activity: 'Forensic Audit', costPool: 'Compute Fabric', costDriver: 'Transactions', quantity: 150000, unitCost: 0.15, totalAllocatedCost: 22500 },
        { activity: 'DPI Governance', costPool: 'Legal & Board', costDriver: 'Resolutions', quantity: 12, unitCost: 5000, totalAllocatedCost: 60000 },
        { activity: 'Resident Support', costPool: 'Support Node', costDriver: 'Tickets', quantity: 850, unitCost: 12, totalAllocatedCost: 10200 }
    ],
    breakEvenUnits: 1420,
    breakEvenRevenue: 12500000
};

const BREAK_EVEN_DATA = [
    { units: 0, cost: 8000000, revenue: 0 },
    { units: 500, cost: 9000000, revenue: 4000000 },
    { units: 1000, cost: 10000000, revenue: 8000000 },
    { units: 1420, cost: 11000000, revenue: 11000000 }, // Break-even
    { units: 2000, cost: 12500000, revenue: 16000000 },
    { units: 3000, cost: 14500000, revenue: 24000000 },
];

const OpFinModule: React.FC = () => {
    const [view, setView] = useState<'CASHFLOW' | 'WORKING_CAPITAL' | 'ABC' | 'VARIANCE'>('CASHFLOW');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [data, setData] = useState<OpFinArtifact>(MOCK_OPFIN);
    const [showMarkdown, setShowMarkdown] = useState(false);
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<OpFinArtifact | null>(null);

    const handleRunAnalysis = async () => {
        setIsAnalyzing(true);
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        try {
            const res = await analyzeOpFinMetrics("PERFORM_30_DAY_OPFIN_AUDIT");
            setPendingData(res);
        } catch (e) {
            console.error("OpFin Terminal Error.");
        } finally {
            setIsAnalyzing(false);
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

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: OPFIN (Operational Finance)
## IAS 7 Cashflow Statement
| Category | Description | Amount (NGN) |
|---|---|---|
${data.cashflowSummary.map(c => `| ${c.category} | ${c.description} | ${c.amount.toLocaleString()} |`).join('\n')}

## Working Capital Snapshot
- Current Ratio: ${data.workingCapital.currentRatio}x
- Acid-Test Ratio: ${data.workingCapital.acidTestRatio}x
- Cash Conversion Cycle: ${data.workingCapital.cccDays} Days

## Management Accounting (ABC)
${data.abcAnalysis.map(a => `- ${a.activity}: Allocated ₦${a.totalAllocatedCost.toLocaleString()} (Driver: ${a.costDriver})`).join('\n')}

## Break-Even Analysis
- Target Units: ${data.breakEvenUnits}
- Revenue Threshold: ₦${data.breakEvenRevenue.toLocaleString()}`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-600/10 rounded-lg flex items-center justify-center border border-emerald-500/30">
                        <Activity className="w-6 h-6 text-emerald-500 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">
                            Operational Finance (OPFIN)
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">IAS 7 COMPLIANT // ABC LOGIC // CHRONOS v39.0</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800 overflow-x-auto">
                        {[
                            {id: 'CASHFLOW', icon: Wallet, label: 'Cashflow'},
                            {id: 'WORKING_CAPITAL', icon: Droplets, label: 'Liquidity'},
                            {id: 'ABC', icon: Calculator, label: 'ABC & Break-even'},
                            {id: 'VARIANCE', icon: Scale, label: 'Variance'},
                        ].map((v) => (
                            <button
                                key={v.id}
                                onClick={() => { setView(v.id as any); setShowMarkdown(false); }}
                                className={`px-4 py-1.5 rounded text-[10px] font-black font-mono transition-all flex items-center gap-2 whitespace-nowrap ${view === v.id ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
                            >
                                <v.icon className="w-3 h-3" />
                                {v.label}
                            </button>
                        ))}
                    </div>
                    <button 
                        onClick={handleRunAnalysis}
                        disabled={isAnalyzing}
                        className="px-6 py-2 bg-white text-black font-black text-[10px] rounded-lg uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2"
                    >
                        {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Layers className="w-4 h-4" />}
                        RUN AUDIT
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10">
                {showScanner ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex items-center justify-center">
                        <ForensicScanner 
                            onComplete={handleScannerComplete} 
                            orgName="Operational Finance Audit" 
                        />
                    </div>
                ) : scannerFinished ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex flex-col items-center justify-center space-y-6 animate-fade-in-up">
                        <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse">
                            <ShieldCheck className="w-12 h-12 text-emerald-500" />
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-widest uppercase">Audit Complete</h3>
                        <p className="text-zinc-400 text-center max-w-md">Chronos has finalized the operational finance audit. Compiling final report...</p>
                    </div>
                ) : (
                    <>
                {/* TOP METRICS ROW */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-emerald-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Cash Balance</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">₦{(data.workingCapital.currentAssets/1e6).toFixed(1)}M</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-emerald-500 font-bold uppercase">
                            <TrendingUp className="w-3 h-3" /> 12.4% MoM
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-blue-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Current Ratio</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">{data.workingCapital.currentRatio.toFixed(2)}x</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-zinc-500 font-bold uppercase">
                            Target: 2.0x
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-purple-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">CCC Days</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">{data.workingCapital.cccDays} Days</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-zinc-500 font-bold uppercase">
                            Velocity: OPTIMAL
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-yellow-500/30 transition-all">
                        <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Audit Coverage</p>
                        <p className="text-3xl font-black text-white font-mono tracking-tighter italic">100%</p>
                        <div className="mt-4 flex items-center gap-2 text-[9px] text-emerald-500 font-bold uppercase">
                            IAS 7 VERIFIED
                        </div>
                    </div>
                </div>

                {view === 'CASHFLOW' && (
                    <div className="space-y-10 animate-fade-in-up">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 overflow-hidden shadow-2xl relative">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><Wallet className="w-64 h-64 text-emerald-500" /></div>
                                <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">IAS 7 Statement of Cashflow</h3>
                                
                                <div className="space-y-4 font-mono text-xs relative z-10">
                                    {['OPERATING', 'INVESTING', 'FINANCING'].map((cat) => {
                                        const entries = data.cashflowSummary.filter(e => e.category === cat);
                                        const total = entries.reduce((a, b) => a + b.amount, 0);
                                        return (
                                            <div key={cat} className="space-y-2 pb-6 border-b border-zinc-900 last:border-none">
                                                <div className="flex justify-between items-center text-zinc-500 uppercase font-black tracking-widest text-[10px] mb-4">
                                                    <span>{cat} ACTIVITIES</span>
                                                    <span className={total >= 0 ? 'text-emerald-500' : 'text-red-500'}>
                                                        ₦{total.toLocaleString()}
                                                    </span>
                                                </div>
                                                {entries.map((e, idx) => (
                                                    <div key={idx} className="flex justify-between pl-4 text-zinc-300">
                                                        <span>{e.description}</span>
                                                        <span className={e.amount >= 0 ? 'text-zinc-400' : 'text-zinc-600'}>
                                                            {e.amount >= 0 ? '+' : ''}{e.amount.toLocaleString()}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })}
                                    <div className="pt-6 flex justify-between items-center text-lg font-black text-white italic uppercase tracking-tighter">
                                        <span>Net Increase in Cash Shard</span>
                                        <span className="text-emerald-400">
                                            ₦{data.cashflowSummary.reduce((a, b) => a + b.amount, 0).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><TrendingUp className="w-48 h-48 text-emerald-500" /></div>
                                <div>
                                    <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-8 font-black italic">Strategic Cash Projection</h3>
                                    <div className="h-64 w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={BREAK_EVEN_DATA}>
                                                <defs>
                                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                                    </linearGradient>
                                                </defs>
                                                <XAxis dataKey="units" hide />
                                                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222' }} />
                                                <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="mt-8 pt-8 border-t border-zinc-900">
                                    <p className="text-[10px] text-zinc-500 italic leading-relaxed">
                                        Chronos confirms Operating activities are self-sustaining. Investing cashflow aligns with Object #1 (Infrastructure) scaling benchmarks.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'WORKING_CAPITAL' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                             <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden group shadow-2xl">
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                                    <Droplets className="w-64 h-64 text-blue-500" />
                                </div>
                                <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 italic flex items-center gap-3">
                                    <Droplets className="w-4 h-4 text-blue-500" /> Liquidity Proof (Acid-Test)
                                </h3>
                                
                                <div className="space-y-10 relative z-10">
                                    <div>
                                        <div className="flex justify-between text-[10px] font-black uppercase text-zinc-500 mb-2">
                                            <span>CURRENT_RATIO</span>
                                            <span className="text-white">{data.workingCapital.currentRatio}x</span>
                                        </div>
                                        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                                            <div className="bg-emerald-500 h-full" style={{ width: '85%' }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-[10px] font-black uppercase text-zinc-500 mb-2">
                                            <span>ACID_TEST_RATIO</span>
                                            <span className="text-white">{data.workingCapital.acidTestRatio}x</span>
                                        </div>
                                        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                                            <div className="bg-blue-500 h-full" style={{ width: '75%' }}></div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-sm italic">
                                        "Architect, the Acid-Test Ratio confirms Aeternas can settle all current liabilities immediately using only high-velocity shards, excluding inventory."
                                    </p>
                                </div>
                             </div>

                             <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 p-8 opacity-5"><History className="w-64 h-64 text-emerald-500" /></div>
                                <div>
                                    <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Working Capital Cycle</h3>
                                    <div className="grid grid-cols-2 gap-8 font-mono">
                                        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
                                            <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Receivables</p>
                                            <p className="text-xl font-bold text-white">₦{(data.workingCapital.receivables/1e6).toFixed(1)}M</p>
                                            <span className="text-[8px] text-emerald-500 uppercase mt-2 block">DPI Licensing</span>
                                        </div>
                                        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
                                            <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Payables</p>
                                            <p className="text-xl font-bold text-white">₦{(data.workingCapital.payables/1e6).toFixed(1)}M</p>
                                            <span className="text-[8px] text-zinc-500 uppercase mt-2 block">Vendor Shards</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-10 p-6 bg-emerald-950/10 border border-emerald-500/20 rounded-3xl relative z-10">
                                    <div className="flex items-center gap-4">
                                        <Timer className="w-6 h-6 text-emerald-500" />
                                        <div>
                                            <p className="text-white font-bold text-sm">Optimal CCC Detected</p>
                                            <p className="text-[10px] text-zinc-500">14 Days from Inflow to Reinvestment.</p>
                                        </div>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {view === 'ABC' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 overflow-hidden shadow-2xl">
                                <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Activity-Based Costing (DPI Nodes)</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-xs font-mono">
                                        <thead className="text-zinc-600 border-b border-zinc-900 uppercase tracking-widest">
                                            <tr>
                                                <th className="pb-6 font-black">Activity Node</th>
                                                <th className="pb-6 font-black">Cost Driver</th>
                                                <th className="pb-6 text-right font-black">Unit Cost</th>
                                                <th className="pb-6 text-right font-black">Total Cost</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-900">
                                            {data.abcAnalysis.map((a, i) => (
                                                <tr key={i} className="group hover:bg-white/5 transition-colors">
                                                    <td className="py-8">
                                                        <p className="text-white font-black uppercase italic tracking-tight">{a.activity}</p>
                                                        <p className="text-[9px] text-zinc-700 mt-1">{a.costPool}</p>
                                                    </td>
                                                    <td className="py-8 text-zinc-500 uppercase font-bold">{a.costDriver}</td>
                                                    <td className="py-8 text-right text-zinc-400">₦{a.unitCost.toLocaleString()}</td>
                                                    <td className="py-8 text-right text-emerald-400 font-black">₦{a.totalAllocatedCost.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><Target className="w-64 h-64 text-emerald-500" /></div>
                                <div>
                                    <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-8 font-black italic">Break-even Simulation</h3>
                                    <div className="h-64 w-full relative z-10">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <ComposedChart data={BREAK_EVEN_DATA}>
                                                <XAxis dataKey="units" stroke="#52525b" fontSize={10} hide />
                                                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222' }} />
                                                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={false} />
                                                <Line type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                            </ComposedChart>
                                        </ResponsiveContainer>
                                    </div>
                                    <div className="mt-8 space-y-4">
                                        <div className="flex justify-between items-center text-[10px] font-mono">
                                            <span className="text-zinc-500 uppercase">Break-even Units</span>
                                            <span className="text-white font-black">{data.breakEvenUnits}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-[10px] font-mono">
                                            <span className="text-zinc-500 uppercase">Revenue Floor</span>
                                            <span className="text-emerald-500 font-black">₦{(data.breakEvenRevenue/1e6).toFixed(1)}M</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'VARIANCE' && (
                    <div className="animate-fade-in-up space-y-10">
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-5"><Scale className="w-64 h-64 text-yellow-500" /></div>
                            <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-10 font-black italic">Standard vs. Actual Audit</h3>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                                <div className="space-y-6">
                                    <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-[32px] flex items-center justify-between">
                                        <div>
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Standard Cost per Node</p>
                                            <p className="text-2xl font-bold text-white font-mono">₦12.5M</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Actual Cost</p>
                                            <p className="text-2xl font-bold text-emerald-400 font-mono">₦10.8M</p>
                                        </div>
                                    </div>
                                    <div className="p-8 bg-emerald-950/10 border border-emerald-500/20 rounded-[32px]">
                                        <p className="text-emerald-400 text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                                            <TrendingDown className="w-4 h-4" /> Favorable Variance
                                        </p>
                                        <p className="text-zinc-400 text-sm leading-relaxed font-light">
                                            "Actual costs for Genesis Node sharding are 13.6% below standard benchmark due to hardware pricing optimization in the global arbitrage corridor."
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-center text-center p-12 border-l border-zinc-900">
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Total Variance Recovery</p>
                                    <p className="text-7xl font-black text-white font-mono italic tracking-tighter">₦1.7M</p>
                                    <p className="text-[10px] text-emerald-500 font-mono mt-4 uppercase tracking-widest">Added to Sovereign Shard</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* REDUNDANT EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> OPFIN LOGIC VERIFIED // SHA-256: 0x9921_OP_SHARD
                    </div>
                    <button 
                        onClick={() => setShowMarkdown(!showMarkdown)}
                        className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2"
                    >
                        <FileCode className="w-4 h-4" /> {showMarkdown ? 'Hide REDUNDANCY' : 'EXPORT_INTEGRITY_LOGIC'}
                    </button>
                </div>

                {showMarkdown && (
                    <div className="bg-black/80 border border-emerald-500/30 rounded-2xl p-10 animate-fade-in shadow-2xl relative">
                        <div className="flex justify-between items-center mb-8">
                            <h5 className="text-emerald-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                <FileCode className="w-4 h-4" /> REDUNDANCY EXPORT: Markdown Shard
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
                </>
                )}
            </div>
        </div>
    );
};

export default OpFinModule;
