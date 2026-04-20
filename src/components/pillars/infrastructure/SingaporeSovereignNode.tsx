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
import { TaxTag, SovereignAudit } from '../../../types';
import { tagExpenditure, processAudit, NAIIP_PROPOSAL, KAMPONG_AI_EOI } from '../../../lib/sovereign/singapore';

export const SingaporeSovereignNode = () => {
  const [taxTags, setTaxTags] = useState<TaxTag[]>([
    { id: '1', tag: '#EIS-2026-AI', amount: 12500, description: 'Gemini 3 API Compute (R&D)', timestamp: '2026-03-30T10:00:00Z' },
    { id: '2', tag: '#EIS-2026-AI', amount: 8500, description: 'Sovereign Node Dev Hours', timestamp: '2026-03-30T14:30:00Z' },
  ]);

  const [audits, setAudits] = useState<SovereignAudit[]>([
    { 
      id: 'AUD-SG-001', 
      timestamp: '2026-03-30T15:00:00Z', 
      amount: 12500, 
      currency: 'SGD', 
      status: 'flagged', 
      reasoningHash: 'SHA256:8f9a...3b2c (High-velocity cross-border settlement)', 
      requiresHitl: true 
    },
  ]);

  const [showProposal, setShowProposal] = useState<'naiip' | 'jtc' | null>(null);

  const simulateAudit = () => {
    const newAudit = processAudit(15000, 'SGD', 'Cross-border trade settlement audit (Singapore-Nigeria Corridor)');
    setAudits([newAudit, ...audits]);
  };

  const simulateExpenditure = () => {
    const newTag = tagExpenditure(5000, 'Gemini 3 Latency Optimization (R&D)');
    setTaxTags([newTag, ...taxTags]);
  };

  const totalEIS = taxTags.reduce((sum, tag) => sum + tag.amount, 0);

  return (
    <div className="space-y-8 p-6 bg-slate-950 rounded-3xl border border-slate-800 relative overflow-hidden">
      {/* 🇸🇬 SINGAPORE SOVEREIGN HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <span className="text-red-500">🇸🇬</span> Singapore Sovereign Node
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-slate-400 font-mono text-[10px] uppercase tracking-widest">ACRA SSIC: 62019 (AI R&D)</p>
            <span className="text-[8px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded border border-slate-700">
              SSIC 2025 Transition: May 9, 2026
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={simulateExpenditure}
            className="bg-red-900/30 text-red-400 px-3 py-1 rounded-full text-[10px] font-bold border border-red-500/30 hover:bg-red-900/50 transition-all"
          >
            + SIMULATE R&D EXPENSE
          </button>
          <button 
            onClick={simulateAudit}
            className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-500/30 hover:bg-blue-900/50 transition-all"
          >
            + SIMULATE AUDIT
          </button>
        </div>
      </div>

      {/* 📊 EIS 400% TAX-TAGGING ENGINE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">EIS 400% Tax Ledger</h3>
            <span className="text-[10px] text-red-400 font-mono">Budget 2026 Active</span>
          </div>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {taxTags.map(tag => (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={tag.id} 
                className="flex justify-between items-center p-3 bg-black/40 rounded-lg border-l-2 border-red-500"
              >
                <div>
                  <p className="text-sm text-white font-bold">{tag.tag}</p>
                  <p className="text-[10px] text-slate-500">{tag.description}</p>
                </div>
                <p className="text-red-400 font-mono text-sm">S${tag.amount.toLocaleString()}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold">Total AI Expenditure</p>
              <p className="text-xl font-black text-white">S${totalEIS.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-green-500 uppercase font-bold">Est. Tax Deduction</p>
              <p className="text-lg font-black text-green-400">S${(totalEIS * 4).toLocaleString()}</p>
            </div>
          </div>
          <button className="w-full mt-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black transition-all uppercase tracking-widest">
            Export IRAS-Compliant CSV
          </button>
        </div>

        {/* ⚖️ MAS AGENTIC GOVERNANCE (HITL) */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">MAS Agentic Governance</h3>
            <span className="text-[10px] text-blue-400 font-mono">Explainability Active</span>
          </div>
          <div className="space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
            {audits.map(audit => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={audit.id} 
                className="p-4 bg-black/40 rounded-xl border border-slate-800"
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[10px] font-mono text-blue-400">{audit.id}</p>
                  {audit.requiresHitl && (
                    <span className="bg-red-900/50 text-red-400 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-tighter animate-pulse">SOVEREIGN BLOCK</span>
                  )}
                </div>
                <p className="text-lg font-black text-white mb-1">{audit.currency} {audit.amount.toLocaleString()}</p>
                <div className="bg-slate-950 p-2 rounded border border-slate-800 mb-3">
                  <p className="text-[8px] text-slate-500 font-mono uppercase mb-1">Reasoning Hash</p>
                  <p className="text-[9px] text-blue-300 font-mono truncate">{audit.reasoningHash}</p>
                </div>
                
                {audit.requiresHitl && (
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-black transition-all uppercase tracking-widest">
                        Approve (B. Peter)
                      </button>
                      <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[10px] font-black transition-all uppercase tracking-widest">
                        Forensic Audit
                      </button>
                    </div>
                    <p className="text-[8px] text-slate-500 text-center italic">
                      Requires manual authorization in the <span className="text-blue-400 font-bold">Sovereign Checkpoint</span>
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 📄 MISSION PROPOSALS & APPLICATIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-widest">NAIIP Mission Proposal</h3>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            Positioning SIL Ltd as a Finance Sector Mission Partner to support 10,000 Singaporean SMEs with Chronos-Lite forensic auditing.
          </p>
          <button 
            onClick={() => setShowProposal('naiip')}
            className="text-blue-400 text-[10px] font-black uppercase tracking-widest hover:underline"
          >
            View BGP Application Draft →
          </button>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-widest">Kampong AI @ one-north</h3>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            Expression of Interest for JTC LaunchPad. Focus: DPI TechReg and Sovereign Data Residency.
          </p>
          <button 
            onClick={() => setShowProposal('jtc')}
            className="text-blue-400 text-[10px] font-black uppercase tracking-widest hover:underline"
          >
            View EOI Document →
          </button>
        </div>
      </div>

      {/* 📋 PROPOSAL MODAL OVERLAY */}
      <AnimatePresence>
        {showProposal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-slate-900 w-full max-w-2xl max-h-[80vh] rounded-3xl border border-slate-800 flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <h3 className="text-lg font-black text-white uppercase tracking-widest">
                  {showProposal === 'naiip' ? 'NAIIP Mission Proposal' : 'JTC Kampong AI EOI'}
                </h3>
                <button onClick={() => setShowProposal(null)} className="text-slate-500 hover:text-white text-2xl">×</button>
              </div>
              <div className="p-8 overflow-y-auto custom-scrollbar">
                <pre className="text-[11px] text-slate-300 font-mono whitespace-pre-wrap leading-relaxed bg-black/40 p-6 rounded-2xl border border-slate-800">
                  {showProposal === 'naiip' ? NAIIP_PROPOSAL : KAMPONG_AI_EOI}
                </pre>
              </div>
              <div className="p-6 border-t border-slate-800 flex gap-4">
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(showProposal === 'naiip' ? NAIIP_PROPOSAL : KAMPONG_AI_EOI);
                    alert('Text copied to clipboard for BGP/JTC submission.');
                  }}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                >
                  Copy to Clipboard
                </button>
                <button 
                  onClick={() => setShowProposal(null)}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
