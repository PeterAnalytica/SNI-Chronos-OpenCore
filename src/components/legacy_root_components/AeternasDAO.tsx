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
    Vote, Users, Trophy, Star, Crown, 
    MessageSquare, Zap, Share2, Target, Sparkles,
    UserPlus, Gift, TrendingUp, ShieldCheck, Award, ArrowUpRight, Globe, Compass
} from 'lucide-react';
import { DaoMember, DaoProposal } from '../../types';

const MOCK_MEMBER: DaoMember = {
    id: 'M-001',
    name: 'Governor Peters',
    role: 'VALIDATOR',
    rank: 'VALIDATOR',
    justicePoints: 12500,
    proposalsVoted: 24,
    nodesReferred: 8,
    lifetimeSavings: 45000
};

const MOCK_PROPOSALS: DaoProposal[] = [
    { id: 'AIP-44', title: 'Integrate Base L2 for Lower Fees', category: 'PROTOCOL_UPGRADE', status: 'ACTIVE', votesFor: 85000, votesAgainst: 1200, endTime: '24h' },
    { id: 'AIP-45', title: 'Increase Treasury Buyback of AET', category: 'TREASURY_SPEND', status: 'ACTIVE', votesFor: 45000, votesAgainst: 32000, endTime: '48h' },
];

const AeternasDAO: React.FC = () => {
    const [currentDownloads, setCurrentDownloads] = useState(242500);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentDownloads(prev => prev + Math.floor(Math.random() * 5));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Crown className="w-5 h-5 text-yellow-500" />
                        Sovereign Alliance
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">Growth Mission • 1M User Expansion Rail</p>
                </div>
                <div className="flex items-center gap-2 bg-yellow-900/20 px-3 py-1.5 rounded-lg border border-yellow-500/30">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-yellow-400 font-bold font-mono">{MOCK_MEMBER.justicePoints.toLocaleString()} XP</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* 1,000,000 USER GROWTH MILESTONE */}
                <div className="bg-zinc-950 border border-emerald-500/20 rounded-[40px] p-8 mb-8 relative overflow-hidden shadow-2xl">
                     <div className="absolute top-0 right-0 p-8 opacity-5"><Globe className="w-64 h-64 text-emerald-500" /></div>
                     <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                         <div className="flex-1">
                             <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 italic">Global Resident Expansion</h3>
                             <div className="flex items-baseline gap-4">
                                 <span className="text-6xl font-black text-white font-mono tracking-tighter">{currentDownloads.toLocaleString()}</span>
                                 <span className="text-emerald-500 text-lg font-bold">/ 1,000,000</span>
                             </div>
                             <div className="w-full bg-zinc-900 h-2 rounded-full mt-6 overflow-hidden">
                                 <div className="bg-emerald-500 h-full shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all duration-1000" style={{ width: `${(currentDownloads / 1000000) * 100}%` }}></div>
                             </div>
                             <p className="text-[9px] text-zinc-600 font-mono mt-4 uppercase tracking-widest">Our Mission: One Portal for One Million Sovereign Residents.</p>
                         </div>
                         <div className="text-center md:text-right">
                             <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-4">
                                 <TrendingUp className="w-4 h-4 text-emerald-400" />
                                 <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Viral Velocity Active</span>
                             </div>
                             <p className="text-zinc-500 text-xs font-light">Expanding unshakeable rails across the African Digital Public Infrastructure.</p>
                         </div>
                     </div>
                </div>

                {/* THE SOVEREIGN PROOF LOOP */}
                <div className="bg-gradient-to-br from-emerald-900/30 via-zinc-950 to-black border border-emerald-500/20 rounded-[40px] p-10 mb-8 relative overflow-hidden group shadow-2xl">
                    <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-all">
                        <Zap className="w-64 h-64 text-emerald-500" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full">
                                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em]">The Sovereign Proof Loop</span>
                            </div>
                            <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">Power the Million,<br/><span className="text-emerald-500">Earn Global Credits.</span></h1>
                            <p className="text-zinc-400 text-lg font-light leading-relaxed max-w-xl">
                                Share your successful strike proofs to trigger the viral growth loop. Every referral grants <span className="text-white font-bold">1,000 Sovereign Gas Credits</span> to the Alliance.
                            </p>
                            
                            <div className="flex flex-wrap gap-4 pt-4">
                                <div className="flex-1 bg-black/60 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between group/code cursor-pointer">
                                    <span className="text-zinc-500 font-mono text-sm">aet-portal-1m-shard</span>
                                    <Share2 className="w-5 h-5 text-emerald-500 group-hover/code:scale-110 transition-transform" />
                                </div>
                                <button className="px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-emerald-500 hover:text-black transition-all shadow-xl uppercase tracking-widest text-xs">
                                    Broadcast Proof
                                </button>
                            </div>
                        </div>

                        <div className="w-full md:w-80 space-y-6">
                            <div className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-[32px] text-center shadow-inner">
                                <p className="text-zinc-500 text-[10px] uppercase font-black mb-2 tracking-widest">Your Loop Status</p>
                                <div className="text-5xl font-mono font-black text-white">{MOCK_MEMBER.nodesReferred}<span className="text-xl text-zinc-700">/10</span></div>
                                <div className="w-full h-2 bg-zinc-800 rounded-full mt-6 overflow-hidden">
                                    <div className="bg-emerald-500 h-full w-[80%] shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
                                </div>
                                <p className="text-[9px] text-emerald-500 mt-4 font-bold uppercase tracking-widest">Share 2 more proofs for Elite Tier</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AeternasDAO;
