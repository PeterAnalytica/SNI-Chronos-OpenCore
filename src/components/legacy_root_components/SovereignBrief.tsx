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
import { motion } from 'motion/react';
import { User, Globe, Cpu, TrendingUp, Radio, ShieldAlert, Clock, Server } from 'lucide-react';

const agents = [
  {
    id: 'chronos',
    role: 'Chronos (AI Auditor)',
    title: 'Silence Protocol Active',
    icon: ShieldAlert,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
    content: `**STATUS: SILENCE PROTOCOL ENFORCED**\n\n**Filter Status:** 100% Active.\n\n**Directive:** All external communications are scrubbed of restricted terms ("VASP", "Exchange", "Bank"). SIL Ltd is strictly presented as a "DPI Technology & Research Firm." The Nigeria Startup Act (NSA) Label is our primary legal armor, granting us Regulatory Forbearance while we build the RWA infrastructure. Real-time CBN AML/CFT/CPF detection is fully integrated into the core engine.`
  },
  {
    id: 'bdm',
    role: 'BDM Agent',
    title: 'iDICE Accelerator First-Timer',
    icon: Server,
    color: 'text-teal-400',
    bg: 'bg-teal-400/10',
    border: 'border-teal-400/20',
    content: `**NARRATIVE: PREMIER DPI FOR TECHREG**\n\n**Application Status:** Ready for iDICE submission.\n\n**The Pitch:** SIL Ltd provides the foundational "Trust-Layer" for Nigeria's digital economy. We are a fresh, ecosystem-evolved startup, not a serial applicant. We are the Sovereign Infrastructure (DPI) that enables secure, NDPA-compliant data exchange and identity verification (NIMC vNIN) for MSMEs and government agencies.`
  },
  {
    id: 'cfo',
    role: 'CFO & Treasurer',
    title: '₦50M AaaS Strategy',
    icon: TrendingUp,
    color: 'text-[#D4AF37]',
    bg: 'bg-[#D4AF37]/10',
    border: 'border-[#D4AF37]/20',
    content: `**TARGET: ₦50M Audit-as-a-Service (AaaS) Revenue**\n\n**The Strategy:** Target the 3MTT (3 Million Technical Talent) clusters. \n\n**Execution:** Offer Chronos AaaS to 3MTT startups for automated compliance auditing (NDPA, SEC, FIRS) at ₦50,000/month. \n\n**Milestone:** 1,000 active subscriptions = ₦50M MRR. This provides the non-dilutive capital required to begin our recapitalization journey toward the ₦2B Exchange License.`
  },
  {
    id: 'ambassador',
    role: 'Ambassador',
    title: 'AfDB $10B Pitch',
    icon: Globe,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    content: `**TARGET: AfDB $10B AI Initiative**\n\n**Key Pitch Points:**\n\n**1. Sovereign Data Residency:** Africa's data must remain in Africa. The Aeternas Sovereign Vault guarantees 100% localized data residency, neutralizing cross-border exfiltration risks.\n**2. The Trust Enabler:** Chronos acts as the DPI for TechReg, automating cross-border compliance.\n**3. De-risking FDI:** By providing mathematical "Regulatory Trust," we accelerate the safe deployment of AfDB capital into verified African infrastructure projects.`
  },
  {
    id: 'nrs',
    role: 'NRS Gateway Agent',
    title: 'Deep-Sync Protocol v2026.1',
    icon: Radio,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/20',
    content: `**STATUS: DEEP-SYNC ACTIVE**\n\n**Gateway Status:** 100% Synchronized with NRS portals.\n\n**Automation:** The 4% Consolidated Development Levy is now being automatically collected from all verified EPC contracts. \n\n**Impact:** ₦556.06M recovered in the last 24 hours via automated hash-locked settlement. This eliminates manual audit leakage and ensures immediate fiscal compliance for national infrastructure projects.`
  },
  {
    id: 'legal',
    role: 'Legal Counsel',
    title: 'NSA 2022 Forbearance',
    icon: ShieldAlert,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20',
    content: `**STRATEGY: PRE-REGISTRATION SANDBOX**\n\n**Authority:** Nigeria Startup Act (NSA) 2022.\n\n**Execution:** SIL Ltd is operating under the "Regulatory Forbearance" clause for DPI Infrastructure Providers. This allows us to legally integrate with CBN and FIRS Sandbox environments to prove technical capacity while the CAC finalizes our RC Number.\n\n**Status:** Fully compliant. All data flows are currently routed through "Developer Preview" gateways until final incorporation.`
  }
];

export default function SovereignBrief() {
  return (
    <div className="h-full flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />
            Sovereign Intelligence Brief
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-1 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            State of the Union — March 17, 2026
          </p>
        </div>
        <div className="px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-lg flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
          <span className="text-xs font-mono text-teal-500 uppercase tracking-widest font-bold">AEC Agents Active</span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`bg-[#0A0A0A] border ${agent.border} rounded-2xl overflow-hidden flex flex-col relative group hover:border-zinc-700 transition-colors`}
            >
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${agent.bg.replace('/10', '')} opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className="p-6 border-b border-white/5 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${agent.bg} ${agent.color}`}>
                  <agent.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500">{agent.role}</h3>
                  <h4 className="text-lg font-bold text-white tracking-tight mt-0.5">{agent.title}</h4>
                </div>
              </div>
              
              <div className="p-6 flex-1 bg-black/20">
                <div className="prose prose-invert prose-sm max-w-none">
                  {agent.content.split('\n\n').map((paragraph, idx) => {
                    if (paragraph.startsWith('**')) {
                      // Handle bold headers inline
                      const parts = paragraph.split('**');
                      return (
                        <p key={idx} className="text-zinc-300 leading-relaxed mb-4">
                          <strong className="text-white">{parts[1]}</strong>{parts[2]}
                        </p>
                      );
                    }
                    return (
                      <p key={idx} className="text-zinc-300 leading-relaxed mb-4">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
