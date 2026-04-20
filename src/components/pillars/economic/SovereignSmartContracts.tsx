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
import { 
  FileSignature, 
  Server, 
  Scale, 
  ShieldCheck, 
  Cpu, 
  Network, 
  CheckCircle2, 
  Lock, 
  Zap,
  RefreshCw,
  ArrowRight
} from 'lucide-react';

export const SovereignSmartContracts: React.FC = () => {
  const [signingState, setSigningState] = useState<'idle' | 'hashing' | 'signing' | 'deployed'>('idle');
  const [activeClause, setActiveClause] = useState<number>(0);

  const clauses = [
    {
      title: "Article I: The Value Exchange (Barter)",
      content: "SIL Ltd shall deploy the Chronos Forensic Engine to audit the MNO's OPEX ledgers (Vendor Payouts, Diesel Supply, Tower Maintenance) for the fiscal years 2024-2025. SIL Ltd explicitly waives its standard 15% cash success fee on all recovered leakages.",
      icon: <Scale className="w-5 h-5 text-[#d4af37]" />
    },
    {
      title: "Article II: Infrastructure Provisioning",
      content: "In consideration of Article I, the MNO (MainOne/MTN) shall provision and assign exclusive access to two (2) Dedicated Bare-Metal Racks within their Tier III/IV facility (Lagos/Abuja), including 10Gbps Dark Fiber cross-connects, at zero cost to SIL Ltd for a period of 36 months.",
      icon: <Server className="w-5 h-5 text-blue-400" />
    },
    {
      title: "Article III: Data Sovereignty (NDPA 2023)",
      content: "The provisioned infrastructure shall constitute the 'Nigeria Fortress Hub'. The MNO guarantees physical isolation. SIL Ltd guarantees cryptographic isolation (AES-256 GCM). No Level-4 Sovereign Data shall egress the physical boundaries of the facility.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />
    },
    {
      title: "Article IV: Smart Contract Execution",
      content: "This agreement is codified as a Smart Contract on the Sovereign Ledger. Compute resources are automatically unlocked upon the cryptographic verification of the first $100,000 in OPEX leakage recovered for the MNO.",
      icon: <Code2Icon className="w-5 h-5 text-purple-400" />
    }
  ];

  const handleSignContract = () => {
    setSigningState('hashing');
    setTimeout(() => {
      setSigningState('signing');
      setTimeout(() => {
        setSigningState('deployed');
      }, 2500);
    }, 2000);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-900/20 border border-purple-500/30 rounded-xl">
            <FileSignature className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Legal & Smart Contracts Engine
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Regulation-as-Code (RaaC) | Automated Execution
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#112240] rounded-full border border-[#d4af37]/20">
          <Lock className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">Cryptographic Ledger Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Left: Contract Clauses */}
        <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-8 flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-black text-white uppercase tracking-widest mb-1">MNO Infrastructure Barter Agreement</h3>
            <p className="text-xs text-[#8892b0] font-mono">Counterparty: MainOne Cable Company (MDXi) / MTN Nigeria</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {clauses.map((clause, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveClause(idx)}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  activeClause === idx 
                    ? 'bg-[#0a192f] border-[#d4af37]/50 shadow-lg shadow-[#d4af37]/10' 
                    : 'bg-[#0a192f]/50 border-zinc-800 hover:border-zinc-600'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  {clause.icon}
                  <h4 className={`text-sm font-bold uppercase tracking-widest ${activeClause === idx ? 'text-white' : 'text-zinc-400'}`}>
                    {clause.title}
                  </h4>
                </div>
                <p className={`text-xs leading-relaxed ${activeClause === idx ? 'text-zinc-300' : 'text-zinc-500'}`}>
                  {clause.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Execution Terminal */}
        <div className="bg-[#0a192f] border border-[#d4af37]/20 rounded-xl p-8 flex flex-col relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 border-b border-zinc-800 pb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#d4af37]" />
            Cryptographic Execution Terminal
          </h3>

          <div className="flex-1 flex flex-col items-center justify-center relative z-10">
            <AnimatePresence mode="wait">
              {signingState === 'idle' && (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center space-y-8 w-full max-w-sm"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-[#112240] rounded-xl border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">SIL Ltd Signature</p>
                      <div className="flex items-center justify-center gap-2 text-amber-500">
                        <Lock className="w-4 h-4" /> <span className="text-xs font-bold">Awaiting MAu-Sig</span>
                      </div>
                    </div>
                    <div className="p-4 bg-[#112240] rounded-xl border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">MNO Signature</p>
                      <div className="flex items-center justify-center gap-2 text-emerald-500">
                        <CheckCircle2 className="w-4 h-4" /> <span className="text-xs font-bold">Pre-Signed (API)</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handleSignContract}
                    className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8962f] hover:from-[#b8962f] hover:to-[#9a7b20] text-[#0a192f] font-black uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-3"
                  >
                    <FileSignature className="w-5 h-5" /> Execute Barter Contract
                  </button>
                  <p className="text-[10px] text-zinc-500 font-mono">By executing, you authorize the deployment of Chronos to the MNO's staging environment.</p>
                </motion.div>
              )}

              {(signingState === 'hashing' || signingState === 'signing') && (
                <motion.div 
                  key="processing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center space-y-6 w-full"
                >
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <Lock className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-purple-400 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-white uppercase tracking-widest">
                      {signingState === 'hashing' ? 'Generating Cryptographic Hash...' : 'Broadcasting to Sovereign Ledger...'}
                    </h4>
                    <p className="text-xs text-zinc-500 font-mono">
                      {signingState === 'hashing' ? 'Applying CRYSTALS-Dilithium Signature' : 'Awaiting Block Confirmation (T+0)'}
                    </p>
                  </div>
                  
                  <div className="bg-black p-4 rounded-lg border border-zinc-800 text-left font-mono text-[10px] text-zinc-500 overflow-hidden h-32 relative">
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent z-10"></div>
                    <div className="animate-slide-up space-y-1">
                      <p>{'>'} Compiling Ricardian Contract parameters...</p>
                      <p>{'>'} Validating MNO public key: 0x8F2a...99bC</p>
                      <p>{'>'} Injecting Chronos API endpoints...</p>
                      {signingState === 'signing' && (
                        <>
                          <p className="text-purple-400">{'>'} Hash generated: 0x3a7b9c...df21</p>
                          <p>{'>'} Committing to immutable ledger...</p>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {signingState === 'deployed' && (
                <motion.div 
                  key="deployed"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-8 w-full max-w-md"
                >
                  <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                  </div>
                  
                  <div>
                    <h4 className="text-2xl font-black text-white uppercase tracking-widest mb-2">Contract Deployed</h4>
                    <p className="text-sm text-emerald-400 font-mono">Infrastructure Barter is now ACTIVE.</p>
                  </div>

                  <div className="bg-[#112240] p-6 rounded-xl border border-emerald-500/30 text-left space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold">Ledger TxID</span>
                      <span className="text-[10px] text-blue-400 font-mono">0x99a...4f2e</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold">Compute Unlocked</span>
                      <span className="text-xs text-white font-bold flex items-center gap-2"><Server className="w-3 h-3 text-emerald-500"/> 2x Bare-Metal Racks</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold">Network Unlocked</span>
                      <span className="text-xs text-white font-bold flex items-center gap-2"><Network className="w-3 h-3 text-emerald-500"/> 10Gbps Dark Fiber</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setSigningState('idle')}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold uppercase tracking-widest py-3 rounded-xl transition-all text-xs"
                  >
                    Return to Contracts
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for missing icon
function Code2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
