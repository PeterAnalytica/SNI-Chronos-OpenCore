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
    Wallet, ArrowUpRight, RefreshCw, Zap, Globe, Layers, 
    CreditCard, TrendingUp, Shield, Link,
    ChevronRight, Server, Search, CheckCircle, AlertTriangle, ShieldCheck,
    Coins, ArrowRightLeft, Crown, Activity, Award, Flag, Lock, Sparkles,
    Gauge, Timer, TrendingDown, Target, Heart, Share2, Compass
} from 'lucide-react';
import { WalletAsset } from '../../types';

const MOCK_WALLETS: WalletAsset[] = [
    { id: 'w-papss', rail: 'PAPSS_NIBSS', symbol: 'PAPSS', balance: 25000000, valueUsd: 25000000, address: 'NG-PAPSS-001', status: 'ACTIVE', change24h: 0.0, yieldApy: 0, velocity: 100 },
    { id: 'w-sol', rail: 'SOLANA', symbol: 'SOL', balance: 420, valueUsd: 45000, address: '8x...92kk', status: 'ACTIVE', change24h: 5.2, yieldApy: 9.2, velocity: 88 },
    { id: 'w-bnb', rail: 'BINANCE_SC', symbol: 'BNB', balance: 85, valueUsd: 55000, address: '0x...bb22', status: 'ACTIVE', change24h: 2.1, yieldApy: 8.4, velocity: 65 },
    { id: 'w-usdt', rail: 'SOLANA', symbol: 'USDT', balance: 100000, valueUsd: 100000, address: '0x...ss11', status: 'ACTIVE', change24h: 0.0, yieldApy: 11.5, velocity: 92 },
    { id: 'w-usdc', rail: 'BASE', symbol: 'USDC', balance: 25000, valueUsd: 25000, address: '0x...cc33', status: 'ACTIVE', change24h: 0.0, yieldApy: 10.2, velocity: 78 },
    { id: 'w-eth', rail: 'ETHEREUM', symbol: 'ETH', balance: 12.5, valueUsd: 38000, address: '0x...ee44', status: 'ACTIVE', change24h: -1.2, yieldApy: 4.5, velocity: 45 },
    { id: 'w-pi', rail: 'PI_NETWORK', symbol: 'PI', balance: 1500, valueUsd: 0, address: 'GB...pi01', status: 'ACTIVE', change24h: 0.0, yieldApy: 0, velocity: 12 },
    { id: 'w-cbdc', rail: 'CBDC', symbol: 'CBDC', balance: 5000000, valueUsd: 5000000, address: 'CBN-001-CBDC', status: 'ACTIVE', change24h: 0.0, yieldApy: 0, velocity: 99 },
    { id: 'w-enaira', rail: 'E_NAIRA', symbol: 'eNGN', balance: 10000000, valueUsd: 6500, address: 'CBN-001-ENAIRA', status: 'ACTIVE', change24h: 0.0, yieldApy: 0, velocity: 95 },
];

const MultiRailHub: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
    const [walletConnected, setWalletConnected] = useState(false);
    const [connecting, setConnecting] = useState(false);
    const [wealthTotal, setWealthTotal] = useState(124.50);
    const [gasCredits, setGasCredits] = useState(1250);
    const [txCount, setTxCount] = useState(0);
    const [showViralPrompt, setShowViralPrompt] = useState(false);

    const clearCustoms = () => {
        triggerAlert("COMMERCE PROTOCOL: Ingesting Import Manifest #NG-LGS-2026-001. Chronos is cross-referencing Harmonized System (HS) codes with the AfCFTA Tariff Registry. Customs duty calculated: 0.00% (Sovereign Exemption). Goods cleared for 'Green Lane' discharge at Apapa Port.");
    };

    const runWealthAudit = () => {
        triggerAlert("WEALTH AUDIT: Analyzing asset velocity across 8 rails. Total Sovereign Wealth Fortification: $124.50. Yield optimization active on SOLANA and BASE rails. No leakage detected. All shards are anchored to the ASV Primary Node.");
    };

    useEffect(() => {
        if (!walletConnected) return;
        const interval = setInterval(() => {
            setWealthTotal(prev => prev + 0.0001);
        }, 100);
        return () => clearInterval(interval);
    }, [walletConnected]);

    const handleConnect = () => {
        setConnecting(true);
        setTimeout(() => {
            setConnecting(false);
            setWalletConnected(true);
        }, 1200);
    };

    const simulateTransaction = () => {
        const nextCount = txCount + 1;
        setTxCount(nextCount);
        setWealthTotal(prev => prev + 2.50); 
        
        if (nextCount > 0 && nextCount % 5 === 0) {
            setShowViralPrompt(true);
        }
    };

    if (!walletConnected) {
        return (
            <div className="h-full flex flex-col items-center justify-center bg-black animate-fade-in-up p-6">
                <div className="text-center space-y-6 max-w-md p-10 bg-zinc-950 border border-zinc-800 rounded-[32px] relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-yellow-500 to-emerald-500"></div>
                    <div className="mx-auto w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center relative shadow-inner border border-zinc-800">
                        {connecting ? (
                            <RefreshCw className="w-12 h-12 text-emerald-500 animate-spin" />
                        ) : (
                            <Compass className="w-12 h-12 text-white opacity-80" />
                        )}
                    </div>
                    <div>
                        <div className="inline-block px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-[9px] font-black text-emerald-500 uppercase mb-2 tracking-[0.2em]">Sovereign UI Engine</div>
                        <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Enter the Portal</h2>
                        <p className="text-zinc-500 text-sm mt-2 font-light leading-relaxed">
                            Mission: 1,000,000 users. Settlement: <span className="text-white font-bold">ASV-Anchored</span>. Wealth Fortification: <span className="text-emerald-500 font-bold">Automated</span>.
                        </p>
                    </div>
                    <button 
                        onClick={handleConnect}
                        disabled={connecting}
                        className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-2xl transition-all shadow-[0_0_40px_rgba(16,185,129,0.2)] disabled:opacity-50 uppercase tracking-widest text-xs"
                    >
                        {connecting ? 'Anchoring to ASV...' : 'Initialize Sovereignty'}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
                <div className="flex items-center gap-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg">
                        <Zap className="w-6 h-6 text-black" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Asset Optimization Hub</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5 uppercase tracking-widest">Portal Status: Frictionless // Wealth Fortification Protocol</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button 
                        onClick={clearCustoms}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[10px] font-black text-white uppercase tracking-widest transition-all"
                    >
                        <Globe className="w-3 h-3" /> Clear Customs
                    </button>
                    <button 
                        onClick={runWealthAudit}
                        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-black rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    >
                        <ShieldCheck className="w-3 h-3" /> Wealth Audit
                    </button>
                    <button 
                        onClick={simulateTransaction}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[10px] font-black text-emerald-500 uppercase tracking-widest transition-all"
                    >
                        <RefreshCw className="w-3 h-3" /> Simulate TX
                    </button>
                    <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl">
                        <div className="text-right">
                            <p className="text-[8px] text-zinc-500 uppercase font-black">Gas Credits</p>
                            <p className="text-xs font-bold text-emerald-400 font-mono">{gasCredits.toLocaleString()}</p>
                        </div>
                        <Sparkles className="w-4 h-4 text-emerald-500" />
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                
                {showViralPrompt && (
                    <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in-up shadow-[0_0_50px_rgba(16,185,129,0.1)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Share2 className="w-32 h-32 text-white" /></div>
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                                <Award className="w-8 h-8 text-black" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">5 Success Strikes!</h3>
                                <p className="text-zinc-400 text-sm font-light mt-1">Your fortification logic is verified. Help us reach the 1,000,000 mark.</p>
                            </div>
                        </div>
                        <div className="flex gap-3 relative z-10">
                            <button 
                                onClick={() => setShowViralPrompt(false)}
                                className="px-8 py-3 bg-white text-black font-black rounded-xl hover:bg-zinc-200 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
                            >
                                <Share2 className="w-4 h-4" /> Share Fortification Proof
                            </button>
                            <button onClick={() => setShowViralPrompt(false)} className="px-4 py-3 border border-zinc-700 text-zinc-500 rounded-xl hover:text-white transition-all text-[10px] font-bold">DISMISS</button>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-emerald-950/20 to-zinc-950 border border-emerald-500/20 p-8 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><TrendingUp className="w-48 h-48 text-emerald-500" /></div>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                             <Heart className="w-4 h-4 text-emerald-500" /> Wealth Fortification Round-Up
                        </p>
                        <div className="space-y-1">
                            <p className="text-6xl font-mono font-black text-white tracking-tighter">
                                ${wealthTotal.toFixed(4)}
                            </p>
                            <p className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                                <Sparkles className="w-3 h-3" /> Optimizing in Real-Time
                            </p>
                        </div>
                        <div className="mt-8 p-4 bg-black/40 border border-emerald-500/10 rounded-2xl">
                             <p className="text-[9px] text-zinc-500 leading-relaxed italic">
                                System autonomously fortification shards from transaction leakage into Resident equity. No friction. All gain.
                             </p>
                        </div>
                    </div>

                    <div className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden">
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                             <Timer className="w-4 h-4 text-blue-400" /> Settlement Velocity
                        </p>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-4xl font-mono font-black text-white tracking-tighter">0.0<span className="text-lg">s</span></p>
                                <p className="text-blue-400 text-[10px] font-bold uppercase mt-1">ASV-Anchored Instant</p>
                            </div>
                            <Server className="w-16 h-16 text-blue-500 opacity-30" />
                        </div>
                        <div className="w-full h-1 bg-zinc-800 rounded-full mt-8 overflow-hidden">
                            <div className="bg-blue-500 h-full w-full animate-pulse"></div>
                        </div>
                        <p className="text-[8px] text-zinc-600 mt-4 font-mono uppercase tracking-widest">Physical Verification Locked // No Lag</p>
                    </div>

                    <div className="bg-zinc-900/40 border border-yellow-500/20 p-8 rounded-[32px] flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Crown className="w-24 h-24 text-yellow-500" /></div>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Stakeholder Diversion</p>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] text-zinc-400 uppercase font-bold">Architect Royalty (0.1%)</span>
                                <span className="text-yellow-500 font-black text-sm">DIVERTED AT SOURCE</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] text-zinc-400 uppercase font-bold">Founding Logic Pool</span>
                                <span className="text-emerald-400 font-bold text-xs uppercase">INSTANT CLEAR</span>
                            </div>
                            <div className="h-[1px] bg-zinc-800 w-full my-2"></div>
                            <div className="flex items-center gap-2 text-zinc-500 text-[9px] font-mono">
                                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                                <span>Zero Lag Fulfillment Protocol</span>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-2 bg-yellow-600/10 hover:bg-yellow-600/20 border border-yellow-500/30 rounded-xl text-[9px] font-black text-yellow-500 uppercase tracking-widest transition-all">
                            Audit Royalty Shards
                        </button>
                    </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl">
                    <div className="px-8 py-6 border-b border-zinc-900 bg-zinc-900/40 flex justify-between items-center">
                        <h3 className="text-white font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3 italic">
                            <Layers className="w-5 h-5 text-emerald-500" /> Asset Optimization Dashboard
                        </h3>
                        <div className="flex items-center gap-4">
                            <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-widest">1,000,000 Residents Mission</span>
                            <span className="h-4 w-px bg-zinc-800"></span>
                            <span className="text-[9px] text-emerald-500 font-mono uppercase font-black">Mainnet Unshakeable</span>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs font-mono">
                            <thead className="bg-black/50 text-zinc-500 uppercase tracking-widest border-b border-zinc-900">
                                <tr>
                                    <th className="px-8 py-4 font-bold">Network Rail</th>
                                    <th className="px-8 py-4 font-bold text-right">Optimization Yield</th>
                                    <th className="px-8 py-4 font-bold text-right">Core Value</th>
                                    <th className="px-8 py-4 font-bold text-center">Settlement Status</th>
                                    <th className="px-8 py-4 font-bold text-right">Integrity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900">
                                {MOCK_WALLETS.map((w) => (
                                    <tr key={w.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-zinc-200">
                                                    {w.symbol.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold text-sm">{w.symbol}</p>
                                                    <p className="text-[9px] text-zinc-600 mt-0.5 uppercase tracking-widest">{w.rail}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <p className="text-emerald-400 font-black text-sm">+$0.045</p>
                                            <p className="text-[8px] text-zinc-600 uppercase">Fortified Shard</p>
                                        </td>
                                        <td className="px-8 py-6 text-right font-black text-zinc-300">
                                            ${w.valueUsd.toLocaleString()}
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <div className="flex flex-col items-center">
                                                <span className="text-emerald-500 font-black uppercase tracking-tighter">INSTANT-ASV</span>
                                                <span className="text-[7px] text-zinc-600 font-mono">0ms VERIFIED</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/40 border border-emerald-900/50 text-emerald-500 rounded-full text-[9px] font-bold uppercase tracking-widest">
                                                <ShieldCheck className="w-3 h-3" /> SECURED
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MultiRailHub;
