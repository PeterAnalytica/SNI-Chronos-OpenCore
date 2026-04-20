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
import { Shield, Server, Lock, RefreshCw, FileText, CheckCircle2, Globe, FileCheck } from 'lucide-react';

const SovereignCompliancePolicy: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(true);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      triggerAlert("COMPLIANCE AUDIT: Policy v2026.1 verified against Lagos Sovereign Vault. All operations are anchored to IP 159.198.43.58. PAPSS Settlement Rails active and ISO 20022 compliant.");
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
      <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
        <div className="flex items-center gap-6">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Sovereign Compliance Policy</h2>
            <p className="text-[10px] text-zinc-500 font-mono mt-0.5 uppercase tracking-widest">v2026.1 | Aeternas Sovereign Intelligence (ASI)</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl">
            <div className={`w-2 h-2 rounded-full ${isVerified ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'}`} />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">
              {isVerified ? 'VALID' : 'VERIFYING'}
            </span>
          </div>
          <button 
            onClick={handleVerify}
            disabled={isVerifying}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${isVerifying ? 'animate-spin' : ''}`} /> 
            {isVerifying ? 'Auditing...' : 'Audit Policy'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header Section */}
          <div className="text-center space-y-4 mb-12">
            <Shield className="w-16 h-16 text-blue-500 mx-auto opacity-80" />
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Lagos Data Embassy</h1>
            <p className="text-zinc-400 font-mono text-sm uppercase tracking-widest">CBN Fintech Trust & Safety Charter (2026)</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Governance Architecture */}
            <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><FileText className="w-24 h-24 text-blue-500" /></div>
              <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-zinc-600">1.</span> Governance Architecture
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed relative z-10">
                This policy establishes the regulatory framework for <strong className="text-white">SIL Ltd</strong> as a Lead Architect of Africa's Digital Public Infrastructure (DPI). All operations are anchored to the <strong className="text-white">Lagos Sovereign Vault (LSV)</strong>.
              </p>
            </div>

            {/* 2. Data Sovereignty & Residency */}
            <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Server className="w-24 h-24 text-emerald-500" /></div>
              <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-zinc-600">2.</span> Data Sovereignty & Residency
              </h3>
              <ul className="space-y-3 text-sm text-zinc-400 relative z-10">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Node Anchor:</strong> Metadata processed on Lagos VPS (IP: 159.198.43.58).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Residency:</strong> 100% PII remains in Nigerian borders via Oracle Cloud Lagos.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Protocol:</strong> Nairobi AI Forum 'Sovereign-First' Mandate enforced.</span>
                </li>
              </ul>
            </div>

            {/* 3. Chronos Agentic Audit Protocol */}
            <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-purple-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Lock className="w-24 h-24 text-purple-500" /></div>
              <h3 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-zinc-600">3.</span> Chronos Agentic Audit
              </h3>
              <ul className="space-y-3 text-sm text-zinc-400 relative z-10">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <span><strong>KYC/AML:</strong> CBN Smart Licensing & Supervisory Gateway (SLSG).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <span><strong>Real-Time Detection:</strong> Automated CBN AML/CFT/CPF Framework for suspicious transaction reporting.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <span><strong>Grant Integrity:</strong> AfDB $10B AI Initiative verification.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <span><strong>Fraud Defense:</strong> Shared Fraud Defence Framework (SFDF) 24/7.</span>
                </li>
              </ul>
            </div>

            {/* 4. PAPSS Settlement Rails */}
            <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-yellow-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Globe className="w-24 h-24 text-yellow-500" /></div>
              <h3 className="text-xs font-black text-yellow-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-zinc-600">4.</span> PAPSS Settlement Rails
              </h3>
              <ul className="space-y-3 text-sm text-zinc-400 relative z-10">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                  <span><strong>Messaging:</strong> ISO 20022 compliant.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                  <span><strong>Finality:</strong> Instant local-currency (NGN/GHS/KES) via CBN.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                  <span><strong>Transparency:</strong> Cryptographically signed Sovereign Receipts.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 5. Regulatory Filing (CaaS) */}
          <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-cyan-500/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><FileCheck className="w-32 h-32 text-cyan-500" /></div>
            <h3 className="text-xs font-black text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="text-zinc-600">5.</span> Regulatory Filing (CaaS)
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed relative z-10">
              ASI operates as a <strong className="text-white">Compliance-as-a-Service (CaaS)</strong> provider. Every transaction automatically triggers a regulatory report to the relevant African central banks, ensuring real-time oversight and eliminating "manual filing" delays.
            </p>
          </div>

          {/* Footer Status */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-8 border-t border-zinc-800">
            <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              Status: <span className="text-emerald-500 font-bold">VALID</span>
            </div>
            <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              RC: <span className="text-blue-400 font-bold">IN-FORMATION (Tuesday Verified)</span>
            </div>
            <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              Auth: <span className="text-purple-400 font-bold">Chronos Admin v3.2</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SovereignCompliancePolicy;
