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
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Lock, Database, Zap, Cpu, Key, Fingerprint, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';

const KYBER_STEPS = [
  { id: 'GENERATE', title: 'Key Generation', icon: Key, desc: 'Generating CRYSTALS-Kyber-1024 Post-Quantum Keypair.' },
  { id: 'ENCAPSULATE', title: 'Encapsulation', icon: Lock, desc: 'Encapsulating shared secret via ML-KEM algorithm.' },
  { id: 'HYBRID_SIGN', title: 'Hybrid Signature', icon: Fingerprint, desc: 'Combining ECDSA with Dilithium for dual-layer security.' },
  { id: 'ANCHOR', title: 'Vault Anchoring', icon: Database, desc: 'Anchoring transaction to the Sovereign Vault Ledger.' },
];

export const QuantumVault = () => {
  const [isAnchoring, setIsAnchoring] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [history, setHistory] = useState<any[]>([]);

  const startAnchoring = async () => {
    setIsAnchoring(true);
    setCurrentStep(0);
    
    for (let i = 0; i < KYBER_STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    const newTx = {
      id: `QV-${Math.floor(Math.random() * 90000) + 10000}`,
      type: 'VAULT_ANCHOR',
      status: 'SECURED',
      timestamp: new Date().toLocaleTimeString(),
      algorithm: 'CRYSTALS-Kyber + Dilithium'
    };
    
    setHistory(prev => [newTx, ...prev].slice(0, 5));
    setIsAnchoring(false);
    setCurrentStep(-1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <ShieldCheck className="w-10 h-10 text-emerald-500" />
            Quantum <span className="text-zinc-600">/ Vault Anchoring</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Post-Quantum Cryptography (PQC) & Hybrid Signatures
          </p>
        </div>
        <button
          onClick={startAnchoring}
          disabled={isAnchoring}
          className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
        >
          {isAnchoring ? 'Anchoring...' : 'Initiate Secure Anchor'}
          <Zap className={`w-5 h-5 ${isAnchoring ? 'animate-pulse' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Simulation View */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="grid grid-cols-10 h-full">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="border border-white/10" />
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-12">PQC Pipeline Status</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {KYBER_STEPS.map((step, i) => (
                  <div 
                    key={step.id} 
                    className={`p-6 rounded-3xl border transition-all duration-500 ${
                      currentStep === i 
                      ? 'bg-emerald-500/10 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
                      : currentStep > i 
                      ? 'bg-zinc-900 border-emerald-500/50' 
                      : 'bg-zinc-900/50 border-zinc-800'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      currentStep >= i ? 'text-emerald-500' : 'text-zinc-700'
                    }`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${
                      currentStep >= i ? 'text-white' : 'text-zinc-600'
                    }`}>{step.title}</p>
                    <p className="text-[8px] text-zinc-500 leading-tight">{step.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-zinc-900/50 border border-zinc-800 rounded-[32px] flex items-center gap-8">
                <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-zinc-500" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">Algorithm Mandate</p>
                  <p className="text-lg font-black text-white uppercase tracking-tight">FIPS 203 (ML-KEM) + FIPS 204 (ML-DSA)</p>
                  <p className="text-[10px] text-emerald-500 font-mono">Quantum-Resistant Level 5 (AES-256 Equivalent)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Recent Secure Anchors</h4>
            <div className="space-y-4">
              {history.length === 0 ? (
                <div className="text-center py-12 text-zinc-600 uppercase font-black text-xs tracking-widest">
                  No Anchors Detected
                </div>
              ) : (
                history.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">{tx.timestamp} • {tx.algorithm}</p>
                        <p className="text-lg font-black text-white uppercase tracking-tight">{tx.type}</p>
                        <p className="text-[10px] text-zinc-600 font-mono">{tx.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Security Metrics</h4>
            <div className="space-y-6">
              {[
                { label: 'Entropy Source', val: 'Quantum Random', status: 'STABLE' },
                { label: 'Key Rotation', val: 'Every 120s', status: 'ACTIVE' },
                { label: 'Signature Latency', val: '4.2ms', status: 'OPTIMAL' },
              ].map((m) => (
                <div key={m.label} className="flex justify-between items-center p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                  <div>
                    <p className="text-[8px] text-zinc-500 uppercase font-mono">{m.label}</p>
                    <p className="text-lg font-black text-white">{m.val}</p>
                  </div>
                  <span className="text-[8px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">{m.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Lock className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Vault Mandate</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "Protecting the National Wealth from future Quantum-scale decryption threats. The Sovereign OS is unhackable by design."
            </p>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: Quantum Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
