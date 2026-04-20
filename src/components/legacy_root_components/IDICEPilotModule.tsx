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
import { Shield, Brain, Database, Globe, Scale, Users, FileText, Lock, CheckCircle, Zap, Cpu, Fingerprint, ArrowRight, ShieldCheck } from 'lucide-react';
import { IDICEHardwareAttestation } from './IDICEHardwareAttestation';
import { toast } from 'sonner';

const IDICEPilotModule: React.FC = () => {
    const [step, setStep] = useState<'INFO' | 'ATTEST' | 'ONBOARD' | 'SUCCESS'>('INFO');
    const [attestationToken, setAttestationToken] = useState<string | null>(null);
    const [nin, setNin] = useState('');
    const [onboardingResult, setOnboardingResult] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleOnboard = async () => {
        if (nin.length !== 11) {
            toast.error("NIN must be exactly 11 digits.");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch('/api/pilot/onboard', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-attestation-token': attestationToken || ''
                },
                body: JSON.stringify({ nin })
            });

            const data = await response.json();

            if (response.ok) {
                setOnboardingResult(data);
                setStep('SUCCESS');
                toast.success("Sovereign Pilot Onboarded Successfully");
            } else {
                throw new Error(data.error || "Onboarding Failed");
            }
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (step === 'SUCCESS' && onboardingResult) {
        return (
            <div className="h-full flex flex-col bg-[#001F3F] p-8 space-y-8 animate-fade-in">
                <div className="max-w-2xl mx-auto w-full space-y-8 text-center py-20">
                    <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                        <CheckCircle className="w-12 h-12 text-emerald-500" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Pilot Onboarded</h2>
                        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest">Sovereign Identity Anchored to Lagos-Node-01</p>
                    </div>

                    <div className="bg-black/40 border border-zinc-800 rounded-3xl p-8 space-y-6 text-left">
                        <div className="space-y-2">
                            <p className="text-[10px] text-zinc-500 uppercase font-mono">Decentralized Identifier (DID)</p>
                            <p className="text-sm font-black text-[#00E5FF] font-mono break-all">{onboardingResult.did}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[10px] text-zinc-500 uppercase font-mono">Compliance Rationale</p>
                            <p className="text-xs text-zinc-300 leading-relaxed italic">"{onboardingResult.chronos_logic}"</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                            <div>
                                <p className="text-[10px] text-zinc-500 uppercase font-mono">PQC Status</p>
                                <p className="text-xs font-black text-emerald-500 uppercase">{onboardingResult.pqc_status}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono">Timestamp</p>
                                <p className="text-[10px] text-white font-mono">{new Date(onboardingResult.timestamp).toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={() => setStep('INFO')}
                        className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-all"
                    >
                        Return to Framework
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-[#001F3F] animate-fade-in-up overflow-y-auto custom-scrollbar p-6 space-y-8">
            {/* Header */}
            <div className="border-b border-[#D4AF37]/20 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                            <span className="text-[9px] text-[#D4AF37] font-black uppercase tracking-widest">iDICE Pilot Active</span>
                        </div>
                    </div>
                    <h1 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        <Shield className="w-8 h-8 text-[#D4AF37]" />
                        Sovereign Service Definitions
                    </h1>
                    <p className="text-zinc-400 mt-2 text-sm">
                        The official framework for the iDICE pilot. This module defines our dual-layer product identity and facilitates secure pilot onboarding.
                    </p>
                </div>
                
                <div className="flex gap-4">
                    <button 
                        onClick={() => setStep('ATTEST')}
                        className="px-6 py-3 bg-[#D4AF37] text-black font-black uppercase tracking-widest rounded-xl hover:bg-[#C4A030] transition-all flex items-center gap-2"
                    >
                        <Zap className="w-4 h-4" />
                        Start Onboarding
                    </button>
                </div>
            </div>

            {step === 'ATTEST' && (
                <div className="max-w-xl mx-auto w-full py-10 space-y-8">
                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Step 1: Hardware Attestation</h2>
                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Establishing Secure Handshake with Enclave</p>
                    </div>
                    <IDICEHardwareAttestation onAttested={(token) => {
                        setAttestationToken(token);
                        setTimeout(() => setStep('ONBOARD'), 2000);
                    }} />
                    <button 
                        onClick={() => setStep('INFO')}
                        className="w-full text-zinc-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
                    >
                        Cancel Onboarding
                    </button>
                </div>
            )}

            {step === 'ONBOARD' && (
                <div className="max-w-xl mx-auto w-full py-10 space-y-8">
                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Step 2: Identity Ingestion</h2>
                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Anchoring NIN to Sovereign DID</p>
                    </div>
                    
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest ml-1">National Identification Number (NIN)</label>
                            <div className="relative">
                                <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                                <input 
                                    type="text"
                                    maxLength={11}
                                    value={nin}
                                    onChange={(e) => setNin(e.target.value.replace(/\D/g, ''))}
                                    placeholder="Enter 11-digit NIN"
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white font-mono focus:border-[#D4AF37] outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex items-center gap-4">
                            <ShieldCheck className="w-6 h-6 text-emerald-500" />
                            <div>
                                <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Hardware Verified</p>
                                <p className="text-[9px] text-zinc-500 font-mono truncate max-w-[200px]">{attestationToken}</p>
                            </div>
                        </div>

                        <button
                            onClick={handleOnboard}
                            disabled={isLoading || nin.length !== 11}
                            className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
                                isLoading || nin.length !== 11
                                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                                    : 'bg-[#D4AF37] text-black hover:bg-[#C4A030] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                            }`}
                        >
                            {isLoading ? "Processing..." : "Finalize Onboarding"}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    <button 
                        onClick={() => setStep('INFO')}
                        className="w-full text-zinc-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
                    >
                        Cancel Onboarding
                    </button>
                </div>
            )}

            {step === 'INFO' && (
                <>
                    {/* 1. Product Identity: Dual-Layer Stack */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Brain className="w-6 h-6 text-[#00E5FF]" />
                            <h2 className="text-xl font-black text-white uppercase tracking-widest">Product Identity: Dual-Layer Stack</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-[#001F3F]/50 border border-[#00E5FF]/30 rounded-2xl p-6 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Zap className="w-16 h-16 text-[#00E5FF]" />
                                </div>
                                <h3 className="text-lg font-black text-[#00E5FF] uppercase tracking-widest mb-3">Layer 1: Intelligence</h3>
                                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-4">Audit & Logic</p>
                                <p className="text-zinc-300 text-sm leading-relaxed">
                                    The active processing layer. We deploy agentic AI to audit financial flows, verify compliance, and execute smart logic. This layer ensures that every transaction is mathematically verified and aligned with regulatory frameworks before it is finalized.
                                </p>
                                <ul className="mt-4 space-y-2">
                                    <li className="flex items-center gap-2 text-xs text-zinc-400"><CheckCircle className="w-3 h-3 text-[#00E5FF]" /> Real-time Tax Reconciliation</li>
                                    <li className="flex items-center gap-2 text-xs text-zinc-400"><CheckCircle className="w-3 h-3 text-[#00E5FF]" /> Automated Compliance Audits</li>
                                    <li className="flex items-center gap-2 text-xs text-zinc-400"><CheckCircle className="w-3 h-3 text-[#00E5FF]" /> Fraud Detection & Mitigation</li>
                                </ul>
                            </div>
                            <div className="bg-[#001F3F]/50 border border-[#D4AF37]/30 rounded-2xl p-6 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Database className="w-16 h-16 text-[#D4AF37]" />
                                </div>
                                <h3 className="text-lg font-black text-[#D4AF37] uppercase tracking-widest mb-3">Layer 2: Vault</h3>
                                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-4">Security & Residency</p>
                                <p className="text-zinc-300 text-sm leading-relaxed">
                                    The immutable storage layer. The Aeternas Sovereign Vault (ASV) guarantees 100% on-soil data residency. It acts as a cryptographic bunker, ensuring that sensitive national and corporate intelligence never leaves Nigerian jurisdiction.
                                </p>
                                <ul className="mt-4 space-y-2">
                                    <li className="flex items-center gap-2 text-xs text-zinc-400"><CheckCircle className="w-3 h-3 text-[#D4AF37]" /> NDPA 2026 Compliance</li>
                                    <li className="flex items-center gap-2 text-xs text-zinc-400"><CheckCircle className="w-3 h-3 text-[#D4AF37]" /> Zero-Trust Architecture</li>
                                    <li className="flex items-center gap-2 text-xs text-zinc-400"><CheckCircle className="w-3 h-3 text-[#D4AF37]" /> Cryptographic Immutability</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* 2. Value Proposition */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Globe className="w-6 h-6 text-white" />
                            <h2 className="text-xl font-black text-white uppercase tracking-widest">Value Proposition</h2>
                        </div>
                        <div className="bg-[#001F3F]/50 border border-white/30 rounded-2xl p-8">
                            <p className="text-lg text-white font-medium leading-relaxed mb-6">
                                We are the <span className="text-[#D4AF37] font-bold">only RegTech infrastructure</span> built specifically to keep Nigerian intelligence within Nigerian borders.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="p-4 bg-black/40 rounded-xl border border-zinc-800">
                                    <Globe className="w-6 h-6 text-white mb-3" />
                                    <h4 className="text-sm font-black text-white uppercase mb-2">Territorial Sovereignty</h4>
                                    <p className="text-xs text-zinc-400">100% local data residency. Your data physically resides on Nigerian soil, protected from foreign jurisdiction and external disruption.</p>
                                </div>
                                <div className="p-4 bg-black/40 rounded-xl border border-zinc-800">
                                    <Lock className="w-6 h-6 text-white mb-3" />
                                    <h4 className="text-sm font-black text-white uppercase mb-2">Operational Sovereignty</h4>
                                    <p className="text-xs text-zinc-400">Complete control over your digital infrastructure. No reliance on foreign middleware that can be throttled or sanctioned.</p>
                                </div>
                                <div className="p-4 bg-black/40 rounded-xl border border-zinc-800">
                                    <Scale className="w-6 h-6 text-white mb-3" />
                                    <h4 className="text-sm font-black text-white uppercase mb-2">Legal Sovereignty</h4>
                                    <p className="text-xs text-zinc-400">Native compliance with NDPA and CBN regulations. We translate Nigerian law directly into cryptographic code.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

// Add Building icon since it wasn't imported from lucide-react in the main import
const Building = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
);

export default IDICEPilotModule;
