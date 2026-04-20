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
import { motion } from 'framer-motion';
import { UserPlus, Cpu, ShieldCheck, Zap, Briefcase, Bot, Settings, CheckCircle2, AlertCircle } from 'lucide-react';
import { getPersonnel } from '../../services/hrService';

const agenticCapabilities = [
  {
    title: "Automated Compliance (Chronos)",
    desc: "Drafts Board Resolutions, files NRS Taxes, and audits ledgers for leakages without human intervention.",
    icon: CheckCircle2
  },
  {
    title: "Dialect-Native Support (WAXAL)",
    desc: "Onboards millions of users in Pidgin, Yoruba, and Hausa using real-time voice synthesis.",
    icon: Bot
  },
  {
    title: "Self-Healing Infrastructure",
    desc: "Automatically reroutes data through Starlink if MNO fiber is cut, ensuring 99.99% uptime.",
    icon: Zap
  },
  {
    title: "Real-Time Fraud Sentinel",
    desc: "Monitors every transaction on the Sovereign Ledger to flag and block illicit flows instantly.",
    icon: AlertCircle
  }
];

export const PersonnelAgenticWorkforce = () => {
  const [humanPersonnel, setHumanPersonnel] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getPersonnel();
      setHumanPersonnel(data || []);
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-8 py-16 font-sans bg-black text-white min-h-screen">
      <div className="flex items-center justify-between mb-16 border-b border-white/10 pb-12">
        <div>
          <h2 className="text-5xl font-light text-white uppercase tracking-tighter flex items-center gap-4">
            <UserPlus className="w-10 h-10 text-white" />
            Mission <span className="font-bold">Readiness</span>
          </h2>
          <p className="text-xs text-white/50 font-mono mt-4 uppercase tracking-[0.3em]">
            Human Talent + Autonomous Agentic Intelligence
          </p>
        </div>
        <div className="px-6 py-3 border border-white/10 rounded-full text-center">
          <p className="text-[9px] text-white/40 uppercase font-mono mb-1">Automation Level</p>
          <p className="text-sm font-bold text-white font-mono">85% Agentic</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Human Personnel Section */}
        <section>
          <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] mb-12 flex items-center gap-3">
            <Briefcase className="w-4 h-4" /> Urgent Human Personnel
          </h3>
          <div className="space-y-8">
            {humanPersonnel.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-950 border border-white/5 p-8 rounded-3xl hover:border-white/20 transition-all"
              >
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-white/5">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-lg font-bold text-white uppercase tracking-tight">{p.role}</h4>
                      <span className="text-[9px] font-black px-3 py-1 rounded-full border border-white/10 text-white/60 uppercase tracking-widest">
                        {p.priority}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Agentic Workforce Section */}
        <section>
          <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] mb-12 flex items-center gap-3">
            <Cpu className="w-4 h-4" /> Autonomous Agentic Workforce
          </h3>
          <div className="bg-zinc-950 border border-white/5 p-10 rounded-[32px] space-y-10">
            {agenticCapabilities.map((cap, i) => (
              <motion.div 
                key={cap.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex gap-6"
              >
                <div className="mt-1">
                  <cap.icon className="w-6 h-6 text-white/60" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-2">{cap.title}</h4>
                  <p className="text-xs text-white/50 leading-relaxed">{cap.desc}</p>
                </div>
              </motion.div>
            ))}

            <div className="pt-8 border-t border-white/10">
              <div className="p-6 bg-white/5 rounded-2xl">
                <p className="text-[10px] text-white/60 font-mono uppercase font-black mb-3">Agentic Efficiency Note</p>
                <p className="text-xs text-white/40 italic">
                  "The Agentic Workforce reduces human headcount requirements by 70%, allowing SIL Ltd to operate with a lean, elite core of strategic leaders while the AI handles the high-volume compliance and infrastructure logic."
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-20 p-12 border border-white/10 rounded-[40px] text-center">
        <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] mb-8">The "Sovereign" Hiring Philosophy</h3>
        <p className="text-3xl font-serif italic text-white max-w-4xl mx-auto leading-relaxed font-light">
          "Hire for <span className="font-bold">Strategy</span>, Automate for <span className="font-bold">Integrity</span>. Your human team defines the 'Why', while the Agentic Workforce executes the 'How' with mathematical precision."
        </p>
      </div>
    </div>
  );
};
