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
import { PulseItem } from '../../types';
import { Zap, Activity, Globe, MessageSquare, Terminal, TrendingUp, AlertTriangle } from 'lucide-react';

const MOCK_PULSE: PulseItem[] = [
    { id: '1', type: 'ALPHA', timestamp: Date.now(), title: 'Arbitrage Opportunity', content: 'USDT/NGN spread widened to 1.8%. Suggested Action: Swap 50k NGN → USDT.', impact: 'HIGH', author: 'Liquidity AI' },
    { id: '2', type: 'SYSTEM', timestamp: Date.now() - 120000, title: 'Auto-Hedge Executed', content: 'Moved $12,500 to Gold (PAXG) to counter CPI data release.', impact: 'MED', author: 'Sentinel Core' },
    { id: '3', type: 'MARKET', timestamp: Date.now() - 300000, title: 'Regulatory Update', content: 'SEC approves new Stablecoin custody rules for Tier-1 Banks.', impact: 'HIGH', author: 'Global Feed' },
    { id: '4', type: 'SOCIAL', timestamp: Date.now() - 600000, title: 'Cohort Success', content: 'Node-114 (Manufacturing) recovered $240k in VAT leakages today.', impact: 'MED', author: 'Consortium' },
    { id: '5', type: 'ALPHA', timestamp: Date.now() - 900000, title: 'Yield Spike', content: 'Solana Staking APY increased to 7.8% on Jito.', impact: 'LOW', author: 'Yield AI' },
];

const PulseFeed: React.FC = () => {
    const [feed, setFeed] = useState<PulseItem[]>(MOCK_PULSE);

    // Simulate live feed updates
    useEffect(() => {
        const interval = setInterval(() => {
            const types: PulseItem['type'][] = ['ALPHA', 'SYSTEM', 'MARKET', 'SOCIAL'];
            const randomType = types[Math.floor(Math.random() * types.length)];
            const newPulse: PulseItem = {
                id: Date.now().toString(),
                type: randomType,
                timestamp: Date.now(),
                title: randomType === 'ALPHA' ? 'New Yield Detected' : 'System Check',
                content: randomType === 'ALPHA' ? 'Found 4.2% APY on Base L2 Lending.' : 'Node Latency Optimized to 12ms.',
                impact: Math.random() > 0.5 ? 'MED' : 'LOW',
                author: 'Aeternas Core'
            };
            setFeed(prev => [newPulse, ...prev].slice(0, 50));
        }, 8000); // New update every 8 seconds
        return () => clearInterval(interval);
    }, []);

    const getIcon = (type: string) => {
        switch(type) {
            case 'ALPHA': return <Zap className="w-3 h-3 text-yellow-400" />;
            case 'SYSTEM': return <Terminal className="w-3 h-3 text-emerald-400" />;
            case 'MARKET': return <TrendingUp className="w-3 h-3 text-blue-400" />;
            case 'SOCIAL': return <MessageSquare className="w-3 h-3 text-purple-400" />;
            default: return <Activity className="w-3 h-3" />;
        }
    };

    const getBorderColor = (type: string) => {
        switch(type) {
            case 'ALPHA': return 'border-yellow-500/30 bg-yellow-950/10 hover:border-yellow-500/60';
            case 'SYSTEM': return 'border-emerald-500/30 bg-emerald-950/10 hover:border-emerald-500/60';
            case 'MARKET': return 'border-blue-500/30 bg-blue-950/10 hover:border-blue-500/60';
            case 'SOCIAL': return 'border-purple-500/30 bg-purple-950/10 hover:border-purple-500/60';
            default: return 'border-zinc-800 bg-zinc-900/50';
        }
    };

    return (
        <div className="h-full flex flex-col bg-black/60 backdrop-blur-md border-l border-zinc-800 w-80 animate-fade-in-up hidden xl:flex">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/80">
                <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest">Pulse Stream</h3>
                </div>
                <span className="text-[9px] text-zinc-500 font-mono">LIVE FEED</span>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3">
                {feed.map((item) => (
                    <div key={item.id} className={`p-3 rounded-lg border transition-all cursor-pointer group ${getBorderColor(item.type)}`}>
                        <div className="flex justify-between items-start mb-1.5">
                            <div className="flex items-center gap-1.5">
                                {getIcon(item.type)}
                                <span className="text-[10px] font-bold text-zinc-300 uppercase">{item.type}</span>
                            </div>
                            <span className="text-[9px] text-zinc-600 font-mono">{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                        
                        <h4 className="text-white text-xs font-bold mb-1 group-hover:text-emerald-300 transition-colors">{item.title}</h4>
                        <p className="text-[11px] text-zinc-400 leading-snug">{item.content}</p>
                        
                        <div className="mt-2 flex justify-between items-center border-t border-white/5 pt-2">
                            <span className="text-[9px] text-zinc-500 font-mono uppercase">{item.author}</span>
                            {item.impact === 'HIGH' && (
                                <span className="flex items-center gap-1 text-[9px] text-red-400 font-bold bg-red-950/30 px-1.5 py-0.5 rounded border border-red-900/50">
                                    <AlertTriangle className="w-2 h-2" /> IMPACT
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 border-t border-zinc-800 bg-zinc-900/50">
                <button className="w-full py-2 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold rounded uppercase tracking-wider transition-all">
                    Broadcast to Hive
                </button>
            </div>
        </div>
    );
};

export default PulseFeed;
