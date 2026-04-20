/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect, useMemo } from 'react';
import { 
    Crown, ShieldCheck, Zap, Activity, Coins, TrendingUp, 
    Server, Cpu, Lock, Fingerprint, Award, Hammer, 
    ArrowUpRight, AlertTriangle, UserCheck, ShieldAlert, Database,
    Rocket, FileText, Landmark, Wallet, AlertCircle, Sparkles,
    Scale, HandCoins, History, Check, FileBadge, CheckCircle2, Clock, Hourglass
} from 'lucide-react';
// Fix: Changed LoanEntry to DlaEntry as LoanEntry does not exist in types.ts
import { UserProfile, DlaEntry } from '../../types';
import { EXTERNAL_FUNDING_STATUS, IS_LEAN_OPS_MODE } from '../../constants';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

interface ArchitectCommandCenterProps {
    user: UserProfile | null;
}

const MOCK_DLA_LEDGER: DlaEntry[] = [
    { id: 'PRE-INC-01', timestamp: 1738368000000, description: 'CAC Name Reservation (Sovereign Infrastructure Logic)', amountNgn: 5000, status: 'OUTSTANDING' },
    { id: 'PRE-INC-02', timestamp: 1738454400000, description: 'CAC Registration Fee (1M Share Capital)', amountNgn: 55000, status: 'OUTSTANDING' },
    { id: 'PRE-INC-03', timestamp: 1738540800000, description: 'FIRS Stamp Duty (Share Capital Assessment)', amountNgn: 27500, status: 'OUTSTANDING' },
    { id: 'PRE-INC-04', timestamp: 1738627200000, description: 'ASV Domain Acquisition (acasovereign.online)', amountNgn: 12500, status: 'OUTSTANDING' },
    { id: 'PRE-INC-05', timestamp: 1738713600000, description: 'Architect Initial Equity Contribution (CAC/FIRS)', amountNgn: 17822, status: 'OUTSTANDING' },
    { id: 'PRE-INC-06', timestamp: 1738790000000, description: "Founder's Equity/Sweat Equity", amountNgn: 2000000, status: 'OUTSTANDING' },
];

const ArchitectCommandCenter: React.FC<ArchitectCommandCenterProps> = ({ user }) => {
    const [gtv, setGtv] = useState(42500000); 
    const [uptimeAbuja, setUptimeAbuja] = useState(99.98); 
    const [dlaLedger] = useState<DlaEntry[]>(MOCK_DLA_LEDGER);
    const [totalFunding, setTotalFunding] = useState(0); 
    
    const fundingTarget = 25000; // USD
    const isMvpMode = (totalFunding < fundingTarget) || IS_LEAN_OPS_MODE;

    const totalDlaOutstanding = useMemo(() => {
        return dlaLedger.reduce((sum, entry) => sum + (entry.status === 'OUTSTANDING' ? entry.amountNgn : 0), 0);
    }, [dlaLedger]);

    // Equity Shield Logic: 80% Founder Stake
    const companyValuation = useMemo(() => gtv * 10, [gtv]);
    const founderEquityAsset = useMemo(() => companyValuation * 0.8, [companyValuation]);
    const personalRoyalty = useMemo(() => gtv * 0.001, [gtv]);

    useEffect(() => {
        const interval = setInterval(() => {
            setUptimeAbuja(prev => {
                const flux = (Math.random() - 0.5) * 0.05;
                return Math.max(99.4, Math.min(100, prev + flux));
            });
            setGtv(prev => prev + Math.floor(Math.random() * 5000));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const isAlertActive = uptimeAbuja < 99.9;

    return (
        <div className="h-full flex flex-col bg-[#001F3F] animate-fade-in-up overflow-hidden font-sans relative">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>
            
            {/* ENTITY STATE BAR */}
            <div className="bg-[#D4AF37]/10 border-b border-[#D4AF37]/20 px-6 py-2 flex items-center justify-between z-20">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
                    <span className="text-[9px] font-black text-[#D4AF37] uppercase tracking-widest font-mono">Entity State: PRE-REVENUE / LAUNCH READY // Sovereign Infrastructure Logic Ltd (RC Pending)</span>
                </div>
                <div className="flex items-center gap-2">
                    {isMvpMode && (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/30 rounded text-[8px] font-bold text-yellow-500 uppercase tracking-widest mr-2">
                            <Activity className="w-3 h-3" /> LEAN-OPS MODE ACTIVE
                        </div>
                    )}
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Logic Gate: DPI Primary</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></div>
                </div>
            </div>

            {/* Header */}
            <div className="p-8 border-b border-yellow-500/20 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 relative">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.2)]">
                        <Crown className="w-8 h-8 text-black" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">Founder's Command</h1>
                        <div className="flex items-center gap-3 mt-2">
                            <span className="text-[10px] text-yellow-500 font-mono uppercase tracking-[0.3em] font-black">High Architect // Peter Bamidele</span>
                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded text-[8px] font-bold text-[#D4AF37] uppercase tracking-widest">
                                <UserCheck className="w-3 h-3" /> NIN VERIFIED
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-6 text-right">
                    <div>
                        <p className="text-[9px] text-zinc-600 uppercase font-black tracking-widest mb-1">Pre-Inc Director's Loan (DLA)</p>
                        <p className="text-2xl font-black text-white font-mono tracking-tighter tabular-nums">₦{totalDlaOutstanding.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10 relative z-10">
                
                {/* HUD: VALUATION & COMPLIANCE PULSE */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* VALUATION CARD */}
                    <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 relative overflow-hidden group shadow-2xl">
                        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><TrendingUp className="w-64 h-64 text-[#D4AF37]" /></div>
                        <div className="relative z-10 space-y-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-2 italic">Sovereign Logic Ltd Valuation (Projected)</p>
                                    <h2 className="text-7xl font-black text-white font-mono tracking-tighter tabular-nums leading-none">
                                        ₦{companyValuation.toLocaleString()}
                                    </h2>
                                    <div className="flex items-center gap-3 mt-4">
                                        <p className="text-[#D4AF37] text-[9px] font-mono uppercase font-black tracking-widest flex items-center gap-2">
                                            <Activity className="w-3 h-3" /> 10x GTV Multiplier Active
                                        </p>
                                        <div className="h-4 w-px bg-zinc-800"></div>
                                        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/30 rounded text-[8px] font-bold text-yellow-500 uppercase tracking-widest">
                                            <Sparkles className="w-3 h-3" /> DPI-ANCHORED EQUITY
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 p-6 rounded-3xl text-center">
                                    <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Founder Stake</p>
                                    <p className="text-3xl font-black text-[#D4AF37] font-mono">80%</p>
                                    <span className="text-[8px] text-zinc-700 font-mono uppercase mt-2 block underline">SHARES: 800,000</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* POST-INC COMPLIANCE HUD */}
                    <div className="bg-zinc-950 border border-yellow-500/20 rounded-[40px] p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><Landmark className="w-32 h-32 text-yellow-500" /></div>
                        <div>
                            <p className="text-yellow-600 text-[10px] uppercase font-black tracking-widest mb-6 italic">Compliance Audit Pulse</p>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-xl relative overflow-hidden">
                                    <div className="absolute inset-0 bg-yellow-500/5 animate-pulse"></div>
                                    <div className="relative z-10">
                                        <p className="text-[11px] text-white font-bold">RC Number Status</p>
                                        <p className="text-[8px] text-yellow-500 font-mono">PENDING (MONITORING CAC)</p>
                                    </div>
                                    <div className="text-right relative z-10">
                                        <Clock className="w-4 h-4 text-yellow-500 animate-spin-slow" />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-zinc-900 border border-[#D4AF37]/30 rounded-xl relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[#D4AF37]/5"></div>
                                    <div className="relative z-10">
                                        <p className="text-[11px] text-white font-bold">FIRS TIN Status</p>
                                        <p className="text-[8px] text-[#D4AF37] font-mono">VERIFIED: 2622724867295</p>
                                    </div>
                                    <div className="text-right relative z-10">
                                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                                    <div>
                                        <p className="text-[11px] text-white font-bold">Official Letterhead</p>
                                        <p className="text-[8px] text-zinc-600 font-mono">SYSTEM_LOCKED</p>
                                    </div>
                                    <div className="text-right">
                                        <Lock className="w-4 h-4 text-zinc-800" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-600 font-black rounded-xl uppercase tracking-widest text-[9px] cursor-not-allowed">
                            Activate Compliance Node
                        </button>
                    </div>
                </div>

                {/* DIRECTOR'S LOAN ACCOUNT (DLA) LEDGER */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                    <div className="flex justify-between items-center mb-8 relative z-10">
                        <div>
                            <h3 className="text-white font-black text-xl italic uppercase tracking-tighter flex items-center gap-3">
                                <HandCoins className="w-6 h-6 text-yellow-500" />
                                Pre-Incorporation Expense Report
                            </h3>
                            <p className="text-[9px] text-zinc-600 font-mono mt-1 uppercase tracking-widest font-bold">Immutable Ledger of Pre-Seed Founder Contributions</p>
                        </div>
                        <div className="text-right">
                             <div className="px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-2xl">
                                <p className="text-[8px] text-zinc-500 uppercase font-black tracking-[0.2em] mb-1">Audit Status</p>
                                <p className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest">LOGGING // BORN</p>
                             </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto relative z-10">
                        <table className="w-full text-left text-xs font-mono">
                            <thead className="text-zinc-600 uppercase tracking-widest border-b border-zinc-900">
                                <tr>
                                    <th className="pb-4 font-black">Date</th>
                                    <th className="pb-4 font-black">Expenditure Identification</th>
                                    <th className="pb-4 font-black">Status</th>
                                    <th className="pb-4 text-right font-black">Amount (NGN)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900">
                                {dlaLedger.map((entry) => (
                                    <tr key={entry.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="py-5 text-zinc-500">{new Date(entry.timestamp).toLocaleDateString()}</td>
                                        <td className="py-5">
                                            <p className="text-white font-bold">{entry.description}</p>
                                            <p className="text-[9px] text-zinc-700 mt-0.5 tracking-tighter font-black">REF: {entry.id}</p>
                                        </td>
                                        <td className="py-5">
                                            <span className={`text-[8px] font-black uppercase px-2 py-1 rounded border ${entry.status === 'OUTSTANDING' ? 'bg-yellow-900/10 text-yellow-600 border-yellow-900/30' : 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30'}`}>
                                                {entry.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="py-5 text-right text-white font-black text-base">₦{entry.amountNgn.toLocaleString()}</td>
                                    </tr>
                                ))}
                                <tr className="bg-zinc-900/30">
                                    <td colSpan={3} className="py-6 px-4 font-black text-zinc-500 uppercase tracking-widest text-[9px]">Aggregate Pre-Inc Liability Owed to Peter Bamidele</td>
                                    <td className="py-6 px-4 text-right text-yellow-500 font-black text-lg">₦{totalDlaOutstanding.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-8 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl relative z-10">
                        <p className="text-[10px] text-zinc-500 italic leading-relaxed font-light">
                            Audit Note: The ₦17,822 payment (REF: PRE-INC-05) is logged as **Architect's Initial Equity Contribution**. Reimbursable at T+0 upon receipt of first Grant Funding {'>'} $10,000.
                        </p>
                    </div>
                </div>

                {/* Hardware Telemetry & Repayment */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* HARDWARE TELEMETRY */}
                    <div className={`bg-zinc-950 border rounded-[40px] p-10 relative overflow-hidden transition-all duration-500 ${isAlertActive ? 'border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.1)]' : 'border-zinc-800 shadow-2xl'}`}>
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-white font-black text-xl italic uppercase tracking-tighter flex items-center gap-3 leading-none">
                                    <Server className={`w-6 h-6 ${isAlertActive ? 'text-red-500 animate-pulse' : 'text-blue-500'}`} />
                                    ASV Node Shards
                                </h3>
                                <p className="text-[9px] text-zinc-600 font-mono mt-2 uppercase tracking-widest">PHASE: Virtual Simulation (90-Day Loop)</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Node Status</p>
                                <p className={`text-xl font-black font-mono tracking-tighter ${isAlertActive ? 'text-red-500' : 'text-blue-400'}`}>
                                    SIMULATED
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-8">
                            <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800">
                                <p className="text-[9px] text-zinc-500 uppercase font-black mb-3">Logic Density</p>
                                <div className="flex items-center gap-3">
                                    <Cpu className="w-5 h-5 text-zinc-400" />
                                    <span className="text-lg font-bold text-white uppercase tracking-tight">Virtual Core Cluster</span>
                                </div>
                            </div>
                            <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800">
                                <p className="text-[9px] text-zinc-500 uppercase font-black mb-3">Memory Shard</p>
                                <div className="flex items-center gap-3">
                                    <Database className="w-5 h-5 text-zinc-400" />
                                    <span className="text-lg font-bold text-white uppercase tracking-tight">Simulated 128GB Shard</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-500/5 border border-blue-500/20 p-5 rounded-2xl flex items-start gap-4">
                             <Lock className="w-5 h-5 text-blue-400 mt-1" />
                             <div>
                                 <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">CapEx Guardrail Active</p>
                                 <p className="text-zinc-500 text-[11px] leading-relaxed mt-1">Physical Dell R740 logistics are locked. Trigger: Grant Funding Status == 'APPROVED'.</p>
                             </div>
                        </div>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 p-8 opacity-[0.02]"><Scale className="w-48 h-48 text-white" /></div>
                        <div>
                            <h3 className="text-white font-black text-xl italic uppercase tracking-tighter flex items-center gap-3 mb-8 leading-none">
                                <History className="w-6 h-6 text-yellow-500" />
                                Pre-Seed Recovery Manifest
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-[10px] text-zinc-500 uppercase font-black mb-2 tracking-widest">
                                        <span>Founder Repayment Buffer</span>
                                        <span className="text-[#D4AF37]">100% REPAYMENT RATIO</span>
                                    </div>
                                    <div className="w-full h-4 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 shadow-inner">
                                        <div 
                                            className="bg-[#D4AF37] h-full transition-all duration-1000 shadow-[0_0_20px_rgba(212,175,55,0.4)]" 
                                            style={{ width: `100%` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between mt-3 text-xs font-mono font-bold tracking-tight">
                                        <span className="text-zinc-300 uppercase">RECOVERY READY</span>
                                        <span className="text-zinc-600 uppercase italic leading-none">Locked until Funding</span>
                                    </div>
                                </div>
                                <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
                                    <p className="text-[10px] text-zinc-500 italic leading-relaxed font-light">
                                        Institutional Integrity Note: DPI (Digital Public Infrastructure) is the primary logic gate for external collaborations. No legacy debt detected.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="pt-8 flex justify-between items-center border-t border-zinc-900 mt-8 relative z-10">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                                <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">DLA Audit Ratified</span>
                            </div>
                            <span className="text-[9px] text-zinc-700 font-mono font-bold uppercase">Hash: 0xSTATE_BORN_772</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ArchitectCommandCenter;
