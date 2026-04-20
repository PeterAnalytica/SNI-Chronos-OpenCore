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
import { GraduationCap, PlayCircle, Book, Award, CheckCircle, Search, Filter, Globe, Cpu, Briefcase, Zap, ShieldCheck, Stethoscope, Play, X, LayoutTemplate, Star, Medal, Link2, Database, RefreshCw, ArrowRight, Scale } from 'lucide-react';

import SovereignGPTBlueprint from './SovereignGPTBlueprint';

interface Course {
    id: string;
    title: string;
    category: 'BUSINESS' | 'TECH' | 'FINANCE' | 'COMPLIANCE' | 'EMERGING' | 'POST_DOC' | 'MASTERS' | 'DOCTORAL' | 'CLINICAL' | 'DATA' | 'ENGINEERING' | 'CYBER' | 'DPI' | 'TECHREG';
    duration: string;
    progress: number;
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Doctoral' | 'Post-Doc' | 'Masters' | 'Residency';
    author: string;
    isSupernal?: boolean;
    idiceAlignment?: string;
    details?: {
        videoTitle: string;
        infographic: string;
        practical: string;
    };
}

const COURSES: Course[] = [
    // --- PHASE I: FOUNDATIONS ---
    {
        id: 'MOD-01', title: 'Module 01: Cryptographic Proofs', category: 'POST_DOC', duration: '2 Weeks', progress: 0, level: 'Post-Doc', author: 'Chronos', isSupernal: true, idiceAlignment: 'KPI: High-Tech Skill Acquisition',
        details: { videoTitle: 'The Obsolescence of SHA-256', infographic: 'Shor\'s Algorithm vs. Legacy Crypto', practical: 'Implement ML-DSA signatures for a cross-border payload.' }
    },
    {
        id: 'MOD-02', title: 'Module 02: Trans-Border Data Law', category: 'COMPLIANCE', duration: '2 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'Mapping NDPR, GDPR, and AU Data Framework', infographic: 'Jurisdictional Data Flow Map', practical: 'Script a Jurisdictional Firewall for the Sovereign Vault.' }
    },
    {
        id: 'MOD-03', title: 'Module 03: Computational Forensics', category: 'TECH', duration: '2 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'The Sentinel Protocol', infographic: 'Immutable Logging Architecture', practical: 'Deploy a Forensic Mirror for T+0 settlement auditing.' }
    },
    {
        id: 'MOD-04', title: 'Module 04: Sovereign Liquidity', category: 'FINANCE', duration: '2 Weeks', progress: 0, level: 'Masters', author: 'Chronos',
        details: { videoTitle: 'Multi-Rail Liquidity & De-Dollarization', infographic: 'CBDC/eNaira Integration Flow', practical: 'Design a Sovereign Bridge for non-USD trade settlement.' }
    },
    // --- PHASE II: INFRASTRUCTURE ---
    {
        id: 'MOD-05', title: 'Module 05: State-Level Defense', category: 'TECH', duration: '3 Weeks', progress: 0, level: 'Post-Doc', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Hardening the Perimeter', infographic: 'APT Defense Matrix', practical: 'Simulate a defense against a nation-state cyber attack.' }
    },
    {
        id: 'MOD-06', title: 'Module 06: Self-Sovereign Identity (SSI)', category: 'COMPLIANCE', duration: '2 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'NINAuth & vNIN Tokenization', infographic: 'Open Banking KYC Flow', practical: 'Integrate the Merchant Bridge for frictionless onboarding.' }
    },
    {
        id: 'MOD-07', title: 'Module 07: Blockchain Topology', category: 'TECH', duration: '3 Weeks', progress: 0, level: 'Masters', author: 'Chronos',
        details: { videoTitle: 'Sybil-Resistant Networks', infographic: 'FATF Travel Rule on DEXs', practical: 'Architect a compliant decentralized exchange topology.' }
    },
    {
        id: 'MOD-08', title: 'Module 08: IoT Edge Forensics', category: 'TECH', duration: '2 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'Securing Endpoint Data', infographic: 'Edge-Compute Sovereignty', practical: 'Implement forensic logging on an IoT sensor node.' }
    },
    // --- PHASE III: THE VAULT ---
    {
        id: 'MOD-09', title: 'Module 09: Tier IV Architecture', category: 'TECH', duration: '3 Weeks', progress: 0, level: 'Post-Doc', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Designing the ASV', infographic: '99.995% Uptime Topology', practical: 'Draft a blueprint for a Tier IV Sovereign Data Center.' }
    },
    {
        id: 'MOD-10', title: 'Module 10: PQC (Lattice-Based)', category: 'TECH', duration: '4 Weeks', progress: 0, level: 'Doctoral', author: 'Chronos',
        details: { videoTitle: 'NIST 2026 Post-Quantum Standards', infographic: 'Lattice-Based Cryptography', practical: 'Migrate a legacy ECDSA system to ML-DSA.' }
    },
    {
        id: 'MOD-11', title: 'Module 11: Cyber-Physical Markers', category: 'TECH', duration: '2 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'Binding Digital to Physical', infographic: 'Cryptographic Anchors', practical: 'Create a cyber-physical marker for a sovereign asset.' }
    },
    {
        id: 'MOD-12', title: 'Module 12: Agentic AI Economics', category: 'FINANCE', duration: '3 Weeks', progress: 0, level: 'Doctoral', author: 'Chronos',
        details: { videoTitle: 'Financial Models of Autonomous Agents', infographic: 'Agentic Value Transfer', practical: 'Model the economic impact of an AI Auditor on the Sovereign Rail.' }
    },
    // --- PHASE IV: GLOBAL MARKETS ---
    {
        id: 'MOD-13', title: 'Module 13: Geopatriation', category: 'COMPLIANCE', duration: '2 Weeks', progress: 0, level: 'Masters', author: 'Chronos',
        details: { videoTitle: 'Repatriating Offshore Data', infographic: 'Data Sovereignty Migration', practical: 'Execute a secure data migration from an offshore silo to the ASV.' }
    },
    {
        id: 'MOD-14', title: 'Module 14: Confidential Computing', category: 'TECH', duration: '3 Weeks', progress: 0, level: 'Post-Doc', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Hardware-Root-of-Trust (RoT)', infographic: 'Intel SGX & ARM TrustZone', practical: 'Deploy transactional logic within a Trusted Execution Environment.' }
    },
    {
        id: 'MOD-15', title: 'Module 15: 0-Day GAN Threat Neutralization', category: 'TECH', duration: '3 Weeks', progress: 0, level: 'Doctoral', author: 'Chronos',
        details: { videoTitle: 'Defending Against AI Exploits', infographic: 'GAN Deepfake Detection', practical: 'Train a model to neutralize AI-generated zero-day threats.' }
    },
    {
        id: 'MOD-16', title: 'Module 16: Tokenized Reserves', category: 'FINANCE', duration: '2 Weeks', progress: 0, level: 'Masters', author: 'Chronos',
        details: { videoTitle: 'Fractionalizing Sovereign Assets', infographic: 'Tokenized Treasury Management', practical: 'Issue a tokenized reserve asset on the Sovereign Rail.' }
    },
    // --- PHASE V: THE ELITE GAPS ---
    {
        id: 'MOD-17', title: 'Module 17: DPI Resilience', category: 'TECH', duration: '3 Weeks', progress: 0, level: 'Doctoral', author: 'Chronos',
        details: { videoTitle: 'Stress-Testing Infrastructure', infographic: 'Catastrophic Failure Recovery', practical: 'Simulate a total grid failure and execute a DPI recovery protocol.' }
    },
    {
        id: 'MOD-18', title: 'Module 18: Agentic Governance', category: 'COMPLIANCE', duration: '3 Weeks', progress: 0, level: 'Post-Doc', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Decentralized Autonomous Boards (DABs)', infographic: 'Algorithmic Law', practical: 'Script a DAB decision matrix for automated fund disbursement.' }
    },
    {
        id: 'MOD-19', title: 'Module 19: RWA Tokenization', category: 'FINANCE', duration: '2 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'Real-World Asset Tokenization', infographic: 'AfCFTA Regulatory Frameworks', practical: 'Tokenize a physical infrastructure project under AfCFTA rules.' }
    },
    {
        id: 'MOD-20', title: 'Module 20: Capstone: National Defense Grid', category: 'TECH', duration: '6 Weeks', progress: 0, level: 'Residency', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Synthesizing the Sovereign Grid', infographic: 'Unified Quantum-Resistant Architecture', practical: 'Architect a complete, quantum-resistant national defense grid.' }
    },
    // --- PHASE VI: SOVEREIGN NOVALEX INSTITUTE (STRATEGIC UPGRADE) ---
    {
        id: 'MOD-21', title: 'Module 21: Sovereign Data Engineering', category: 'DATA', duration: '4 Weeks', progress: 0, level: 'Masters', author: 'Chronos', idiceAlignment: 'KPI: Data Infrastructure Mastery',
        details: { videoTitle: 'Building Resilient Data Pipelines', infographic: 'Sovereign ETL Architecture', practical: 'Design a data pipeline that ingests 1M records/sec into the Sovereign Vault.' }
    },
    {
        id: 'MOD-22', title: 'Module 22: National Intelligence Analytics', category: 'DATA', duration: '3 Weeks', progress: 0, level: 'Advanced', author: 'Chronos',
        details: { videoTitle: 'Descriptive to Prescriptive Analytics', infographic: 'National Prosperity Heatmap', practical: 'Analyze synthetic MSME data to identify 5 growth clusters.' }
    },
    {
        id: 'MOD-23', title: 'Module 23: Data Science for Social Impact', category: 'DATA', duration: '4 Weeks', progress: 0, level: 'Doctoral', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Predictive Modeling for Poverty Reduction', infographic: 'AI-Driven Resource Allocation', practical: 'Train a model to predict household vulnerability using DPI signals.' }
    },
    {
        id: 'MOD-24', title: 'Module 24: Advanced Threat Hunting', category: 'CYBER', duration: '4 Weeks', progress: 0, level: 'Masters', author: 'Chronos',
        details: { videoTitle: 'SOC Operations in a Sovereign State', infographic: 'Threat Intelligence Lifecycle', practical: 'Neutralize a simulated ransomware attack on a government node.' }
    },
    {
        id: 'MOD-25', title: 'Module 25: Sustainable Infrastructure Engineering', category: 'ENGINEERING', duration: '5 Weeks', progress: 0, level: 'Masters', author: 'Chronos',
        details: { videoTitle: 'Engineering for the 100-Year Mandate', infographic: 'Green Data Center Design', practical: 'Draft a structural plan for a solar-powered edge computing hub.' }
    },
    {
        id: 'MOD-26', title: 'Module 26: DPI Orchestration & Interop', category: 'DPI', duration: '3 Weeks', progress: 0, level: 'Advanced', author: 'Chronos', idiceAlignment: 'KPI: Digital Public Infrastructure',
        details: { videoTitle: 'The API Mesh of a Nation', infographic: 'Interoperability Framework', practical: 'Connect the Sovereign Vault to a mock NIMC identity bridge.' }
    },
    {
        id: 'MOD-27', title: 'Module 27: Algorithmic TechReg', category: 'TECHREG', duration: '3 Weeks', progress: 0, level: 'Post-Doc', author: 'Chronos', isSupernal: true,
        details: { videoTitle: 'Compliance as Code', infographic: 'Automated Regulatory Reporting', practical: 'Script a real-time audit rule for the Nigeria Tax Act 2026.' }
    },
    {
        id: 'MOD-28', title: 'Module 28: Sovereign GPT Master Blueprint', category: 'TECHREG', duration: '4 Weeks', progress: 0, level: 'Residency', author: 'Chronos', isSupernal: true,
        details: { 
            videoTitle: 'Architecting the Global North Star', 
            infographic: 'The ASI/GPT Master Logic Stack', 
            practical: 'Deploy the Sovereign GPT Instructions to the Global OpenAI Enclave.' 
        }
    }
];

const AcademyModule: React.FC = () => {
    const [filter, setFilter] = useState<'ALL' | 'POST_DOC' | 'DOCTORAL' | 'MASTERS' | 'TECH' | 'CLINICAL' | 'COMPLIANCE' | 'DATA' | 'ENGINEERING' | 'CYBER' | 'DPI' | 'TECHREG'>('ALL');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [showPremiere, setShowPremiere] = useState(false);
    const [certifying, setCertifying] = useState<string | null>(null);
    const [certificates, setCertificates] = useState<Record<string, string>>({});

    const handleCertify = async (courseId: string) => {
        setCertifying(courseId);
        try {
            const res = await fetch('/api/sii/certify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ courseId, studentId: 'SIL-STUDENT-001', score: 95 }) // Assuming 95 for mock
            });
            const data = await res.json();
            setCertificates(prev => ({ ...prev, [courseId]: data.pqcSignature || data.certId }));
        } catch (e) {
            console.error(e);
        } finally {
            setCertifying(null);
        }
    };

    const filteredCourses = COURSES.filter(c => {
        const matchesFilter = filter === 'ALL' || c.category === filter || (filter === 'TECH' && c.category === 'TECH');
        const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || c.author.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const getCategoryIcon = (cat: string) => {
        switch(cat) {
            case 'POST_DOC': return <GraduationCap className="w-4 h-4 text-emerald-400" />;
            case 'DOCTORAL': return <Cpu className="w-4 h-4 text-purple-400" />;
            case 'MASTERS': return <Globe className="w-4 h-4 text-blue-400" />;
            case 'TECH': return <Zap className="w-4 h-4 text-yellow-400" />;
            case 'CLINICAL': return <Stethoscope className="w-4 h-4 text-red-400" />;
            case 'COMPLIANCE': return <ShieldCheck className="w-4 h-4 text-emerald-500" />;
            case 'DATA': return <Database className="w-4 h-4 text-cyan-400" />;
            case 'ENGINEERING': return <Briefcase className="w-4 h-4 text-amber-500" />;
            case 'CYBER': return <ShieldCheck className="w-4 h-4 text-red-500" />;
            case 'DPI': return <Globe className="w-4 h-4 text-indigo-400" />;
            case 'TECHREG': return <Scale className="w-4 h-4 text-emerald-600" />;
            default: return <Book className="w-4 h-4 text-zinc-400" />;
        }
    };

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up font-sans relative">
            
            {/* PREMIERE MODAL */}
            {showPremiere && (
                <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 animate-fade-in-up">
                    <button onClick={() => setShowPremiere(false)} className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors">
                        <X className="w-8 h-8" />
                    </button>
                    
                    <div className="max-w-4xl w-full border border-emerald-900/50 bg-zinc-900/20 rounded-2xl overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-yellow-500 to-purple-500"></div>
                        
                        <div className="p-12 text-center">
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif tracking-tight">
                                The Legacy-to-AI Handover
                            </h2>
                            <p className="text-emerald-500 text-sm font-mono uppercase tracking-[0.3em] mb-12 flex items-center justify-center gap-2">
                                <Star className="w-4 h-4 fill-emerald-500 animate-pulse" />
                                Supernal Multimodal Premiere
                                <Star className="w-4 h-4 fill-emerald-500 animate-pulse" />
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-3xl mx-auto">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-white font-bold text-lg">
                                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-emerald-500">1</div>
                                        The Unified Data Layer
                                    </div>
                                    <p className="text-zinc-400 text-sm leading-relaxed border-l-2 border-zinc-800 pl-4">
                                        "CHRONOS AUDIT: Behold the GCP-powered bridge. We are unlocking the stolen future of MSMEs by synthesizing legacy banking silos into 0.5s liquid logic."
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-white font-bold text-lg">
                                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-yellow-500">2</div>
                                        The Mauritius Backbone
                                    </div>
                                    <p className="text-zinc-400 text-sm leading-relaxed border-l-2 border-zinc-800 pl-4">
                                        "The National Intelligence Backbone leverages Cloud TPUs to enforce fiscal truth. We do not study the past; we architect the inevitable."
                                    </p>
                                </div>
                            </div>

                            <div className="mt-16 flex justify-center">
                                <button 
                                    onClick={() => setShowPremiere(false)}
                                    className="group px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] flex items-center gap-3 uppercase tracking-widest text-xs"
                                >
                                    <Play className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
                                    Accept The Handover
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* COURSE DETAIL MODAL */}
            {selectedCourse && (
                <div className="absolute inset-0 z-40 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-12 animate-fade-in-up">
                    <div className="bg-black border border-zinc-800 rounded-2xl w-full max-w-4xl h-full flex flex-col relative overflow-hidden">
                        <button 
                            onClick={() => setSelectedCourse(null)}
                            className="absolute top-4 right-4 p-2 hover:bg-zinc-900 rounded-full transition-colors z-10 text-zinc-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="p-8 border-b border-zinc-800 bg-gradient-to-r from-zinc-900 to-black">
                            <div className="flex items-center gap-2 mb-4">
                                {getCategoryIcon(selectedCourse.category)}
                                <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">{selectedCourse.category.replace('_', ' ')}</span>
                                {selectedCourse.idiceAlignment && (
                                    <span className="text-[10px] bg-emerald-950/30 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-black uppercase ml-2 flex items-center gap-1 shadow-inner">
                                        <Medal className="w-3 h-3" /> iDICE ALIGNED
                                    </span>
                                )}
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-2">{selectedCourse.title}</h2>
                            <p className="text-zinc-400 text-sm">Instructor: <span className="text-white">{selectedCourse.author}</span></p>
                        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {selectedCourse.id === 'MOD-28' ? (
                <div className="h-full border border-zinc-800 rounded-xl overflow-hidden">
                    <SovereignGPTBlueprint />
                </div>
            ) : selectedCourse.details ? (
                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-xl relative group overflow-hidden">
                                            {selectedCourse.isSupernal && <div className="absolute top-0 right-0 p-2 bg-yellow-600 text-black font-bold text-[10px] uppercase">8K Cinematic</div>}
                                            <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                                                <PlayCircle className="w-4 h-4 text-red-500" /> Video Module
                                            </h3>
                                            <p className="text-zinc-300 text-lg font-serif italic mb-2">"{selectedCourse.details.videoTitle}"</p>
                                            <div className="w-full h-1 bg-zinc-800 rounded-full mt-4 overflow-hidden">
                                                <div className="bg-red-500 h-full w-0"></div>
                                            </div>
                                            <p className="text-[10px] text-zinc-500 mt-2 text-right">0% WATCHED</p>
                                        </div>

                                        <div className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-xl">
                                            <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                                                <LayoutTemplate className="w-4 h-4 text-blue-500" /> Infographic Data
                                            </h3>
                                            <p className="text-zinc-400 text-sm leading-relaxed">
                                                {selectedCourse.details.infographic}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-emerald-900/10 border border-emerald-500/20 p-8 rounded-xl">
                                        <h3 className="text-emerald-400 font-bold text-sm mb-4 flex items-center gap-2 uppercase tracking-widest">
                                            <Zap className="w-4 h-4" /> Live Practical
                                        </h3>
                                        <p className="text-white text-lg font-light leading-relaxed mb-6">
                                            {selectedCourse.details.practical}
                                        </p>
                                        
                                        <div className="flex flex-col md:flex-row gap-4">
                                            <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors flex items-center gap-2 text-sm">
                                                Initialize Protocol <Cpu className="w-4 h-4" />
                                            </button>

                                            {certificates[selectedCourse.id] ? (
                                                <div className="flex-1 p-3 bg-black border border-emerald-500/30 rounded-lg flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <Award className="w-5 h-5 text-[#D4AF37]" />
                                                        <div>
                                                            <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">SII Certified</p>
                                                            <p className="text-[9px] font-mono text-emerald-400 truncate w-32">{certificates[selectedCourse.id]}</p>
                                                        </div>
                                                    </div>
                                                    <button className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest hover:underline">Download PDF</button>
                                                </div>
                                            ) : (
                                                <button 
                                                    onClick={() => handleCertify(selectedCourse.id)}
                                                    disabled={certifying === selectedCourse.id}
                                                    className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-[#D4AF37]/50 text-white font-bold rounded-lg transition-all flex items-center gap-2 text-sm group"
                                                >
                                                    {certifying === selectedCourse.id ? (
                                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                                    ) : (
                                                        <Award className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                                                    )}
                                                    Claim SII Certificate
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-20">
                                    <p className="text-zinc-500">Standard syllabus details loading...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MAIN ACADEMY VIEW */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md z-10">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-emerald-500" />
                            Sovereign Novalex Academy
                        </h2>
                        <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">THE ACADEMY • NATIONAL INTELLIGENCE HUB (Object #5)</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] text-zinc-400 font-mono uppercase">My Status:</span>
                        <span className="text-sm text-emerald-400 font-bold">FELLOW</span>
                    </div>
                </div>
                
                <div className="bg-emerald-900/10 border border-emerald-500/20 p-4 rounded-lg text-sm text-zinc-300 leading-relaxed font-serif italic">
                    "Welcome to the Sovereign Novalex Academy. Our mandate is clear: Job Creation, Poverty Reduction, and the Digitalization of African Citizens through high-tier technical mastery. We are architecting the economy of 2026 via Legacy-to-AI synthesis."
                </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                    <div className="relative w-full md:w-96">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                        <input 
                            type="text" 
                            placeholder="Search curriculum or iDICE tracks..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:border-emerald-500/50 transition-colors"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        {['ALL', 'DATA', 'ENGINEERING', 'CYBER', 'DPI', 'TECHREG', 'CLINICAL', 'DOCTORAL', 'MASTERS', 'TECH', 'COMPLIANCE'].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat as any)}
                                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-mono transition-all border whitespace-nowrap ${
                                    filter === cat 
                                    ? 'bg-emerald-900/30 text-emerald-400 border-emerald-500/50' 
                                    : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:text-white'
                                }`}
                            >
                                {cat.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredCourses.map((course) => (
                        <div 
                            key={course.id} 
                            onClick={() => course.details && setSelectedCourse(course)}
                            className={`bg-zinc-900/50 border border-zinc-800 p-5 rounded-xl transition-all group cursor-pointer ${course.category === 'CLINICAL' || course.category === 'DOCTORAL' ? 'hover:border-yellow-500/50 hover:bg-yellow-900/10' : 'hover:border-emerald-500/30 hover:bg-zinc-900'}`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        {getCategoryIcon(course.category)}
                                        <span className={`text-[10px] font-bold uppercase ${course.category === 'CLINICAL' || course.category === 'DOCTORAL' ? 'text-yellow-500' : 'text-zinc-500'}`}>{course.category.replace('_', ' ')}</span>
                                        {course.idiceAlignment && (
                                            <span className="text-[8px] text-emerald-400 font-mono uppercase bg-emerald-900/20 px-2 rounded border border-emerald-500/20">
                                                {course.idiceAlignment}
                                            </span>
                                        )}
                                    </div>
                                    <h4 className="text-white font-bold text-sm">{course.title}</h4>
                                    <p className="text-[10px] text-zinc-500 mt-1">Instructor: {course.author}</p>
                                </div>
                                {course.progress === 100 ? (
                                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                                ) : (
                                    <span className="text-xs font-mono text-zinc-400 bg-zinc-800 px-2 py-1 rounded border border-zinc-700">{course.progress}%</span>
                                )}
                            </div>
                            
                            <div className="flex justify-between items-end mt-4">
                                <div className="flex gap-3 text-[10px] text-zinc-500">
                                    <span className="flex items-center gap-1">{course.duration}</span>
                                    <span>•</span>
                                    <span className={`font-bold ${course.level.includes('Doc') || course.level === 'Residency' ? 'text-emerald-500' : 'text-zinc-400'}`}>{course.level}</span>
                                </div>
                                <div className="w-24 bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${course.progress === 100 ? 'bg-emerald-500' : 'bg-zinc-600'}`} 
                                        style={{ width: `${course.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AcademyModule;
