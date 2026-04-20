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
import { Shield, Lock, Cpu, Database, CheckCircle, AlertCircle, RefreshCw, Fingerprint, History } from 'lucide-react';
import { nsiaService } from '../../services/nsiaService';
import { ASVEntry, LedgerBlock } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * NSIAModule Component
 * Demonstrates the NIN-Sovereign Identity Anchor (NSIA) v1.0 Triple-Lock Sequence.
 */
const NSIAModule: React.FC = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState<number>(0);
    const [entry, setEntry] = useState<ASVEntry | null>(null);
    const [ledgerBlock, setLedgerBlock] = useState<LedgerBlock | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [showLedger, setShowLedger] = useState(false);

    const handleAnchorIdentity = async () => {
        setIsProcessing(true);
        setError(null);
        setEntry(null);
        setLedgerBlock(null);
        setShowLedger(false);
        setStep(1);

        try {
            // Simulated identity data (Raw PII)
            const identityData = {
                name: "Oluwaseun Adewale",
                nin: "12345678901",
                bvn: "2233445566",
                phone: "+2348012345678",
                jurisdiction: "NG"
            };

            // Gate Alpha Simulation
            await new Promise(resolve => setTimeout(resolve, 1500));
            setStep(2);

            // Gate Gamma Simulation
            await new Promise(resolve => setTimeout(resolve, 1500));
            setStep(3);

            // Gate Beta Simulation
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Execute the Triple-Lock Sequence via the service
            const result = await nsiaService.anchorIdentity(identityData);
            setEntry(result.entry);
            setLedgerBlock(result.ledger_block);
            setStep(4);
        } catch (err: any) {
            setError(err.message);
            setStep(-1);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 overflow-hidden relative">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-emerald-500" />
                    NIN-Sovereign Identity Anchor (NSIA) v1.0
                </h3>
                <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">
                    Triple-Lock Active
                </span>
            </div>

            <div className="space-y-4">
                {/* Visual Indicators for the 3 Gates */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${step >= 1 ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-zinc-800 bg-black/20'}`}>
                        <Cpu className={`w-5 h-5 ${step >= 1 ? 'text-emerald-500' : 'text-zinc-600'}`} />
                        <span className="text-[8px] font-black uppercase tracking-widest text-center">Gate Alpha: Hardware</span>
                    </div>
                    <div className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${step >= 2 ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-zinc-800 bg-black/20'}`}>
                        <Shield className={`w-5 h-5 ${step >= 2 ? 'text-emerald-500' : 'text-zinc-600'}`} />
                        <span className="text-[8px] font-black uppercase tracking-widest text-center">Gate Gamma: Jurisdictional</span>
                    </div>
                    <div className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${step >= 3 ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-zinc-800 bg-black/20'}`}>
                        <Lock className={`w-5 h-5 ${step >= 3 ? 'text-emerald-500' : 'text-zinc-600'}`} />
                        <span className="text-[8px] font-black uppercase tracking-widest text-center">Gate Beta: Cryptographic</span>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div 
                            key="start"
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            className="text-center py-4"
                        >
                            <p className="text-xs text-zinc-500 mb-6 italic leading-relaxed">
                                Ready to anchor identity in the Sovereign Vault. This process enforces hardware attestation, jurisdictional redaction, and hybrid PQC wrapping to ensure absolute jurisdictional integrity.
                            </p>
                            <button 
                                onClick={handleAnchorIdentity}
                                className="w-full py-3 bg-emerald-500 text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                            >
                                <Fingerprint className="w-4 h-4" />
                                Initiate Identity Anchor
                            </button>
                        </motion.div>
                    )}

                    {isProcessing && (
                        <motion.div 
                            key="processing"
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            className="space-y-4 py-4"
                        >
                            <div className="flex items-center gap-3 p-3 bg-black/40 border border-zinc-800 rounded-xl">
                                <RefreshCw className="w-4 h-4 text-emerald-500 animate-spin" />
                                <div className="flex-1">
                                    <p className="text-[10px] font-black text-white uppercase tracking-widest">
                                        {step === 1 && "Gate Alpha: Verifying TEE (Remote Attestation)..."}
                                        {step === 2 && "Gate Gamma: Executing Privacy Diode Redaction..."}
                                        {step === 3 && "Gate Beta: Applying Hybrid PQC Wrap..."}
                                    </p>
                                    <div className="w-full bg-zinc-800 h-1 rounded-full mt-2 overflow-hidden">
                                        <motion.div 
                                            className="bg-emerald-500 h-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                                            animate={{ width: `${(step / 3) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <p className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest text-center animate-pulse">
                                SECURE_ENCLAVE_COMMUNICATION_ACTIVE...
                            </p>
                        </motion.div>
                    )}

                    {step === 4 && entry && (
                        <motion.div 
                            key="complete"
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            className="space-y-4"
                        >
                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-emerald-500" />
                                <div>
                                    <p className="text-xs font-black text-white uppercase tracking-widest">Identity Anchored</p>
                                    <p className="text-[9px] text-emerald-500/70 font-mono uppercase tracking-widest">ASV_ENTRY_SUCCESS // NDPA_COMPLIANT</p>
                                </div>
                            </div>

                            <div className="bg-black/60 border border-zinc-800 rounded-xl p-4 font-mono text-[9px] space-y-2 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-2 opacity-10">
                                    <Database className="w-12 h-12 text-emerald-500" />
                                </div>
                                <div className="flex justify-between relative z-10">
                                    <span className="text-zinc-500">DID:</span>
                                    <span className="text-emerald-400">{entry.did}</span>
                                </div>
                                <div className="flex justify-between relative z-10">
                                    <span className="text-zinc-500">ALGO_STACK:</span>
                                    <span className="text-zinc-300">{entry.encrypted_payload.algorithm_stack.join(', ')}</span>
                                </div>
                                <div className="flex justify-between relative z-10">
                                    <span className="text-zinc-500">PQC_KEY:</span>
                                    <span className="text-zinc-300 truncate ml-4">{entry.encrypted_payload.pqc_wrapped_key}</span>
                                </div>
                                <div className="pt-2 border-t border-zinc-800 relative z-10">
                                    <p className="text-zinc-500 mb-1">CIPHER_TEXT (AES-256-GCM):</p>
                                    <p className="text-zinc-400 break-all leading-relaxed">{entry.encrypted_payload.cipher_text.substring(0, 120)}...</p>
                                </div>
                            </div>

                            {ledgerBlock && (
                                <div className="space-y-2">
                                    <button 
                                        onClick={() => setShowLedger(!showLedger)}
                                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-emerald-500 transition-colors"
                                    >
                                        <History className="w-3 h-3" />
                                        {showLedger ? 'Hide Chronos Ledger Block' : 'View Chronos Ledger Block'}
                                    </button>
                                    
                                    <AnimatePresence>
                                        {showLedger && (
                                            <motion.div 
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 font-mono text-[8px] space-y-2">
                                                    <div className="flex justify-between">
                                                        <span className="text-emerald-500/60 uppercase">Event ID:</span>
                                                        <span className="text-emerald-400">{ledgerBlock.event_id}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-emerald-500/60 uppercase">DID Ref:</span>
                                                        <span className="text-emerald-400">{ledgerBlock.did_ref}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-emerald-500/60 uppercase mb-1">Logic Rationale:</p>
                                                        <p className="text-zinc-300 italic">"{ledgerBlock.logic_rationale}"</p>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-emerald-500/60 uppercase">Merkle Root:</span>
                                                        <span className="text-emerald-400">{ledgerBlock.hash_merkle_root}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-emerald-500/60 uppercase">Timestamp:</span>
                                                        <span className="text-zinc-400">{ledgerBlock.timestamp_utc}</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}

                            <button 
                                onClick={() => setStep(0)}
                                className="w-full py-2 border border-zinc-800 text-zinc-400 font-black uppercase tracking-widest text-[10px] rounded-lg hover:text-white hover:border-zinc-700 transition-all"
                            >
                                Reset Anchor Module
                            </button>
                        </motion.div>
                    )}

                    {step === -1 && (
                        <motion.div 
                            key="error"
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3"
                        >
                            <AlertCircle className="w-5 h-5 text-red-500" />
                            <div>
                                <p className="text-xs font-black text-white uppercase tracking-widest">Security Violation</p>
                                <p className="text-[9px] text-red-500/70 font-mono uppercase tracking-widest">{error}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default NSIAModule;
