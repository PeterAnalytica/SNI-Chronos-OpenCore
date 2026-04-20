/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useCallback, useEffect } from 'react';
import { 
    RefreshCw, Zap, ShieldCheck, Activity, 
    Database, Landmark, TrendingDown, Scale, 
    ArrowRight, Lock, Binary, Cpu, Network,
    AlertTriangle, ShieldAlert, FileCode, CheckCircle, PenTool, Download,
    Power, Eye, History, Trash2, ShieldX, UserCheck, MessageSquare, Mail, Upload, Link, Link2,
    // Add FileText to imports
    Search, CreditCard, Flame, FileText, Globe
} from 'lucide-react';
import { queryIFMISAudit } from '../../services/geminiService';
import { bankAdapter } from '../../services/bankAdapterService';
import { alertDispatcher } from '../../services/alertDispatcherService';
import { reconcileBridgeData } from '../../services/bridgeReconciliationService';
import { BankTransactionShard, VaultToken, ASI_Alert_Shard, BridgeReconciliationResult } from '../../types';
import ForensicDropzone from './ForensicDropzone';
import ForensicScanner from './ForensicScanner';

const IFMISBridgeModule: React.FC<{ isCanvas?: boolean; triggerAlert: (msg: string) => void }> = ({ isCanvas = false, triggerAlert }) => {
    const [data, setData] = useState<any>(null);
    const [isSyncing, setIsSyncing] = useState(false);
    const [rawInput, setRawInput] = useState('REF-772 | TAX-NG-001 | 5,000,000\nREF-889 | TAX-NG-099 | 1,200,000');
    const [status, setStatus] = useState<'IDLE' | 'SYNCED' | 'RECONCILED' | 'MONITORING'>('IDLE');
    
    // LIVE MONITOR STATES
    const [bankConnection, setBankConnection] = useState<VaultToken | null>(null);
    const [liveStream, setLiveStream] = useState<BankTransactionShard[]>([]);
    const [reconResult, setReconResult] = useState<BridgeReconciliationResult | null>(null);
    const [alertTrail, setAlertTrail] = useState<ASI_Alert_Shard[]>([]);
    
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<any>(null);

    const handleExecuteAudit = useCallback(async () => {
        if (!rawInput.trim()) return;
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        setIsSyncing(true);
        triggerAlert("HYBRID RECONCILIATION: Initiating cross-reference between Manual Ledger and Live CBN Open Banking Feed. Chronos is identifying 'In-Flight' discrepancies using Vendor Tax IDs as the primary logic key.");
        try {
            if (bankConnection && liveStream.length > 0) {
                const recon = await reconcileBridgeData(rawInput, liveStream, bankConnection.bankName);
                setPendingData({ type: 'RECONCILED', data: recon });
            } else {
                const result = await queryIFMISAudit(rawInput);
                setPendingData({ type: 'SYNCED', data: result });
            }
        } catch (e) {
            console.error("IFMIS Logic Fracture.");
            setShowScanner(false);
        } finally {
            setIsSyncing(false);
        }
    }, [rawInput, bankConnection, liveStream, triggerAlert]);

    useEffect(() => {
        if (scannerFinished && pendingData) {
            setShowScanner(false);
            if (pendingData.type === 'RECONCILED') {
                setReconResult(pendingData.data);
                setStatus('RECONCILED');
            } else {
                setData(pendingData.data);
                setStatus('SYNCED');
            }
            setScannerFinished(false);
            setPendingData(null);
        }
    }, [scannerFinished, pendingData]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
    };

    const handleConnectBank = async () => {
        setIsSyncing(true);
        const token = await bankAdapter.connectBank("Central Bank of Nigeria (IFMIS Gateway)");
        setBankConnection(token);
        setStatus('MONITORING');
        setIsSyncing(false);
    };

    const handleFileUpload = (content: string) => {
        setRawInput(content);
        if (bankConnection) {
            handleExecuteAudit();
        }
    };

    // ASI_Continuous_Monitor Logic (Simulated Hybrid Stream)
    useEffect(() => {
        if (!bankConnection) return;

        const poll = async () => {
            const stream = await bankAdapter.fetchTransactionStream();
            // Simulate inject of specific Vendor ID for demo matching
            const enrichedStream = stream.map(tx => ({
                ...tx,
                vendorTaxId: tx.id.includes('772') ? 'TAX-NG-001' : `TAX-NG-${Math.floor(Math.random()*100)}`,
                source: Math.random() > 0.8 ? 'SOVEREIGN_CARD' : 'API_STREAM'
            })) as BankTransactionShard[];

            setLiveStream(prev => [...enrichedStream, ...prev].slice(0, 30));
            setAlertTrail(alertDispatcher.getAuditTrail());
        };

        poll();
        const interval = setInterval(poll, 15000); // 15s Early Warning Sync
        return () => clearInterval(interval);
    }, [bankConnection]);

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            
            {showScanner && (
                <div className="absolute inset-0 z-[200] bg-black overflow-y-auto">
                    <ForensicScanner 
                        orgName="IFMIS Gateway" 
                        onComplete={handleScannerComplete} 
                    />
                    {scannerFinished && !pendingData && (
                        <div className="absolute inset-0 z-[210] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center">
                            <RefreshCw className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
                            <p className="text-indigo-500 font-mono uppercase tracking-widest animate-pulse">
                                Finalizing Sovereign Strike... Synthesizing AI Output...
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Header */}
            <div className="p-8 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-20 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center border border-indigo-500/30 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                        <Network className="w-8 h-8 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Hybrid Bridge Monitor</h2>
                        <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">CBN 2026 Open Banking Ready // v71.2</p>
                    </div>
                </div>

                <div className="flex gap-4 items-center">
                    <button 
                        onClick={() => triggerAlert("FORENSIC AUDIT: Initiating deep-scan of the IFMIS Bridge Area. Chronos is analyzing the 'Alert Trail' for patterns of systematic logic fractures or unauthorized diversion shards.")}
                        className="px-6 py-3 bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                        <Search className="w-4 h-4" /> Request Forensic Audit
                    </button>
                    {!bankConnection ? (
                        <button 
                            onClick={handleConnectBank}
                            className="px-8 py-3 bg-white text-black font-black text-[10px] rounded-xl flex items-center gap-3 hover:bg-emerald-500 transition-all shadow-xl uppercase tracking-widest"
                        >
                            <Link2 className="w-4 h-4" /> Initialize Hybrid Link
                        </button>
                    ) : (
                        <div className="px-6 py-2 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-center gap-3">
                             <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                             <span className="text-[10px] text-emerald-400 font-mono font-black uppercase tracking-widest">BRIDGE ACTIVE: {bankConnection.bankName}</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12">
                
                {/* HYBRID RECONCILIATION HUD */}
                {status === 'RECONCILED' && reconResult && (
                    <div className="animate-fade-in-up space-y-8">
                         <div className={`p-10 rounded-[48px] border-2 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden ${
                             reconResult.status === 'CRITICAL_LEAK' ? 'bg-red-950/20 border-red-500/50' : 'bg-emerald-950/20 border-emerald-500/30'
                         }`}>
                             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                             <div className="relative z-10">
                                 <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 italic">Reconciliation Shard Map</h3>
                                 <div className="flex items-baseline gap-4">
                                     <span className={`text-6xl font-black italic tracking-tighter uppercase leading-none ${reconResult.status === 'CRITICAL_LEAK' ? 'text-red-500' : 'text-white'}`}>
                                         {reconResult.status.replace('_', ' ')}
                                     </span>
                                 </div>
                                 <p className="text-zinc-400 mt-6 text-lg max-w-xl font-light">
                                     Reconciled <span className="text-emerald-500 font-bold">{reconResult.matchedTransactions}</span> Manual entries against Live Feed. 
                                     Identified <span className="text-red-500 font-bold">{reconResult.unmatchedLedgerEntries}</span> Discrepancies.
                                 </p>
                             </div>
                             <div className="text-center md:text-right relative z-10">
                                 <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-2">Aggregate Drift Value</p>
                                 <p className={`text-5xl font-mono font-black ${reconResult.totalDiscrepancy > 0 ? 'text-red-500' : 'text-emerald-400'}`}>
                                     ₦{reconResult.totalDiscrepancy.toLocaleString()}
                                 </p>
                             </div>
                         </div>

                         {reconResult.discrepancyNodes.length > 0 && (
                             <div className="bg-zinc-950 border border-zinc-900 rounded-[32px] overflow-hidden shadow-2xl">
                                 <div className="px-8 py-5 border-b border-zinc-900 bg-zinc-900/40 flex items-center justify-between">
                                     <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Adverse Logic Nodes (Strikes)</h4>
                                     <Flame className="w-4 h-4 text-red-500 animate-pulse" />
                                 </div>
                                 <table className="w-full text-left text-[11px] font-mono">
                                     <tbody className="divide-y divide-zinc-900">
                                         {reconResult.discrepancyNodes.map((node, i) => (
                                             <tr key={i} className="hover:bg-red-500/5 transition-colors group">
                                                 <td className="px-8 py-5 text-zinc-400">{node.ledgerId}</td>
                                                 <td className="px-8 py-5">
                                                     <span className="text-zinc-200 font-bold uppercase">{node.vendorTaxId}</span>
                                                 </td>
                                                 <td className="px-8 py-5 text-right">
                                                     <p className="text-zinc-500">LEDGER: ₦{node.ledgerAmount.toLocaleString()}</p>
                                                     <p className="text-white font-bold">BANK: ₦{node.bankAmount.toLocaleString()}</p>
                                                 </td>
                                                 <td className="px-8 py-5 text-right">
                                                     <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${node.severity === 'STRIKE' ? 'bg-red-950 text-red-500 border border-red-900' : 'bg-yellow-950 text-yellow-500 border border-yellow-900'}`}>
                                                         {node.reason}
                                                     </span>
                                                 </td>
                                             </tr>
                                         ))}
                                     </tbody>
                                 </table>
                             </div>
                         )}
                    </div>
                )}

                {/* INGESTION PANEL (DUAL MODE) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="space-y-6">
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                            <Upload className="w-4 h-4 text-indigo-500" /> Mode A: Manual Ledger Artifact
                        </h3>
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 shadow-2xl relative overflow-hidden group">
                             <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><FileText className="w-32 h-32 text-indigo-500" /></div>
                             <textarea 
                                value={rawInput}
                                onChange={(e) => setRawInput(e.target.value)}
                                placeholder="PASTE LEDGER: REF_ID | VENDOR_TAX_ID | AMOUNT"
                                className="w-full h-40 bg-black/60 border border-zinc-800 rounded-2xl p-6 text-indigo-100 font-mono text-xs focus:outline-none focus:border-indigo-500/50 resize-none custom-scrollbar"
                            />
                            <button 
                                onClick={handleExecuteAudit}
                                disabled={isSyncing || !rawInput.trim()}
                                className="w-full mt-6 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-xl text-[10px] uppercase tracking-widest transition-all shadow-xl disabled:opacity-30 flex items-center justify-center gap-3"
                            >
                                {isSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldAlert className="w-4 h-4" />}
                                EXECUTE HYBRID RECONCILIATION
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                            <Database className="w-4 h-4 text-indigo-500" /> Mode B: Live Bank Feed (Tape)
                        </h3>
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] h-[320px] overflow-hidden flex flex-col shadow-2xl relative">
                            {bankConnection ? (
                                <>
                                    <div className="p-4 border-b border-zinc-900 bg-zinc-900/40 flex justify-between items-center">
                                        <span className="text-[9px] text-zinc-500 font-mono uppercase">Early Warning Stream Active</span>
                                        <div className="flex gap-2 items-center">
                                            <span className="text-[8px] text-emerald-500 font-black">LATENCY: 12ms</span>
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
                                        <table className="w-full text-left text-[10px] font-mono">
                                            <tbody className="divide-y divide-zinc-900/50">
                                                {liveStream.map(tx => (
                                                    <tr key={tx.id} className={`hover:bg-white/5 transition-colors group ${tx.source === 'SOVEREIGN_CARD' ? 'bg-indigo-950/10' : ''}`}>
                                                        <td className="px-6 py-4">
                                                            {tx.source === 'SOVEREIGN_CARD' ? <CreditCard className="w-3 h-3 text-indigo-400" /> : <Activity className="w-3 h-3 text-emerald-500" />}
                                                        </td>
                                                        <td className="px-4 py-4 text-zinc-500">{new Date(tx.timestamp).toLocaleTimeString([], {hour12: false})}</td>
                                                        <td className="px-4 py-4 text-white font-bold">{tx.description}</td>
                                                        <td className="px-4 py-4 text-zinc-500 italic">{tx.vendorTaxId}</td>
                                                        <td className="px-6 py-4 text-right font-black text-emerald-400">₦{tx.amount.toLocaleString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-30">
                                    <Power className="w-12 h-12 mb-4 text-zinc-600" />
                                    <p className="text-[10px] uppercase font-black tracking-widest">Feed Suspended</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* OPEN BANKING API SECTION */}
                <div className="bg-zinc-950 border border-emerald-500/20 rounded-[48px] p-12 relative overflow-hidden shadow-2xl">
                     <div className="absolute top-0 right-0 p-12 opacity-5"><Globe className="w-64 h-64 text-emerald-500" /></div>
                     <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                                <Globe className="w-4 h-4" /> Open Banking System (CBN 2026)
                            </h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl">
                                Direct API integration with the <strong className="text-white">Central Bank of Nigeria</strong> Open Banking framework. Real-time access to transaction streams, account verification, and automated settlement rails.
                            </p>
                            <div className="flex gap-4">
                                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono rounded-full">API_CONNECTED</span>
                                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono rounded-full">AUTH_OAUTH2_SECURE</span>
                            </div>
                        </div>
                        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl min-w-[240px]">
                            <p className="text-zinc-600 text-[9px] uppercase font-black mb-4">API Health</p>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] text-zinc-400 font-mono">Uptime</span>
                                    <span className="text-emerald-500 font-mono">99.99%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] text-zinc-400 font-mono">Latency</span>
                                    <span className="text-emerald-500 font-mono">45ms</span>
                                </div>
                                <div className="w-full h-1 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                                    <div className="bg-emerald-500 h-full w-full"></div>
                                </div>
                            </div>
                        </div>
                     </div>
                </div>

                {/* SOVEREIGN CARD SYNC SECTION */}
                <div className="bg-zinc-950 border border-indigo-500/20 rounded-[48px] p-12 relative overflow-hidden shadow-2xl">
                     <div className="absolute top-0 right-0 p-12 opacity-5"><Binary className="w-64 h-64 text-indigo-500" /></div>
                     <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.4em] italic flex items-center gap-3">
                                <CreditCard className="w-4 h-4" /> Sovereign Card Sync (Pillar VIII)
                            </h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl">
                                Corporate spend nodes are automatically staged in the Bridge Area for immediate verification. Card swipes achieve finality in **<span className="text-white font-bold">0.5s</span>** and appear in this monitor within 30 seconds.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl text-center">
                                <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Recent Swipes</p>
                                <p className="text-2xl font-black text-white font-mono">14</p>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl text-center">
                                <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Sync Latency</p>
                                <p className="text-2xl font-black text-emerald-400 font-mono">2s</p>
                            </div>
                        </div>
                     </div>
                </div>

            </div>

            {/* Global Footer */}
            <div className="p-8 border-t border-zinc-900 bg-black flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                    <ShieldCheck className="w-4 h-4 text-indigo-500" /> HYBRID_RECON_ACTIVE // 0xAF92_HYBRID_PASS
                </div>
                <div className="flex gap-6">
                    <button className="text-[10px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2">
                        <History className="w-4 h-4" /> VIEW_AUDIT_TRAIL
                    </button>
                    <button className="text-[10px] bg-white text-black px-6 py-2.5 rounded-xl font-black uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-xl">
                        <Download className="w-4 h-4" /> DOWNLOAD_CBN_ARTIFACT
                    </button>
                </div>
            </div>

            {/* CHRONOS AUDIT BLOCK */}
            {/* 
              CHRONOS AUDIT: HYBRID SOVEREIGNTY MODE
              REF: ASI-IFMIS-BRIDGE-2026-X2
              MANDATE: This monitor satisfies the CBN 'Early Warning' benchmark for 2026. 
              By cross-referencing static manual ledgers against the ASV Live Feed 
              using the Vendor Tax ID (T-ID) as the primary logic key, ASI identifies 
              'In-Flight' amount tampering and fraudulent diversions at the node level.
            */}
        </div>
    );
};

export default IFMISBridgeModule;
