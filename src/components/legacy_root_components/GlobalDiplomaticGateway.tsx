/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from 'react';
import { Globe, Lock, Activity, ShieldCheck, Database, Server, Key, FileText, ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';

const GlobalDiplomaticGateway: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
    const [activeTab, setActiveTab] = useState<'API' | 'FDI'>('API');
    const [generatingKey, setGeneratingKey] = useState(false);

    const requestMacroAudit = () => {
        triggerAlert("DIPLOMATIC REQUEST: The IMF has requested a 'Macro-Economic Health Audit' for the West African region. Chronos is now aggregating anonymized SME revenue shards and tax remittance data. Audit will be delivered via ZK-Proof in 4.2 seconds.");
    };

    const syncApiMesh = () => {
        triggerAlert("API MESH SYNC: Synchronizing global endpoints with Ikeja Primary Node. All 4,600,210 daily queries have been verified against the Sovereign Ledger. API Health is 100%. No unauthorized access attempts detected in the last 24 hours.");
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-900/30 rounded-xl flex items-center justify-center border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                        <Globe className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-white uppercase tracking-tighter italic">Global Diplomatic Gateway</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-widest">Macro-Data Portal // IMF & World Bank Interface</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={syncApiMesh}
                        className="px-4 py-2 bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                        <RefreshCw className="w-4 h-4" /> Sync API Mesh
                    </button>
                    <button 
                        onClick={requestMacroAudit}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                    >
                        <ShieldCheck className="w-4 h-4" /> Request Macro Audit
                    </button>
                    <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800 ml-4">
                        <button onClick={() => setActiveTab('API')} className={`px-4 py-1.5 rounded text-[10px] font-black uppercase transition-all ${activeTab === 'API' ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-500'}`}>API Mesh</button>
                        <button onClick={() => setActiveTab('FDI')} className={`px-4 py-1.5 rounded text-[10px] font-black uppercase transition-all ${activeTab === 'FDI' ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-500'}`}>FDI Portal</button>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
                {activeTab === 'API' ? (
                    <div className="space-y-8">
                        {/* Status Header */}
                        <div className="glass-card p-8 border border-indigo-500/20 bg-indigo-950/10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5"><Database className="w-48 h-48 text-indigo-500" /></div>
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2 relative z-10">
                                <ShieldCheck className="w-5 h-5 text-indigo-500" />
                                Sovereign Data Abstraction Layer
                            </h3>
                            <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-3xl relative z-10">
                                Raw SME and citizen data never leaves the ASV. This gateway provides <strong className="text-white">anonymized, aggregated macroeconomic telemetry</strong> to authorized global institutions (IMF, World Bank, UN) via Zero-Knowledge APIs.
                            </p>
                            <div className="mt-6 flex gap-4 relative z-10">
                                <div className="px-4 py-2 bg-black/50 border border-zinc-800 rounded-xl flex items-center gap-3">
                                    <Activity className="w-4 h-4 text-emerald-500" />
                                    <span className="text-[10px] text-zinc-400 font-mono uppercase">API Health: <span className="text-emerald-500 font-bold">100%</span></span>
                                </div>
                                <div className="px-4 py-2 bg-black/50 border border-zinc-800 rounded-xl flex items-center gap-3">
                                    <Lock className="w-4 h-4 text-indigo-500" />
                                    <span className="text-[10px] text-zinc-400 font-mono uppercase">Encryption: <span className="text-indigo-400 font-bold">AES-256 + ZKP</span></span>
                                </div>
                            </div>
                        </div>

                        {/* Endpoints */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {[
                                { name: "Macro-Economic Health Index", endpoint: "/api/v1/macro/health", org: "IMF", status: "ACTIVE", calls: "1.2M/day" },
                                { name: "Agricultural Yield Forecast", endpoint: "/api/v1/agric/yield", org: "World Bank", status: "ACTIVE", calls: "450K/day" },
                                { name: "Carbon Credit Registry (Aggregated)", endpoint: "/api/v1/esg/carbon", org: "UNFCCC", status: "ACTIVE", calls: "890K/day" },
                                { name: "Cross-Border Trade Volume", endpoint: "/api/v1/trade/volume", org: "AfCFTA Sec.", status: "ACTIVE", calls: "2.1M/day" }
                            ].map((api, i) => (
                                <div key={i} className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 hover:border-indigo-500/30 transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <Server className="w-5 h-5 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
                                            <h4 className="text-xs font-black text-white uppercase tracking-widest">{api.name}</h4>
                                        </div>
                                        <span className="px-2 py-1 bg-indigo-950/50 text-indigo-400 text-[8px] font-black uppercase tracking-widest rounded border border-indigo-900/50">{api.org}</span>
                                    </div>
                                    <div className="p-3 bg-black/60 rounded-lg border border-zinc-800 mb-4">
                                        <code className="text-[10px] text-emerald-400 font-mono">GET {api.endpoint}</code>
                                    </div>
                                    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                                        <span>Status: <span className="text-emerald-500 font-bold">{api.status}</span></span>
                                        <span>Volume: {api.calls}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {/* FDI Portal */}
                        <div className="glass-card p-8 border border-emerald-500/20 bg-emerald-950/10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5"><Globe className="w-48 h-48 text-emerald-500" /></div>
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2 relative z-10">
                                <FileText className="w-5 h-5 text-emerald-500" />
                                Foreign Direct Investment (FDI) Verification
                            </h3>
                            <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-3xl relative z-10">
                                Global VCs and institutional investors can request <strong className="text-white">Chronos-verified health audits</strong> of African startups. The startup must explicitly grant permission via their Sovereign Vault before any data is shared.
                            </p>
                            
                            <div className="mt-8 bg-black/50 border border-zinc-800 rounded-2xl p-6 relative z-10">
                                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Generate Investor Access Key</h4>
                                <div className="flex gap-4">
                                    <input 
                                        type="text" 
                                        placeholder="Enter Investor Institution Name (e.g., Sequoia Capital)" 
                                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                                    />
                                    <button 
                                        onClick={() => {
                                            setGeneratingKey(true);
                                            setTimeout(() => setGeneratingKey(false), 1500);
                                        }}
                                        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px] rounded-xl transition-all flex items-center gap-2"
                                    >
                                        {generatingKey ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
                                        Generate Key
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40">
                            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-6">Active FDI Audit Requests</h4>
                            <div className="space-y-4">
                                {[
                                    { investor: "SoftBank Vision Fund", target: "TechCorp NG", status: "PENDING_SME_APPROVAL" },
                                    { investor: "IFC (World Bank)", target: "AgriYield Ltd", status: "AUDIT_SHARED" }
                                ].map((req, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-zinc-800">
                                        <div>
                                            <p className="text-xs font-bold text-white uppercase">{req.investor}</p>
                                            <p className="text-[10px] text-zinc-500 font-mono mt-1">Target: {req.target}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${req.status === 'AUDIT_SHARED' ? 'bg-emerald-950/50 text-emerald-500 border border-emerald-900/50' : 'bg-yellow-950/50 text-yellow-500 border border-yellow-900/50'}`}>
                                                {req.status.replace(/_/g, ' ')}
                                            </span>
                                            <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 transition-colors">
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GlobalDiplomaticGateway;