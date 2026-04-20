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
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, TrendingUp, Globe, Scale, Cpu, Zap, ArrowRight, Loader2, Target, BarChart3, FileText } from 'lucide-react';
import { queryChronos } from '../../services/geminiService';

import { useLanguage } from '../../lib/translations';

const SovereignStrategicDeepDive: React.FC = () => {
    const { t, language } = useLanguage();
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'SUMMARY' | 'ECONOMICS' | 'BUSINESS' | 'POLICY' | 'GOVERNANCE' | 'REGULATION'>('SUMMARY');

    useEffect(() => {
        const fetchAnalysis = async () => {
            setLoading(true);
            try {
                const prompt = `Perform a holistic strategic analysis for March 2026. Cover:
                1. App Ecosystem & Industry: Current state and trends.
                2. Global Fiscal & Macroeconomics: Public debt, foreign reserves, inflation, global economic terrain.
                3. Institutional Landscape: CBN policies, government institutions, global policies.
                4. Geopolitical/Regional Blocs: Impact on Nigeria and Africa.
                5. FDI & Grants: Available opportunities.
                6. SIL Ltd Remedy: How SIL Ltd's Sovereign Infrastructure Logic can solve these challenges in Nigeria, Africa, and beyond.
                Use professional, authoritative, and visionary language. 
                Respond in ${language}.`;
                
                const response = await queryChronos([], prompt, null, true, language);
                setAnalysis(response.text);
            } catch (error) {
                console.error("Strategic Analysis Error:", error);
                setAnalysis("ASI_LINKAGE_FRACTURE: Unable to synthesize real-time market data. Defaulting to baseline sovereignty protocols.");
            } finally {
                setLoading(false);
            }
        };

        fetchAnalysis();
    }, [language]);

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex flex-col items-center justify-center h-64 space-y-4">
                    <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest animate-pulse">Synthesizing Global Market Intelligence...</p>
                </div>
            );
        }

        if (!analysis) return null;

        // Simple parser for the AI response (assuming markdown-like structure)
        return (
            <div className="prose prose-invert prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-zinc-300 leading-relaxed font-sans">
                    {analysis}
                </div>
            </div>
        );
    };

    return (
        <div className="h-full flex flex-col bg-black text-zinc-300 font-sans overflow-hidden">
            <header className="p-8 border-b border-zinc-800 bg-zinc-950/50 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Target className="w-6 h-6 text-emerald-500" />
                        {t('STRATEGIC_ANALYSIS_TITLE')}
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">
                        {t('STRATEGIC_ANALYSIS_SUBTITLE')}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-3 py-1 bg-emerald-900/20 border border-emerald-500/30 rounded-full text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                        <Zap className="w-3 h-3 animate-pulse" /> Real-Time Pulse Active
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.05),transparent)]">
                <div className="max-w-5xl mx-auto space-y-8">
                    
                    {/* EXECUTIVE SUMMARY CARD */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500"></div>
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                                <TrendingUp className="w-8 h-8 text-emerald-500" />
                            </div>
                            <div className="flex-1 space-y-4">
                                <h3 className="text-xl font-bold text-white uppercase tracking-tight">{t('EXECUTIVE_SUMMARY')}: Sovereign Liquidity & Compliance Rail (SLCR)</h3>
                                <p className="text-zinc-400 leading-relaxed">
                                    The most strategic move for SIL LTD is the immediate activation of the **SLCR**. This infrastructure bypasses legacy banking friction by using ASI to automate compliance (NDPA, NRS 2026) and PAPSS for real-time settlement across the AfCFTA corridor. It transforms SIL from a "TechReg Firm" into the **Sovereign Orchestrator** of African trade.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <span className="px-2 py-1 bg-zinc-800 rounded text-[10px] font-mono text-zinc-400">#AfCFTA_Dominance</span>
                                    <span className="px-2 py-1 bg-zinc-800 rounded text-[10px] font-mono text-zinc-400">#TechReg_Alpha</span>
                                    <span className="px-2 py-1 bg-zinc-800 rounded text-[10px] font-mono text-zinc-400">#Sovereign_Liquidity</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* ANALYSIS TABS */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        <div className="lg:col-span-1 space-y-2">
                            {[
                                { id: 'SUMMARY', label: t('EXECUTIVE_SUMMARY'), icon: FileText },
                                { id: 'ECONOMICS', label: t('ECONOMICS_TRADE'), icon: Globe },
                                { id: 'BUSINESS', label: t('BUSINESS_SCALING'), icon: BarChart3 },
                                { id: 'POLICY', label: t('POLICY_GOVERNANCE'), icon: Scale },
                                { id: 'REGULATION', label: t('REGULATORY_TECH'), icon: ShieldCheck },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                                        activeTab === tab.id 
                                        ? 'bg-emerald-600 border-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
                                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-700'
                                    }`}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="lg:col-span-3">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="p-8 bg-zinc-950 border border-zinc-800 rounded-2xl min-h-[400px]"
                                >
                                    {renderContent()}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* STRATEGIC ROADMAP PREVIEW */}
                    <div className="p-8 bg-emerald-900/10 border border-emerald-500/20 rounded-2xl">
                        <h3 className="text-emerald-400 font-bold flex items-center gap-2 uppercase tracking-widest text-sm mb-6">
                            <ArrowRight className="w-4 h-4" /> North Star Roadmap: Q2 2026
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-3">
                                <div className="text-white font-bold text-sm">Phase 1: Ingestion</div>
                                <p className="text-xs text-zinc-500 leading-relaxed">Onboard 1,000 MSMEs via the iDICE Accelerator into the Sovereign Vault.</p>
                            </div>
                            <div className="space-y-3">
                                <div className="text-white font-bold text-sm">Phase 2: Orchestration</div>
                                <p className="text-xs text-zinc-500 leading-relaxed">Activate automated NRS 2026 tax recovery and PAPSS settlement bridges.</p>
                            </div>
                            <div className="space-y-3">
                                <div className="text-white font-bold text-sm">Phase 3: Dominance</div>
                                <p className="text-xs text-zinc-500 leading-relaxed">Establish the SIL TechReg Standard as the mandatory DPI for Pan-African trade.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SovereignStrategicDeepDive;
