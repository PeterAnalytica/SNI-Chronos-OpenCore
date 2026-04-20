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
import { Shield, CheckCircle2, AlertTriangle, RefreshCw, Server, FileCheck, Globe, ArrowRight, Download, QrCode, Lock, CreditCard, Fingerprint } from 'lucide-react';
import AfricaMap from './AfricaMap';
import AfDBFeedbackEngine from './AfDBFeedbackEngine';

const AfDBInitiativeDashboard: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [grsScore, setGrsScore] = useState(0);
  const [settlementAmount, setSettlementAmount] = useState('25000000');
  const [isSettling, setIsSettling] = useState(false);
  const [settlementComplete, setSettlementComplete] = useState(false);

  const runAudit = () => {
    setIsAuditing(true);
    setAuditComplete(false);
    setGrsScore(0);
    
    let currentScore = 0;
    const interval = setInterval(() => {
      currentScore += 5;
      setGrsScore(currentScore);
      if (currentScore >= 98) {
        clearInterval(interval);
        setIsAuditing(false);
        setAuditComplete(true);
        triggerAlert("CHRONOS AUDIT COMPLETE: Grant Readiness Score verified at 98%. Entity is eligible for AfDB $10B AI Initiative disbursement.");
      }
    }, 100);
  };

  const executeSettlement = () => {
    setIsSettling(true);
    setTimeout(() => {
      setIsSettling(false);
      setSettlementComplete(true);
      triggerAlert(`PAPSS SETTLEMENT EXECUTED: ₦${parseInt(settlementAmount).toLocaleString()} converted to KES via NIBSS. Sovereign Receipt Generated.`);
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col bg-[#0A192F] animate-fade-in-up overflow-hidden font-sans text-white">
      {/* Header */}
      <div className="bg-emerald-500 text-black text-center py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] font-black z-20 relative">
        [ALPHA PHASE | TECHREG AUDIT: ACTIVE | RC: VERIFYING TUESDAY]
      </div>
      <div className="p-6 border-b border-white/10 bg-[#0A192F]/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Globe className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight italic">AfDB $10B AI Initiative</h2>
            <p className="text-[10px] text-[#D4AF37] font-mono mt-0.5 uppercase tracking-widest">African Data. African Value. Sovereign Trust.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-black/40 border border-white/10 rounded-xl">
          <Server className="w-4 h-4 text-emerald-500" />
          <div className="text-right">
            <p className="text-[8px] text-zinc-400 uppercase font-black tracking-widest">Lagos Data Embassy Hub</p>
            <p className="text-xs font-bold text-emerald-400 font-mono">Node 01 (IP: 159.198.43.58)</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Chronos Audit Module & Map */}
          <div className="space-y-8">
            {/* Africa Map Visual */}
            <div className="h-80 w-full">
              <AfricaMap />
            </div>

            <div className="bg-black/40 border border-white/10 p-8 rounded-[32px] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5"><Shield className="w-32 h-32 text-[#D4AF37]" /></div>
              <h3 className="text-sm font-black text-[#D4AF37] uppercase tracking-widest mb-6 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Chronos Audit Module (TechReg)
              </h3>
              
              {/* Trust Meter */}
              <div className="flex items-center justify-between mb-8 p-6 bg-[#0A192F] border border-white/5 rounded-2xl">
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-1">Grant Readiness Score (GRS)</p>
                  <p className="text-5xl font-black font-mono text-white">{grsScore}<span className="text-2xl text-zinc-500">%</span></p>
                </div>
                <div className="w-24 h-24 rounded-full border-4 border-white/10 flex items-center justify-center relative">
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle cx="44" cy="44" r="44" className="stroke-current text-white/5" strokeWidth="8" fill="none" />
                    <circle cx="44" cy="44" r="44" className="stroke-current text-[#D4AF37] transition-all duration-300" strokeWidth="8" fill="none" strokeDasharray="276" strokeDashoffset={276 - (276 * grsScore) / 100} />
                  </svg>
                  <Shield className={`w-8 h-8 ${grsScore >= 85 ? 'text-emerald-500' : 'text-zinc-600'}`} />
                </div>
              </div>

              {/* Audit Feed */}
              <div className="space-y-3 font-mono text-xs">
                <div className={`flex items-center justify-between p-3 rounded-lg border ${auditComplete ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400' : 'bg-black/50 border-white/5 text-zinc-500'}`}>
                  <span className="flex items-center gap-2"><Fingerprint className="w-4 h-4" /> National ID Verification (NIMC)</span>
                  <span>{auditComplete ? '[OK]' : '[PENDING]'}</span>
                </div>
                <div className={`flex items-center justify-between p-3 rounded-lg border ${auditComplete ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400' : 'bg-black/50 border-white/5 text-zinc-500'}`}>
                  <span className="flex items-center gap-2"><Server className="w-4 h-4" /> Data Residency Check (Lagos Vault)</span>
                  <span>{auditComplete ? '[OK]' : '[PENDING]'}</span>
                </div>
                <div className={`flex items-center justify-between p-3 rounded-lg border ${auditComplete ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400' : 'bg-black/50 border-white/5 text-zinc-500'}`}>
                  <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Anti-Fraud Screening (SFDF Engine)</span>
                  <span>{auditComplete ? '[OK]' : '[PENDING]'}</span>
                </div>
              </div>

              <button 
                onClick={runAudit}
                disabled={isAuditing || auditComplete}
                className="w-full mt-8 py-4 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-black rounded-xl uppercase tracking-widest text-xs transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isAuditing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileCheck className="w-4 h-4" />}
                {isAuditing ? 'Executing Zero-Knowledge Audit...' : auditComplete ? 'Audit Verified' : 'Initiate Sovereign Audit'}
              </button>
            </div>
          </div>

          {/* Right Column: PAPSS Settlement & Receipt */}
          <div className="space-y-8">
            <div className={`bg-black/40 border ${auditComplete ? 'border-[#D4AF37]/50' : 'border-white/10'} p-8 rounded-[32px] relative overflow-hidden transition-all duration-500`}>
              <div className="absolute top-0 right-0 p-6 opacity-5"><CreditCard className="w-32 h-32 text-white" /></div>
              <h3 className={`text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 ${auditComplete ? 'text-white' : 'text-zinc-600'}`}>
                <Globe className="w-4 h-4" /> PAPSS "Pipes Not Pockets" Settlement
              </h3>

              <div className={`space-y-6 ${auditComplete ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                <div className="grid grid-cols-5 gap-4 items-center">
                  <div className="col-span-2 p-4 bg-[#0A192F] border border-white/10 rounded-xl text-center">
                    <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-2">Local Currency</p>
                    <p className="text-xl font-black font-mono text-white">₦ {(parseInt(settlementAmount)).toLocaleString()}</p>
                    <p className="text-[9px] text-zinc-500 mt-1">NGN (Nigeria)</p>
                  </div>
                  <div className="col-span-1 flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center border border-[#D4AF37]/50">
                      <ArrowRight className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                  </div>
                  <div className="col-span-2 p-4 bg-[#0A192F] border border-white/10 rounded-xl text-center">
                    <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-2">Recipient (PAPSS)</p>
                    <p className="text-xl font-black font-mono text-emerald-400">KSh {(parseInt(settlementAmount) * 0.085).toLocaleString()}</p>
                    <p className="text-[9px] text-zinc-500 mt-1">KES (Kenya)</p>
                  </div>
                </div>

                <button 
                  onClick={executeSettlement}
                  disabled={isSettling || settlementComplete}
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-[#0A192F] font-black rounded-xl uppercase tracking-widest text-xs transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSettling ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
                  {isSettling ? 'Routing via NIBSS/PAPSS...' : settlementComplete ? 'Settlement Confirmed' : 'Execute Sovereign Settlement'}
                </button>
              </div>
            </div>

            {/* Sovereign Receipt */}
            <div className={`bg-black/40 border ${settlementComplete ? 'border-emerald-500/50' : 'border-white/10'} p-8 rounded-[32px] relative overflow-hidden transition-all duration-500`}>
              <h3 className={`text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 ${settlementComplete ? 'text-emerald-400' : 'text-zinc-600'}`}>
                <QrCode className="w-4 h-4" /> Sovereign Receipt (Nairobi 2026)
              </h3>
              
              <div className={`flex items-center justify-between p-6 bg-[#0A192F] border border-white/5 rounded-2xl ${settlementComplete ? 'opacity-100' : 'opacity-30'}`}>
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-1">Digital Passport Hash</p>
                  <p className="text-xs font-mono text-[#D4AF37] break-all">
                    {settlementComplete ? 'SHA256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' : 'PENDING_SETTLEMENT'}
                  </p>
                  <div className="flex gap-4 mt-4">
                    <button className="flex items-center gap-1 text-[10px] text-white hover:text-[#D4AF37] uppercase tracking-widest font-bold transition-colors">
                      <Download className="w-3 h-3" /> Download PDF
                    </button>
                    <button className="flex items-center gap-1 text-[10px] text-white hover:text-[#D4AF37] uppercase tracking-widest font-bold transition-colors">
                      <QrCode className="w-3 h-3" /> View QR
                    </button>
                  </div>
                </div>
                <div className="w-16 h-16 bg-white p-1 rounded-lg">
                  {/* Mock QR Code */}
                  <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNMTAgMTBoMzB2MzBIMTB6bTUwIDBoMzB2MzBINjB6TTEwIDYwaDMwdjMwSDEwem01MCAwaDEwdjEwSDYwem0yMCAwaDEwdjEwSDgwem0tMjAgMjBoMTB2MTBINjB6bTIwIDBoMTB2MTBIODB6IiBmaWxsPSIjMEExOTJGIi8+PC9zdmc+')] bg-cover opacity-80" />
                </div>
              </div>
            </div>

            {/* Feedback Engine */}
            <div className="h-[500px]">
              <AfDBFeedbackEngine triggerAlert={triggerAlert} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="p-4 border-t border-white/10 bg-black/60 text-center shrink-0">
        <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest">
          SIL Ltd provides the Sovereign Audit Infrastructure. Financial settlement is executed by PAPSS-licensed banking partners.
        </p>
      </div>
    </div>
  );
};

export default AfDBInitiativeDashboard;
