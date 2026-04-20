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
import { Folder, FileText, Lock, ShieldCheck, Clock, Search, MoreHorizontal, ShieldAlert, AlertTriangle, Cpu, Database, RefreshCw, ArrowDownRight, Zap } from 'lucide-react';
import { UserProfile } from '../../types';
import SovereignCard from './SovereignCard';
import NSIAModule from './NSIAModule';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_FILES = [
    { id: '1', name: 'Audit_Report_Q1_2026.pdf', type: 'PDF', size: '2.4 MB', date: '2026-02-15', status: 'LOCKED', restricted: false },
    { id: '2', name: 'CBN_Compliance_Log_v2.xml', type: 'XML', size: '156 KB', date: '2026-02-14', status: 'LOCKED', restricted: false },
    { id: '5', name: 'CapEx_Expansion_10M_Detailed.xlsx', type: 'XLSX', size: '840 KB', date: '2026-02-18', status: 'RESTRICTED', restricted: true },
    { id: '6', name: '80_20_Shareholder_Resolution.pdf', type: 'PDF', size: '1.2 MB', date: '2026-02-17', status: 'RESTRICTED', restricted: true },
    { id: '3', name: 'Tax_Orchestration_Map.json', type: 'JSON', size: '45 KB', date: '2026-02-10', status: 'ENCRYPTED', restricted: false },
    { id: '4', name: 'Payroll_Leakage_Analysis.csv', type: 'CSV', size: '1.2 MB', date: '2026-02-01', status: 'ARCHIVED', restricted: false },
];

interface VaultTerminalProps {
    user: UserProfile | null;
}

const VaultTerminal: React.FC<VaultTerminalProps> = ({ user }) => {
    const isWhitelisted = user?.isWhitelisted || false;
    const [isSyncing, setIsSyncing] = useState(false);
    const [levyLogs, setLevyLogs] = useState([
        { id: '1', entity: 'Niger-Global EPC', amount: '₦496,000,000', type: 'LEVY_COLLECTION', status: 'SETTLED' },
        { id: '2', entity: 'Ogun Power Coop', amount: '₦60,000', type: 'LEVY_COLLECTION', status: 'SETTLED' },
    ]);

    const triggerDeepSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            const newLog = {
                id: Math.random().toString(36).substr(2, 9),
                entity: 'Lagos Infrastructure Ltd',
                amount: '₦125,000,000',
                type: 'LEVY_COLLECTION',
                status: 'SETTLED'
            };
            setLevyLogs(prev => [newLog, ...prev]);
        }, 2000);
    };

    return (
        <div className="h-full bg-zinc-950/50 backdrop-blur-md flex flex-col animate-fade-in-up">
            {/* Vault Header */}
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-black/40">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic">
                        <Lock className="w-5 h-5 text-emerald-500" />
                        Aeternas Sovereign Vault
                    </h2>
                    <p className="text-[10px] text-emerald-500 font-mono mt-1 uppercase tracking-widest">NODE 01: NIGERIA (PRIMARY VAULT) • STATUS: SEC/NDPA COMPLIANT</p>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={triggerDeepSync}
                        disabled={isSyncing}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${isSyncing ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'}`}
                    >
                        <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                            {isSyncing ? 'Syncing NRS...' : 'Initiate NRS Deep-Sync'}
                        </span>
                    </button>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg">
                        <ShieldCheck className={`w-4 h-4 ${isWhitelisted ? 'text-emerald-500' : 'text-zinc-600'}`} />
                        <span className={`text-[10px] font-black uppercase tracking-widest ${isWhitelisted ? 'text-emerald-500' : 'text-zinc-600'}`}>
                            {isWhitelisted ? 'Whitelisted Portal' : 'Standard Ingestion'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Storage Vis & ROI Metrics */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between h-32 relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1">National Liquidity</p>
                        <p className="text-2xl font-mono text-white font-black italic">₦1.2B</p>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full mt-2 overflow-hidden relative z-10 shadow-inner">
                        <div className="bg-emerald-500 h-full w-[75%] shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    </div>
                </div>
                
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between h-32">
                    <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1">Payback Progress (18m)</p>
                    <div className="flex items-center gap-2 text-emerald-400">
                        <Cpu className="w-5 h-5" />
                        <span className="font-mono text-xs font-bold uppercase tracking-tighter">62.5% ROI</span>
                    </div>
                </div>

                 <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between h-32">
                    <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1">NRS Gateway Status</p>
                    <div className="flex items-center gap-2 text-zinc-300">
                        <Zap className={`w-5 h-5 ${isSyncing ? 'text-emerald-500 animate-pulse' : 'text-emerald-500'}`} />
                        <span className="font-mono text-xs uppercase tracking-tighter font-bold">DEEP-SYNC ACTIVE</span>
                    </div>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between h-32">
                    <p className="text-zinc-600 text-[9px] uppercase font-black tracking-widest mb-1">Automated Levy (4%)</p>
                    <div className="flex items-center gap-2 text-emerald-400">
                        <ArrowDownRight className="w-5 h-5" />
                        <span className="font-mono text-xs font-bold uppercase tracking-tighter">₦556.06M</span>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    {/* Sovereign Card */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-4">Sovereign Card: Virtual - Tier 1 (3MTT Verified)</h3>
                        <SovereignCard />
                    </div>

                    {/* NSIA Identity Anchor */}
                    <NSIAModule />
                    
                    {/* Compliance Log */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                            TechReg Compliance Log
                        </h3>
                        <div className="space-y-3 font-mono text-[10px]">
                            <div className="flex items-center justify-between text-zinc-500">
                                <span>NRS API Gateway v2</span>
                                <span className="text-emerald-500 font-black">SYNC_OK</span>
                            </div>
                            <div className="flex items-center justify-between text-zinc-500">
                                <span>EPC Levy Automator</span>
                                <span className="text-emerald-500 font-black">ENABLED</span>
                            </div>
                            <div className="flex items-center justify-between text-zinc-500">
                                <span>CBN Ledger Sync</span>
                                <span className="text-blue-500 font-black">ACTIVE</span>
                            </div>
                            <div className="mt-4 p-2 bg-black/40 border border-white/5 rounded text-[8px] text-zinc-600 leading-relaxed italic">
                                ASI Chronos is currently performing a deep-sync with the NRS Gateway. All EPC contract levies are being automatically settled via the Sovereign Vault.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Automated Levy Collection Log */}
                <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex flex-col">
                    <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <RefreshCw className={`w-4 h-4 text-emerald-500 ${isSyncing ? 'animate-spin' : ''}`} />
                            Automated Levy Collection Log (4%)
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500">SOURCE: NRS GATEWAY</span>
                    </h3>
                    
                    <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar">
                        <AnimatePresence initial={false}>
                            {levyLogs.map((log) => (
                                <motion.div 
                                    key={log.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-4 bg-black/40 border border-zinc-800 rounded-xl flex items-center justify-between group hover:border-emerald-500/30 transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                            <ArrowDownRight className="w-5 h-5 text-emerald-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-white uppercase tracking-widest">{log.entity}</p>
                                            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{log.type}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-mono text-emerald-400 font-black">{log.amount}</p>
                                        <p className="text-[9px] text-emerald-500/60 font-black uppercase tracking-widest">{log.status}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Footer Stamping */}
            <div className="p-4 border-t border-zinc-800 text-center text-[9px] text-zinc-600 font-mono uppercase tracking-widest">
                Aeternas Sovereign Intelligence • NRS Deep-Sync Protocol v2026.1
            </div>
        </div>
    );
};

export default VaultTerminal;
