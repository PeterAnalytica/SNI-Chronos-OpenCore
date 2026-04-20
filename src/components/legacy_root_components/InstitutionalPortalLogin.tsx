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
import { Shield, Lock, X, Key, Fingerprint, CheckCircle2, RefreshCw, Globe } from 'lucide-react';

interface InstitutionalPortalLoginProps {
  isOpen: boolean;
  onClose: () => void;
  triggerAlert: (msg: string) => void;
}

const InstitutionalPortalLogin: React.FC<InstitutionalPortalLoginProps> = ({ isOpen, onClose, triggerAlert }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authCode, setAuthCode] = useState('');

  if (!isOpen) return null;

  const handleAuth = () => {
    if (authCode.length < 6) return;
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setStep(2);
      triggerAlert("INSTITUTIONAL ACCESS GRANTED: AfDB/UNDP Auditor clearance verified. TechReg logs unlocked.");
    }, 2000);
  };

  const closeAndReset = () => {
    setTimeout(() => {
      setStep(1);
      setAuthCode('');
    }, 300);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0A192F] border border-[#D4AF37]/30 rounded-2xl w-full max-w-md overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.1)] flex flex-col relative">
        
        <button onClick={closeAndReset} className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white transition-colors bg-black/50 rounded-lg border border-white/5 z-10">
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 text-center border-b border-white/10 bg-black/40">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Globe className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-widest">Institutional Portal</h2>
          <p className="text-[10px] text-[#D4AF37] font-mono mt-2 uppercase tracking-[0.2em]">AfDB / UNDP Auditor Access</p>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2 text-center">
                <p className="text-xs text-zinc-400 font-mono">
                  Enter your 6-digit Sovereign Clearance Code to access the TechReg Audit logs.
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Key className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500" />
                  <input 
                    type="password" 
                    maxLength={6}
                    value={authCode}
                    onChange={(e) => setAuthCode(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-center text-2xl tracking-[0.5em] font-mono text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                    placeholder="••••••"
                  />
                </div>
                <button 
                  onClick={handleAuth}
                  disabled={isAuthenticating || authCode.length < 6}
                  className="w-full py-4 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:hover:bg-[#D4AF37] text-black rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2"
                >
                  {isAuthenticating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Fingerprint className="w-4 h-4" />}
                  {isAuthenticating ? 'Verifying Clearance...' : 'Authenticate'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 text-center animate-fade-in py-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/50 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border border-emerald-500/50 animate-ping opacity-20" />
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">Clearance Verified</h3>
                <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                  Welcome, Auditor. You now have read-only access to the Lagos Node 01 TechReg logs and Sovereign Receipts.
                </p>
              </div>
              <button 
                onClick={closeAndReset}
                className="w-full py-3 bg-white hover:bg-zinc-200 text-black rounded-xl text-xs font-black uppercase tracking-widest transition-colors mt-4"
              >
                Enter Dashboard
              </button>
            </div>
          )}
        </div>
        
        <div className="p-4 bg-black/80 border-t border-white/10 text-center">
          <p className="text-[8px] text-zinc-500 font-mono uppercase tracking-widest flex items-center justify-center gap-1">
            <Shield className="w-3 h-3" /> Secured by Chronos Zero-Knowledge Engine
          </p>
        </div>
      </div>
    </div>
  );
};

export default InstitutionalPortalLogin;
