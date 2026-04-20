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
    Gamepad2, Zap, Trophy, Rocket, Briefcase, 
    Bitcoin, TrendingUp, Target, Smartphone, Globe 
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, BarChart, Bar } from 'recharts';

const MOCK_GIG_DATA = [
    { day: 'Mon', fiverr: 45, upwork: 120, crypto: 10 },
    { day: 'Tue', fiverr: 80, upwork: 0, crypto: 45 },
    { day: 'Wed', fiverr: 30, upwork: 200, crypto: -20 },
    { day: 'Thu', fiverr: 100, upwork: 150, crypto: 80 },
    { day: 'Fri', fiverr: 150, upwork: 100, crypto: 120 },
    { day: 'Sat', fiverr: 200, upwork: 0, crypto: 50 },
    { day: 'Sun', fiverr: 50, upwork: 50, crypto: 30 },
];

const VanguardModule: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header - Cyberpunk Style for Youth Appeal */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 flex items-center gap-2">
                        <Rocket className="w-5 h-5 text-purple-500" />
                        VANGUARD
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">GIG_OS • CREATOR ECONOMY • WEB3</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="px-3 py-1 bg-purple-900/20 border border-purple-500/30 rounded-full flex items-center gap-2">
                        <Trophy className="w-3 h-3 text-purple-400" />
                        <span className="text-xs font-bold text-purple-400">LEVEL 4 CREATOR</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* Hero: The Hustle Hub */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Income Stack */}
                    <div className="col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-20">
                            <Gamepad2 className="w-24 h-24 text-purple-500" />
                        </div>
                        <div className="relative z-10 mb-6 flex justify-between items-end">
                            <div>
                                <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">Weekly Hustle Stack</h3>
                                <div className="text-4xl font-bold text-white font-mono">$1,450.00</div>
                            </div>
                            <div className="flex gap-2 text-xs">
                                <span className="flex items-center gap-1 text-emerald-400"><Briefcase className="w-3 h-3"/> +$850 Gig</span>
                                <span className="flex items-center gap-1 text-purple-400"><Bitcoin className="w-3 h-3"/> +$600 Web3</span>
                            </div>
                        </div>
                        
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={MOCK_GIG_DATA}>
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }}
                                        itemStyle={{ fontSize: '12px' }}
                                    />
                                    <XAxis dataKey="day" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} />
                                    <Line type="monotone" dataKey="upwork" stroke="#10b981" strokeWidth={3} dot={false} />
                                    <Line type="monotone" dataKey="fiverr" stroke="#3b82f6" strokeWidth={3} dot={false} />
                                    <Line type="monotone" dataKey="crypto" stroke="#a855f7" strokeWidth={3} dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Goals / Gamification */}
                    <div className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl p-6 flex flex-col justify-between">
                         <div>
                             <h3 className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                                 <Target className="w-4 h-4" /> Goal: MacBook Pro
                             </h3>
                             <div className="mb-2 flex justify-between text-white font-bold text-sm">
                                 <span>$1,200 Saved</span>
                                 <span>$2,000 Goal</span>
                             </div>
                             <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden mb-6">
                                 <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full w-[60%]"></div>
                             </div>
                         </div>

                         <div className="space-y-3">
                             <p className="text-xs text-zinc-400 font-bold uppercase">Daily Quests</p>
                             <div className="bg-zinc-900/80 p-3 rounded border border-zinc-800 flex items-center gap-3 cursor-pointer hover:border-purple-500/50 transition-colors">
                                 <div className="p-1.5 bg-yellow-500/10 rounded text-yellow-500"><Zap className="w-4 h-4"/></div>
                                 <div className="flex-1">
                                     <p className="text-xs text-white font-bold">Log Upwork Invoice</p>
                                     <p className="text-[10px] text-zinc-500">+50 XP</p>
                                 </div>
                             </div>
                             <div className="bg-zinc-900/80 p-3 rounded border border-zinc-800 flex items-center gap-3 cursor-pointer hover:border-purple-500/50 transition-colors">
                                 <div className="p-1.5 bg-blue-500/10 rounded text-blue-500"><Globe className="w-4 h-4"/></div>
                                 <div className="flex-1">
                                     <p className="text-xs text-white font-bold">Complete Web3 Lesson</p>
                                     <p className="text-[10px] text-zinc-500">+100 XP • "DeFi Basics"</p>
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>

                {/* The Tools Grid */}
                <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-pink-500" /> Creator Toolkit
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-zinc-900/40 border border-zinc-800 hover:border-pink-500/50 p-4 rounded-xl transition-all cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-pink-900/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Briefcase className="w-5 h-5 text-pink-500" />
                        </div>
                        <h4 className="text-white text-xs font-bold">Invoice Generator</h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Create pro invoices in 5s.</p>
                    </div>

                    <div className="bg-zinc-900/40 border border-zinc-800 hover:border-purple-500/50 p-4 rounded-xl transition-all cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-purple-900/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Bitcoin className="w-5 h-5 text-purple-500" />
                        </div>
                        <h4 className="text-white text-xs font-bold">Crypto Stash</h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Auto-save USDT from gigs.</p>
                    </div>

                    <div className="bg-zinc-900/40 border border-zinc-800 hover:border-blue-500/50 p-4 rounded-xl transition-all cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-blue-900/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <TrendingUp className="w-5 h-5 text-blue-500" />
                        </div>
                        <h4 className="text-white text-xs font-bold">Expense Tracker</h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Swipe left to deduct tax.</p>
                    </div>

                    <div className="bg-zinc-900/40 border border-zinc-800 hover:border-yellow-500/50 p-4 rounded-xl transition-all cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-yellow-900/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Zap className="w-5 h-5 text-yellow-500" />
                        </div>
                        <h4 className="text-white text-xs font-bold">Gig Radar</h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Find AI jobs near you.</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default VanguardModule;
