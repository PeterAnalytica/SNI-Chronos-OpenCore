/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { 
    Home, Users, ShoppingBag, GraduationCap, 
    PiggyBank, RefreshCw, Plus, Check, Zap 
} from 'lucide-react';
import { AjoGroup, HouseholdBudget } from '../../types';

const MOCK_AJO: AjoGroup[] = [
    { id: '1', name: 'Market Women Circle', contributionAmount: 50000, cycle: 'WEEKLY', members: 12, payoutDate: '2026-03-01', myTurnDate: '2026-04-15' },
    { id: '2', name: 'Lekki Mums', contributionAmount: 200000, cycle: 'MONTHLY', members: 5, payoutDate: '2026-02-28', myTurnDate: '2026-02-28' },
];

const MOCK_BUDGET: HouseholdBudget[] = [
    { category: 'FOOD', allocated: 150000, spent: 85000, autoRefill: true },
    { category: 'SCHOOL_FEES', allocated: 800000, spent: 400000, autoRefill: false },
    { category: 'POWER', allocated: 50000, spent: 45000, autoRefill: true },
];

const DominionModule: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header - Warm, Community Feel */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Home className="w-5 h-5 text-orange-400" />
                        Dominion Home
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">FAMILY FINANCE • DIGITAL AJO • BILLS</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-xs font-bold font-mono transition-all">
                    <Plus className="w-4 h-4" /> New Budget
                </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* Ajo / Esusu Circles */}
                <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <Users className="w-4 h-4 text-orange-400" /> My Savings Circles (Ajo)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {MOCK_AJO.map((ajo) => (
                        <div key={ajo.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 opacity-10">
                                <PiggyBank className="w-16 h-16 text-orange-400" />
                            </div>
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-lg font-bold text-white">{ajo.name}</h4>
                                    <span className="bg-orange-900/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded text-[10px] font-bold">
                                        {ajo.cycle}
                                    </span>
                                </div>
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Contribution</p>
                                        <p className="text-2xl font-bold text-white">₦{ajo.contributionAmount.toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Payout Date</p>
                                        <p className="text-sm font-bold text-emerald-400">{ajo.myTurnDate}</p>
                                    </div>
                                </div>
                                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                                    <div className="bg-orange-500 h-full w-[60%]"></div>
                                </div>
                                <p className="text-[10px] text-zinc-500 mt-2 flex items-center gap-1">
                                    <RefreshCw className="w-3 h-3 animate-spin-slow" /> Cycle in progress
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Household Budget Buckets */}
                <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-blue-400" /> Household Vaults
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {MOCK_BUDGET.map((b, i) => (
                        <div key={i} className="bg-zinc-900/40 border border-zinc-800 p-4 rounded-xl">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-2">
                                    {b.category === 'FOOD' && <ShoppingBag className="w-4 h-4 text-pink-400" />}
                                    {b.category === 'SCHOOL_FEES' && <GraduationCap className="w-4 h-4 text-yellow-400" />}
                                    {b.category === 'POWER' && <Zap className="w-4 h-4 text-blue-400" />}
                                    <span className="text-xs font-bold text-zinc-300">{b.category.replace('_', ' ')}</span>
                                </div>
                                {b.autoRefill && <span className="text-[9px] text-emerald-500 font-mono">AUTO-REFILL</span>}
                            </div>
                            
                            <div className="mb-2">
                                <span className="text-lg font-bold text-white">₦{b.spent.toLocaleString()}</span>
                                <span className="text-xs text-zinc-500"> / ₦{b.allocated.toLocaleString()}</span>
                            </div>
                            
                            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full ${b.spent/b.allocated > 0.9 ? 'bg-red-500' : 'bg-blue-500'}`} 
                                    style={{ width: `${(b.spent/b.allocated)*100}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DominionModule;