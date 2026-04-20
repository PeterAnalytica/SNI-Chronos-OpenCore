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
import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Globe, Scale, Zap, Loader2, Target, BarChart3, FileText, ArrowRight } from 'lucide-react';
import { getTradeTransactions, TradeTransaction } from '../../services/slcrService';
import { auth } from '../../lib/firebase';

const SLCRDashboard: React.FC = () => {
    const [transactions, setTransactions] = useState<TradeTransaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            if (!auth.currentUser) return;
            setLoading(true);
            try {
                const data = await getTradeTransactions(auth.currentUser.uid);
                setTransactions(data);
            } catch (error) {
                console.error("SLCR Dashboard Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    return (
        <div className="h-full flex flex-col bg-black text-zinc-300 font-sans overflow-hidden">
            <header className="p-8 border-b border-zinc-800 bg-zinc-950/50 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Target className="w-6 h-6 text-emerald-500" />
                        Sovereign Liquidity & Compliance Rail (SLCR)
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">
                        North Star: AI-Driven DPI & TechReg
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-3 py-1 bg-emerald-900/20 border border-emerald-500/30 rounded-full text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                        <Zap className="w-3 h-3 animate-pulse" /> SLCR Active
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.05),transparent)]">
                <div className="max-w-5xl mx-auto space-y-8">
                    
                    {/* STATS OVERVIEW */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { label: 'Active Compliance Checks', value: '1,240', icon: ShieldCheck },
                            { label: 'Settlement Throughput', value: '₦4.2B', icon: TrendingUp },
                            { label: 'Global Corridor Nodes', value: '48', icon: Globe },
                        ].map((stat, i) => (
                            <div key={i} className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl flex items-center gap-4">
                                <div className="p-3 bg-zinc-800 rounded-xl">
                                    <stat.icon className="w-6 h-6 text-emerald-500" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* TRANSACTIONS TABLE */}
                    <div className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
                        <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Recent SLCR Transactions</h3>
                        {loading ? (
                            <div className="flex justify-center p-8"><Loader2 className="w-8 h-8 text-emerald-500 animate-spin" /></div>
                        ) : (
                            <div className="space-y-4">
                                {transactions.map((tx) => (
                                    <div key={tx.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <FileText className="w-5 h-5 text-zinc-600" />
                                            <div>
                                                <div className="text-sm text-white font-mono">{tx.id}</div>
                                                <div className="text-[10px] text-zinc-500">{tx.timestamp.toString()}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-bold text-white">{tx.amount} {tx.currency}</div>
                                            <div className={`text-[10px] uppercase ${tx.status === 'SETTLED' ? 'text-emerald-500' : 'text-amber-500'}`}>{tx.status}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SLCRDashboard;
