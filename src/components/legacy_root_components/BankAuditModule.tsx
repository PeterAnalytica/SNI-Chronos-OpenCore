/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */



import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
    Gavel, RefreshCw, Zap, ShieldCheck, 
    Landmark, Activity, BrainCircuit, FileCode, 
    Copy, Download, AlertTriangle, Scale, Search,
    ArrowRight, Lock, Database, Code, Layout, Globe,
    Terminal, FileText, Send, Trash2, TrendingDown,
    TrendingUp,
    ShieldAlert, PieChart as PieIcon, BarChart3, ListFilter, CheckCircle,
    Hexagon, GitPullRequest, Link2, BarChart as BarIcon, Network, Binary,
    Shield, PenTool, Radio, ShieldX, Link, Server
} from 'lucide-react';
import { 
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, 
    Tooltip, Cell, PieChart, Pie, CartesianGrid, Legend
} from 'recharts';
import { BankAuditArtifact, ASI_Threat_Level, BankTransactionShard } from '../../types';
import { queryBankAudit } from '../../services/geminiService';
import { sendSignedDataToASV, getMauSignPublicID } from '../../services/signatureService';
import { useSovereignHandshake } from '../../hooks/useSovereignHandshake';
import ForensicDropzone from './ForensicDropzone';
import ForensicScanner from './ForensicScanner';
import BankLinkModal from './BankLinkModal';
import { startLiveAudit } from '../../services/auditStreamService';
import { runForensicAudit } from '../../lib/asi/forensics';

const BankAuditModule: React.FC<{ isCanvas?: boolean }> = ({ isCanvas = false }) => {
    const [data, setData] = useState<BankAuditArtifact | null>(null);
    const [isSyncing, setIsSyncing] = useState(false);
    const [ratificationResult, setRatificationResult] = useState<any>(null);
    const [showForensicProof, setShowForensicProof] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isRunningForensic, setIsRunningForensic] = useState(false);
    const [forensicResult, setForensicResult] = useState<any>(null);
    
    // NEW INGESTION STATES
    const [showBankModal, setShowBankModal] = useState(false);
    const [isMonitoring, setIsMonitoring] = useState(false);
    const [liveHistory, setLiveHistory] = useState<BankTransactionShard[]>([]);
    const [activeAnomaly, setActiveAnomaly] = useState<BankTransactionShard | null>(null);
    
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<BankAuditArtifact | null>(null);

    const { initiateHandshake, isProcessing: isRatifying } = useSovereignHandshake();

    const handleIngest = useCallback(async (content: string, classification: ASI_Threat_Level) => {
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        setIsSyncing(true);
        setRatificationResult(null);
        try {
            const res = await queryBankAudit(content);
            setPendingData({ ...res, classification });
        } catch (e) {
            console.error("Audit Sync failure.");
            setShowScanner(false);
        } finally {
            setIsSyncing(false);
        }
    }, []);

    useEffect(() => {
        if (scannerFinished && pendingData) {
            setShowScanner(false);
            setData(pendingData);
            setScannerFinished(false);
            setPendingData(null);
        }
    }, [scannerFinished, pendingData]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
    };

    const handleConnectBank = (bankId: string) => {
        setShowBankModal(false);
        setIsMonitoring(true);
        
        const stop = startLiveAudit(
            bankId, 
            (newShards) => {
                setLiveHistory(prev => [...newShards, ...prev].slice(0, 15));
            },
            (anomaly) => {
                setActiveAnomaly(anomaly);
                setTimeout(() => setActiveAnomaly(null), 5000);
            }
        );

        return () => stop();
    };

    const handleHandshake = async () => {
        if (!data) return;
        try {
            const identity = await getMauSignPublicID();
            const result = await initiateHandshake({
                threatLevel: data.classification === 'CRITICAL' ? 'CRITICAL' : 'ELEVATED',
                origin: 'IKEJA_NODE_01',
                data: {
                    forensic_financials: data.ledger,
                    totalRecoverable: data.totalRecoverable,
                    integrityHash: data.integrityHash,
                    action: 'OVERCHARGE_RECLAMATION'
                }
            });

            if (result.status === 'RATIFIED') {
                setRatificationResult({
                    nodeSignature: result.receiptHash,
                    endpoint: 'https://local-node.acasovereign.online/api/v1/ratify'
                });
            } else {
                alert(`Handshake Rejected`);
            }
        } catch (e) {
            console.error("Handshake failed.");
        }
    };

    const handleRunForensic = async () => {
        setIsRunningForensic(true);
        setForensicResult(null);
        try {
            // Using a dummy statement ID for the demo
            const result = await runForensicAudit('DEMO_STATEMENT_001');
            setForensicResult(result);
        } catch (error: any) {
            console.error("Forensic Audit failed:", error);
            alert(`Audit Error: ${error.message}`);
        } finally {
            setIsRunningForensic(false);
        }
    };

    const formatNgn = (val: number | undefined) => {
        if (typeof val === 'undefined') return '₦0.00';
        return `₦${val?.toLocaleString(undefined, { minimumFractionDigits: 2 }) ?? '0.00'}`;
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            
            {showScanner && (
                <div className="absolute inset-0 z-[200] bg-black overflow-y-auto">
                    <ForensicScanner 
                        orgName="Target Institution" 
                        onComplete={handleScannerComplete} 
                    />
                    {scannerFinished && !pendingData && (
                        <div className="absolute inset-0 z-[210] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center">
                            <RefreshCw className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
                            <p className="text-emerald-500 font-mono uppercase tracking-widest animate-pulse">
                                Finalizing Sovereign Strike... Synthesizing AI Output...
                            </p>
                        </div>
                    )}
                </div>
            )}

            {showBankModal && (
                <BankLinkModal onClose={() => setShowBankModal(false)} onConnect={handleConnectBank} />
            )}

            {/* STRIKE ALERT OVERLAY */}
            {activeAnomaly && (
                <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[300] animate-bounce">
                    <div className="bg-red-600 border-2 border-white text-white px-8 py-4 rounded-3xl shadow-[0_0_100px_rgba(220,38,38,0.5)] flex items-center gap-5">
                        <ShieldAlert className="w-10 h-10 animate-pulse" />
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em]">Immediate Forensic Strike</p>
                            <p className="text-lg font-bold">₦{activeAnomaly.amount.toLocaleString()} Violation: {activeAnomaly.description}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className={`p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex flex-col md:flex-row justify-between items-center z-20 shrink-0 gap-6 transition-all`}>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-600/10 rounded-xl flex items-center justify-center border border-emerald-500/30 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <Shield className="w-7 h-7 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Axion Auditor Terminal</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.4em]">Sovereign Forensic Ingestion // v70.1</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-3">
                         <Activity className={`w-4 h-4 ${isSyncing || isMonitoring ? 'text-emerald-500 animate-pulse' : 'text-zinc-500'} `} />
                         <span className="text-[10px] text-zinc-400 font-mono font-bold uppercase tracking-widest">
                            {isSyncing ? 'SCANNING_SHARD...' : isMonitoring ? 'MONITOR_ACTIVE' : 'SYSTEM_READY'}
                         </span>
                    </div>
                    {!isMonitoring && (
                        <div className="flex gap-4">
                            <button 
                                onClick={handleRunForensic}
                                disabled={isRunningForensic}
                                className="px-8 py-3 bg-emerald-600 text-black font-black text-[10px] rounded-xl uppercase tracking-widest shadow-2xl hover:bg-emerald-500 transition-all flex items-center gap-2 disabled:opacity-50"
                            >
                                {isRunningForensic ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldAlert className="w-4 h-4" />}
                                RUN ASI FORENSIC AUDIT
                            </button>
                            <button 
                                onClick={() => setShowBankModal(true)}
                                className="px-8 py-3 bg-white text-black font-black text-[10px] rounded-xl uppercase tracking-widest shadow-2xl hover:bg-zinc-200 transition-all flex items-center gap-2"
                            >
                                <Link className="w-4 h-4" /> CONNECT INSTITUTION
                            </button>
                        </div>
                    )}
                    {isMonitoring && (
                        <button 
                            onClick={() => setIsMonitoring(false)}
                            className="px-8 py-3 bg-red-900/20 border border-red-900/40 text-red-500 font-black text-[10px] rounded-xl uppercase tracking-widest transition-all"
                        >
                            KILL MONITOR
                        </button>
                    )}
                </div>
            </div>

            <div className={`flex-1 overflow-y-auto custom-scrollbar bg-black space-y-12 transition-all ${isCanvas ? 'p-16' : 'p-8'}`}>
                
                {/* INGESTION HUD (FILE OR MONITOR) */}
                {!data && !isMonitoring && (
                    <div className="max-w-4xl mx-auto space-y-12 py-12 animate-fade-in">
                        {forensicResult && (
                            <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded-3xl animate-fade-in-up">
                                <div className="flex items-center gap-4 mb-4">
                                    <ShieldCheck className="w-8 h-8 text-emerald-500" />
                                    <div>
                                        <h4 className="text-white font-black uppercase tracking-widest">{forensicResult.message}</h4>
                                        <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest">{forensicResult.action}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-black/40 p-4 rounded-2xl border border-zinc-800">
                                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Recovery Estimate</p>
                                        <p className="text-2xl font-black text-white font-mono">{formatNgn(forensicResult.recoveryEstimate)}</p>
                                    </div>
                                    <div className="bg-black/40 p-4 rounded-2xl border border-zinc-800">
                                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Jurisdiction</p>
                                        <p className="text-2xl font-black text-white font-mono">NG-LAGOS-ZONE-1</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="text-center space-y-4">
                            <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-none">Autonomous Forensic Ingestion</h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                                ASI classifies data artifacts from Level 1-4. Ingest legacy bank statements or link your institution directly via the DPI Bridge.
                            </p>
                        </div>
                        
                        <ForensicDropzone onIngest={handleIngest} />

                        <div className="flex items-center justify-center gap-10">
                            <div className="h-px bg-zinc-900 flex-1"></div>
                            <span className="text-[10px] text-zinc-700 font-mono uppercase tracking-[0.6em]">Two-Hub Strategy Active</span>
                            <div className="h-px bg-zinc-900 flex-1"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] flex items-center gap-6 group hover:border-emerald-500/30 transition-all cursor-pointer shadow-xl">
                                <div className="p-5 bg-zinc-900 rounded-3xl border border-zinc-800 text-zinc-500 group-hover:text-emerald-500 transition-all">
                                    <Globe className="w-8 h-8" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-1">Aeternas Sovereign Vault (ASV)</h4>
                                    <p className="text-zinc-600 text-xs font-light">Processing non-sensitive Level 1 logic.</p>
                                </div>
                             </div>
                             <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] flex items-center gap-6 group hover:border-blue-500/30 transition-all cursor-pointer shadow-xl">
                                <div className="p-5 bg-zinc-900 rounded-3xl border border-zinc-800 text-zinc-500 group-hover:text-blue-500 transition-all">
                                    <Database className="w-8 h-8" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-1">Indigenous Local Hub</h4>
                                    <p className="text-zinc-600 text-xs font-light">Zero-Data-Flight for Level 4 PII.</p>
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {/* LIVE MONITORING HUD */}
                {isMonitoring && !data && (
                    <div className="animate-fade-in space-y-10">
                         <div className="bg-zinc-950 border border-emerald-500/20 rounded-[48px] p-12 relative overflow-hidden shadow-2xl">
                             <div className="absolute top-0 right-0 p-12 opacity-5"><Radio className="w-80 h-80 text-emerald-500 animate-pulse" /></div>
                             
                             <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
                                <div className="flex-1 space-y-8">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                                        <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                                        <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em]">Continuous Forensic Surveillance</span>
                                    </div>
                                    <h3 className="text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Live Transaction <br/> <span className="text-emerald-500">Sharding Active</span></h3>
                                    <p className="text-zinc-500 text-xl font-light leading-relaxed max-w-xl">
                                        Monitoring NIBSS/Open Banking stream. Identifying illegal EMTL, SMS caps, and FX spreads in real-time.
                                    </p>
                                </div>

                                <div className="w-full md:w-[450px] bg-zinc-900/60 border border-zinc-800 rounded-[40px] overflow-hidden flex flex-col h-[500px] shadow-2xl">
                                     <div className="p-8 border-b border-zinc-900 bg-zinc-950/40 flex justify-between items-center">
                                        <h4 className="text-zinc-500 font-black text-[10px] uppercase tracking-widest">Chronos Shard Stream</h4>
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                                     </div>
                                     <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
                                         {liveHistory.map((tx) => (
                                             <div key={tx.id} className={`p-4 rounded-2xl border transition-all ${tx.isAnomaly ? 'bg-red-950/20 border-red-900/40 animate-pulse' : 'bg-black/40 border-zinc-800'}`}>
                                                 <div className="flex justify-between items-start mb-2">
                                                     <span className="text-[9px] text-zinc-600 font-mono font-bold uppercase">{tx.id}</span>
                                                     <span className={`text-[10px] font-black ${tx.isAnomaly ? 'text-red-500' : 'text-emerald-400'}`}>₦{tx.amount.toLocaleString()}</span>
                                                 </div>
                                                 <p className={`text-xs font-bold uppercase tracking-tight ${tx.isAnomaly ? 'text-red-400' : 'text-white'}`}>{tx.description}</p>
                                                 {tx.isAnomaly && (
                                                     <div className="mt-3 pt-3 border-t border-red-900/30 flex items-center gap-2">
                                                         <ShieldAlert className="w-3 h-3 text-red-500" />
                                                         <span className="text-[8px] text-red-500 font-black uppercase tracking-widest">STRIKE_IDENTIFIED: {tx.violationType}</span>
                                                     </div>
                                                 )}
                                             </div>
                                         ))}
                                     </div>
                                </div>
                             </div>
                         </div>
                    </div>
                )}

                {/* PROCESSED AUDIT DATA VIEW */}
                {data && (
                    <div className="animate-fade-in space-y-12">
                        {/* Audit Header Info */}
                        <div className="bg-zinc-950 border-b border-zinc-800 p-8 flex justify-between items-center rounded-3xl">
                            <div className="flex items-center gap-6">
                                <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                    data.classification === 'CRITICAL' ? 'bg-red-950 text-red-500 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.2)]' : 
                                    'bg-zinc-900 text-zinc-400 border-zinc-800'
                                }`}>
                                    ASI_THREAT_LEVEL_{data.classification} // {data.classification === 'CRITICAL' ? 'CRITICAL_SENSITIVE' : 'NOMINAL_SHARD'}
                                </span>
                                <div className="h-6 w-px bg-zinc-800"></div>
                                <div className="flex items-center gap-3">
                                    <Server className="w-4 h-4 text-emerald-500" />
                                    <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Residency: {data.classification === 'CRITICAL' ? 'Ikeja Native Node' : 'Aeternas Sovereign Vault (ASV)'}</span>
                                </div>
                            </div>
                            <button onClick={() => setData(null)} className="text-[10px] text-zinc-600 hover:text-white uppercase font-black tracking-widest border-b border-zinc-900 hover:border-zinc-500 transition-all">Abort Current Shard</button>
                        </div>

                        {/* FORENSIC PROOFS */}
                        {showForensicProof && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                <div className="bg-zinc-950 border border-emerald-500/20 rounded-[48px] p-10 relative overflow-hidden group shadow-2xl">
                                    <div className="absolute top-0 right-0 p-8 opacity-5"><Binary className="w-48 h-48 text-emerald-500" /></div>
                                    <h3 className="text-emerald-500 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic flex items-center gap-3">
                                        <Activity className="w-4 h-4" /> II. Benford distribution Audit
                                    </h3>
                                    
                                    <div className="h-64 w-full relative z-10">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={data?.benfordAnalysis}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                                                <XAxis dataKey="digit" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                                <YAxis hide />
                                                <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a' }} />
                                                <Bar dataKey="expected" name="Benchmark" fill="#27272a" radius={[4, 4, 0, 0]} />
                                                <Bar dataKey="actual" name="Ledger Flow" fill="#10b981" radius={[4, 4, 0, 0]}>
                                                    {data?.benfordAnalysis?.map((entry, index) => (
                                                        <Cell key={index} fill={Math.abs(entry.actual - entry.expected) > 5 ? '#ef4444' : '#10b981'} />
                                                    ))}
                                                </Bar>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className="bg-zinc-950 border border-blue-500/20 rounded-[48px] p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                                     <div className="absolute top-0 right-0 p-8 opacity-5"><TrendingUp className="w-64 h-64 text-blue-500" /></div>
                                     <div className="space-y-8">
                                        <div>
                                            <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-3 italic">Total Identified Leakage</p>
                                            <h3 className="text-6xl font-black text-red-500 font-mono tracking-tighter leading-none">
                                                {formatNgn(data.totalRecoverable)}
                                            </h3>
                                        </div>
                                        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl">
                                            <p className="text-zinc-400 text-sm italic font-serif leading-relaxed">
                                                "{data.bootstrappingAdvisory}"
                                            </p>
                                        </div>
                                     </div>
                                     <div className="pt-6 border-t border-zinc-900 flex justify-between items-center mt-10">
                                         <span className="text-[8px] text-zinc-600 font-mono uppercase tracking-[0.3em]">Integrity ID: {data.integrityHash.substring(0, 12)}...</span>
                                         <button onClick={() => setShowForensicProof(false)} className="text-[10px] text-zinc-400 hover:text-white font-black uppercase underline decoration-zinc-800 underline-offset-4">Minimize Proofs</button>
                                     </div>
                                </div>
                            </div>
                        )}

                        {/* RATIFICATION PANEL */}
                        {data && !ratificationResult && (
                             <div className="bg-zinc-950 border border-emerald-500/20 rounded-[48px] p-12 flex flex-col items-center text-center shadow-2xl relative overflow-hidden animate-fade-in-up">
                                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50"></div>
                                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-8 border border-emerald-500/30">
                                    <PenTool className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none">Ratify Forensic Manifest</h3>
                                <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-xl mb-10">
                                    Committing this artifact to the Aeternas Sovereign Vault (ASV) will initialize the institutional reclamation rail via MauSign.
                                </p>
                                <button 
                                    onClick={handleHandshake}
                                    disabled={isRatifying}
                                    className="w-full max-w-md py-6 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-2xl transition-all shadow-[0_0_60px_rgba(16,185,129,0.3)] uppercase tracking-[0.4em] text-sm flex items-center justify-center gap-4 group"
                                >
                                    {isRatifying ? (
                                        <>
                                            <RefreshCw className="w-6 h-6 animate-spin" />
                                            SIGNING_ARTIFACT...
                                        </>
                                    ) : (
                                        <>
                                            [SIGN & COMMIT TO ASV]
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                        </>
                                    )}
                                </button>
                             </div>
                        )}

                        {/* MANIFEST TABLE */}
                        <div className="space-y-6 pb-20">
                            <h3 className="text-zinc-400 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                                <Scale className="w-4 h-4 text-emerald-500" /> III. Comprehensive Forensic Shards
                            </h3>
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl">
                                <div className="overflow-x-auto custom-scrollbar">
                                    <table className="w-full text-left text-[11px] font-mono whitespace-nowrap">
                                        <thead className="bg-zinc-900/50 text-zinc-500 uppercase tracking-widest border-b border-zinc-900">
                                            <tr>
                                                <th className="px-10 py-5 font-black text-emerald-500 border-r border-zinc-900">DATE</th>
                                                <th className="px-10 py-5 font-black">DESCRIPTION</th>
                                                <th className="px-10 py-5 font-black text-right">OVERCHARGE</th>
                                                <th className="px-10 py-5 font-black">REGULATORY CITATION</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-900 bg-black/40">
                                            {data.ledger.map((row, i) => (
                                                <tr key={i} className={`hover:bg-emerald-500/5 transition-colors ${row.overcharge > 0 ? 'bg-red-500/[0.02]' : ''}`}>
                                                    <td className="px-10 py-6 text-zinc-400 border-r border-zinc-900">{row.date}</td>
                                                    <td className="px-10 py-6 text-white font-bold italic uppercase">{row.description}</td>
                                                    <td className={`px-10 py-6 text-right font-black text-base ${row.overcharge > 0 ? 'text-red-400' : 'text-zinc-600'}`}>
                                                        {row.overcharge > 0 ? formatNgn(row.overcharge) : '—'}
                                                    </td>
                                                    <td className="px-10 py-6 text-zinc-500 italic font-serif text-[12px] max-w-xs truncate group-hover:max-w-none group-hover:whitespace-normal transition-all">"{row.regulatoryCitation}"</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className={`p-6 border-t border-zinc-900 bg-black flex justify-between items-center z-20`}>
                <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> AXION_AUDITOR_PROTOCOL_ACTIVE // v70.1
                </div>
                <div className="flex gap-4">
                    <button className="text-[10px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2">
                        <FileCode className="w-4 h-4" /> EXPORT_ISO_MANIFEST
                    </button>
                    <button className="text-[10px] bg-emerald-600 text-black px-6 py-2 rounded-lg font-black uppercase tracking-widest hover:bg-emerald-500 transition-all flex items-center gap-2 shadow-xl">
                        <Download className="w-4 h-4" /> DOWNLOAD_AUDIT.ZIP
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BankAuditModule;
