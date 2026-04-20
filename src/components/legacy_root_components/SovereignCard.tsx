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
    CreditCard, Lock, Eye, EyeOff, Snowflake, 
    Wifi, RefreshCw, Copy, Plus, Activity, 
    ShieldCheck, Globe, ShoppingBag, Compass, Zap, ShieldAlert, CheckCircle, ArrowRight,
    Terminal, Search, Database, Shield, AlertTriangle
} from 'lucide-react';
import { VirtualCard, CardTransaction, CardTransactionRequest, SpendAuthorizationRequest } from '../../types';
import { sovereignCardManager } from '../../services/SovereignCardManager';
import { getMauSignPublicID } from '../../services/signatureService';

const MOCK_CARD: VirtualCard = {
    id: 'vc_gov_772',
    holderName: 'MINISTRY OF FINANCE',
    pan: '4242 0011 9922 8812',
    expiry: '03/30',
    cvv: '012',
    type: 'VIRTUAL',
    network: 'VISA',
    status: 'ACTIVE',
    balance: 0.00,
    currency: 'NGN',
    spendingLimit: 25000000,
    spendToday: 0,
    billingAddress: 'Abuja Central Node',
    maintenanceFeeDate: '2026-12-01'
};

const SovereignCard: React.FC = () => {
    const [card, setCard] = useState<VirtualCard>(MOCK_CARD);
    const [showPan, setShowPan] = useState(false);
    const [isAuthorizing, setIsAuthorizing] = useState(false);
    const [lastAuthResult, setLastAuthResult] = useState<any>(null);
    const [forensicLogs, setForensicLogs] = useState<string[]>([]);
    const [targetVendor, setTargetVendor] = useState<'V-9901' | 'V-NORMAL'>('V-9901');

    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }, [forensicLogs]);

    const addLog = (msg: string) => setForensicLogs(prev => [...prev, `[${new Date().toLocaleTimeString([], {hour12: false})}] ${msg}`]);

    const runHealthCheck = async () => {
        setIsAuthorizing(true);
        setLastAuthResult(null);
        setForensicLogs([]);
        
        try {
            const mauHash = await getMauSignPublicID();
            const request: SpendAuthorizationRequest = {
                cardId: card.id,
                merchantId: targetVendor,
                merchantName: targetVendor === 'V-9901' ? 'GLOBAL_EQUIP_PROCURE' : 'OFFICE_WORKS_LTD',
                amount: 2500000,
                currency: 'NGN',
                departmentId: 'GOV-PROC-01',
                mauSignHash: mauHash
            };

            const result = await sovereignCardManager.authorizeSovereignSpend(request, addLog);
            setLastAuthResult(result);
            
            if (result.authorized) {
                setCard(prev => ({ ...prev, balance: request.amount }));
                setTimeout(() => setCard(prev => ({ ...prev, balance: 0 })), 3000);
            }
        } catch (e) {
            addLog("CRITICAL_ERROR: SYSTEM_INTEGRITY_FRACTURE");
        } finally {
            setIsAuthorizing(false);
        }
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-3 uppercase tracking-tighter">
                        <Compass className="w-5 h-5 text-emerald-500" />
                        Sovereign Control Node
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5 uppercase tracking-widest">Digital Public Infrastructure // Gov-Spend Monitor</p>
                </div>
                <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
                    <button onClick={() => setTargetVendor('V-9901')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${targetVendor === 'V-9901' ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Test Flagged (V-9901)</button>
                    <button onClick={() => setTargetVendor('V-NORMAL')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${targetVendor === 'V-NORMAL' ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Test Clean</button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
                    
                    {/* LEFT: THE CARD & ACTIONS */}
                    <div className="space-y-12">
                        <div className="relative w-full max-w-[420px] aspect-[1.586/1] mx-auto">
                            <div className="absolute inset-0 w-full h-full rounded-2xl p-8 flex flex-col justify-between shadow-[0_0_100px_rgba(16,185,129,0.1)] bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950 border border-zinc-800">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] rounded-2xl pointer-events-none"></div>
                                <div className="flex justify-between items-start z-10">
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2 text-white text-xl font-black italic tracking-tighter uppercase">
                                            <Shield className="w-5 h-5 text-emerald-500" />
                                            Gov Sovereign
                                        </div>
                                        <span className="text-[8px] text-emerald-500/50 font-mono uppercase tracking-[0.4em] mt-1 ml-7">Institutional Rail</span>
                                    </div>
                                    <div className="text-white font-mono text-lg font-black italic">VISA</div>
                                </div>
                                <div className="flex items-center justify-between z-10">
                                    <div className="w-14 h-10 bg-gradient-to-tr from-yellow-300 to-yellow-600 rounded-md border border-yellow-700/50 shadow-2xl"></div>
                                    <div className="text-right">
                                        <p className="text-[8px] text-zinc-600 uppercase font-black">Managed JIT Balance</p>
                                        <p className={`text-xl font-mono font-black ${card.balance > 0 ? 'text-emerald-400' : 'text-zinc-400'}`}>₦{card.balance.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="z-10 space-y-4">
                                    <p className="font-mono text-2xl text-white tracking-[0.2em]">{showPan ? card.pan : `•••• •••• •••• ${card.pan.slice(-4)}`}</p>
                                    <div className="flex justify-between items-end">
                                        <div><p className="text-[8px] text-zinc-500 uppercase font-black">Authorized Entity</p><p className="font-mono text-sm text-zinc-200 uppercase">{card.holderName}</p></div>
                                        <div className="text-right"><p className="text-[8px] text-zinc-500 uppercase font-black">Exp.</p><p className="font-mono text-sm text-zinc-200">{card.expiry}</p></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={runHealthCheck}
                            disabled={isAuthorizing}
                            className="w-full max-w-[420px] mx-auto py-6 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-2xl transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)] flex items-center justify-center gap-4 uppercase tracking-[0.4em] text-sm"
                        >
                            {isAuthorizing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                            Run Logic Check
                        </button>

                        <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
                            <h4 className="text-zinc-500 text-[9px] uppercase font-black tracking-[0.4em] mb-4 italic flex items-center gap-2">
                                <ShieldCheck className="w-3 h-3" /> Integrity Parameters
                            </h4>
                            <p className="text-[10px] text-zinc-600 font-light leading-relaxed">
                                ASI utilizes **Zero-Data-Flight** protocols. All forensic strikes for Vendor V-9901 are matched against the local Ikeja Hub sharding layer.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT: THE FORENSIC TRACE TERMINAL */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] flex flex-col h-[600px] shadow-2xl relative overflow-hidden">
                        <div className="p-6 border-b border-zinc-900 bg-zinc-900/40 flex justify-between items-center">
                            <h3 className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-3 italic">
                                <Terminal className="w-4 h-4 text-emerald-500" /> Forensic Trace Terminal
                            </h3>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
                                <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
                                <div className="w-2 h-2 rounded-full bg-emerald-500/20"></div>
                            </div>
                        </div>
                        
                        <div ref={logRef} className="flex-1 overflow-y-auto custom-scrollbar p-8 font-mono text-[11px] space-y-3 bg-black/60">
                            {forensicLogs.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-zinc-700 opacity-30 text-center space-y-4">
                                    <Database className="w-12 h-12" />
                                    <p className="uppercase tracking-[0.4em]">Standby // Ready for Handshake</p>
                                </div>
                            ) : (
                                forensicLogs.map((log, i) => (
                                    <div key={i} className={`flex gap-4 animate-fade-in ${log.includes('FRACTURE') || log.includes('STRIKE') ? 'text-red-400' : log.includes('SUCCESS') ? 'text-emerald-400' : 'text-zinc-500'}`}>
                                        <span className="shrink-0 text-zinc-800">[{i.toString().padStart(2, '0')}]</span>
                                        <p className="leading-relaxed">{log}</p>
                                    </div>
                                ))
                            )}
                        </div>

                        {lastAuthResult && (
                            <div className={`p-8 border-t transition-all duration-700 ${lastAuthResult.authorized ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-red-950/20 border-red-500/30'}`}>
                                <div className="flex items-center gap-4">
                                    {lastAuthResult.authorized ? <CheckCircle className="w-8 h-8 text-emerald-500" /> : <ShieldAlert className="w-8 h-8 text-red-500" />}
                                    <div>
                                        <p className={`text-sm font-black uppercase tracking-widest ${lastAuthResult.authorized ? 'text-emerald-400' : 'text-red-400'}`}>
                                            Gate Verdict: {lastAuthResult.authorized ? 'AUTHORIZED' : 'REFUSED'}
                                        </p>
                                        <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1">Logic Hash: {lastAuthResult.logicHash}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SovereignCard;
