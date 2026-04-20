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
    Flag, Shield, Lock, Zap, Server, Globe, 
    ArrowRight, Activity, Terminal, ShieldCheck, 
    Database, Network, Scale, AlertTriangle, RefreshCw,
    Cpu, HardDrive, Compass, Landmark
} from 'lucide-react';
import { JurisdictionalFirewall, USMarketEntry } from '../../types';

const MOCK_FIREWALL: JurisdictionalFirewall = {
    status: 'ACTIVE',
    logicTunnelId: 'TUNNEL-US-NG-001',
    crossBorderControl: false,
    cloudActNeutralizer: true
};

const MOCK_US_ENTRY: USMarketEntry = {
    fortressLocation: 'TEXAS_INDEPENDENT_GRID',
    regulatoryBuffer: 'Texas Privacy Act v4.0',
    investorPortalStatus: 'LIVE',
    federalCanaryStatus: 'NOMINAL'
};

const USSovereignGateway: React.FC = () => {
    const [isPinging, setIsPinging] = useState(false);
    const [canaryLogs, setCanaryLogs] = useState<string[]>([]);

    useEffect(() => {
        const logInterval = setInterval(() => {
            const actions = ['TRAFFIC_FILTERED', 'METADATA_ONLY', 'CLOUD_ACT_SHIELD_UP', 'TX_NODE_SYNC'];
            const newLog = `[${new Date().toLocaleTimeString()}] ${actions[Math.floor(Math.random() * actions.length)]}: Parity Verified // 0ms Reach-through`;
            setCanaryLogs(prev => [newLog, ...prev].slice(0, 5));
        }, 4000);
        return () => clearInterval(logInterval);
    }, []);

    return (
        <div className="h-full flex flex-col bg-black text-zinc-100 overflow-hidden font-sans relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.03)_0%,transparent_80%)] pointer-events-none"></div>

            {/* Header */}
            <div className="p-8 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-20 shrink-0">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/30 text-blue-500 shadow-2xl">
                        <Flag className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">US Sovereign Gateway</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.5em]">Independent Node: Austin, Texas // v1.0</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="px-6 py-2 bg-blue-950/30 border border-blue-500/30 rounded-2xl flex items-center gap-3">
                         <ShieldCheck className="w-4 h-4 text-blue-400" />
                         <span className="text-[10px] text-blue-400 font-mono font-black uppercase tracking-widest italic leading-none">Jurisdictional Firewall: LOCKED</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-12 space-y-12 bg-black/50">
                
                {/* FIREWALL HUD */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-[48px] p-12 relative overflow-hidden shadow-2xl group">
                         <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity"><Lock className="w-64 h-64 text-blue-500" /></div>
                         <h3 className="text-blue-400 font-black text-[11px] uppercase tracking-[0.5em] mb-12 italic flex items-center gap-3">
                            <Shield className="w-4 h-4" /> I. Jurisdictional Firewall Protocol
                         </h3>
                         
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                            <div className="space-y-8">
                                <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl group-hover:border-blue-500/30 transition-all">
                                    <h4 className="text-white font-bold text-lg uppercase tracking-tight mb-2">Stateless Proxy Rail</h4>
                                    <p className="text-zinc-500 text-sm font-light leading-relaxed">
                                        The US Gateway does not hold keys to non-US vaults. All cross-border logic is sharded via metadata-only tunnels.
                                    </p>
                                </div>
                                <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl group-hover:border-emerald-500/30 transition-all">
                                    <h4 className="text-white font-bold text-lg uppercase tracking-tight mb-2">CLOUD Act Neutralizer</h4>
                                    <p className="text-zinc-500 text-sm font-light leading-relaxed">
                                        Legally decoupling Aeternas LLC (US) from SIL Ltd (Global). Federal subpoenas in the US have 0.0% parity reach into African Shards.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-black/60 border border-zinc-800 p-8 rounded-[40px] flex flex-col justify-between shadow-inner">
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center text-[10px] font-black uppercase text-zinc-500">
                                        <span>Firewall Integrity</span>
                                        <span className="text-emerald-500">100% SECURE</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                        <div className="bg-emerald-600 h-full w-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                                    </div>
                                    <div className="pt-4 border-t border-zinc-900 space-y-4">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-600">Tunnel ID</span>
                                            <span className="text-blue-400 font-mono">TUN-US-TX-92</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-600">Encryption</span>
                                            <span className="text-white font-mono">Lattice-GCM</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full mt-10 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest shadow-xl transition-all">
                                    Audit Tunnel Logs
                                </button>
                            </div>
                         </div>
                    </div>

                    {/* TEXAS FORTRESS STATUS */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                         <div className="absolute top-0 right-0 p-8 opacity-5"><Zap className="w-48 h-48 text-yellow-500" /></div>
                         <div>
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.5em] mb-12 italic">II. Texas Independent Grid</h3>
                            <div className="space-y-8">
                                <div className="text-center">
                                    <p className="text-[11px] font-black text-yellow-500 uppercase tracking-[0.2em] mb-4">Power Sovereignty</p>
                                    <div className="text-6xl font-black text-white font-mono tracking-tighter italic">ERCOT</div>
                                    <p className="text-zinc-500 text-[9px] font-mono mt-2 uppercase tracking-widest leading-none">Off-Grid Backup: ARMED</p>
                                </div>
                                <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl">
                                     <div className="flex items-center gap-4 mb-4">
                                        <Cpu className="w-5 h-5 text-blue-500" />
                                        <span className="text-xs font-bold text-white uppercase">US Primary Node</span>
                                     </div>
                                     <div className="space-y-2">
                                         <div className="flex justify-between text-[10px]">
                                             <span className="text-zinc-500">Status</span>
                                             <span className="text-emerald-500 font-bold uppercase">Optimized</span>
                                         </div>
                                         <div className="flex justify-between text-[10px]">
                                             <span className="text-zinc-500">Node ID</span>
                                             <span className="text-zinc-300 font-mono uppercase italic">AUSTIN-CORE-1</span>
                                         </div>
                                     </div>
                                </div>
                            </div>
                         </div>
                         <div className="mt-12 pt-8 border-t border-zinc-900">
                             <div className="flex items-center gap-3">
                                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                 <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest">Canary Protocol: NOMINAL</span>
                             </div>
                         </div>
                    </div>
                </div>

                {/* INVESTOR INTEGRITY PORTAL (B2B) */}
                <div className="bg-zinc-950 border border-blue-500/20 rounded-[56px] p-16 relative overflow-hidden shadow-2xl group">
                     <div className="absolute top-0 right-0 p-12 opacity-5"><Landmark className="w-80 h-80 text-blue-500" /></div>
                     <div className="flex flex-col lg:flex-row justify-between items-center gap-16 relative z-10">
                        <div className="flex-1 space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-full">
                                <Scale className="w-4 h-4 text-blue-400" />
                                <span className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em]">Institutional Transparency Rail</span>
                            </div>
                            <h3 className="text-7xl font-black text-white italic uppercase tracking-tighter leading-[0.85]">
                                Investor <br/> <span className="text-blue-500">Integrity Portal</span>
                            </h3>
                            <p className="text-zinc-400 text-xl font-light leading-relaxed max-w-2xl">
                                US Capital moving into the AfCFTA corridor requires absolute forensic clarity. Aeternas provides **Verified Integrity Shards** to US VCs, ensuring their capital reaches intended MSME nodes with zero leakage.
                            </p>
                            <div className="flex gap-4 pt-6">
                                <button className="px-10 py-5 bg-white text-black font-black text-sm rounded-2xl uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
                                    Request US LP Access
                                </button>
                                <button className="px-10 py-5 border border-zinc-800 text-zinc-500 font-black text-sm rounded-2xl uppercase tracking-widest hover:text-white transition-all">
                                    View AfCFTA Yields
                                </button>
                            </div>
                        </div>
                        <div className="w-full lg:w-[450px] bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 shadow-inner flex flex-col h-[400px]">
                            <div className="flex justify-between items-center mb-10">
                                <h4 className="text-zinc-500 font-black text-[10px] uppercase tracking-widest">Chronos Request Canary</h4>
                                <Activity className="w-4 h-4 text-blue-500 animate-pulse" />
                            </div>
                            <div className="flex-1 space-y-6 font-mono text-[11px] overflow-hidden">
                                {canaryLogs.map((log, i) => (
                                    <div key={i} className={`flex gap-4 ${i === 0 ? 'text-blue-400' : 'text-zinc-600'}`}>
                                        <span className="shrink-0 text-zinc-800">[{i}]</span>
                                        <p>{log}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-zinc-800">
                                <p className="text-[9px] text-zinc-500 uppercase italic font-light leading-relaxed">
                                    "Immutable log of every federal data request. Transparency mandated by the Global Sovereign Board."
                                </p>
                            </div>
                        </div>
                     </div>
                </div>

                {/* STRATEGIC FOOTER */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-blue-500" /> US_GATEWAY_v1.0 CERTIFIED // AUSTIN_NODE_TX
                    </div>
                    <p className="text-[9px] text-zinc-700 font-mono uppercase tracking-[0.4em]">Logic Purity via ERCOT Autonomy</p>
                </div>

            </div>
        </div>
    );
};

export default USSovereignGateway;
