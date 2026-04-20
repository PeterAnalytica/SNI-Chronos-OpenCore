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
import { Server, Cpu, HardDrive, Activity, ShieldCheck, Lock, Globe, AlertTriangle, RefreshCw, Zap, Network, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const ASVHardwareCommand: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
    const [cpuLoad, setCpuLoad] = useState(42);
    const [temp, setTemp] = useState(38);
    const [quantumStatus, setQuantumStatus] = useState('SECURE');
    
    const simulateBreach = () => {
        triggerAlert("CRITICAL ALERT: Unauthorized extraction attempt detected from IP 185.24.x.x (Frankfurt). NDPR Geofence triggered. ASV-01 Node has entered Lockdown Mode. Please verify integrity proofs immediately.");
    };

    const runDiagnostic = () => {
        triggerAlert("SYSTEM DIAGNOSTIC: DELL R740 Workhorse (Ikeja Node) is operating at 98.4% efficiency. Quantum Lattice encryption is stable. RAID-10 array parity check completed. No anomalies detected in SME_LEDGER_09.");
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCpuLoad(prev => Math.min(100, Math.max(0, prev + (Math.random() * 10 - 5))));
            setTemp(prev => Math.min(80, Math.max(20, prev + (Math.random() * 2 - 1))));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-700 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                        <Server className="w-6 h-6 text-zinc-300" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-white uppercase tracking-tighter italic">ASV Bare-Metal Orchestrator</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-widest">Ikeja Data Centre // Dell R740 Workhorse</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={runDiagnostic}
                        className="px-4 py-2 bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                        <Activity className="w-4 h-4" /> Run Diagnostic
                    </button>
                    <button 
                        onClick={simulateBreach}
                        className="px-4 py-2 bg-red-950/30 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-black rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                        <AlertTriangle className="w-4 h-4" /> Simulate Breach
                    </button>
                    <div className="px-4 py-2 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Node Active</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
                {/* Telemetry Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden">
                        <Cpu className="w-6 h-6 text-cyan-500 mb-4" />
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">CPU Load</p>
                        <p className="text-3xl font-black text-white font-mono">{cpuLoad.toFixed(1)}%</p>
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-zinc-800">
                            <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: `${cpuLoad}%` }} />
                        </div>
                    </div>
                    <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden">
                        <Activity className="w-6 h-6 text-orange-500 mb-4" />
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Core Temp</p>
                        <p className="text-3xl font-black text-white font-mono">{temp.toFixed(1)}°C</p>
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-zinc-800">
                            <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${(temp/80)*100}%` }} />
                        </div>
                    </div>
                    <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden">
                        <HardDrive className="w-6 h-6 text-emerald-500 mb-4" />
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Storage Array</p>
                        <p className="text-3xl font-black text-white font-mono">14.2 TB</p>
                        <p className="text-[10px] text-emerald-500 font-bold mt-1">RAID-10 SECURE</p>
                    </div>
                    <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden">
                        <Lock className="w-6 h-6 text-purple-500 mb-4" />
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Quantum State</p>
                        <p className="text-2xl font-black text-white font-mono mt-1">{quantumStatus}</p>
                        <p className="text-[10px] text-purple-400 font-bold mt-1">AES-256 + LATTICE</p>
                    </div>
                </div>

                {/* Geofencing & Network */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="glass-card p-8 border border-zinc-800 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Globe className="w-48 h-48 text-emerald-500" /></div>
                        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            Data Residency Geofence
                        </h3>
                        <div className="space-y-6 relative z-10">
                            <div className="flex items-center justify-between p-4 bg-black/50 border border-zinc-800 rounded-xl">
                                <div>
                                    <p className="text-xs font-bold text-white uppercase">Primary Node (ASV-01)</p>
                                    <p className="text-[10px] text-zinc-500 font-mono mt-1">Location: Ikeja, Lagos, NG</p>
                                </div>
                                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-black rounded-full border border-emerald-500/30">ACTIVE</span>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-black/50 border border-zinc-800 rounded-xl">
                                <div>
                                    <p className="text-xs font-bold text-white uppercase">Failover Node (ASV-02)</p>
                                    <p className="text-[10px] text-zinc-500 font-mono mt-1">Location: Abuja, FCT, NG</p>
                                </div>
                                <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-black rounded-full border border-zinc-700">STANDBY</span>
                            </div>
                            <div className="p-4 bg-red-950/20 border border-red-900/30 rounded-xl flex items-start gap-3">
                                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                                <div>
                                    <p className="text-[10px] text-red-400 font-black uppercase tracking-widest">Extraction Attempt Blocked</p>
                                    <p className="text-[10px] text-zinc-400 font-mono mt-1">IP: 185.24.x.x (Frankfurt) attempted to query SME_LEDGER_09. Blocked by NDPR Geofence.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-8 border border-zinc-800 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Network className="w-48 h-48 text-cyan-500" /></div>
                        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Database className="w-5 h-5 text-cyan-500" />
                            Edge Synchronization
                        </h3>
                        <div className="space-y-4 relative z-10">
                            {[
                                { name: "Ogun State Tax Node", latency: "12ms", status: "SYNCED" },
                                { name: "Kano Agric Shard", latency: "45ms", status: "SYNCING" },
                                { name: "Port Harcourt Trade Edge", latency: "18ms", status: "SYNCED" }
                            ].map((edge, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/40 border border-zinc-800 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${edge.status === 'SYNCED' ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'}`} />
                                        <span className="text-xs font-bold text-white uppercase">{edge.name}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] text-zinc-500 font-mono">{edge.latency}</span>
                                        <span className={`text-[9px] font-black uppercase tracking-widest ${edge.status === 'SYNCED' ? 'text-emerald-500' : 'text-yellow-500'}`}>{edge.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2">
                            <RefreshCw className="w-4 h-4" /> Force Global Sync
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ASVHardwareCommand;