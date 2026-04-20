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
import { Search, ShieldAlert, Database, Cpu, TrendingUp, Scale, Zap, Terminal, FileText, Activity, AlertCircle, CheckCircle, Coins } from 'lucide-react';
import { HunterDiscrepancy } from '../../types';

const MOCK_DISCREPANCIES: HunterDiscrepancy[] = [
    { id: 'H-001', entity: 'Global Oil Corp', sector: 'OIL_GAS', expectedPayment: 4500000000, actualPayment: 3800000000, discrepancy: 700000000, evidenceHash: '0x88f...11a2', status: 'IDENTIFIED' },
    { id: 'H-002', entity: 'Deep Mine Ltd', sector: 'MINING', expectedPayment: 1200000000, actualPayment: 950000000, discrepancy: 250000000, evidenceHash: '0x44c...99b1', status: 'VERIFIED' },
    { id: 'H-003', entity: 'Retail Giant X', sector: 'VAT', expectedPayment: 850000000, actualPayment: 720000000, discrepancy: 130000000, evidenceHash: '0x22a...33d4', status: 'IDENTIFIED' },
    { id: 'H-004', entity: 'Coastal Gas Hub', sector: 'OIL_GAS', expectedPayment: 2100000000, actualPayment: 1950000000, discrepancy: 150000000, evidenceHash: '0x11e...55f2', status: 'RECLAIMED' },
];

const HunterAgent: React.FC<{ isAcceleratorMode?: boolean }> = ({ isAcceleratorMode = false }) => {
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);
    const [discrepancies, setDiscrepancies] = useState<HunterDiscrepancy[]>([]);
    const [totalRecovered, setTotalRecovered] = useState(0);
    const [isAcceleratorActive, setIsAcceleratorActive] = useState(false);

    const startScan = async (isDemo = false) => {
        setIsScanning(true);
        setScanProgress(0);
        setLogs([]);
        setDiscrepancies([]);
        
        const scanSteps = isDemo ? [
            "GOOGLE ACCELERATOR PREVIEW: INITIATING ₦50M RECOVERY SCENARIO...",
            "SCANNING MOCK CORPORATE DATASET: 'TECH_LEAK_2026'...",
            "IDENTIFYING VAT DISCREPANCY IN CLOUD SERVICE BILLING...",
            "ANOMALY DETECTED: 0xGGL...RECOVERY [MOCK_ENTITY_01]",
            "VERIFYING AGAINST NRS 2026 REVENUE THRESHOLDS...",
            "RECOVERY TARGET IDENTIFIED: ₦50,000,000",
            "CALCULATING SIL SUCCESS FEE (4.5%): ₦2,250,000",
            "FORENSIC STRIKE COMMITTED TO GENESIS LEDGER.",
            "DEMO COMPLETE: REVENUE DOMINANCE VERIFIED."
        ] : [
            "CONNECTING TO NRS 2026 CORPORATE REGISTRY...",
            "INGESTING OIL & GAS ROYALTY LEDGERS (Q4 2025)...",
            "CROSS-REFERENCING VAT FILINGS WITH BANK INFLOWS...",
            "ANOMALY DETECTED: 0x88f...11a2 [GLOBAL OIL CORP]",
            "VERIFYING MINERAL EXPORT QUOTAS VS CUSTOMS DATA...",
            "IDENTIFYING ROYALTY UNDERPAYMENT: ₦700M [GLOBAL OIL CORP]",
            "APPLYING NRS 44% REVENUE ALIGNMENT PROTOCOL...",
            "HUNTER SWEEP COMPLETE: 4 DISCREPANCIES ISOLATED."
        ];

        const delay = isDemo ? 1500 : 800; // Slower for demo to be readable

        for (let i = 0; i < scanSteps.length; i++) {
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString([], {hour12: false})}] ${scanSteps[i]}`]);
            setScanProgress(((i + 1) / scanSteps.length) * 100);
            await new Promise(r => setTimeout(r, delay));
        }

        if (isDemo) {
            setDiscrepancies([{
                id: 'DEMO-001',
                entity: 'Mock Tech Corp',
                sector: 'VAT',
                expectedPayment: 150000000,
                actualPayment: 100000000,
                discrepancy: 50000000,
                evidenceHash: '0xGGL...RECOVERY',
                status: 'IDENTIFIED'
            }]);
            setTotalRecovered(50000000);
        } else {
            setDiscrepancies(MOCK_DISCREPANCIES);
            setTotalRecovered(MOCK_DISCREPANCIES.reduce((acc, d) => acc + d.discrepancy, 0));
        }
        setIsScanning(false);
    };

    useEffect(() => {
        if (isAcceleratorMode && !isAcceleratorActive) {
            setIsAcceleratorActive(true);
            startScan(true);
        }
    }, [isAcceleratorMode]);

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="bg-zinc-950 border border-zinc-900 rounded-[48px] p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5"><Search className="w-64 h-64 text-emerald-500" /></div>
                
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12 relative z-10">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-950/30 border border-emerald-500/20">
                            <Cpu className="w-4 h-4 text-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">The Hunter Agent // v1.0</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Revenue Hunter</h2>
                        <p className="text-zinc-500 text-sm font-light max-w-xl">
                            Autonomous logic engine scanning corporate filings, royalty payments, and VAT records to identify discrepancies and enforce the <span className="text-emerald-500 font-bold">NRS 44% Revenue Alignment Protocol</span>.
                        </p>
                    </div>
                    
                    {!isScanning && scanProgress === 0 && (
                        <button 
                            onClick={() => startScan(false)}
                            className="px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-2xl transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)] uppercase tracking-widest text-xs flex items-center gap-4 group"
                        >
                            Execute Revenue Sweep <Zap className="w-5 h-5 group-hover:scale-125 transition-transform" />
                        </button>
                    )}
                </div>

                {isScanning && (
                    <div className="space-y-8 relative z-10 animate-fade-in">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-emerald-500 font-black text-[10px] uppercase tracking-[0.4em]">Scanning Corporate Shards</span>
                            <span className="text-white font-mono text-lg">{Math.round(scanProgress)}%</span>
                        </div>
                        <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 shadow-inner">
                            <div className="bg-emerald-500 h-full transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,1)]" style={{ width: `${scanProgress}%` }}></div>
                        </div>
                        <div className="bg-black border border-zinc-900 rounded-3xl p-8 h-64 overflow-y-auto custom-scrollbar font-mono text-[11px] space-y-2">
                            {logs.map((log, i) => (
                                <p key={i} className={i === logs.length - 1 ? 'text-emerald-400' : 'text-zinc-600'}>
                                    {'>'} {log}
                                </p>
                            ))}
                        </div>
                    </div>
                )}

                {scanProgress === 100 && !isScanning && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 animate-fade-in">
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.5em] italic">Isolated Discrepancies</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {discrepancies.map(d => (
                                    <div key={d.id} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl hover:border-emerald-500/30 transition-all group">
                                        <div className="flex justify-between items-start mb-4">
                                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${d.status === 'RECLAIMED' ? 'bg-emerald-950 text-emerald-500 border-emerald-500' : 'bg-red-950 text-red-500 border-red-500'}`}>
                                                {d.status}
                                            </span>
                                            <span className="text-[9px] text-zinc-600 font-mono">{d.id}</span>
                                        </div>
                                        <h4 className="text-white font-black text-sm uppercase tracking-tight mb-1">{d.entity}</h4>
                                        <p className="text-zinc-500 text-[10px] uppercase font-bold mb-4">{d.sector}</p>
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-1">
                                                <p className="text-[8px] text-zinc-600 uppercase font-bold">Leakage Gap</p>
                                                <p className="text-xl font-black text-red-500 font-mono">₦{(d.discrepancy / 1000000).toFixed(1)}M</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[8px] text-zinc-600 uppercase font-bold">Evidence Hash</p>
                                                <p className="text-[9px] text-zinc-500 font-mono">{d.evidenceHash}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="space-y-6">
                            <h3 className="text-zinc-600 font-black text-[11px] uppercase tracking-[0.5em] italic">Recovery Synthesis</h3>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 space-y-10 shadow-2xl">
                                <div>
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Total Recoverable Revenue</p>
                                    <p className="text-5xl font-black text-white font-mono tracking-tighter">₦{(totalRecovered / 1000000000).toFixed(2)}B</p>
                                </div>
                                <div className="p-6 bg-emerald-950/20 border border-emerald-500/20 rounded-3xl">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="text-[10px] font-black uppercase text-emerald-400">SIL Success Fee (4.5%)</p>
                                        <Coins className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <p className="text-2xl font-black text-white font-mono">₦{(totalRecovered * 0.045 / 1000000).toFixed(1)}M</p>
                                    <p className="text-[9px] text-emerald-600 font-mono mt-2 uppercase tracking-widest">Directed to SIL Liquidity Pool</p>
                                </div>
                                <button className="w-full py-5 bg-white text-black font-black rounded-2xl hover:bg-zinc-200 transition-all uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 shadow-xl">
                                    <FileText className="w-4 h-4" /> Generate Forensic Manifest
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HunterAgent;
