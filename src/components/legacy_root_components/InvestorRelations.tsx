/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useMemo } from 'react';
import { 
    TrendingUp, Shield, Lock, Briefcase, FileText, 
    ArrowRight, CheckCircle, PieChart, Landmark, Loader2,
    Zap, Globe, Activity, Award, Scale, Sparkles, Compass
} from 'lucide-react';
import FounderLetter from './FounderLetter';
import { UserProfile } from '../../types';

interface InvestorRelationsProps {
    user?: UserProfile | null;
}

const InvestorRelations: React.FC<InvestorRelationsProps> = ({ user }) => {
    const [view, setView] = useState<'OVERVIEW' | 'DATA_ROOM'>('OVERVIEW');
    const [vdrStatus, setVdrStatus] = useState<'LOCKED' | 'REQUESTING' | 'GRANTED'>('LOCKED');
    const [isStrategicTone, setIsStrategicTone] = useState(true);
    const [showManifesto, setShowManifesto] = useState(false);

    const handleRequestVdr = () => {
        setVdrStatus('REQUESTING');
        setTimeout(() => {
            setVdrStatus('GRANTED');
        }, 2000);
    };

    // ROI / Impact Logic: 1M User Restoration Model
    const impactMetrics = useMemo(() => {
        const avgAnnualOverchargePerUser = 180000; // NGN
        const targetUsers = 1000000;
        const totalRestorationPotential = avgAnnualOverchargePerUser * targetUsers;
        const systemRoyaltyGtv = totalRestorationPotential * 0.001; // 0.1% Architect Carry
        
        return {
            totalRestoration: totalRestorationPotential,
            royaltyYield: systemRoyaltyGtv,
            socialLift: "₦180 Billion Economic Injection"
        };
    }, []);

    const formatNgn = (val: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            maximumFractionDigits: 0
        }).format(val);
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {showManifesto && <FounderLetter onClose={() => setShowManifesto(false)} user={user} />}
            
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-3 italic uppercase tracking-tighter leading-none">
                            <Landmark className="w-5 h-5 text-emerald-500" />
                            {isStrategicTone ? 'Sovereign Capital Protocol' : 'Investor Relations'}
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.4em]">
                            {isStrategicTone ? 'Pillar VII: Asset-Backed Logic // Series A' : 'CAPITAL INJECTION PROTOCOL • SERIES A'}
                        </p>
                    </div>
                    <div className="h-8 w-px bg-zinc-800 mx-2"></div>
                    <div className="flex bg-zinc-900 rounded-full p-1 border border-zinc-800">
                        <button 
                            onClick={() => setIsStrategicTone(false)}
                            className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${!isStrategicTone ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-600'}`}
                        >
                            Utility
                        </button>
                        <button 
                            onClick={() => setIsStrategicTone(true)}
                            className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${isStrategicTone ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-600'}`}
                        >
                            Strategic
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setShowManifesto(true)}
                        className="px-6 py-2.5 border border-emerald-500/30 rounded-xl text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:bg-emerald-500/10 transition-all flex items-center gap-2"
                    >
                        <FileText className="w-3 h-3" /> The Manifesto
                    </button>
                    <span className="text-[10px] bg-emerald-900/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-bold uppercase animate-pulse">
                        Allocation: OPEN
                    </span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10">
                
                {/* 1M USER IMPACT ROI BLOCK */}
                <div className="bg-zinc-950 border border-emerald-500/20 rounded-[40px] p-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 p-12 opacity-5"><Globe className="w-64 h-64 text-emerald-500" /></div>
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                                <Sparkles className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em]">1,000,000 Resident Restoration Model</span>
                            </div>
                            <h3 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
                                {isStrategicTone ? 'Systemic Equity Expansion' : 'Projected Restoration ROI'}
                            </h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl">
                                By neutralizing the "Friction Tax" in the Ikeja/Abuja corridors for 1,000,000 residents, we generate an unshakeable restoration yield. 
                                <span className="text-emerald-500 font-bold block mt-2 italic">"{impactMetrics.socialLift} Reclaimed Annually"</span>
                            </p>
                        </div>
                        <div className="w-full lg:w-96 grid grid-cols-1 gap-6">
                            <div className="bg-zinc-900/60 border border-zinc-800 p-8 rounded-[32px] shadow-inner text-center">
                                <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2">Total Restoration Potential</p>
                                <div className="text-3xl font-mono font-black text-white tabular-nums">₦180,000,000,000</div>
                                <span className="text-[8px] text-zinc-700 font-mono uppercase mt-2 block tracking-widest">Aggregate MSME Recovery P.A.</span>
                            </div>
                            <div className="bg-zinc-900/60 border border-yellow-500/20 p-8 rounded-[32px] shadow-inner text-center">
                                <p className="text-yellow-600/50 text-[10px] uppercase font-black tracking-widest mb-2 italic">Architect Carry Yield (0.1%)</p>
                                <div className="text-3xl font-mono font-black text-yellow-500 tabular-nums">₦180,000,000</div>
                                <span className="text-[8px] text-zinc-700 font-mono uppercase mt-2 block tracking-widest underline decoration-yellow-900">Hard-Coded Native Diversion</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Cap Table Structure */}
                    <div className="bg-zinc-900/40 border border-zinc-800 rounded-[32px] p-8 flex flex-col relative overflow-hidden group">
                        <div className="absolute bottom-0 right-0 p-4 opacity-[0.02] group-hover:opacity-10 transition-all"><PieChart className="w-32 h-32 text-white" /></div>
                        <div className="flex justify-between items-center mb-8 relative z-10">
                            <h3 className="text-white font-bold text-sm uppercase tracking-widest flex items-center gap-3">
                                <Compass className="w-5 h-5 text-emerald-500" />
                                {isStrategicTone ? 'Equity Shard Architecture' : 'Cap Table Structure'}
                            </h3>
                            <span className="text-[9px] text-zinc-500 font-mono">POST-MONEY: $120M</span>
                        </div>
                        
                        <div className="space-y-4 relative z-10">
                            {[
                                { label: 'Founding Architects', value: 55, class: 'Common Shards', color: 'bg-emerald-600' },
                                { label: 'Strategic Seed Partners', value: 20, class: 'Series A Shards', color: 'bg-blue-600' },
                                { label: 'Ecosystem Expansion Pool', value: 15, class: 'Growth Shards', color: 'bg-emerald-400' },
                                { label: 'Institutional Reserve', value: 10, class: 'Sovereign Shards', color: 'bg-zinc-700' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-zinc-950/50 rounded-2xl border border-zinc-800/50 group-hover:border-emerald-500/20 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-1.5 h-8 rounded-full ${item.color}`}></div>
                                        <div>
                                            <p className="text-zinc-200 text-xs font-bold uppercase tracking-tight">{item.label}</p>
                                            <p className="text-[9px] text-zinc-600 font-mono uppercase">{item.class}</p>
                                        </div>
                                    </div>
                                    <span className="text-white font-mono font-black text-xl">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Data Room Access */}
                    <div className="bg-zinc-900/40 border border-zinc-800 rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-[0.02]"><Lock className="w-32 h-32 text-white" /></div>
                        <div>
                            <h3 className="text-white font-bold text-sm uppercase tracking-widest flex items-center gap-3 mb-6">
                                <Shield className="w-5 h-5 text-yellow-500" /> 
                                {isStrategicTone ? 'The Virtual Citadel' : 'Virtual Data Room'}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed font-light mb-8 max-w-sm">
                                {isStrategicTone 
                                    ? 'Access the audited digital twins of our national infrastructure and sovereign IP filings.' 
                                    : 'Access audited financials, IP filings, and Justice 50 cohort performance data.'
                                }
                            </p>
                            
                            <div className="space-y-4">
                                {[
                                    '2026 Forensic Audit Log (KPMG)',
                                    'Asset-Backed Logic IP Filings',
                                    '1,000,000 Resident Expansion Deck',
                                    'Regulatory Passports (SEC/CBN)'
                                ].map((doc, i) => (
                                    <div key={i} className="flex items-center gap-3 text-xs text-zinc-400 font-light border-l border-zinc-800 pl-4 py-1">
                                        <CheckCircle className="w-3 h-3 text-emerald-500" /> {doc}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {vdrStatus === 'LOCKED' && (
                            <button 
                                onClick={handleRequestVdr}
                                className="w-full mt-10 py-5 bg-white text-black font-black rounded-2xl text-[10px] hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 shadow-2xl uppercase tracking-[0.2em]"
                            >
                                {isStrategicTone ? 'Request Citadel Handshake' : 'Request VDR Access'}
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        )}

                        {vdrStatus === 'REQUESTING' && (
                            <div className="w-full mt-10 py-5 bg-zinc-900 text-zinc-400 font-bold rounded-2xl text-[10px] flex items-center justify-center gap-3 border border-zinc-800 uppercase tracking-widest">
                                <Loader2 className="w-4 h-4 animate-spin" /> Verifying Sovereign Keys...
                            </div>
                        )}

                        {vdrStatus === 'GRANTED' && (
                            <button className="w-full mt-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl text-[10px] transition-all flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(16,185,129,0.3)] uppercase tracking-widest">
                                Enter The Vault <Lock className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                </div>

                {/* Capital Injection Actions */}
                <div className="pt-10 border-t border-zinc-900">
                    <h3 className="text-zinc-600 text-[10px] uppercase font-black tracking-[0.4em] mb-8 italic">Injection Rail Selection</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <button className="p-8 bg-zinc-950 border border-zinc-900 hover:border-emerald-500/40 rounded-[24px] text-left transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-1 h-full bg-emerald-500/0 group-hover:bg-emerald-500/50 transition-all"></div>
                            <div className="mb-6 p-4 bg-emerald-950/20 border border-emerald-900/30 rounded-2xl w-fit group-hover:bg-emerald-600 transition-all">
                                <TrendingUp className="w-6 h-6 text-emerald-500 group-hover:text-black" />
                            </div>
                            <h4 className="text-white font-black text-xs mb-2 uppercase tracking-widest">Direct Equity Shard</h4>
                            <p className="text-[10px] text-zinc-500 font-light leading-relaxed">SAFE Note or Institutional Priced Round Participation.</p>
                        </button>
                        <button className="p-8 bg-zinc-950 border border-zinc-900 hover:border-blue-500/40 rounded-[24px] text-left transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-1 h-full bg-blue-500/0 group-hover:bg-blue-500/50 transition-all"></div>
                            <div className="mb-6 p-4 bg-blue-950/20 border border-blue-900/30 rounded-2xl w-fit group-hover:bg-blue-600 transition-all">
                                <Briefcase className="w-6 h-6 text-blue-500 group-hover:text-white" />
                            </div>
                            <h4 className="text-white font-black text-xs mb-2 uppercase tracking-widest">Infrastructure Facility</h4>
                            <p className="text-[10px] text-zinc-500 font-light leading-relaxed">Venture Debt / Revolving Liquidity Shard.</p>
                        </button>
                        <button className="p-8 bg-zinc-950 border border-zinc-800 hover:border-purple-500/40 rounded-[24px] text-left transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-1 h-full bg-purple-500/0 group-hover:bg-purple-500/50 transition-all"></div>
                            <div className="mb-6 p-4 bg-purple-950/20 border border-purple-900/30 rounded-2xl w-fit group-hover:bg-purple-600 transition-all">
                                <Shield className="w-6 h-6 text-purple-500 group-hover:text-white" />
                            </div>
                            <h4 className="text-white font-black text-xs mb-2 uppercase tracking-widest">Grant Shard (iDICE)</h4>
                            <p className="text-[10px] text-zinc-500 font-light leading-relaxed">World Bank Co-Fi / National Development Matching.</p>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default InvestorRelations;
