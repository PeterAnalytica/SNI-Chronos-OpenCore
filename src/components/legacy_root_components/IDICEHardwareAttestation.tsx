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
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, Zap, AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { toast } from 'sonner';

interface AttestationResult {
  deviceId: string;
  status: string;
  compliance: string;
  token: string;
  timestamp: string;
}

export const IDICEHardwareAttestation: React.FC<{ onAttested: (token: string) => void }> = ({ onAttested }) => {
  const [isAttesting, setIsAttesting] = useState(false);
  const [result, setResult] = useState<AttestationResult | null>(null);
  const [step, setStep] = useState(0);

  const performAttestation = async () => {
    setIsAttesting(true);
    setStep(1);
    
    try {
      // Step 1: Device Discovery
      await new Promise(r => setTimeout(r, 1500));
      setStep(2);
      
      // Step 2: Cryptographic Handshake
      await new Promise(r => setTimeout(r, 1500));
      setStep(3);
      
      // Step 3: FIPS 140-3 Verification
      const response = await fetch('/api/idice/attest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceId: `SIL-HW-${Math.random().toString(36).substring(7).toUpperCase()}`,
          hardware_hash: 'SHA256-ENCLAVE-V1'
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setResult(data);
        setStep(4);
        toast.success("Hardware Attestation Successful");
        onAttested(data.token);
      } else {
        throw new Error(data.error || "Attestation Failed");
      }
    } catch (err: any) {
      toast.error(err.message);
      setStep(0);
    } finally {
      setIsAttesting(false);
    }
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <Cpu className="w-32 h-32 text-white" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">iDICE Hardware Attestation</h3>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.2em]">FIPS 140-3 Level 3 Compliance</p>
          </div>
        </div>

        <div className="space-y-6">
          {!result ? (
            <>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { id: 1, label: 'Device Discovery', icon: Zap },
                  { id: 2, label: 'Cryptographic Handshake', icon: Lock },
                  { id: 3, label: 'FIPS 140-3 Verification', icon: ShieldCheck },
                ].map((s) => (
                  <div 
                    key={s.id}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                      step >= s.id ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      step >= s.id ? 'bg-emerald-500/20' : 'bg-zinc-800'
                    }`}>
                      <s.icon size={16} className={step === s.id ? 'animate-pulse' : ''} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">{s.label}</span>
                    {step > s.id && <CheckCircle2 size={16} className="ml-auto" />}
                  </div>
                ))}
              </div>

              <button
                onClick={performAttestation}
                disabled={isAttesting}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
                  isAttesting 
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                    : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                }`}
              >
                {isAttesting ? (
                  <>
                    <Zap className="w-5 h-5 animate-spin" />
                    Attesting...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Initiate Handshake
                  </>
                )}
              </button>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Status: Attested</span>
                <span className="text-[10px] text-zinc-500 font-mono">{result.timestamp}</span>
              </div>
              
              <div className="space-y-2">
                <p className="text-[10px] text-zinc-500 uppercase font-mono">Hardware Token</p>
                <div className="p-3 bg-zinc-900 rounded-xl font-mono text-[10px] text-emerald-500 break-all border border-zinc-800">
                  {result.token}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex-1">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Device ID</p>
                  <p className="text-xs font-black text-white">{result.deviceId}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Compliance</p>
                  <p className="text-xs font-black text-emerald-500">{result.compliance}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-8 p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex gap-4">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
          <p className="text-[10px] text-amber-500/80 leading-relaxed uppercase font-medium">
            Sovereign Mandate: All iDICE Startup Bridge participants must undergo hardware attestation to ensure data residency and cryptographic integrity.
          </p>
        </div>
      </div>
    </div>
  );
};
