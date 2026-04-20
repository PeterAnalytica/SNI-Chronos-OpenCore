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
import { motion } from 'framer-motion';
import { Scale, Globe, FileText, CheckCircle2, AlertTriangle, Gavel, RefreshCw, ArrowRightLeft } from 'lucide-react';

export const AfCFTAArbitration: React.FC = () => {
  const [disputeData, setDisputeData] = useState({
    transactionId: '',
    plaintiff: '',
    defendant: '',
    claimAmount: '',
    disputeReason: 'NON_DELIVERY'
  });
  
  const [isArbitrating, setIsArbitrating] = useState(false);
  const [verdict, setVerdict] = useState<any>(null);

  const runArbitration = () => {
    if (!disputeData.transactionId) return;
    setIsArbitrating(true);
    
    // Simulate Chronos AI Arbitration
    setTimeout(() => {
      const isRefund = Math.random() > 0.5;
      setVerdict({
        caseId: `ARB-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
        decision: isRefund ? 'RULING_FOR_PLAINTIFF' : 'RULING_FOR_DEFENDANT',
        action: isRefund ? 'INITIATE_PAPSS_REFUND' : 'RELEASE_FUNDS_TO_VENDOR',
        confidenceScore: (Math.random() * (99.9 - 95.0) + 95.0).toFixed(2),
        evidenceHashed: `0x${Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('')}`,
        timestamp: new Date().toISOString()
      });
      setIsArbitrating(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-900/30 border border-cyan-500/30 rounded-xl">
            <Scale className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              AfCFTA Smart Arbitration
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Automated Cross-Border Dispute Resolution
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Input Panel */}
        <div className="glass-card p-6 border border-zinc-800 flex flex-col">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            Lodge Trade Dispute
          </h3>
          
          <div className="space-y-4 flex-1">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">PAPSS Transaction ID</label>
              <input 
                type="text" 
                placeholder="e.g. PAPSS-2026-847291"
                value={disputeData.transactionId} 
                onChange={e => setDisputeData({...disputeData, transactionId: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Plaintiff (Buyer)</label>
                <input 
                  type="text" 
                  value={disputeData.plaintiff} 
                  onChange={e => setDisputeData({...disputeData, plaintiff: e.target.value})} 
                  className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Defendant (Seller)</label>
                <input 
                  type="text" 
                  value={disputeData.defendant} 
                  onChange={e => setDisputeData({...disputeData, defendant: e.target.value})} 
                  className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none" 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Disputed Amount (₦)</label>
                <input 
                  type="number" 
                  value={disputeData.claimAmount} 
                  onChange={e => setDisputeData({...disputeData, claimAmount: e.target.value})} 
                  className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Reason</label>
                <select 
                  value={disputeData.disputeReason} 
                  onChange={e => setDisputeData({...disputeData, disputeReason: e.target.value})} 
                  className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none"
                >
                  <option value="NON_DELIVERY">Non-Delivery of Goods</option>
                  <option value="DEFECTIVE_GOODS">Defective/Counterfeit Goods</option>
                  <option value="SLA_BREACH">SLA Breach (Services)</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            onClick={runArbitration} 
            disabled={isArbitrating || !disputeData.transactionId} 
            className="w-full mt-6 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold uppercase tracking-widest py-4 rounded transition-colors flex justify-center items-center gap-2"
          >
            {isArbitrating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Gavel className="w-5 h-5" />}
            {isArbitrating ? 'Chronos Analyzing Evidence...' : 'Initiate Sovereign Arbitration'}
          </button>
        </div>

        {/* Output Panel */}
        <div className="glass-card p-6 border border-zinc-800 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
          
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            Chronos Tribunal Verdict
          </h3>

          {!verdict && !isArbitrating && (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 space-y-4">
              <Scale className="w-16 h-16 opacity-20" />
              <p className="text-sm uppercase tracking-widest text-center max-w-xs">
                Awaiting Dispute Parameters. Smart Contract execution will appear here.
              </p>
            </div>
          )}

          {isArbitrating && (
             <div className="flex-1 flex flex-col items-center justify-center text-cyan-500 space-y-6">
               <RefreshCw className="w-12 h-12 animate-spin opacity-50" />
               <div className="space-y-2 text-center font-mono text-xs">
                 <p className="animate-pulse">Fetching ASV Cryptographic Logs...</p>
                 <p className="animate-pulse" style={{ animationDelay: '0.5s' }}>Verifying PAPSS Escrow Status...</p>
                 <p className="animate-pulse" style={{ animationDelay: '1s' }}>Applying AfCFTA Trade Protocols...</p>
               </div>
             </div>
          )}

          {verdict && !isArbitrating && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex-1 space-y-6">
              <div className={`p-6 rounded-xl border text-center ${verdict.decision === 'RULING_FOR_PLAINTIFF' ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-amber-900/20 border-amber-500/30'}`}>
                <Gavel className={`w-12 h-12 mx-auto mb-3 ${verdict.decision === 'RULING_FOR_PLAINTIFF' ? 'text-emerald-500' : 'text-amber-500'}`} />
                <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Final Verdict</div>
                <div className={`text-xl font-black tracking-widest ${verdict.decision === 'RULING_FOR_PLAINTIFF' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {verdict.decision.replace(/_/g, ' ')}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Automated Action</p>
                  <p className="text-sm font-bold text-white flex items-center gap-2">
                    <ArrowRightLeft className="w-4 h-4 text-cyan-400" />
                    {verdict.action.replace(/_/g, ' ')}
                  </p>
                </div>
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">AI Confidence Score</p>
                  <p className="text-xl font-black text-cyan-400 font-mono">{verdict.confidenceScore}%</p>
                </div>
              </div>

              <div className="bg-black p-4 rounded-lg border border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-mono uppercase mb-2">Cryptographic Evidence Hash (ASV)</p>
                <p className="text-xs font-mono text-zinc-400 break-all">{verdict.evidenceHashed}</p>
              </div>

              <div className="text-center pt-4 border-t border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                  Case ID: {verdict.caseId} | Executed: {new Date(verdict.timestamp).toLocaleString()}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
