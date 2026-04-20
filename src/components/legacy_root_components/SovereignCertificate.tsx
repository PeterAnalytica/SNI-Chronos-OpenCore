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
import { ShieldCheck, Award, Lock, Globe, Fingerprint, Activity } from 'lucide-react';

interface CertificateProps {
  auditorName: string;
  certificateId: string;
  issueDate: string;
  specialization: string;
  pqcHash: string;
}

export const SovereignCertificate: React.FC<CertificateProps> = ({
  auditorName = "CHIMA OKAFOR",
  certificateId = "SII-2026-001-ALPHA",
  issueDate = "MARCH 19, 2026",
  specialization = "FORENSIC LEAKAGE & BEHAVIORAL AUDIT",
  pqcHash = "ML-DSA-65:A8F2...E9B1"
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white border-[16px] border-zinc-900 p-16 shadow-2xl relative font-serif text-zinc-900 overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-12">
        <Globe className="w-[600px] h-[600px]" />
      </div>

      {/* Top Border Accent */}
      <div className="absolute top-0 left-0 w-full h-4 bg-emerald-600"></div>

      {/* Certificate Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-zinc-900 rounded-3xl flex items-center justify-center shadow-xl rotate-3 transform hover:rotate-0 transition-transform duration-500">
            <ShieldCheck className="w-12 h-12 text-emerald-500" />
          </div>
        </div>
        <h1 className="text-4xl font-black uppercase tracking-[0.2em] mb-2 leading-none">Sovereign Intelligence Institute</h1>
        <p className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.5em]">Certification Authority // SIL LTD (RC: 9394642)</p>
      </div>

      {/* Main Body */}
      <div className="text-center space-y-10 relative z-10">
        <p className="text-xl italic font-light text-zinc-500">This is to certify that the Sovereign Identity known as</p>
        
        <h2 className="text-6xl font-black uppercase tracking-tighter border-b-4 border-zinc-900 inline-block px-8 pb-4 italic">
          {auditorName}
        </h2>

        <p className="text-lg leading-relaxed max-w-2xl mx-auto font-light">
          Has successfully completed the rigorous immersion curriculum and is hereby designated as a 
          <span className="font-bold text-zinc-900 block mt-4 text-2xl uppercase tracking-widest">Certified Sovereign Auditor</span>
        </p>

        <div className="py-8 border-y border-zinc-200 flex flex-col items-center gap-4">
          <p className="text-zinc-400 text-[10px] uppercase font-bold tracking-widest">Primary Specialization</p>
          <h3 className="text-2xl font-black italic text-emerald-800 uppercase tracking-tight">{specialization}</h3>
        </div>
      </div>

      {/* Footer / Signatures */}
      <div className="mt-20 flex justify-between items-end relative z-10">
        <div className="space-y-6">
          <div className="w-64 h-px bg-zinc-300"></div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest">Peter Bamidele</p>
            <p className="text-[10px] text-zinc-400 uppercase font-mono">Founder & Chief Architect, SIL Ltd</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="w-32 h-32 border-4 border-emerald-800/20 rounded-full flex items-center justify-center rotate-12 opacity-80 relative">
             <div className="text-center p-2">
                <p className="text-[8px] font-black uppercase leading-none mb-1">SII Official Seal</p>
                <p className="text-[10px] font-black uppercase leading-none text-emerald-700">VERIFIED</p>
                <Fingerprint className="w-8 h-8 text-emerald-800/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             </div>
          </div>
          <p className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">Issue Date: {issueDate}</p>
        </div>

        <div className="space-y-6 text-right">
          <div className="w-64 h-px bg-zinc-300 ml-auto"></div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest">Sovereign Ledger ID</p>
            <p className="text-[10px] text-zinc-400 font-mono uppercase">{certificateId}</p>
          </div>
        </div>
      </div>

      {/* PQC Security Block */}
      <div className="mt-16 pt-8 border-t border-zinc-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Lock className="w-4 h-4 text-zinc-400" />
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">PQC Signature (FIPS 204)</span>
            <span className="text-[9px] font-mono text-emerald-600 font-bold">{pqcHash}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Identity Shard Locked</span>
        </div>
      </div>

      {/* Side Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1 h-32 bg-zinc-200"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1 h-32 bg-zinc-200"></div>
    </div>
  );
};

export default SovereignCertificate;
