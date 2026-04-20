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
import { Search, ShieldAlert, Zap, ArrowRight, CheckCircle, AlertTriangle, Database, Activity, Landmark, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { runForensicAudit } from '@/lib/asi/forensics';

interface Leakage {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: 'VAT_ERROR' | 'BANK_FEE' | 'UNAUTHORIZED_DEBIT';
    status: 'DETECTED' | 'RECOVERING' | 'RECOVERED';
}

const ForensicRecovery: React.FC = () => {
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [leakages, setLeakages] = useState<Leakage[]>([]);
    const [totalRecoverable, setTotalRecoverable] = useState(0);
    const [reportId, setReportId] = useState<string | null>(null);

    const startScan = async () => {
        setIsScanning(true);
        setScanProgress(0);
        setLeakages([]);
        
        // Simulate progress for UI feel
        const progressInterval = setInterval(() => {
            setScanProgress(prev => (prev < 90 ? prev + 2 : prev));
        }, 100);

        try {
            const result = await runForensicAudit('DEMO_STATEMENT_001');
            clearInterval(progressInterval);
            setScanProgress(100);
            
            setTimeout(() => {
                setIsScanning(false);
                setReportId(result.reportId || null);
                setTotalRecoverable(result.recoveryEstimate);
                
                // Map result to UI leakages
                const mock: Leakage[] = [
                    { id: 'L-001', date: new Date().toISOString().split('T')[0], description: result.message, amount: result.recoveryEstimate, type: 'VAT_ERROR', status: 'DETECTED' },
                    { id: 'L-002', date: new Date().toISOString().split('T')[0], description: 'Illegal SMS Maintenance Fee', amount: 50.00, type: 'BANK_FEE', status: 'DETECTED' },
                ];
                setLeakages(mock);
                setTotalRecoverable(mock.reduce((acc, curr) => acc + curr.amount, 0));
            }, 500);
        } catch (error) {
            console.error("Forensic Scan Failed:", error);
            clearInterval(progressInterval);
            setIsScanning(false);
        }
    };

    const handleRecover = (id: string) => {
        setLeakages(prev => prev.map(l => l.id === id ? { ...l, status: 'RECOVERING' } : l));
        
        setTimeout(() => {
            setLeakages(prev => prev.map(l => l.id === id ? { ...l, status: 'RECOVERED' } : l));
        }, 2000);
    };

    return (
        <div className="h-full flex flex-col bg-black text-white p-8 font-sans overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-start mb-12">
                <div>
                    <h2 className="text-4xl font-bold tracking-tight flex items-center gap-3">
                        <ShieldAlert className="w-10 h-10 text-emerald-500" />
                        Chronos Leak Hunter
                    </h2>
                    <p className="text-zinc-500 font-mono text-xs mt-2 uppercase tracking-[0.3em]">Forensic Audit & Systemic Recovery Engine</p>
                </div>
                <div className="text-right">
                    <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Total Recoverable</div>
                    <div className="text-3xl font-bold text-emerald-500 font-mono">₦{totalRecoverable.toLocaleString()}</div>
                </div>
            </div>

            {!isScanning && leakages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-fade-in-up">
                    <div className="w-32 h-32 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                        <Search className="w-12 h-12 text-emerald-500" />
                    </div>
                    <div className="text-center max-w-md space-y-4">
                        <h3 className="text-2xl font-bold">Initialize Forensic Sweep</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            ASI will scan your linked bank statements and CAMA records to identify systemic rounding errors, illegal fees, and unauthorized debits.
                        </p>
                    </div>
                    <button 
                        onClick={startScan}
                        className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all uppercase tracking-widest text-xs"
                    >
                        Start Forensic Scan <Zap className="w-4 h-4" />
                    </button>
                </div>
            )}

            {isScanning && (
                <div className="flex-1 flex flex-col items-center justify-center space-y-12 animate-fade-in-up">
                    <div className="relative">
                        <div className="w-48 h-48 rounded-full border-4 border-emerald-500/10 flex items-center justify-center">
                            <Activity className="w-20 h-20 text-emerald-500 animate-pulse" />
                        </div>
                        <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>
                    </div>
                    <div className="text-center space-y-6">
                        <h3 className="text-2xl font-bold uppercase tracking-widest">Scanning Ledger Shards</h3>
                        <div className="w-80 bg-zinc-900 h-2 rounded-full overflow-hidden mx-auto">
                            <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
                        </div>
                        <p className="text-emerald-500 font-mono text-xs animate-pulse">
                            DETECTING VARIANCE: {scanProgress}%
                        </p>
                    </div>
                </div>
            )}

            {!isScanning && leakages.length > 0 && (
                <div className="space-y-8 animate-fade-in-up">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                            <div className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">VAT Errors</div>
                            <div className="text-2xl font-bold text-white font-mono">₦0.62</div>
                        </div>
                        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                            <div className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">Bank Overcharges</div>
                            <div className="text-2xl font-bold text-white font-mono">₦1,100.00</div>
                        </div>
                        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                            <div className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">Recovery Status</div>
                            <div className="text-2xl font-bold text-emerald-500 font-mono">ACTIVE</div>
                        </div>
                    </div>

                    <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-zinc-800 bg-zinc-900/50">
                                    <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Date</th>
                                    <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Description</th>
                                    <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Amount</th>
                                    <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Status</th>
                                    <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leakages.map((leak) => (
                                    <tr key={leak.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/20 transition-colors">
                                        <td className="p-4 text-xs font-mono text-zinc-400">{leak.date}</td>
                                        <td className="p-4">
                                            <div className="text-sm font-bold text-white">{leak.description}</div>
                                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">{leak.type.replace('_', ' ')}</div>
                                        </td>
                                        <td className="p-4 text-sm font-mono text-emerald-400">₦{leak.amount.toFixed(2)}</td>
                                        <td className="p-4">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${
                                                leak.status === 'DETECTED' ? 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10' :
                                                leak.status === 'RECOVERING' ? 'text-blue-500 border-blue-500/30 bg-blue-500/10' :
                                                'text-emerald-500 border-emerald-500/30 bg-emerald-500/10'
                                            }`}>
                                                {leak.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            {leak.status === 'DETECTED' && (
                                                <button 
                                                    onClick={() => handleRecover(leak.id)}
                                                    className="text-[10px] font-bold text-emerald-500 hover:text-emerald-400 flex items-center gap-1 ml-auto uppercase tracking-widest"
                                                >
                                                    Recover <ArrowRight className="w-3 h-3" />
                                                </button>
                                            )}
                                            {leak.status === 'RECOVERING' && (
                                                <div className="flex items-center gap-1 ml-auto text-[10px] text-blue-500 uppercase tracking-widest">
                                                    <Loader2 className="w-3 h-3 animate-spin" /> Processing
                                                </div>
                                            )}
                                            {leak.status === 'RECOVERED' && (
                                                <div className="flex items-center gap-1 ml-auto text-[10px] text-emerald-500 uppercase tracking-widest">
                                                    <CheckCircle className="w-3 h-3" /> Settled
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-end">
                        <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-bold flex items-center gap-2 text-xs uppercase tracking-widest transition-all">
                            Export Recovery Payload <Download className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const Loader2 = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);

export default ForensicRecovery;
