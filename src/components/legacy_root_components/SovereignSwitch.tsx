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
    Network, ArrowRightLeft, Layers, ShieldCheck, 
    Settings, PlayCircle, History, Landmark, Wallet, 
    ArrowDown, Copy, Plus, BrainCircuit, Activity
} from 'lucide-react';
import { SettlementRule, VirtualAccount, SwitchTransaction } from '../../types';
import { ResponsiveContainer, Sankey, Tooltip } from 'recharts';

const MOCK_ACCOUNTS: VirtualAccount[] = [
    { id: '1', balance: 45000000, accountName: 'ACA Tech - Main Collection', bankName: 'GTBank (Pro)', accountNumber: '0559928112', currency: 'NGN', status: 'ACTIVE', totalInflow: 45000000 },
    { id: '2', balance: 12500000, accountName: 'Project Alpha - Escrow', bankName: 'Zenith Bank', accountNumber: '2200991188', currency: 'NGN', status: 'ACTIVE', totalInflow: 12500000, assignedProject: 'Lekki Bridge Contract' },
    { id: '3', balance: 0, accountName: 'Export Proceeds', bankName: 'Standard Chartered', accountNumber: '9922110033', currency: 'USD', status: 'DORMANT', totalInflow: 0 },
];

const MOCK_RULES: SettlementRule[] = [
    { id: '1', rule: 'TAX', name: 'Tax Compliance (VAT+CIT)', percentage: 10, destination: 'TAX_VAULT', autoConvert: false },
    { id: '2', rule: 'RESERVE', name: 'Profit First (Reserve)', percentage: 15, destination: 'PROFIT_RESERVE', autoConvert: false },
    { id: '3', rule: 'HEDGE', name: 'FX Hedging (Stablecoin)', percentage: 20, destination: 'FX_HEDGE', autoConvert: true },
    { id: '4', rule: 'OPS', name: 'Operational Cashflow', percentage: 55, destination: 'OPERATIONAL', autoConvert: false },
];

const MOCK_TRANSACTIONS: SwitchTransaction[] = [
    { id: 'SW-9921', timestamp: Date.now(), sender: 'Dangote Industries', amount: 5000000, currency: 'NGN', status: 'SETTLED', fee: 100, splits: [
        { destination: 'TAX_VAULT', amount: 500000 },
        { destination: 'PROFIT_RESERVE', amount: 750000 },
        { destination: 'FX_HEDGE', amount: 1000000 },
        { destination: 'OPERATIONAL', amount: 2750000 }
    ]},
    { id: 'SW-9922', timestamp: Date.now() - 3600000, sender: 'Lagos State Gov', amount: 2500000, currency: 'NGN', status: 'SETTLED', fee: 50, splits: [] },
    { id: 'SW-9923', timestamp: Date.now() - 7200000, sender: 'Retail POS Aggregation', amount: 125000, currency: 'NGN', status: 'ROUTING', fee: 10, splits: [] },
];

const SovereignSwitch: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'CONSOLE' | 'ACCOUNTS'>('CONSOLE');
    const [omniActive, setOmniActive] = useState(true);

    // Sankey Data for Visualization of Split Logic
    const sankeyData = {
        nodes: [
            { name: 'Inflow (100%)' },
            { name: 'Tax Vault (10%)' },
            { name: 'Profit Reserve (15%)' },
            { name: 'FX Hedge (20%)' },
            { name: 'Ops Account (55%)' }
        ],
        links: [
            { source: 0, target: 1, value: 10 },
            { source: 0, target: 2, value: 15 },
            { source: 0, target: 3, value: 20 },
            { source: 0, target: 4, value: 55 }
        ]
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* PSSP Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Network className="w-5 h-5 text-emerald-500" />
                        Sovereign Switch
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">EMBEDDED PSSP • SMART SETTLEMENT ENGINE</p>
                </div>
                <div className="flex gap-2 items-center">
                    <button 
                        onClick={() => setOmniActive(!omniActive)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded text-[10px] font-bold font-mono transition-all border ${omniActive ? 'bg-purple-900/30 text-purple-400 border-purple-500/50' : 'bg-zinc-900 text-zinc-500 border-zinc-700'}`}
                    >
                        <BrainCircuit className="w-3 h-3" />
                        OMNI-MIND: {omniActive ? 'PILOTING' : 'OFF'}
                    </button>
                    <div className="h-4 w-px bg-zinc-800 mx-2"></div>
                    <button 
                        onClick={() => setActiveTab('CONSOLE')}
                        className={`px-4 py-2 rounded text-xs font-bold font-mono transition-all ${activeTab === 'CONSOLE' ? 'bg-zinc-800 text-white border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        ROUTING CONSOLE
                    </button>
                    <button 
                        onClick={() => setActiveTab('ACCOUNTS')}
                        className={`px-4 py-2 rounded text-xs font-bold font-mono transition-all ${activeTab === 'ACCOUNTS' ? 'bg-zinc-800 text-white border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        COLLECTION ACCOUNTS
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* 1. COLLECTIONS / VIRTUAL ACCOUNTS */}
                {activeTab === 'ACCOUNTS' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-white font-bold text-sm">Virtual Collection Nodes (NUBAN)</h3>
                            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-lg">
                                <Plus className="w-4 h-4" /> GENERATE NEW ACCOUNT
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {MOCK_ACCOUNTS.map((acc) => (
                                <div key={acc.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <Landmark className="w-6 h-6 text-zinc-400" />
                                        </div>
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold border ${acc.status === 'ACTIVE' ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900' : 'bg-zinc-900 text-zinc-500 border-zinc-700'}`}>
                                            {acc.status}
                                        </span>
                                    </div>
                                    
                                    <div className="space-y-1 mb-6">
                                        <p className="text-xs text-zinc-500 font-mono uppercase">{acc.bankName}</p>
                                        <div className="flex items-center gap-2">
                                            <h4 className="text-2xl font-mono text-white font-bold tracking-wider">{acc.accountNumber}</h4>
                                            <Copy className="w-4 h-4 text-zinc-600 hover:text-emerald-500 cursor-pointer transition-colors" />
                                        </div>
                                        <p className="text-sm text-zinc-300">{acc.accountName}</p>
                                    </div>

                                    <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
                                        <div>
                                            <p className="text-[10px] text-zinc-500 uppercase">Total Inflow</p>
                                            <p className="text-sm font-bold text-emerald-400">₦{acc.totalInflow.toLocaleString()}</p>
                                        </div>
                                        <ArrowRightLeft className="w-4 h-4 text-zinc-600" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 2. ROUTING CONSOLE */}
                {activeTab === 'CONSOLE' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* A. Configuration Panel (The Profit Logic) */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className={`bg-zinc-900/50 border rounded-xl p-6 relative overflow-hidden transition-colors ${omniActive ? 'border-purple-500/30' : 'border-zinc-800'}`}>
                                {omniActive && <div className="absolute top-0 right-0 p-4 opacity-10"><BrainCircuit className="w-32 h-32 text-purple-500" /></div>}
                                
                                <div className="flex items-center justify-between mb-2 relative z-10">
                                    <h3 className="text-white font-bold text-sm flex items-center gap-2">
                                        <Settings className="w-4 h-4 text-emerald-500" /> Profit-First Logic
                                    </h3>
                                    {omniActive && <span className="text-[9px] text-purple-400 font-mono animate-pulse">AI OPTIMIZING...</span>}
                                </div>
                                <p className="text-xs text-zinc-500 mb-6 relative z-10">Configure automatic liquidity splitting upon inflow.</p>

                                <div className="space-y-4 relative z-10">
                                    {MOCK_RULES.map((rule) => (
                                        <div key={rule.id} className="bg-black/40 p-4 rounded border border-zinc-800">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-bold text-zinc-200">{rule.name}</span>
                                                <span className="text-xs font-mono text-emerald-400">{rule.percentage}%</span>
                                            </div>
                                            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden mb-2">
                                                <div className="bg-emerald-600 h-full" style={{ width: `${rule.percentage}%` }}></div>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] text-zinc-500 uppercase">Dest: {rule.destination.replace('_', ' ')}</span>
                                                {rule.autoConvert && (
                                                    <span className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold bg-yellow-900/10 px-1.5 py-0.5 rounded border border-yellow-900/30">
                                                        <ArrowRightLeft className="w-3 h-3" /> AUTO-FX
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className="w-full mt-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-bold font-mono transition-all border border-zinc-700 relative z-10">
                                    RECALIBRATE LOGIC
                                </button>
                            </div>
                        </div>

                        {/* B. Live Flow Visualization */}
                        <div className="lg:col-span-2 flex flex-col gap-6">
                            
                            {/* Visual Flow */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 h-64 relative overflow-hidden flex flex-col">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-white font-bold text-sm">Real-time Liquidity Map</h3>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                        <span className="text-[10px] text-zinc-500 font-mono">SYSTEM ACTIVE</span>
                                    </div>
                                </div>
                                
                                {/* Sankey Diagram Placeholder (using basic divs as Sankey is complex to impl from scratch) */}
                                <div className="flex-1 flex items-center justify-between px-8 relative">
                                    {/* Source */}
                                    <div className="flex flex-col items-center gap-2 z-10">
                                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                                            <Wallet className="w-6 h-6 text-black" />
                                        </div>
                                        <span className="text-xs font-bold text-white">INFLOW</span>
                                    </div>

                                    {/* Flow Lines */}
                                    <div className="flex-1 h-32 relative mx-4">
                                        <svg className="absolute inset-0 w-full h-full text-emerald-500/20" preserveAspectRatio="none">
                                            <path d="M0,64 C100,64 100,10 200,10" stroke="currentColor" strokeWidth="2" fill="none" className="animate-[dash_3s_linear_infinite]" strokeDasharray="5,5" />
                                            <path d="M0,64 C100,64 100,40 200,40" stroke="currentColor" strokeWidth="4" fill="none" className="animate-[dash_2.5s_linear_infinite]" strokeDasharray="5,5" />
                                            <path d="M0,64 C100,64 100,90 200,90" stroke="currentColor" strokeWidth="6" fill="none" className="animate-[dash_2s_linear_infinite]" strokeDasharray="5,5" />
                                            <path d="M0,64 C100,64 100,120 200,120" stroke="currentColor" strokeWidth="12" fill="none" className="animate-[dash_1.5s_linear_infinite]" strokeDasharray="5,5" />
                                        </svg>
                                    </div>

                                    {/* Destinations */}
                                    <div className="flex flex-col gap-4 z-10">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center"><Landmark className="w-4 h-4 text-emerald-500" /></div>
                                            <span className="text-[10px] text-zinc-400">Tax Vault</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-yellow-500" /></div>
                                            <span className="text-[10px] text-zinc-400">Profit Reserve</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center"><ArrowRightLeft className="w-4 h-4 text-purple-500" /></div>
                                            <span className="text-[10px] text-zinc-400">FX Hedge</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center"><Layers className="w-4 h-4 text-blue-500" /></div>
                                            <span className="text-[10px] text-zinc-400">Ops Account</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Live Terminal */}
                            <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex-1 flex flex-col">
                                <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex justify-between items-center">
                                    <h3 className="text-zinc-400 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
                                        <History className="w-3 h-3" /> Settlement Log
                                    </h3>
                                    <span className="text-[9px] text-emerald-500 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/30">
                                        Latency: 24ms
                                    </span>
                                </div>
                                <div className="flex-1 p-0 overflow-y-auto custom-scrollbar h-64">
                                    <table className="w-full text-left text-xs font-mono">
                                        <tbody className="divide-y divide-zinc-800/50">
                                            {MOCK_TRANSACTIONS.map((tx) => (
                                                <React.Fragment key={tx.id}>
                                                    <tr className="bg-zinc-900/20">
                                                        <td className="px-4 py-3 text-emerald-400 font-bold">
                                                            + {tx.currency} {tx.amount.toLocaleString()}
                                                        </td>
                                                        <td className="px-4 py-3 text-zinc-300">
                                                            {tx.sender}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-zinc-500">
                                                            {new Date(tx.timestamp).toLocaleTimeString()}
                                                        </td>
                                                    </tr>
                                                    {tx.splits.length > 0 && (
                                                        <tr>
                                                            <td colSpan={3} className="px-4 py-2 bg-black">
                                                                <div className="flex gap-4 overflow-x-auto pb-1">
                                                                    {tx.splits.map((split, i) => (
                                                                        <div key={i} className="flex flex-col min-w-[100px] border-l border-zinc-800 pl-3">
                                                                            <span className="text-[9px] text-zinc-500 uppercase">{split.destination.replace('_', ' ')}</span>
                                                                            <span className="text-[10px] text-zinc-300 font-bold">
                                                                                {split.amount.toLocaleString()}
                                                                            </span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default SovereignSwitch;
