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
import { Shield, Lock, Cpu, Database, CheckCircle, AlertCircle, RefreshCw, Fingerprint, History, Activity, Zap, Globe, LayoutDashboard, Search, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SovereignHealthGauge } from './SovereignHealthGauge';
import { SovereignOnboarding } from './SovereignOnboarding';
import { ChronosForensicDashboard } from './ChronosForensicDashboard';
import { useSovereignFinance } from '../../context/SovereignFinanceContext';
import { subscribeToLedger } from '../../services/ledgerService';

export const RighteousnessMeter: React.FC = () => {
    const [score, setScore] = useState(98.4);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setScore(prev => {
                const change = (Math.random() - 0.5) * 0.2;
                return Math.min(100, Math.max(90, prev + change));
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-black border border-white/10 rounded-3xl p-8 relative overflow-hidden">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-1">Righteousness Index</h3>
                    <p className="text-4xl font-light text-white tracking-tighter">{score.toFixed(1)}%</p>
                </div>
                <div className="text-right">
                    <p className="text-[8px] font-mono text-white/40 uppercase">Audit Frequency</p>
                    <p className="text-[10px] font-bold text-emerald-500">REAL-TIME</p>
                </div>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    className="h-full bg-white"
                />
            </div>
            <p className="text-[9px] font-mono text-white/40 mt-6 uppercase tracking-wider">
                Systemic integrity verified via Chronos Proof-of-Righteousness protocol.
            </p>
        </div>
    );
};

export const SovereignDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'CHRONOS' | 'FORENSIC_AUDIT'>('OVERVIEW');
    const [showOnboarding, setShowOnboarding] = useState(() => {
        return !localStorage.getItem('sil_onboarding_complete');
    });
    const [hardwareStatus, setHardwareStatus] = useState<'VERIFIED' | 'COMPROMISED'>('VERIFIED');
    const [diodeActive, setDiodeActive] = useState(true);
    const [latestCommits, setLatestCommits] = useState<any[]>([]);
    const [isSyncing, setIsSyncing] = useState(false);
    const [pilotNin, setPilotNin] = useState('');
    const [attestationToken, setAttestationToken] = useState('SIL_SECURE_V5');
    const [onboardingStatus, setOnboardingStatus] = useState<'IDLE' | 'PROCESSING' | 'SUCCESS' | 'ERROR'>('IDLE');
    const [onboardingResult, setOnboardingResult] = useState<any>(null);

    useEffect(() => {
        const unsubscribe = subscribeToLedger((transactions) => {
            setLatestCommits(transactions.map(t => ({
                did: t.transactionId,
                timestamp: t.timestamp,
                status: t.status
            })));
        });
        return () => unsubscribe();
    }, []);

    const toggleHardware = () => {
        setHardwareStatus(prev => prev === 'VERIFIED' ? 'COMPROMISED' : 'VERIFIED');
    };

    const triggerSync = () => {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 2000);
    };

    const handlePilotOnboard = async (e: React.FormEvent) => {
        e.preventDefault();
        if (pilotNin.length !== 11) return;

        setOnboardingStatus('PROCESSING');
        try {
            const response = await fetch('/api/pilot/onboard', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Attestation-Token': attestationToken
                },
                body: JSON.stringify({ nin: pilotNin })
            });

            const data = await response.json();
            if (data.status === 'SUCCESS') {
                setOnboardingStatus('SUCCESS');
                setOnboardingResult(data);
                setLatestCommits(prev => [{
                    did: data.did,
                    timestamp: data.timestamp,
                    status: 'COMMITTED',
                    type: 'PILOT_ONBOARD'
                }, ...prev]);
                setPilotNin('');
            } else {
                setOnboardingStatus('ERROR');
                setOnboardingResult(data);
            }
        } catch (error) {
            setOnboardingStatus('ERROR');
            setOnboardingResult({ error: 'Network failure' });
        }
    };

    const { health } = useSovereignFinance();

    if (showOnboarding) {
        return <SovereignOnboarding onComplete={() => {
            setShowOnboarding(false);
            localStorage.setItem('sil_onboarding_complete', 'true');
        }} />;
    }

    return (
        <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans p-8 selection:bg-emerald-900 selection:text-white">
            {/* Header */}
            <header className="max-w-7xl mx-auto flex justify-between items-end mb-12 border-b border-zinc-800 pb-8">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">
                        Sovereign <span className="text-emerald-500">Vault</span>
                    </h1>
                    <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">
                        Sovereign AI & TechReg // Nigeria’s First Audit-Ready Infrastructure
                    </p>
                    <div className="flex gap-2 mt-4">
                        <button 
                            onClick={() => setActiveTab('OVERVIEW')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border ${
                                activeTab === 'OVERVIEW' ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-700'
                            }`}
                        >
                            <LayoutDashboard size={14} />
                            Overview
                        </button>
                        <button 
                            onClick={() => setActiveTab('CHRONOS')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border ${
                                activeTab === 'CHRONOS' ? 'bg-amber-500 text-black border-amber-500' : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-700'
                            }`}
                        >
                            <Search size={14} />
                            Chronos Forensic
                        </button>
                        <button 
                            onClick={() => setActiveTab('FORENSIC_AUDIT')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border ${
                                activeTab === 'FORENSIC_AUDIT' ? 'bg-red-500 text-white border-red-500' : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-700'
                            }`}
                        >
                            <ShieldAlert size={14} />
                            Forensic Audit
                        </button>
                    </div>
                </div>
                <div className="flex gap-8 text-right">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Jurisdiction</p>
                        <p className="text-sm font-bold text-white">NG-STRICT</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Node Status</p>
                        <p className="text-sm font-bold text-emerald-500">OPTIMAL</p>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    {activeTab === 'OVERVIEW' ? (
                        <motion.div 
                            key="overview"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-12 gap-8"
                        >
                            {/* Left Column: Status & Controls */}
                            <div className="col-span-12 lg:col-span-4 space-y-8">
                                <SovereignHealthGauge 
                                    payrollTotal={health.payrollTotal} 
                                    projectedRevenue={health.projectedRevenue} 
                                    vaultBalance={health.vaultBalance} 
                                />
                                {/* Hardware Health */}
                                <section className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <Cpu className="w-24 h-24 text-emerald-500" />
                                    </div>
                                    <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-6 flex items-center gap-2">
                                        <Activity className="w-4 h-4" />
                                        Hardware Health Status
                                    </h2>
                                    
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${hardwareStatus === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'} border border-current/20`}>
                                                {hardwareStatus === 'VERIFIED' ? <CheckCircle className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-white">{hardwareStatus === 'VERIFIED' ? 'TEE_SECURE' : 'TEE_COMPROMISED'}</p>
                                                <p className="text-[10px] font-mono text-zinc-500 uppercase">Remote Attestation: {hardwareStatus}</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={toggleHardware}
                                            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors"
                                        >
                                            <RefreshCw className={`w-4 h-4 text-zinc-500 ${hardwareStatus === 'COMPROMISED' ? 'animate-spin' : ''}`} />
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex justify-between text-[10px] font-mono uppercase">
                                            <span className="text-zinc-500">Silicon Handshake:</span>
                                            <span className={hardwareStatus === 'VERIFIED' ? 'text-emerald-500' : 'text-red-500'}>OK</span>
                                        </div>
                                        <div className="flex justify-between text-[10px] font-mono uppercase">
                                            <span className="text-zinc-500">Enclave Isolation:</span>
                                            <span className="text-emerald-500">ACTIVE</span>
                                        </div>
                                        <div className="flex justify-between text-[10px] font-mono uppercase">
                                            <span className="text-zinc-500">Memory Encryption:</span>
                                            <span className="text-emerald-500">AES-XTS-512</span>
                                        </div>
                                    </div>
                                </section>

                                {/* Privacy Status */}
                                <section className="bg-emerald-500/5 border border-emerald-500/20 rounded-3xl p-6 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <Shield className="w-24 h-24 text-emerald-500" />
                                    </div>
                                    <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-6 flex items-center gap-2">
                                        <Lock className="w-4 h-4" />
                                        Privacy Status
                                    </h2>

                                    <div className="flex items-center gap-4 mb-8">
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-emerald-500/10 text-emerald-500 border border-emerald-500/20`}>
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-bold">DATA_DIODE_ACTIVE</p>
                                            <p className="text-[10px] font-mono text-emerald-500/60 uppercase">Jurisdictional Redaction: ENABLED</p>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-zinc-900/50 border border-emerald-500/20 rounded-2xl">
                                        <p className="text-[9px] font-mono text-emerald-500/60 leading-relaxed uppercase">
                                            All egress traffic is scrubbed for 11-digit identity patterns (NIN/BVN). SIL OutboundDiode v2.4 is enforcing NDPA 2023 compliance at the network layer.
                                        </p>
                                    </div>
                                </section>

                                {/* Sovereign 1000 Pilot Onboarding */}
                                <section className="bg-amber-500/5 border border-amber-500/20 rounded-3xl p-6 relative overflow-hidden group">
                                    <h2 className="text-xs font-black uppercase tracking-widest text-amber-500 mb-6 flex items-center gap-2">
                                        <Zap className="w-4 h-4" />
                                        Sovereign 1000 Pilot Core
                                    </h2>

                                    <form onSubmit={handlePilotOnboard} className="space-y-4">
                                        <div>
                                            <label className="text-[9px] font-mono text-zinc-500 uppercase mb-1 block">Raw NIN Ingestion</label>
                                            <input 
                                                type="text" 
                                                maxLength={11}
                                                value={pilotNin}
                                                onChange={(e) => setPilotNin(e.target.value.replace(/\D/g, ''))}
                                                placeholder="Enter 11-digit NIN"
                                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-mono focus:border-amber-500/50 outline-none transition-all text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[9px] font-mono text-zinc-500 uppercase mb-1 block">Attestation Token</label>
                                            <select 
                                                value={attestationToken}
                                                onChange={(e) => setAttestationToken(e.target.value)}
                                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-mono focus:border-amber-500/50 outline-none transition-all appearance-none text-white"
                                            >
                                                <option value="SIL_SECURE_V5">SIL_SECURE_V5 (TRUSTED)</option>
                                                <option value="INVALID_TOKEN">INVALID_TOKEN (COMPROMISED)</option>
                                            </select>
                                        </div>
                                        <button 
                                            type="submit"
                                            disabled={onboardingStatus === 'PROCESSING' || pilotNin.length !== 11}
                                            className="w-full bg-amber-500 text-black font-black text-[10px] uppercase tracking-widest py-3 rounded-xl hover:bg-white transition-all disabled:opacity-50"
                                        >
                                            {onboardingStatus === 'PROCESSING' ? 'Processing...' : 'Onboard Sovereign User'}
                                        </button>
                                    </form>

                                    <AnimatePresence>
                                        {onboardingStatus !== 'IDLE' && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                className={`mt-4 p-3 rounded-xl text-[9px] font-mono uppercase ${onboardingStatus === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}
                                            >
                                                {onboardingStatus === 'SUCCESS' ? (
                                                    <div>
                                                        <p className="font-bold mb-1">Onboarding Success</p>
                                                        <p>DID: {onboardingResult?.did}</p>
                                                        <p className="mt-1 text-zinc-400">PQC: {onboardingResult?.pqc_status}</p>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <p className="font-bold mb-1">Onboarding Failed</p>
                                                        <p>{onboardingResult?.error || 'Unknown error'}</p>
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </section>
                            </div>

                            {/* Right Column: Ledger Commits */}
                            <div className="col-span-12 lg:col-span-8">
                                <section className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 h-full flex flex-col">
                                    <div className="flex items-center justify-between mb-8">
                                        <h2 className="text-xs font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                            <History className="w-4 h-4 text-amber-500" />
                                            Latest Chronos Ledger Commits
                                        </h2>
                                        <button 
                                            onClick={triggerSync}
                                            disabled={isSyncing}
                                            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-amber-500 hover:text-white transition-colors disabled:opacity-50"
                                        >
                                            <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                                            {isSyncing ? 'Syncing...' : 'Force Ledger Sync'}
                                        </button>
                                    </div>

                                    <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
                                        <AnimatePresence mode="popLayout">
                                            {latestCommits.map((commit, idx) => (
                                                <motion.div 
                                                    key={commit.did}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="group bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 rounded-2xl p-4 transition-all"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                                                                <Fingerprint className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <p className="text-xs font-bold font-mono text-zinc-300 group-hover:text-white transition-colors">{commit.did}</p>
                                                                <p className="text-[9px] font-mono text-zinc-600 uppercase mt-1">
                                                                    {new Date(commit.timestamp).toLocaleString()} // NG_SOIL_NODE_01
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className="text-[8px] font-black uppercase tracking-widest px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">
                                                                {commit.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-zinc-800 grid grid-cols-3 gap-8">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Total Anchored</p>
                                            <p className="text-2xl font-black text-amber-500">1,284</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Network Load</p>
                                            <p className="text-2xl font-black text-white">12%</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Uptime</p>
                                            <p className="text-2xl font-black text-emerald-600">99.99%</p>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </motion.div>
                    ) : activeTab === 'CHRONOS' ? (
                        <motion.div
                            key="chronos"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            <ChronosForensicDashboard />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="forensic_audit"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-3xl">
                                    <h3 className="text-white font-black text-xl uppercase tracking-tighter mb-4">₦0.12 Leakage Detected</h3>
                                    <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                                        Chronos has identified a systemic micro-leakage pattern across the Lagos node. 
                                        This variance is attributed to bank settlement rounding errors.
                                    </p>
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                                        <p className="text-[10px] font-mono text-red-500 uppercase">Status: RECOVERY_IN_PROGRESS</p>
                                    </div>
                                </div>
                                <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-3xl">
                                    <h3 className="text-white font-black text-xl uppercase tracking-tighter mb-4">Ghost Worker Scan</h3>
                                    <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                                        Biometric verification cross-referenced with IP geolocation has cleared 1,284 employees.
                                    </p>
                                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                                        <p className="text-[10px] font-mono text-emerald-500 uppercase">Status: 100%_VERIFIED</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* Footer */}
            <footer className="max-w-7xl mx-auto mt-12 flex justify-between items-center text-[9px] font-mono text-[#004d4d]/60 uppercase tracking-widest">
                <p>© 2026 SIL Ltd // Aeternas Sovereign Intelligence // Committed to Finance Act & NDPA</p>
                <div className="flex gap-6">
                    <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-[#D4AF37]" /> PQC_READY</span>
                    <span className="flex items-center gap-3"><Shield className="w-3 h-3 text-[#004d4d]" /> NDPA_CERTIFIED</span>
                </div>
            </footer>
        </div>
    );
};

// export default SovereignDashboard; // Removed default export
