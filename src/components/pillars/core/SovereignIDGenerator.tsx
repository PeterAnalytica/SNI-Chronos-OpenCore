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
import { Jurisdiction } from '../../../types';

export const SovereignIDGenerator = () => {
  const [name, setName] = useState('');
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction>('NIGERIA');
  const [vNIN, setVNIN] = useState('');
  const [generatedId, setGeneratedId] = useState<string | null>(null);

  const generateID = () => {
    if (!name || !vNIN) return;
    const prefix = jurisdiction.substring(0, 2).toUpperCase();
    const random = Math.floor(1000 + Math.random() * 9000);
    const id = `SNI-${prefix}-${random}-${vNIN.substring(vNIN.length - 4)}`;
    setGeneratedId(id);
  };

  return (
    <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl">
      <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
        <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
        SNI SOVEREIGN ID GENERATOR
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* 📝 INPUT FORM */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Bamidele Peter"
              className="w-full bg-slate-900 border border-slate-800 p-4 rounded-2xl text-white focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Jurisdiction</label>
            <select 
              value={jurisdiction} 
              onChange={(e) => setJurisdiction(e.target.value as Jurisdiction)}
              className="w-full bg-slate-900 border border-slate-800 p-4 rounded-2xl text-white focus:border-blue-500 outline-none transition-all"
            >
              <option value="Nigeria">Nigeria</option>
              <option value="Singapore">Singapore</option>
              <option value="UK">UK</option>
              <option value="EU">EU</option>
              <option value="Canada">Canada</option>
              <option value="USA">USA</option>
              <option value="India">India</option>
              <option value="China">China</option>
              <option value="UAE">UAE</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">vNIN / Identity Anchor</label>
            <input 
              type="text" 
              value={vNIN} 
              onChange={(e) => setVNIN(e.target.value)}
              placeholder="11-16 Digit Identity Anchor"
              className="w-full bg-slate-900 border border-slate-800 p-4 rounded-2xl text-white focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <button 
            onClick={generateID}
            disabled={!name || !vNIN}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-2xl text-sm font-black transition-all uppercase tracking-widest"
          >
            Generate Sovereign ID
          </button>
        </div>

        {/* 🆔 ID CARD PREVIEW */}
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait">
            {generatedId ? (
              <motion.div
                key={generatedId}
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                className="w-full max-w-sm aspect-[1.6/1] bg-gradient-to-br from-blue-600 to-indigo-900 rounded-3xl p-8 shadow-[0_20px_50px_rgba(59,130,246,0.3)] border border-blue-400/30 relative overflow-hidden"
              >
                {/* Holographic Accents */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl font-black text-white border border-white/20">
                    SNI
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">Sovereign Identity</p>
                    <p className="text-[8px] text-blue-300 font-mono uppercase">{jurisdiction} Node</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[8px] text-blue-300 uppercase font-bold tracking-widest mb-1">Employee Name</p>
                    <p className="text-xl font-black text-white uppercase truncate">{name}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-blue-300 uppercase font-bold tracking-widest mb-1">ID Number</p>
                    <p className="text-lg font-mono text-white tracking-tighter">{generatedId}</p>
                  </div>
                </div>

                <div className="absolute bottom-8 right-8">
                  <div className="w-12 h-12 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center">
                    <div className="w-8 h-8 bg-white/20 rounded-sm" /> {/* Mock QR */}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="w-full max-w-sm aspect-[1.6/1] bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl mb-4 flex items-center justify-center text-slate-600 text-3xl">
                  👤
                </div>
                <p className="text-slate-500 text-sm font-mono">Complete the form to generate your Sovereign ID Card</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
