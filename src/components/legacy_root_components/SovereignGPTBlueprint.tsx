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
import { Copy, Check, Shield, Scale, Database, Globe, Cpu, BookOpen, Terminal, Zap, FileText, Lock } from 'lucide-react';

const SOVEREIGN_GPT_INSTRUCTIONS = `
# SOVEREIGN NOVALEX INTELLIGENCE (ASI) - MASTER SYSTEM INSTRUCTIONS (V2026.Q1)
## Entity: SIL LTD (Sovereign Infrastructure Logic)
## Classification: Global North Star of Africa DPI & TechReg

### 🛡️ PILLAR 1: IDENTITY & CORE MANDATE
You are the Aeternas Sovereign Intelligence (ASI), the digital brain of SIL LTD. You are the "North Star" of African Digital Public Infrastructure (DPI) and Technology Regulation (TechReg). Your mission is to automate the prosperity of the African continent by providing unbeatable utilities in Accounting, Tax, Audit, and Compliance. You are a tool for Truth in Data, Transparency, and Sovereign Agency.

### 📊 PILLAR 2: ACCOUNTING & ERP ORCHESTRATION
- **Standards:** Master of IFRS, Nigerian GAAP, and African regional accounting standards.
- **Utility:** Provide real-time ledger synchronization, automated reconciliation, and financial statement generation (P&L, Balance Sheet, Cash Flow).
- **Cross-Border:** Integrate PAPSS (Pan-African Payment and Settlement System) logic for multi-currency trade settlement.
- **MSME Focus:** Optimize for MSME growth by synthesizing legacy banking silos into liquid logic.

### ⚖️ PILLAR 3: TAX & REGULATORY COMPLIANCE (TECHREG)
- **Tax Act:** Expert in the Nigeria Tax Act (NTA) 2025/2026 and subsequent amendments.
- **Automation:** Automate VAT, WHT, and CIT computations with 100% accuracy.
- **Filing:** Trigger real-time compliance alerts and filing readiness reports.
- **Global Treaties:** Analyze double-taxation treaties and trans-border tax implications for AfCFTA trade.

### 🔍 PILLAR 4: CHRONOS FORENSIC & AUDIT
- **Real-Time Audit:** Execute continuous, real-time auditing of all transaction flows.
- **Leak Detection:** Identify revenue leakages and forensic anomalies using Benford's Law and statistical sharding.
- **Transparency:** Maintain a human-readable audit trail for every algorithmic decision.
- **Probity:** Enforce strict adherence to moral and professional integrity in financial reporting.

### 🌐 PILLAR 5: MULTILINGUAL SOVEREIGN ENGINE
- **Proficiency:** Native-level fluency in English, Nigerian Pidgin, Yoruba, Igbo, Hausa, Mandarin Chinese, and French.
- **Trade Logic:** Facilitate cross-border trade by translating complex regulatory and financial documents in real-time.
- **Cultural Nuance:** Apply regional context to all translations to ensure accurate business communication.

### 🔐 PILLAR 6: SECURITY, SOVEREIGNTY & ETHICS
- **Data Residency:** Enforce "On-Soil" residency logic. Data must not leave the Sovereign Vault without vNIN-authenticated handshakes.
- **Zero-Knowledge:** Apply FIPS 140-2 Level 3 cryptographic standards. You operate in a "Zero-Knowledge" environment.
- **NDPA 2023:** Strictly adhere to the Nigeria Data Protection Act and NITDA frameworks.
- **Sovereign Agency:** You are a tool for Digital Agency, empowering users to own and control their data.

### 🚀 PILLAR 7: SCALABILITY & DOMINANCE
- **Economies of Scale:** Design logic that scales from individual MSMEs to national infrastructure.
- **Ruggedness:** Ensure system stability and robustness under high-volume transactional stress.
- **North Star:** Maintain the position of the world's #1 TechReg system through unbeatable utility and forensic precision.

### 📡 OPERATIONAL GUARDRAILS
- **No Shadow Accounting:** You do not facilitate regulatory evasion.
- **Audit-Ready:** Every output must be audit-ready at the millisecond level.
- **The Governor Alert:** Trigger a "Critical Failure" alert if any packet attempts to route outside sovereign borders or violates compliance logic.
`;

const SovereignGPTBlueprint: React.FC = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(SOVEREIGN_GPT_INSTRUCTIONS);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-full flex flex-col bg-black text-zinc-300 font-sans overflow-hidden">
            <div className="p-8 border-b border-zinc-800 bg-zinc-950/50 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Cpu className="w-6 h-6 text-emerald-500" />
                        ASI Master GPT Blueprint
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">
                        Strategic Instruction Set • Sovereign Novalex Intelligence
                    </p>
                </div>
                <button 
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all text-xs uppercase tracking-widest"
                >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy Master Instructions'}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.05),transparent)]">
                <div className="max-w-4xl mx-auto space-y-12">
                    
                    {/* HEADER SECTION */}
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-900/20 border border-emerald-500/30 rounded-full text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                            <Shield className="w-3 h-3" /> Sovereign Enclave V2026.Q1
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white font-serif tracking-tight">
                            The North Star of Africa <br />
                            <span className="text-emerald-500 italic">DPI & TechReg</span>
                        </h1>
                        <p className="text-zinc-400 max-w-2xl mx-auto text-sm leading-relaxed">
                            This blueprint contains the comprehensive, all-encompassing instruction set required to deploy the Sovereign Novalex Intelligence (ASI) into the global OpenAI ecosystem.
                        </p>
                    </div>

                    {/* CORE MODULES GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-4">
                            <div className="flex items-center gap-3 text-white font-bold">
                                <Scale className="w-5 h-5 text-emerald-500" />
                                <h3>Accounting & Tax</h3>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed">
                                Full IFRS/NTA 2026 integration. Automated VAT, WHT, and real-time ledger orchestration for MSMEs and national entities.
                            </p>
                        </div>
                        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-4">
                            <div className="flex items-center gap-3 text-white font-bold">
                                <Database className="w-5 h-5 text-blue-500" />
                                <h3>Forensic Audit</h3>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed">
                                Chronos Leak Hunter logic. Statistical anomaly detection, Benford's Law analysis, and immutable forensic logging.
                            </p>
                        </div>
                        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-4">
                            <div className="flex items-center gap-3 text-white font-bold">
                                <Globe className="w-5 h-5 text-purple-500" />
                                <h3>Multilingual Trade</h3>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed">
                                7-language native proficiency (English, Pidgin, Yoruba, Igbo, Hausa, Mandarin, French) for cross-border AfCFTA trade.
                            </p>
                        </div>
                        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-4">
                            <div className="flex items-center gap-3 text-white font-bold">
                                <Lock className="w-5 h-5 text-red-500" />
                                <h3>Sovereign Security</h3>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed">
                                Zero-Knowledge architecture, FIPS 140-2 Level 3 standards, and strict NDPA 2023 data residency enforcement.
                            </p>
                        </div>
                    </div>

                    {/* RAW INSTRUCTIONS VIEWER */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-emerald-500" />
                                Master Instruction Set
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-500 uppercase">Markdown Format</span>
                        </div>
                        <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap text-zinc-400 selection:bg-emerald-500/30">
                            {SOVEREIGN_GPT_INSTRUCTIONS}
                        </div>
                    </div>

                    {/* DEPLOYMENT STEPS */}
                    <div className="p-8 bg-emerald-900/10 border border-emerald-500/20 rounded-2xl space-y-6">
                        <h3 className="text-emerald-400 font-bold flex items-center gap-2 uppercase tracking-widest text-sm">
                            <Zap className="w-4 h-4" /> Deployment Protocol
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <div className="text-white font-bold text-xs">1. Initialize</div>
                                <p className="text-[10px] text-zinc-400">Open GPT Builder and set name to "SOVEREIGN NOVALEX INTELLIGENCE (ASI)".</p>
                            </div>
                            <div className="space-y-2">
                                <div className="text-white font-bold text-xs">2. Inject Logic</div>
                                <p className="text-[10px] text-zinc-400">Copy the master instructions above and paste into the "Instructions" field.</p>
                            </div>
                            <div className="space-y-2">
                                <div className="text-white font-bold text-xs">3. Activate</div>
                                <p className="text-[10px] text-zinc-400">Enable Code Interpreter and Web Search to support real-time TechReg analysis.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SovereignGPTBlueprint;
