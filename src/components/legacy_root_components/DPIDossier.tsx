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
import { motion, AnimatePresence } from 'motion/react';
import { FileText, ShieldCheck, Landmark, Globe, ChevronRight, Lock, FileSignature } from 'lucide-react';

const documents = [
  {
    id: 'nitda',
    title: 'NITDA Startup Label Application',
    subtitle: 'Nigeria Startup Act 2022 Alignment',
    icon: ShieldCheck,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
    content: `**EXECUTIVE NARRATIVE: DIGITAL TECHNOLOGY PRODUCT**

The Aeternas Sovereign Intelligence (ASI) Vault is submitted for the NITDA Startup Label as a proprietary "Digital Technology Product" engineered explicitly for the 2026 Nigeria Government Data Exchange (NGDX) framework. 

**1. Sovereign Data Storage:** 
ASI Vault guarantees 100% localized data residency. Utilizing zero-knowledge proofs and localized node architecture (Lagos-01), it ensures that all citizen and enterprise data remains within Nigerian jurisdiction, neutralizing cross-border data exfiltration risks.

**2. NIN Interoperability & DPI Standards:** 
The Vault is natively interoperable with the National Identity Number (NIN) API. It establishes the foundational DPI Technical Standards required for scalable e-governance, allowing MSMEs to authenticate and interact with state infrastructure seamlessly and securely.`
  },
  {
    id: 'sec',
    title: 'SEC Nigeria FinPort Pitch',
    subtitle: 'Regulatory Incubation Proposal',
    icon: Landmark,
    color: 'text-[#D4AF37]',
    bg: 'bg-[#D4AF37]/10',
    border: 'border-[#D4AF37]/20',
    content: `**PROPOSAL: RWA TOKENIZATION LAYER FOR PUBLIC ASSETS**

ASI submits this proposal to the SEC Nigeria "FinPort" regulatory incubation program. We explicitly clarify: ASI is not a speculative cryptocurrency exchange. We operate as an Infrastructure-as-a-Service (IaaS) Tokenization Layer for Public Assets.

**1. The RWA-RATOP Framework:** 
We introduce the Real-World Asset Regulatory Asset Tokenization Operating Protocol (RWA-RATOP). This protocol digitizes tangible economic drivers—such as Lagos Solar Energy yields and Kano Manufacturing outputs—into programmable, yield-bearing instruments.

**2. Risk Mitigation & T-Zero Settlement:** 
By utilizing our proprietary Chronos AI Auditor, every smart contract is pre-audited against SEC Circular 26-1. We guarantee T-Zero atomic settlement, eliminating counterparty risk, lowering capital barriers, and providing 24/7 auditable liquidity for institutional and retail participants.`
  },
  {
    id: 'afdb',
    title: 'AfDB $10B AI Grant Proposal',
    subtitle: 'Ignition Phase Executive Summary',
    icon: Globe,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    content: `**IGNITION PHASE: THE REGULATORY TRUST ENABLER**

To capture Africa's projected $1 Trillion AI GDP by 2035, institutional capital must flow at the speed of trust. The primary bottleneck is not innovation, but regulatory friction and compliance opacity.

**1. Chronos as DPI:** 
ASI requests Ignition Phase funding from the AfDB $10 Billion AI Initiative to scale "Chronos"—our Sovereign AI Auditor. Chronos acts as the continent's first AI-driven Digital Public Infrastructure (DPI) for TechReg. 

**2. Unlocking Liquidity:** 
Chronos automates cross-border compliance, instantly auditing RWA tokenization against pan-African regulatory frameworks. By providing mathematical "Regulatory Trust," ASI de-risks foreign direct investment (FDI) and accelerates the deployment of the AfDB's capital into verified, high-yield African infrastructure projects.`
  }
];

export default function DPIDossier() {
  const [activeDoc, setActiveDoc] = useState(documents[0].id);

  return (
    <div className="h-full flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <FileSignature className="w-6 h-6 text-[#D4AF37]" />
            DPI Integration Dossier
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-1">
            Strategic positioning documents for NITDA, SEC, and AfDB (March 2026).
          </p>
        </div>
        <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-md flex items-center gap-2">
          <Lock className="w-3 h-3 text-emerald-500" />
          <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Classified: Governor Eyes Only</span>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {/* Document List */}
        <div className="lg:col-span-4 flex flex-col gap-3 overflow-y-auto custom-scrollbar pr-2">
          {documents.map((doc) => {
            const isActive = activeDoc === doc.id;
            const Icon = doc.icon;
            return (
              <button
                key={doc.id}
                onClick={() => setActiveDoc(doc.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 relative overflow-hidden group ${
                  isActive 
                    ? `bg-zinc-900 ${doc.border}` 
                    : 'bg-black/20 border-white/5 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeDocIndicator"
                    className={`absolute left-0 top-0 bottom-0 w-1 ${doc.bg.replace('/10', '')}`}
                  />
                )}
                <div className="flex items-start gap-4 relative z-10">
                  <div className={`p-2 rounded-lg ${isActive ? doc.bg : 'bg-white/5'} ${isActive ? doc.color : 'text-zinc-500'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-bold truncate ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                      {doc.title}
                    </h3>
                    <p className="text-xs text-zinc-500 truncate mt-0.5 font-mono">
                      {doc.subtitle}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 mt-2 transition-transform ${isActive ? 'text-white translate-x-1' : 'text-zinc-600'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Document Viewer */}
        <div className="lg:col-span-8 bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden flex flex-col relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-[#D4AF37] to-blue-500 opacity-20" />
          
          <AnimatePresence mode="wait">
            {documents.map((doc) => doc.id === activeDoc && (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col h-full"
              >
                <div className={`p-6 border-b border-white/5 flex items-center gap-4 ${doc.bg}`}>
                  <doc.icon className={`w-8 h-8 ${doc.color}`} />
                  <div>
                    <h2 className="text-xl font-black text-white uppercase tracking-tight">{doc.title}</h2>
                    <p className={`text-xs font-mono uppercase tracking-widest ${doc.color}`}>{doc.subtitle}</p>
                  </div>
                </div>
                
                <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
                  <div className="prose prose-invert prose-emerald max-w-none">
                    {doc.content.split('\\n\\n').map((paragraph, idx) => {
                      if (paragraph.startsWith('**')) {
                        const [title, ...rest] = paragraph.split('**').filter(Boolean);
                        return (
                          <div key={idx} className="mb-6">
                            <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{title}</h3>
                            {rest.length > 0 && <p className="text-zinc-300 leading-relaxed">{rest.join('**')}</p>}
                          </div>
                        );
                      }
                      return (
                        <p key={idx} className="text-zinc-300 leading-relaxed mb-6">
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>
                </div>
                
                <div className="p-4 border-t border-white/5 bg-black/50 flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase">Generated by ASI Strategic Architect</span>
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Export PDF
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
