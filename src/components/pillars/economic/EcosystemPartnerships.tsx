/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Handshake, 
  Building2, 
  Server, 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  FileSignature, 
  Zap,
  Network,
  ShieldCheck,
  RefreshCw,
  X,
  Download
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const EcosystemPartnerships: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'banks' | 'mno'>('banks');
  const [isGeneratingProposal, setIsGeneratingProposal] = useState(false);
  const [proposalGenerated, setProposalGenerated] = useState(false);
  const [showMnoLetter, setShowMnoLetter] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const handleGenerateProposal = () => {
    setIsGeneratingProposal(true);
    setTimeout(() => {
      setIsGeneratingProposal(false);
      setProposalGenerated(true);
    }, 2500);
  };

  const downloadLetterPDF = async () => {
    if (!letterRef.current) return;
    const canvas = await html2canvas(letterRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const doc = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = doc.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    doc.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    doc.save('SIL_MNO_Strategic_Proposal.pdf');
  };

  return (
    <div className="space-y-6 h-full flex flex-col relative">
      {/* MNO Letter Modal */}
      <AnimatePresence>
        {showMnoLetter && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-zinc-100 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl flex flex-col"
            >
              <div className="sticky top-0 bg-zinc-900 p-4 flex items-center justify-between border-b border-zinc-800 z-10">
                <h3 className="text-white font-bold uppercase tracking-widest text-sm">Official Letter of Intent</h3>
                <div className="flex items-center gap-2">
                  <button onClick={downloadLetterPDF} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded transition-colors">
                    <Download className="w-4 h-4" /> Export PDF
                  </button>
                  <button onClick={() => setShowMnoLetter(false)} className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-12 text-zinc-900 font-serif bg-white" ref={letterRef}>
                <div className="border-b-2 border-zinc-900 pb-6 mb-8 flex justify-between items-end">
                  <div>
                    <h1 className="text-3xl font-black tracking-tighter text-zinc-900">SIL LTD.</h1>
                    <p className="text-xs font-sans font-bold tracking-widest text-zinc-500 uppercase mt-1">Sovereign Infrastructure Logic</p>
                  </div>
                  <div className="text-right text-xs font-sans text-zinc-500">
                    <p>RC: 9394642</p>
                    <p>Lagos, Nigeria</p>
                    <p>Date: {new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="space-y-6 text-sm leading-relaxed">
                  <p><strong>To:</strong> Chief Enterprise Business Officer / CTO<br/>
                  <strong>Company:</strong> MainOne (An Equinix Company) / MTN Nigeria<br/>
                  <strong>Subject: Strategic Infrastructure Barter – AI-Driven OPEX Recovery in Exchange for Tier IV Co-location</strong></p>

                  <p>Dear Sir/Madam,</p>

                  <p>I am writing to you on behalf of SIL Ltd (Sovereign Infrastructure Logic), the developers of the <strong>Chronos Forensic Engine</strong> and the <strong>Sovereign Novalex OS</strong>. We are building Nigeria's premier Digital Public Infrastructure (DPI) for automated tax compliance, forensic auditing, and NDPA 2023 data residency enforcement.</p>

                  <p>We recognize that major telecommunications operators process billions of Naira monthly in OPEX—ranging from diesel supply and tower maintenance to complex vendor payouts. Historically, this scale of transaction volume results in a 2-5% leakage rate due to duplicate billing, Withholding Tax (WHT) miscalculations, and SLA breaches.</p>

                  <p><strong>The Value Proposition (The Trade)</strong></p>
                  <p>SIL Ltd proposes a zero-cash, high-value strategic barter agreement:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>What SIL Ltd Provides:</strong> We will deploy the Chronos Forensic Engine to conduct a comprehensive, AI-driven audit of your vendor OPEX ledgers for the fiscal years 2024-2025. We will identify and mathematically prove instances of financial leakage. <strong>We will explicitly waive our standard 15% cash success fee on all recovered funds.</strong></li>
                    <li><strong>What We Request in Exchange:</strong> In lieu of cash payment for our recovery services, we request the provisioning of two (2) Dedicated Bare-Metal Racks within your Tier III/IV facility, complete with 10Gbps Dark Fiber cross-connects, for a period of 36 months.</li>
                  </ul>

                  <p><strong>Strategic Alignment</strong></p>
                  <p>By executing this agreement, your organization immediately recovers lost capital at zero upfront cost. Simultaneously, you become the foundational infrastructure partner for SIL Ltd's "Nigeria Fortress Hub." This ensures that as we onboard the "Sovereign 1,000" MSMEs and route compliance data for major Fintechs, all data remains strictly on Nigerian soil, fully compliant with the NDPA 2023 mandate.</p>

                  <p>We are prepared to initiate a sandbox pilot of the Chronos Engine on a sample dataset of your choosing to prove the recovery velocity before any infrastructure is provisioned.</p>

                  <p>I look forward to discussing how we can turn your OPEX leakage into the foundational compute power for Nigeria's next-generation TechReg ecosystem.</p>

                  <div className="pt-8">
                    <p>Sincerely,</p>
                    <div className="w-32 h-12 border-b border-zinc-300 mb-2 flex items-end pb-1">
                      <span className="font-script text-2xl text-blue-900">P. Bamidele</span>
                    </div>
                    <p><strong>Peter Bamidele</strong><br/>
                    Governor & Lead Architect<br/>
                    SIL Ltd.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded-xl">
            <Handshake className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Ecosystem Partnerships
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              B2B API Routing | Zero-Cash Infrastructure Barter
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('banks')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'banks' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-blue-500/10'}`}
          >
            <Building2 className="w-4 h-4" /> Financial Custodians
          </button>
          <button 
            onClick={() => setActiveTab('mno')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'mno' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-emerald-500/10'}`}
          >
            <Server className="w-4 h-4" /> MNO Co-location Barter
          </button>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 bg-[#112240] border border-[#d4af37]/10 rounded-xl p-8 overflow-y-auto">
          
          {activeTab === 'banks' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">The "Picks & Shovels" Bank Strategy</h3>
                <p className="text-sm text-[#8892b0]">We provide the compliance and audit logic (API). Licensed banks provide the custody and MSME distribution. We take a cut of the routed volume.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Partner 1: Stanbic IBTC */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-blue-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5"><Building2 className="w-24 h-24 text-blue-500" /></div>
                  <div className="relative z-10">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest rounded mb-4 inline-block">Target: Custody & Yield</span>
                    <h4 className="text-lg font-black text-white mb-1">Stanbic IBTC Asset Mgt</h4>
                    <p className="text-xs text-zinc-400 mb-4">The premier SEC-licensed custodian for routing our "Sovereign Yield" auto-staking.</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-2">
                        <Code2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">API Integration</p>
                          <p className="text-[10px] text-zinc-500">SIL routes recovered MSME funds directly into Stanbic Money Market funds via API.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Revenue Model</p>
                          <p className="text-[10px] text-zinc-500">1% Software Orchestration Fee on all AUM routed through the SIL Gateway.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Partner 2: Moniepoint */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-purple-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5"><Network className="w-24 h-24 text-purple-500" /></div>
                  <div className="relative z-10">
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-widest rounded mb-4 inline-block">Target: MSME Distribution</span>
                    <h4 className="text-lg font-black text-white mb-1">Moniepoint / Providus</h4>
                    <p className="text-xs text-zinc-400 mb-4">Massive MSME penetration. We embed Chronos directly into their merchant dashboards.</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Embedded Audit (White-label)</p>
                          <p className="text-[10px] text-zinc-500">Merchants click "Audit My Ledger" inside Moniepoint. SIL processes it in the background.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Revenue Model</p>
                          <p className="text-[10px] text-zinc-500">$0.10 per API call + 5% rev-share on recovered funds (split with the bank).</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Next Action: API Sandbox Pilot</h4>
                  <p className="text-xs text-zinc-400 max-w-lg">Generate a zero-cost integration proposal for Stanbic/Moniepoint to test the Chronos API in their sandbox environment.</p>
                </div>
                <button 
                  onClick={handleGenerateProposal}
                  disabled={isGeneratingProposal || proposalGenerated}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg transition-all flex items-center gap-2"
                >
                  {isGeneratingProposal ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileSignature className="w-4 h-4" />}
                  {proposalGenerated ? 'Proposal Generated' : 'Draft Bank API Proposal'}
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'mno' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Zero-Cash MNO Barter Strategy</h3>
                <p className="text-sm text-[#8892b0]">How to secure Tier IV Data Center nodes (MainOne/MTN) immediately, without waiting for the ₦10M pilot capital.</p>
              </div>

              <div className="bg-gradient-to-br from-[#0a192f] to-[#0a192f]/50 p-8 rounded-2xl border border-emerald-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Server className="w-8 h-8 text-emerald-500" />
                    <div>
                      <h4 className="text-lg font-black text-white uppercase tracking-widest">The "Audit-for-Compute" Trade</h4>
                      <p className="text-xs text-emerald-400 font-mono">Target Partners: MainOne (MDXi) or MTN Nigeria</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="space-y-4">
                      <h5 className="text-sm font-bold text-white border-b border-zinc-800 pb-2">What SIL Ltd Gives (The Value)</h5>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-zinc-300">We deploy Chronos to audit the MNO's massive vendor ledgers (e.g., diesel suppliers, tower maintenance).</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-zinc-300">We identify WHT (Withholding Tax) leakages and duplicate billing in their OPEX.</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-zinc-300">We waive our standard 15% cash success fee on the recovered millions.</p>
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-sm font-bold text-white border-b border-zinc-800 pb-2">What SIL Ltd Gets (The Compute)</h5>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <Server className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          <p className="text-xs text-zinc-300">2x Dedicated Bare-Metal Racks in their Tier III/IV facility (Lagos/Abuja).</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <Network className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          <p className="text-xs text-zinc-300">10Gbps Dark Fiber cross-connects (Zero egress costs).</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          <p className="text-xs text-zinc-300">Immediate NDPA 2023 physical compliance (Data stays on Nigerian soil).</p>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Status: Ready to Execute</p>
                      <p className="text-[10px] text-zinc-400 mt-1">This allows SIL to launch the Sovereign Vault tomorrow, bypassing the need for initial CapEx funding.</p>
                    </div>
                    <button 
                      onClick={() => setShowMnoLetter(true)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg transition-all flex items-center gap-2"
                    >
                      <FileSignature className="w-4 h-4" /> Generate Official Letter
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
