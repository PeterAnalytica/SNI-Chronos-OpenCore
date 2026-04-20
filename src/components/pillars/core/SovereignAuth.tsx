/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Star, Globe, Zap, ArrowRight, LogIn } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export const SovereignAuth: React.FC = () => {
  const { signIn, loading } = useAuth();

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/20 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-zinc-950 border border-zinc-800 p-12 rounded-[64px] relative z-10 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
      >
        <div className="flex justify-center mb-12">
          <div className="w-24 h-24 bg-cyan-600 rounded-[32px] flex items-center justify-center shadow-[0_0_40px_rgba(8,145,178,0.4)]">
            <Star className="w-12 h-12 text-white" />
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">
            SNI <span className="text-zinc-600">/ OS</span>
          </h1>
          <p className="text-sm text-zinc-400 font-mono uppercase tracking-[0.3em]">
            Sovereign Novalex Intelligence
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {[
            { icon: Shield, text: 'Post-Quantum Encrypted' },
            { icon: Globe, text: 'AfCFTA Interoperable' },
            { icon: Zap, text: 'Zero-Latency TechReg' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 text-zinc-500">
              <item.icon className="w-5 h-5 text-cyan-500" />
              <span className="text-xs font-bold uppercase tracking-widest">{item.text}</span>
            </div>
          ))}
        </div>

        <button
          onClick={signIn}
          disabled={loading}
          className="w-full bg-white hover:bg-zinc-200 text-black py-6 rounded-3xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 group shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        >
          {loading ? 'Authenticating...' : 'Connect Sovereign Identity'}
          <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-[10px] text-zinc-600 text-center mt-12 uppercase font-mono tracking-widest leading-relaxed">
          By connecting, you agree to the Sovereign Data Sovereignty Act (NDPA 2026) and the National Security Protocol.
        </p>
      </motion.div>
      
      {/* Footer Branding */}
      <div className="absolute bottom-12 left-0 right-0 text-center">
        <p className="text-[10px] text-zinc-800 font-black uppercase tracking-[0.5em]">
          Powered by Sovereign Novalex Intelligence • SNI
        </p>
      </div>
    </div>
  );
};
