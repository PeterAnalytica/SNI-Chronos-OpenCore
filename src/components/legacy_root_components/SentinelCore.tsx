/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect, useRef } from 'react';
import { 
    Activity, Globe, Shield, Zap, Terminal, Eye, 
    Wifi, Database, Lock, Cpu, Radio 
} from 'lucide-react';
import { SentinelPulse, SentinelSector } from '../../types';
import GridStatusDashboard from './GridStatusDashboard';

const MOCK_STREAM: SentinelPulse[] = [
    { id: '1', sector: 'SYSTEM_INTEGRITY', timestamp: Date.now(), message: 'Handshake Protocol Aeterna-Auth-v1 verified against GENESIS_SOVEREIGN_GRID.', threatLevel: 'NEUTRAL', agentAction: 'MONITORING', details: 'Latency: 12ms | Packet Loss: 0%' },
    { id: '2', sector: 'MACRO_ECONOMICS', timestamp: Date.now() - 5000, message: 'Inflationary pressure detected in Eurozone. Adjusting treasury hedge via BRICS_PAY.', threatLevel: 'ELEVATED', agentAction: 'INTERCEPTING', details: 'Targeting 12% Gold/Crypto Allocation.' },
    { id: '3', sector: 'BLOCKCHAIN_SECURITY', timestamp: Date.now() - 12000, message: 'Flash loan vector identified in Curve Pool V2. Isolating Liquidity.', threatLevel: 'CRITICAL', agentAction: 'INTERCEPTING', details: 'Smart Contract Pause Initiated.' },
    { id: '4', sector: 'LEGAL_COMPLIANCE', timestamp: Date.now() - 25000, message: 'New SEC ruling on Staking-as-Service. Updating user TOS automatically.', threatLevel: 'NEUTRAL', agentAction: 'UPGRADING', details: 'Policy v4.2 Deployment Queued.' },
];

const SentinelCore: React.FC = () => {
    const [stream, setStream] = useState<SentinelPulse[]>(MOCK_STREAM);
    const [activeSector, setActiveSector] = useState<SentinelSector | 'ALL'>('ALL');
    const [terminalLines, setTerminalLines] = useState<string[]>([
        '> INITIALIZING AETERNAS SOVEREIGN KERNEL...',
        '> LOADING PROTOCOL: Aeterna-Auth-v1...',
        '> TARGETING: GENESIS_SOVEREIGN_GRID...',
        '> ESTABLISHING UPLINK TO https://acasovereign.online...',
        '> HANDSHAKE SUCCESSFUL. TOKEN: 0x99a...f1',
        '> SYNCING WITH GLOBAL FINANCIAL GRAPH...',
        '> SENTINEL ACTIVE. OMNI-PRESENCE ESTABLISHED.'
    ]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Simulate Agentic Thinking
    useEffect(() => {
        const interval = setInterval(() => {
            const newLog = `> SCANNING SECTOR [${['DEFI', 'FOREX', 'LEGAL', 'INFRA'][Math.floor(Math.random() * 4)]}]... PATTERN MATCH: ${(Math.random() * 100).toFixed(2)}%`;
            setTerminalLines(prev => [...prev.slice(-8), newLog]);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    // ASV_WATCHER: SCUML Threshold Analysis
    useEffect(() => {
        const scumlInterval = setInterval(() => {
            const amount = Math.floor(Math.random() * 15000000) + 1000000; // 1M to 16M
            const scumlThreshold = 5000000; // 5M NGN threshold
            const isFlagged = amount > scumlThreshold;
            
            setTerminalLines(prev => [...prev.slice(-8), `> [asv_forensic_ledger] NEW_ENTRY DETECTED: ₦${amount.toLocaleString()}`]);

            setTimeout(() => {
                if (isFlagged) {
                    setTerminalLines(prev => [...prev.slice(-8), `> [SCUML_ANALYSIS] THRESHOLD EXCEEDED. FLAGGING TRANSACTION.`]);

                    const newPulse: SentinelPulse = {
                        id: Date.now().toString(),
                        sector: 'LEGAL_COMPLIANCE',
                        timestamp: Date.now(),
                        message: `SCUML Threshold Analysis: Flagged transaction of ₦${amount.toLocaleString()} from ASV_WATCHER.`,
                        threatLevel: 'CRITICAL',
                        agentAction: 'INTERCEPTING',
                        details: 'Automated freeze initiated pending CCO sign-off.'
                    };
                    setStream(prev => [newPulse, ...prev.slice(0, 9)]);
                } else {
                    setTerminalLines(prev => [...prev.slice(-8), `> [SCUML_ANALYSIS] ENTRY CLEARED. NO ANOMALIES.`]);
                }
            }, 1000);

        }, 12000); // Every 12 seconds

        return () => clearInterval(scumlInterval);
    }, []);

    const getThreatColor = (level: string) => {
        switch(level) {
            case 'CRITICAL': return 'text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
            case 'ELEVATED': return 'text-orange-500';
            case 'EXISTENTIAL': return 'text-purple-500 animate-pulse';
            default: return 'text-emerald-500';
        }
    };

    return (
        <div className="flex flex-col h-full bg-black animate-fade-in-up font-mono overflow-hidden">
            {/* Top Command Bar */}
            <div className="flex border-b border-zinc-800 bg-zinc-950/80 p-4 justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute"></div>
                        <div className="w-3 h-3 bg-emerald-500 rounded-full relative"></div>
                    </div>
                    <div>
                        <h2 className="text-white font-bold tracking-widest text-sm uppercase">Sentinel Omni-Core</h2>
                        <p className="text-[10px] text-zinc-500">AETERNAS SOVEREIGN OS • CONNECTED: GENESIS_SOVEREIGN_GRID</p>
                    </div>
                </div>
                <div className="flex gap-4 text-[10px] text-zinc-500">
                    <div className="flex items-center gap-2">
                        <Wifi className="w-3 h-3 text-emerald-500" /> UPLINK: 40 Gbps
                    </div>
                    <div className="flex items-center gap-2">
                        <Cpu className="w-3 h-3 text-emerald-500" /> AGENT LOAD: 12%
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                {/* Visualizer / Globe Area */}
                <div className="flex-1 p-6 relative flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 to-black">
                     {/* Abstract Globe Grid */}
                     <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"></div>
                     
                     {/* Grid Status Dashboard Overlay */}
                     <div className="absolute top-6 left-6 z-20">
                        <GridStatusDashboard />
                     </div>

                     {/* The Eye */}
                     <div className="relative w-64 h-64 border border-zinc-800 rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite]">
                        <div className="absolute w-[110%] h-[110%] border border-dashed border-zinc-800 rounded-full opacity-50"></div>
                        <div className="w-48 h-48 bg-emerald-500/5 rounded-full border border-emerald-500/20 backdrop-blur-sm flex items-center justify-center relative shadow-[0_0_50px_rgba(16,185,129,0.1)]">
                             <Eye className="w-12 h-12 text-emerald-500 opacity-80" />
                             {/* Scanning Beam */}
                             <div className="absolute inset-0 bg-gradient-to-t from-transparent via-emerald-500/10 to-transparent w-full h-full animate-[spin_4s_linear_infinite] rounded-full"></div>
                        </div>
                     </div>

                     <div className="absolute bottom-10 w-full max-w-lg">
                        <div className="bg-black/80 border border-zinc-800 rounded p-4 font-mono text-xs shadow-2xl">
                            <div className="flex items-center gap-2 mb-2 text-zinc-500 border-b border-zinc-900 pb-2">
                                <Terminal className="w-3 h-3" /> AETERNAS LOGIC STREAM
                            </div>
                            <div className="space-y-1 h-24 overflow-hidden flex flex-col justify-end">
                                {terminalLines.map((line, i) => (
                                    <p key={i} className="text-emerald-500/80">{line}</p>
                                ))}
                            </div>
                        </div>
                     </div>
                </div>

                {/* Agent Feed */}
                <div className="w-full md:w-96 border-l border-zinc-800 bg-zinc-950/50 flex flex-col">
                    <div className="p-4 border-b border-zinc-800">
                        <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                            <Radio className="w-3 h-3 text-emerald-500 animate-pulse" /> Live Perception Stream
                        </h3>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                        {stream.map((pulse) => (
                            <div key={pulse.id} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-lg relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                                <div className="absolute top-0 right-0 p-2 opacity-50">
                                    {pulse.sector === 'BLOCKCHAIN_SECURITY' && <Shield className="w-12 h-12 text-zinc-800" />}
                                    {pulse.sector === 'MACRO_ECONOMICS' && <Globe className="w-12 h-12 text-zinc-800" />}
                                    {pulse.sector === 'LEGAL_COMPLIANCE' && <Database className="w-12 h-12 text-zinc-800" />}
                                </div>
                                
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[9px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800 uppercase">
                                            {pulse.sector.replace('_', ' ')}
                                        </span>
                                        <span className={`text-[9px] font-bold uppercase ${getThreatColor(pulse.threatLevel)}`}>
                                            {pulse.threatLevel}
                                        </span>
                                    </div>
                                    <p className="text-sm text-zinc-200 font-bold mb-1 leading-snug">{pulse.message}</p>
                                    <p className="text-[10px] text-zinc-400 font-mono mb-3">{pulse.details}</p>
                                    
                                    <div className="flex items-center gap-2">
                                        <div className={`px-2 py-1 rounded text-[9px] font-bold flex items-center gap-1 ${pulse.agentAction === 'INTERCEPTING' ? 'bg-red-900/20 text-red-400 border border-red-900/30' : 'bg-emerald-900/20 text-emerald-400 border border-emerald-900/30'}`}>
                                            <Zap className="w-3 h-3" />
                                            {pulse.agentAction}
                                        </div>
                                        <span className="text-[9px] text-zinc-600 ml-auto">
                                            {new Date(pulse.timestamp).toLocaleTimeString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SentinelCore;
