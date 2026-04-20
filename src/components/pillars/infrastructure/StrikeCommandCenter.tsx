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
import { Target, Zap, FileText, TrendingUp, ShieldCheck, Send } from 'lucide-react';

const INDUSTRIES = [
  { id: 'fintech', name: 'FinTech & Banking', painPoint: 'Transaction reconciliation errors & WHT leakage' },
  { id: 'logistics', name: 'Logistics & Supply Chain', painPoint: 'Vendor fraud & cross-border tariff miscalculations' },
  { id: 'manufacturing', name: 'Manufacturing', painPoint: 'Supply chain tax inefficiencies & payroll compliance' },
  { id: 'stategov', name: 'State Government (MDA)', painPoint: 'IGR (Internally Generated Revenue) leakage & ghost workers' }
];

export const StrikeCommandCenter: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposal, setProposal] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setProposal(null);
    
    // Simulate AI generation time
    setTimeout(() => {
      const industry = INDUSTRIES.find(i => i.id === selectedIndustry);
      setProposal(`EXECUTIVE PROPOSAL: ZERO-RISK FORENSIC AUDIT
Target Sector: ${industry?.name}
Identified Vulnerability: ${industry?.painPoint}

THE PROBLEM:
In the current fiscal environment, ${industry?.name} entities are losing between 4% to 9% of gross revenue to hidden operational leakage, specifically in ${industry?.painPoint.toLowerCase()}. Traditional audits are retrospective and sample-based, missing micro-anomalies at scale.

THE SIL LTD SOLUTION (CHRONOS AI):
We deploy Chronos, our proprietary Sovereign Forensic AI, to ingest 90 days of your historical transaction and vendor data. Chronos does not sample; it analyzes 100% of transactions against real-time regulatory code (NDPA 2023, Finance Act 2026).

THE "ZERO-RISK" COMMERCIAL MODEL:
1. Zero Upfront Cost: We do not charge an integration or consulting fee.
2. Zero-Knowledge Privacy: Data is processed on-soil (Nigeria) using cryptographic masking. No PII is exposed.
3. Performance-Based: We only invoice a 15% success fee on the actual, verifiable capital we recover or the immediate tax-shield savings we generate. If we find nothing, you pay nothing, and you receive a free cryptographic certificate of fiscal health.

NEXT STEP:
Authorize a secure, read-only data bridge for a 7-day PoV (Proof of Value) sprint.`);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-red-900/30 space-y-6 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-red-600/10 blur-3xl rounded-full pointer-events-none" />

      <div className="flex justify-between items-start">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Target className="w-4 h-4 text-red-500" />
          Strike Command Center: Client Acquisition
        </h3>
        <div className="flex items-center gap-2 bg-red-950/50 border border-red-900/50 px-3 py-1 rounded-full">
          <Zap className="w-3 h-3 text-red-500 animate-pulse" />
          <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Strike Protocol Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4 md:col-span-1">
          <p className="text-xs text-zinc-400 font-mono">Select Target Industry for PoV Generation:</p>
          <div className="space-y-2">
            {INDUSTRIES.map(ind => (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.id)}
                className={`w-full p-3 rounded-lg border text-left transition-all flex flex-col gap-1 ${
                  selectedIndustry === ind.id 
                    ? 'bg-red-900/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.15)]' 
                    : 'bg-black border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <span className={`text-xs font-bold ${selectedIndustry === ind.id ? 'text-red-400' : 'text-zinc-300'}`}>
                  {ind.name}
                </span>
                <span className="text-[10px] text-zinc-500 line-clamp-1">{ind.painPoint}</span>
              </button>
            ))}
          </div>
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? <Zap className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
            {isGenerating ? 'Generating Strike Pitch...' : 'Generate PoV Proposal'}
          </button>
        </div>

        <div className="md:col-span-2 bg-black rounded-lg border border-zinc-800 p-4 relative min-h-[300px]">
          {!proposal && !isGenerating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 space-y-2">
              <Target className="w-8 h-8 opacity-20" />
              <p className="text-xs font-mono uppercase">Awaiting Target Selection</p>
            </div>
          )}
          
          {isGenerating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-red-500 space-y-4">
              <Zap className="w-8 h-8 animate-pulse" />
              <p className="text-xs font-mono uppercase animate-pulse">Synthesizing RaaC Parameters...</p>
            </div>
          )}

          {proposal && (
            <div className="space-y-4 h-full flex flex-col">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">NDPA 2023 Compliant Pitch</span>
                </div>
                <button className="text-[10px] bg-zinc-800 hover:bg-zinc-700 text-white px-2 py-1 rounded flex items-center gap-1 transition-colors">
                  <Send className="w-3 h-3" /> Copy to Email
                </button>
              </div>
              <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap flex-1 overflow-y-auto custom-scrollbar">
                {proposal}
              </pre>
              <div className="bg-emerald-950/30 border border-emerald-900/50 p-3 rounded flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-emerald-400">Strategic Advantage</p>
                  <p className="text-[10px] text-zinc-400 mt-1">This proposal bypasses traditional procurement delays by offering a zero-risk, revenue-positive entry point. It forces a "Yes" or "We don't care about losing money" decision from executives.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
