/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useRef, useEffect } from 'react';
import { Shield, FileCheck, Lock, Sparkles, Check, ChevronDown, Activity, Loader2, ShieldCheck, PenTool, Fingerprint } from 'lucide-react';

interface SovereignCharterProps {
  onRatify: (metadata: any) => void;
  metadata: {
    orgName: string;
    repName: string;
    tier: string;
    jurisdiction: string;
  };
}

const SovereignCharter: React.FC<SovereignCharterProps> = ({ onRatify, metadata }) => {
  const [hasScrolled, setHasScrolled] = useState(true); // Friction removed: button is active by default
  const [isRatifying, setIsRatifying] = useState(false);
  const [showKeyAnim, setShowKeyAnim] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 40) {
        setHasScrolled(true);
      }
    }
  };

  const handleRatifyClick = () => {
    setIsRatifying(true);
    
    // Total 3-second sequence as requested
    setTimeout(() => {
        setShowKeyAnim(true);
        // Sequence finishes at 3s total
        setTimeout(() => {
          onRatify({ status: 'RESIDENT' });
        }, 2000);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full relative font-sans animate-fade-in-up">
      {showKeyAnim && (
        <div className="absolute inset-0 z-[100] bg-black flex flex-col items-center justify-center rounded-2xl animate-fade-in">
           <div className="relative mb-10">
               <div className="absolute inset-0 bg-emerald-500 blur-[100px] opacity-30 rounded-full animate-pulse"></div>
               <div className="w-32 h-32 rounded-full border-4 border-emerald-500/50 flex items-center justify-center relative bg-black shadow-[0_0_80px_rgba(16,185,129,0.3)]">
                   <Lock className="w-16 h-16 text-emerald-400" />
                   <div className="absolute inset-0 border-t-4 border-emerald-400 rounded-full animate-spin"></div>
               </div>
               <Sparkles className="w-10 h-10 text-yellow-400 absolute -top-4 -right-4 animate-bounce" />
           </div>
           
           <div className="text-center space-y-2">
               <p className="text-emerald-500 font-mono text-2xl tracking-[0.6em] uppercase font-black animate-pulse">
                   Ratifying Accession
               </p>
               <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.4em]">Node: {metadata.orgName} // Mainnet Linkage</p>
           </div>

           <div className="mt-12 w-64 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 shadow-inner">
               <div className="bg-emerald-500 h-full animate-[progress_2s_ease-in-out_forwards] shadow-[0_0_20px_rgba(16,185,129,1)]"></div>
           </div>
           
           <div className="mt-8 flex items-center gap-2 text-[9px] text-zinc-600 font-mono">
               <Activity className="w-3 h-3 text-emerald-500" /> SYNCING WITH ASV GRID...
           </div>
        </div>
      )}

      <div className="text-center mb-8 shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full mb-3">
              <ShieldCheck className="w-3 h-3 text-emerald-500" />
              <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">Sovereignty Protocol v3.0</span>
          </div>
          <h2 className="text-4xl text-white font-bold font-serif mb-1 tracking-tight uppercase">
              The Sovereign Charter
          </h2>
          <p className="text-zinc-500 font-mono text-[9px] uppercase tracking-[0.5em] mt-2">
              Resident Accession & Data Immunity Treaty
          </p>
      </div>

      <div className="bg-zinc-950 border border-zinc-800/50 p-6 rounded-2xl mb-8 relative shrink-0 group hover:border-emerald-500/20 transition-colors">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500 rounded-l-2xl shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
          <div className="absolute top-0 right-0 p-4 opacity-10">
              <Fingerprint className="w-12 h-12 text-white" />
          </div>
          <p className="text-zinc-300 text-lg leading-relaxed font-serif italic text-center px-6">
              "Architect, by ratifying this Charter, you establish <span className="text-white font-bold">{metadata.orgName}</span> as an autonomous entity within the Aeternas Sovereign Vault (ASV). Your wealth reclamation begins here."
          </p>
      </div>

      {/* THE CHARTER TEXT AREA */}
      <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 bg-zinc-950/40 border border-zinc-900 rounded-2xl p-10 overflow-y-auto custom-scrollbar font-serif text-base text-zinc-400 space-y-10 leading-loose mb-8 relative"
      >
          <div className="text-center border-b border-zinc-900 pb-10 mb-10">
              <h3 className="text-white font-bold text-2xl uppercase mb-3 tracking-tighter">Sovereign Protocol: The Mandate</h3>
              <p className="text-[11px] font-mono uppercase text-zinc-600 tracking-[0.3em]">Authority: ACA Sovereign & Tech • 2026 Fiscal Charter</p>
          </div>

          <section className="space-y-6">
              <h4 className="text-emerald-500 font-bold uppercase tracking-[0.2em] font-sans text-xs flex items-center gap-3">
                  <div className="h-px w-8 bg-emerald-500/30"></div>
                  Preamble
              </h4>
              <p className="text-zinc-300">
                  We, the Architects of Sovereign Global Systems, recognize that the legacy financial systems are plagued by <strong>"The Great Friction"</strong>—opacity, systemic leakage, and data vulnerability. This Charter serves as the foundational law for the <strong>Aeternas Sovereign OS</strong> and the <strong>Aeternas Sovereign Vault (ASV)</strong>, ensuring that every Resident operates within a framework of absolute integrity and self-sovereignty.
              </p>
          </section>

          <section className="space-y-6">
              <h4 className="text-emerald-500 font-bold uppercase tracking-[0.2em] font-sans text-xs flex items-center gap-3">
                  <div className="h-px w-8 bg-emerald-500/30"></div>
                  Article I: Data Autonomy
              </h4>
              <p>
                  Every Resident owns their cryptographic identity and all forensic data they generate. No third party, including legacy banking institutions, shall have access to the ASV nodes without explicit, multi-signature authorization from the <strong>High Architect</strong> and the Resident.
              </p>
          </section>

          <section className="space-y-6">
              <h4 className="text-emerald-500 font-bold uppercase tracking-[0.2em] font-sans text-xs flex items-center gap-3">
                  <div className="h-px w-8 bg-emerald-500/30"></div>
                  Article II: Forensic Integrity
              </h4>
              <p>
                  All strikes executed via Aeternas Sovereign OS must be backed by immutable proof. The Aeterna Protocol is politically neutral but ethically rigid. It serves the recovery of wealth regardless of the entity, provided the leakage is verified by the <strong>Chronos AI</strong> audit logic against the <strong>2026 Finance Act</strong>.
              </p>
          </section>

          <section className="space-y-6">
              <h4 className="text-emerald-500 font-bold uppercase tracking-[0.2em] font-sans text-xs flex items-center gap-3">
                  <div className="h-px w-8 bg-emerald-500/30"></div>
                  Article III: Multi-Rail Settlement
              </h4>
              <p className="pb-8">
                  Aeternas Sovereign OS acts as the bridge between the Old World (Fiat) and the New World (Sovereign Digital Assets). We maintain the <strong>Sovereign Switch</strong> to ensure liquidity flows through the path of least friction, utilizing Pi Network, BRICS Pay, and authorized CBDCs.
              </p>
          </section>
      </div>

      {/* RATIFICATION BUTTON */}
      <div className="shrink-0 flex flex-col items-center gap-6 pb-4">
          <div className="flex flex-col md:flex-row gap-6 w-full">
              {/* Digital Signature Box */}
              <div className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 flex flex-col justify-center">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-3">High Architect Signature</p>
                  <div className="h-12 border-b border-zinc-700 flex items-end pb-2">
                       <span className="font-serif italic text-2xl text-zinc-400 opacity-50">Peter Bamidele</span>
                  </div>
                  <p className="text-[8px] text-zinc-600 mt-2 font-mono uppercase tracking-widest">Digitally Verified: ACA-AUTHORITY-01</p>
              </div>

              {/* Resident Signature Action */}
              <div className="flex-1">
                  <button 
                      onClick={handleRatifyClick}
                      disabled={isRatifying}
                      className={`w-full h-full py-6 rounded-xl font-black uppercase tracking-[0.4em] text-sm transition-all shadow-2xl flex flex-col items-center justify-center gap-2 border ${
                          !isRatifying
                          ? 'bg-[#10b981] text-black border-[#10b981] hover:bg-[#34d399] shadow-emerald-900/40 scale-100' 
                          : 'bg-zinc-900 text-zinc-600 border-zinc-800 cursor-not-allowed opacity-50 grayscale'
                      }`}
                  >
                      {isRatifying ? (
                          <>
                              <Loader2 className="w-6 h-6 animate-spin" />
                              <span className="text-[10px]">VALIDATING KEYS...</span>
                          </>
                      ) : (
                          <>
                              <PenTool className="w-6 h-6" />
                              <span>[RATIFY CHARTER]</span>
                          </>
                      )}
                  </button>
              </div>
          </div>

          <p className="text-[10px] text-zinc-700 font-mono uppercase text-center max-w-lg">
              BY RATIFYING, YOU COMMIT TO THE SOVEREIGN TREATY 2026-A AND AUTHORIZE CHRONOS TO PERFORM CONTINUOUS FORENSIC SURVEILLANCE.
          </p>
      </div>
    </div>
  );
};

export default SovereignCharter;
