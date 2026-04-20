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
import { 
  Zap, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  Lock, 
  Search, 
  FileCheck,
  Globe,
  Coins
} from 'lucide-react';

export const PiUtilityFlow: React.FC = () => {
  const steps = [
    {
      id: 'S1',
      title: 'Data Ingestion',
      desc: 'Raw merchant transaction data is ingested into the SNV (Sovereign Vault).',
      icon: <Database className="w-5 h-5 text-blue-400" />,
      color: 'blue'
    },
    {
      id: 'S2',
      title: 'Privacy Masking',
      desc: 'Trade secrets and PII are masked using SNV encryption protocols.',
      icon: <Lock className="w-5 h-5 text-purple-400" />,
      color: 'purple'
    },
    {
      id: 'S3',
      title: 'Chronos Audit',
      desc: 'SNI Chronos scans for real-world utility patterns (PiRC1 Compliance).',
      icon: <Search className="w-5 h-5 text-yellow-400" />,
      color: 'yellow'
    },
    {
      id: 'S4',
      title: 'ZKP Generation',
      desc: 'Zero-Knowledge Proof of Utility is generated without exposing raw data.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      color: 'emerald'
    },
    {
      id: 'S5',
      title: 'Pi Network Sync',
      desc: 'Proof of Utility is published to the Pi Mainnet for ecosystem trust.',
      icon: <Coins className="w-5 h-5 text-orange-400" />,
      color: 'orange'
    }
  ];

  return (
    <div className="glass-card p-8 border border-zinc-800 bg-zinc-900/50">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-orange-900/30 border border-orange-500/30 rounded-xl">
          <Zap className="w-6 h-6 text-orange-400" />
        </div>
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">
            PiRC1 Proof of Utility Flow
          </h3>
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
            Privacy-Preserving Audit Architecture
          </p>
        </div>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-800 -translate-y-1/2 hidden lg:block"></div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className={`w-12 h-12 rounded-full bg-${step.color}-900/20 border border-${step.color}-500/30 flex items-center justify-center relative shadow-lg shadow-${step.color}-900/20`}>
                {step.icon}
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-[8px] font-black text-zinc-500">
                  0{index + 1}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-white uppercase tracking-widest">{step.title}</p>
                <p className="text-[9px] text-zinc-500 font-mono leading-relaxed px-2">{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="lg:hidden">
                  <ArrowRight className="w-4 h-4 text-zinc-800 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-12 p-6 bg-zinc-950 border border-zinc-800 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Auditor's Proof Output</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-3 h-3 text-zinc-600" />
            <span className="text-[8px] text-zinc-600 uppercase font-mono">Pi Mainnet Node: SIL-PI-01</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-emerald-900/10 border border-emerald-500/20 rounded-xl">
            <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Proof of Utility (ZKP Hash)</p>
            <p className="text-xs font-black text-emerald-400 font-mono break-all">
              PI-UTILITY-ZKP-0x992B881A002C7F8C9A2B3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2W3X4Y5Z
            </p>
          </div>
          <p className="text-[9px] text-zinc-600 italic">
            "This proof confirms that SIL Ltd's application facilitated 12,450 real-world utility transactions in the last 30 days, meeting PiRC1 'Proof Before Profit' standards without exposing merchant trade secrets."
          </p>
        </div>
      </div>
    </div>
  );
};
