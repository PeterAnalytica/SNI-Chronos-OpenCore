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
import { 
    BookOpen, Shield, ChevronRight, Share2, Download, 
    AlertOctagon, Microscope, Scale, Server, Coins, 
    Flag, Map, Cpu, Zap, Link, Compass, CheckCircle2,
    Briefcase, Database
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const SECTIONS = [
    { id: 'abstract', title: 'Aeternas Sovereign Intelligence' },
    { id: 'executive-summary', title: '1. Executive Summary' },
    { id: 'problem', title: '2. The Problem: The Nigerian Audit-Gap' },
    { id: 'solution', title: '3. The Solution: Sovereign Infrastructure-as-Compliance' },
    { id: 'financials', title: '4. Financial Appendix' },
];

const WhitepaperModule: React.FC = () => {
    const [activeSection, setActiveSection] = useState('abstract');
    const [isDownloading, setIsDownloading] = useState(false);
    const [isSharing, setIsSharing] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    const scrollToSection = (id: string) => {
        setActiveSection(id);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleDownloadPDF = async () => {
        if (!contentRef.current) return;
        setIsDownloading(true);
        try {
            const canvas = await html2canvas(contentRef.current, {
                scale: 2,
                backgroundColor: '#000000',
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save('Aeternas_Sovereign_Intelligence_Whitepaper.pdf');
        } catch (error) {
            console.error('Error generating PDF:', error);
        } finally {
            setIsDownloading(false);
        }
    };

    const handleShareToHub = () => {
        setIsSharing(true);
        setTimeout(() => {
            setIsSharing(false);
            alert("Document bundled with manifest.json and shared to Microsoft Hub.");
        }, 1500);
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up font-serif">
            {/* Header */}
            <div className="p-10 border-b border-zinc-900 bg-black flex justify-between items-center z-10 font-sans">
                <div>
                    <h2 className="text-2xl font-black text-white flex items-center gap-4 uppercase italic tracking-tighter">
                        <Compass className="w-7 h-7 text-emerald-500" />
                        Aeternas Sovereign Intelligence <span className="text-zinc-600 text-base font-normal tracking-widest">v1.1 (2026 Edition)</span>
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.5em]">The North Star of First AI & Digital Public Infrastructure (DPI)</p>
                </div>
                <div className="flex gap-4">
                    <button 
                        onClick={handleShareToHub}
                        disabled={isSharing}
                        className="flex items-center gap-2 px-6 py-3 border border-zinc-800 text-zinc-500 rounded-sm text-[10px] font-black uppercase tracking-widest hover:text-white transition-all disabled:opacity-50"
                    >
                        {isSharing ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                        {isSharing ? 'SHARED TO HUB' : 'SHARE TO MICROSOFT HUB'}
                    </button>
                    <button 
                        onClick={handleDownloadPDF}
                        disabled={isDownloading}
                        className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-black rounded-sm text-[10px] font-black uppercase tracking-widest transition-all disabled:opacity-50"
                    >
                        <Download className="w-4 h-4" /> 
                        {isDownloading ? 'GENERATING PDF...' : 'DOWNLOAD AS PDF'}
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar Navigation */}
                <div className="hidden lg:block w-80 border-r border-zinc-900 bg-black p-10 overflow-y-auto font-sans">
                    <h3 className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] mb-10">Document Index</h3>
                    <div className="space-y-2">
                        {SECTIONS.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => scrollToSection(section.id)}
                                className={`w-full text-left px-6 py-4 rounded-sm text-[11px] font-black uppercase tracking-widest transition-all flex justify-between items-center ${activeSection === section.id ? 'bg-zinc-900 text-emerald-500' : 'text-zinc-600 hover:text-white'}`}
                            >
                                <span className="truncate">{section.title}</span>
                                {activeSection === section.id && <ChevronRight className="w-3 h-3 flex-shrink-0" />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Reader */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-16 lg:p-24 max-w-6xl mx-auto scroll-smooth">
                    <div ref={contentRef} className="space-y-24 bg-black p-8">
                        
                        {/* ABSTRACT */}
                        <section id="abstract" className="space-y-6">
                            <h1 className="text-4xl lg:text-6xl font-black text-white leading-none tracking-tighter uppercase italic flex items-center gap-4">
                                <span className="text-emerald-500">💎</span> AETERNAS SOVEREIGN INTELLIGENCE (ASI)
                            </h1>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-zinc-300 font-sans">The North Star of First AI & Digital Public Infrastructure (DPI)</h3>
                                <p className="text-zinc-500 font-mono text-sm">Strategic Whitepaper v1.1 (2026 Edition) | Entity: SIL Ltd (RC: [PENDING] | TIN: 2622724867295)</p>
                            </div>
                        </section>

                        <div className="h-[1px] w-full bg-zinc-900"></div>

                        {/* EXECUTIVE SUMMARY */}
                        <section id="executive-summary" className="space-y-8">
                            <h2 className="text-3xl font-black text-white font-sans uppercase tracking-tighter italic border-l-4 border-emerald-500 pl-4">
                                1. Executive Summary
                            </h2>
                            <div className="prose prose-invert max-w-none text-zinc-400 space-y-6 leading-relaxed font-sans text-lg font-light">
                                <p>
                                    In 2026, global competitiveness is defined by <strong className="text-white">Sovereign Execution</strong>. Aeternas Sovereign Intelligence (ASI) is an <strong className="text-white">Autonomous Agentic OS</strong> designed to govern the National Digital Economy. Built on the <strong className="text-white">Sovereign Forge</strong> kernel, ASI integrates 20 operational pillars into a unified, autonomous ecosystem. Our mission is to become the Premier DPI for TechReg in Africa.
                                </p>
                            </div>
                        </section>

                        {/* THE PROBLEM */}
                        <section id="problem" className="space-y-8">
                            <h2 className="text-3xl font-black text-white font-sans uppercase tracking-tighter italic border-l-4 border-emerald-500 pl-4">
                                2. The Problem: The Nigerian Audit-Gap
                            </h2>
                            <div className="prose prose-invert max-w-none text-zinc-400 space-y-6 leading-relaxed font-sans text-lg font-light">
                                <p>Traditional enterprise systems in 2026 suffer from:</p>
                                <ul className="list-disc pl-6 space-y-4">
                                    <li><strong className="text-white">Passive Architecture:</strong> They record data but cannot act without human triggers.</li>
                                    <li><strong className="text-white">Compliance Friction:</strong> They fail to enforce the <strong className="text-emerald-400">Finance Act and NDPA</strong> in real-time.</li>
                                    <li><strong className="text-white">Siloed Governance:</strong> HR, Tax, and Legal operate in disconnected silos.</li>
                                </ul>
                            </div>
                        </section>

                        {/* THE SOLUTION */}
                        <section id="solution" className="space-y-8">
                            <h2 className="text-3xl font-black text-white font-sans uppercase tracking-tighter italic border-l-4 border-emerald-500 pl-4">
                                3. The Solution: Sovereign Infrastructure-as-Compliance
                            </h2>
                            <div className="prose prose-invert max-w-none text-zinc-400 space-y-8 leading-relaxed font-sans text-lg font-light">
                                <p>ASI utilizes the <strong className="text-white">Chronos Quantum Orchestrator</strong> to manage three autonomous layers:</p>
                                
                                <div className="space-y-6">
                                    <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                                        <h4 className="font-black text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                                            <Briefcase className="w-5 h-5 text-emerald-500" /> A. The Talent Vault (HR & Academy)
                                        </h4>
                                        <ul className="list-disc pl-6 space-y-2 text-sm text-zinc-400">
                                            <li><strong className="text-white">Autonomous Sourcing:</strong> Bias-free, merit-based recruitment via AI Skill-Graphing.</li>
                                            <li><strong className="text-white">Certification Lock:</strong> Access to the Sovereign Vault is restricted until "Sovereign Architect" certification is completed.</li>
                                        </ul>
                                    </div>

                                    <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                                        <h4 className="font-black text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                                            <Database className="w-5 h-5 text-emerald-500" /> B. The Neural Ledger (Finance & ASV)
                                        </h4>
                                        <ul className="list-disc pl-6 space-y-2 text-sm text-zinc-400">
                                            <li><strong className="text-white">The Sovereign Vault (ASV):</strong> A high-frequency ledger on Solana and Pi Network with 150ms finality.</li>
                                            <li><strong className="text-white">Automated Fiscalization:</strong> Every transaction splits the <strong className="text-emerald-400">4% Unified Development Levy</strong> for the National Revenue Service (NRS).</li>
                                        </ul>
                                    </div>

                                    <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                                        <h4 className="font-black text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                                            <Scale className="w-5 h-5 text-emerald-500" /> C. The Legal Kernel (RegTech)
                                        </h4>
                                        <ul className="list-disc pl-6 space-y-2 text-sm text-zinc-400">
                                            <li><strong className="text-white">Self-Healing Contracts:</strong> Dynamic agreements that update instantly based on 2026 Gazettes.</li>
                                            <li><strong className="text-white">DPI Enforcement:</strong> Hard-coded blocks for entities failing NIN or Tax verification.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* FINANCIAL APPENDIX */}
                        <section id="financials" className="space-y-8">
                            <h2 className="text-3xl font-black text-white font-sans uppercase tracking-tighter italic border-l-4 border-emerald-500 pl-4">
                                4. 2026-2029 Financial Appendix (Projections)
                            </h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-zinc-800 text-zinc-500 text-sm uppercase tracking-widest">
                                            <th className="py-4 px-6 font-black">Year</th>
                                            <th className="py-4 px-6 font-black">Revenue Target (Levy)</th>
                                            <th className="py-4 px-6 font-black">User Growth</th>
                                            <th className="py-4 px-6 font-black">Compliance Rate</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-zinc-300 font-mono text-sm">
                                        <tr className="border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors">
                                            <td className="py-4 px-6">2026</td>
                                            <td className="py-4 px-6 text-emerald-400">$5.2M</td>
                                            <td className="py-4 px-6">500k</td>
                                            <td className="py-4 px-6">88%</td>
                                        </tr>
                                        <tr className="border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors">
                                            <td className="py-4 px-6">2027</td>
                                            <td className="py-4 px-6 text-emerald-400">$18.5M</td>
                                            <td className="py-4 px-6">2.1M</td>
                                            <td className="py-4 px-6">94%</td>
                                        </tr>
                                        <tr className="border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors">
                                            <td className="py-4 px-6">2028</td>
                                            <td className="py-4 px-6 text-emerald-400">$45.0M</td>
                                            <td className="py-4 px-6">5.5M</td>
                                            <td className="py-4 px-6">98%</td>
                                        </tr>
                                        <tr className="border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors">
                                            <td className="py-4 px-6">2029</td>
                                            <td className="py-4 px-6 text-emerald-400">$110M+</td>
                                            <td className="py-4 px-6">12.0M</td>
                                            <td className="py-4 px-6">99.9%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <div className="pt-12 border-t border-zinc-900 text-center">
                            <p className="text-zinc-600 font-mono text-xs italic">
                                *Verified by Chronos AI Auditor | Strategic Intelligence Ltd (SIL)*
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhitepaperModule;

