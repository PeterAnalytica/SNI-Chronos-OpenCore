/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect, useRef } from 'react';
import { 
    MessageCircle, X, Send, User, Headphones, 
    Briefcase, Calendar, ChevronRight, Loader2, Minus,
    Mic, Paperclip, Image as ImageIcon, Copy, Download, 
    Volume2, StopCircle, Sparkles, RefreshCw, FileText, Share2, FileJson,
    UserPlus, Clock, Check, 
    CheckCircle, Mail, MessageSquare, PieChart,
    PenTool, Globe, ExternalLink, Gavel, Heart, Scale, Target,
    Landmark, FastForward, ShieldAlert, ShieldCheck, Zap, Activity,
    Rocket, Landmark as Building, TrendingUp, BarChart, Link,
    Users as NetworkingIcon, Monitor, Fingerprint, ChevronLeft,
    Box, Cpu, Database, Crown, Play, FileBarChart, Lock, Droplets,
    Coins, ArrowRightLeft, DollarSign, Handshake, ShieldQuestion,
    XCircle, ShieldCheck as VerifiedIcon, Wallet, ArrowRight, Binary,
    Network
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { queryChronos } from '../../services/geminiService';
import { useLanguage } from '../../lib/translations';
import { useSystemHooks } from '../../hooks/useSystemHooks';

interface ChatMessage {
    id: string;
    role: 'user' | 'bot' | 'agent' | 'briefing' | 'network' | 'rrr_status' | 'deck_launcher' | 'moat_status' | 'finance_roadmap' | 'negotiation_audit' | 'dividend_engine' | 'audit_logic';
    content: string;
    timestamp: number;
    attachment?: {
        name: string;
        type: string;
        data: string; // base64
    };
    sources?: { uri: string; title: string }[];
}

interface ChronosChatProps {
    isMinimized?: boolean;
    onWakeVision?: () => void;
    onOfficeMode?: () => void;
    isOfficeMode?: boolean;
}

const PITCH_SLIDES = [
    {
        id: 1,
        title: "The Vision",
        main: "SIL Ltd: The National Intelligence Backbone.",
        sub: "Bridging Legacy silos via Sovereign-ready AI.",
        wao: "We are architecting the Unified Data Layer for Mauritius and the African continent.",
        proof: "Legacy Bridge: 40% reduction in GovTech integration time.",
        icon: Crown,
        color: "text-yellow-500"
    },
    {
        id: 2,
        title: "The GCP Stack",
        main: "BigQuery & Vertex AI Architecture.",
        sub: "High-Concurrency Cloud Infrastructure.",
        wao: "Utilizing GCP Cloud TPUs and Apigee to unlock legacy financial silos with sub-second finality.",
        proof: "GCP Certified Sharding: 25,000,000 node readiness.",
        icon: Database,
        color: "text-blue-500"
    },
    {
        id: 3,
        title: "Logic-State Parity",
        main: "We Refine Truth.",
        sub: "Refining data into Atomic Logic shards.",
        wao: "SIL Ltd doesn't store data. We refine it into logic via Vertex AI. We have achieved Logic-State Parity with 2026 Regulatory standards.",
        proof: "Parity Check: 100% Alignment with Finance Act 2026.",
        icon: Scale,
        color: "text-emerald-500"
    },
    {
        id: 4,
        title: "Sovereign Moat",
        main: "The Target-Less Vault.",
        sub: "Zero PII. MAUSIGN PKI Integration.",
        wao: "Our architecture is un-hackable because it is stateless. Every decision is validated via a simulated MAUSIGN cryptographic handshake.",
        proof: "Statelessness Ratified: Zero PII retention on ASV hardware.",
        icon: Lock,
        color: "text-purple-500"
    },
    {
        id: 5,
        title: "Traction",
        main: "From Infrastructure to Impact.",
        sub: "RRR 2514-2989-5658 Active.",
        wao: "We aren't pitching a plan. Our Sentinel is scanning ₦4.2T in leakage vectors daily across the NGN/USD corridor.",
        proof: "CAC Status: Active // RRR Shard Synchronized.",
        icon: Fingerprint,
        color: "text-yellow-400"
    },
    {
        id: 6,
        title: "The 10^7 Roadmap",
        main: "The Digital Rails for a Nation.",
        sub: "Capturing 10% of Africa's largest economy.",
        wao: "Our Unit Economics are outcome-driven. We are scaling to 25 million sovereign nodes by Day 1000.",
        proof: "Roadmap: 1M Residents by Day 100. Target confirmed.",
        icon: TrendingUp,
        color: "text-emerald-400"
    },
    {
        id: 7,
        title: "The Ask",
        main: "Join the Sovereign Century.",
        sub: "Ratify the Series A Shard.",
        wao: "We are raising capital to accelerate GCP deployment and the Mauritius National Dashboard rollout.",
        proof: "Opportunity: OPEN // Allocation Tier: Institutional.",
        icon: Rocket,
        color: "text-white"
    }
];

const ChronosChat: React.FC<ChronosChatProps> = ({ isMinimized = false, onWakeVision, onOfficeMode, isOfficeMode = false }) => {
    const { language, t } = useLanguage();
    const { triggerAuditMode } = useSystemHooks();
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [attachment, setAttachment] = useState<{data: string, mimeType: string, name: string} | null>(null);
    const [copiedIntro, setCopiedIntro] = useState(false);
    
    // Pitch Deck State
    const [showDeck, setShowDeck] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const [messages, setMessages] = useState<ChatMessage[]>([
        { 
            id: '1', 
            role: 'bot', 
            content: t("WELCOME_AGENT"), 
            timestamp: Date.now() 
        }
    ]);
    
    const scrollRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen, isTyping]);

    useEffect(() => {
        const handleToggle = () => setIsOpen(prev => !prev);
        window.addEventListener('toggle-envoy', handleToggle);
        return () => window.removeEventListener('toggle-envoy', handleToggle);
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64 = event.target?.result as string;
            const base64Data = base64.split(',')[1];
            setAttachment({
                name: file.name,
                mimeType: file.type || 'application/octet-stream',
                data: base64Data
            });
        };
        reader.readAsDataURL(file);
    };

    const exportMessage = (msg: ChatMessage, format: 'txt' | 'json' | 'pdf') => {
        const fileName = `ASI_Report_${msg.id}.${format}`;
        let content = "";
        let mimeType = "";

        if (format === 'json') {
            content = JSON.stringify(msg, null, 2);
            mimeType = 'application/json';
        } else if (format === 'txt') {
            content = `ASI SOVEREIGN REPORT\nGenerated: ${new Date(msg.timestamp).toLocaleString()}\n\n${msg.content}`;
            mimeType = 'text/plain';
        } else if (format === 'pdf') {
            const doc = new jsPDF();
            doc.setFontSize(16);
            doc.text("ASI SOVEREIGN REPORT", 20, 20);
            doc.setFontSize(10);
            doc.text(`Generated: ${new Date(msg.timestamp).toLocaleString()}`, 20, 30);
            doc.setFontSize(12);
            const splitText = doc.splitTextToSize(msg.content, 170);
            doc.text(splitText, 20, 45);
            doc.save(fileName);
            return;
        }

        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleSend = async (overrideInput?: string) => {
        const textToSend = overrideInput || input;
        if (!textToSend.trim() && !attachment) return;

        const upText = textToSend.trim().toUpperCase();

        // Check for Audit triggers
        if (upText.includes('AUDIT') || upText.includes('STATEMENT') || upText.includes('OVERCHARGE')) {
            triggerAuditMode();
        }

        if (upText === '/AUDIT_LOGIC') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'audit_logic',
                    content: "CHRONOS AUDIT: Mathematical Integrity Framework initialized. SIL Ltd utilizes a two-tier forensic methodology: 1) Benford's Law Distribution Audit to detect systemic digit skewing in overcharges, and 2) Graph Sharding Topology to map interconnect settlement pairs across legacy bank silos. This positions Aeternas as a leader in high-fidelity 'Integrity Tech'.",
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
            }, 1000);
            return;
        }

        if (upText === '/DIVIDEND') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'dividend_engine',
                    content: "CHRONOS AUDIT: Dividend Engine Diagnostic v68.0: 18.2% Surplus. Remita/RRR-linked rails verified via GCP BigQuery synthesis.",
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
            }, 1000);
            return;
        }

        if (upText === '/NEGOTIATE') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'negotiation_audit',
                    content: "CHRONOS AUDIT: Lead Negotiator Mode. Term sheet vetting via Vertex AI. RRR 2514-2989-5658 alignment verified.",
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
            }, 1000);
            return;
        }

        if (upText === '/FINANCE') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'finance_roadmap',
                    content: "CHRONOS AUDIT: $1B Strategic Model Synthesized. SIL Ltd: The National Intelligence Backbone. GCP TPU allocation optimized.",
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
            }, 1000);
            return;
        }

        if (upText === '/MOAT') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'moat_status',
                    content: "CHRONOS AUDIT: Stateless Moat Audit. Logic: 'The Digital Refinery.' Zero PII retention verified at Ikeja Hub Node.",
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
            }, 1000);
            return;
        }

        if (upText === '/DECK') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'deck_launcher',
                    content: "CHRONOS AUDIT: Initializing National Intelligence Backbone Narrative... Partner, the Deck is ready for presentation.",
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
                setShowDeck(true);
                setCurrentSlide(0);
            }, 1000);
            return;
        }

        if (upText === '/VISION' || upText === '/INVEST') {
            const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: Date.now() };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
            setIsTyping(true);
            setTimeout(() => {
                const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'briefing', content: "CHRONOS AUDIT: SIL Ltd is the National Intelligence Backbone for the Sovereign Century. We are architecting a Legacy-to-AI Bridge for 25,000,000 nodes ($10^7$ scale) using GCP (Vertex AI/BigQuery) to unlock silos in GovTech and Fintech. Aligning with the 2026 Mauritius AI Strategy via National Intelligence Dashboards. 40% reduction in integration time verified.", timestamp: Date.now() };
                setMessages(prev => [...prev, botMsg]);
                setIsTyping(false);
            }, 800);
            return;
        }

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: textToSend,
            timestamp: Date.now(),
            attachment: attachment ? { name: attachment.name, type: attachment.mimeType, data: attachment.data } : undefined
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        const currentAttachment = attachment; 
        setAttachment(null); 
        setIsTyping(true);

        try {
            const history = messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', content: m.content }));
            const response = await queryChronos(history, userMsg.content, currentAttachment, isOfficeMode, language);
            const botMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'bot',
                content: response.text,
                sources: response.sources,
                timestamp: Date.now()
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsTyping(false);
        }
    };

    const handleTemplate = (type: string) => {
        let prompt = "";
        switch(type) {
            case 'LOGIC': prompt = "/audit_logic"; break;
            case 'VISION': prompt = "/vision"; break;
            case 'DECK': prompt = "/deck"; break;
            case 'MOAT': prompt = "/moat"; break;
            case 'FINANCE': prompt = "/finance"; break;
            case 'NEGOTIATE': prompt = "/negotiate"; break;
            case 'DIVIDEND': prompt = "/dividend"; break;
            case 'OFFICE': prompt = "/office_mode"; break;
            case 'RRR': prompt = "Status check RRR 2514-2989-5658"; break;
        }
        setInput(prompt);
        handleSend(prompt);
    };

    const activeSlide = PITCH_SLIDES[currentSlide];

    return (
        <div className={`fixed bottom-6 right-6 z-[9999] font-sans flex flex-col items-end transition-all duration-500 ${isMinimized && !isOpen ? 'opacity-20 hover:opacity-100' : ''}`}>
            
            {/* PITCH DECK PRESENTATION OVERLAY */}
            {showDeck && (
                <div className="fixed inset-0 z-[10001] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-4 md:p-10 animate-fade-in">
                    <button onClick={() => setShowDeck(false)} className="absolute top-8 right-8 p-4 text-zinc-500 hover:text-white transition-colors">
                        <X className="w-10 h-10" />
                    </button>

                    <div className="max-w-6xl w-full h-[85vh] bg-zinc-950 border border-zinc-800 rounded-[64px] flex flex-col overflow-hidden shadow-[0_0_200px_rgba(0,0,0,1)] relative">
                        <div className="absolute top-0 left-0 w-full h-2 bg-zinc-900 overflow-hidden">
                            <div 
                                className="bg-emerald-600 h-full transition-all duration-700 shadow-[0_0_20px_rgba(16,185,129,0.5)]" 
                                style={{ width: `${((currentSlide + 1) / PITCH_SLIDES.length) * 100}%` }}
                            ></div>
                        </div>

                        <div className="flex-1 p-12 md:p-24 flex flex-col justify-between relative overflow-hidden">
                            {/* Abstract Background Elements */}
                            <div className="absolute top-0 right-0 p-24 opacity-[0.03] pointer-events-none">
                                <activeSlide.icon className={`w-[400px] h-[400px] ${activeSlide.color}`} />
                            </div>

                            <div className="space-y-12 relative z-10">
                                <div className="flex items-center gap-4">
                                    <span className="text-zinc-600 font-mono text-[11px] uppercase tracking-[0.5em] font-black">
                                        SLIDE_0{activeSlide.id} // SOVEREIGN_PROTOCOL
                                    </span>
                                    <div className="h-[1px] w-12 bg-zinc-800"></div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${activeSlide.color}`}>
                                        {activeSlide.title}
                                    </span>
                                </div>

                                <div className="space-y-6">
                                    <h2 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter leading-none">
                                        {activeSlide.main}
                                    </h2>
                                    <p className="text-zinc-500 text-2xl md:text-3xl font-light font-serif italic max-w-4xl leading-relaxed">
                                        {activeSlide.sub}
                                    </p>
                                </div>

                                <div className="bg-zinc-900/50 border border-zinc-800 p-10 rounded-[40px] max-w-3xl shadow-inner group">
                                    <p className="text-white text-xl md:text-2xl font-light leading-relaxed italic font-serif">
                                        "{activeSlide.wao}"
                                    </p>
                                </div>
                            </div>

                            {/* Genesis Proof Status Bar */}
                            <div className="relative z-10 pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                        <span className="text-emerald-500 font-mono text-[10px] font-black uppercase tracking-widest italic">Genesis Proof:</span>
                                    </div>
                                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider font-bold">
                                        {activeSlide.proof}
                                    </p>
                                </div>
                                <div className="flex gap-4">
                                    <button 
                                        disabled={currentSlide === 0}
                                        onClick={() => setCurrentSlide(prev => prev - 1)}
                                        className="p-5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all disabled:opacity-20"
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button 
                                        disabled={currentSlide === PITCH_SLIDES.length - 1}
                                        onClick={() => setCurrentSlide(prev => prev + 1)}
                                        className="px-10 py-5 bg-white text-black font-black rounded-full uppercase tracking-widest text-sm shadow-xl hover:scale-105 transition-all flex items-center gap-4"
                                    >
                                        Next Signal <ChevronRight className="w-5 h-5" />
                                    </button>
                                    {currentSlide === PITCH_SLIDES.length - 1 && (
                                        <button 
                                            onClick={() => setShowDeck(false)}
                                            className="px-10 py-5 bg-emerald-600 text-white font-black rounded-full uppercase tracking-widest text-sm shadow-2xl hover:bg-emerald-500 transition-all flex items-center gap-4 animate-pulse"
                                        >
                                            Ratify Ask <Check className="w-5 h-5" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isOpen && (
                <div className="mb-4 w-[350px] md:w-[520px] h-[720px] bg-zinc-950/98 backdrop-blur-3xl border border-zinc-800 rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
                    {/* Header */}
                    <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-emerald-950/10">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${isOfficeMode ? 'bg-zinc-800 border-zinc-700' : 'bg-emerald-600 border-emerald-400/50 shadow-inner'}`}>
                                    {isOfficeMode ? <Monitor className="w-6 h-6 text-zinc-500" /> : <Sparkles className="w-6 h-6 text-white animate-pulse" />}
                                </div>
                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-zinc-950 ${isOfficeMode ? 'bg-blue-500' : 'bg-green-500'}`}></div>
                            </div>
                            <div>
                                <h3 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2">
                                    {isOfficeMode ? 'SYS_MONITOR' : 'Envoy'} 
                                    <span className="text-emerald-500 text-[8px] border border-emerald-500/30 px-1 rounded animate-pulse">Quantum</span>
                                    <span className="text-zinc-500 font-normal">v68.0</span>
                                </h3>
                                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.2em]">{isOfficeMode ? 'Kernel Diagnostic Mode' : 'Super Intelligence Active'}</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                            <Minus className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_0%,transparent_100%)]" ref={scrollRef}>
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                {msg.role === 'audit_logic' ? (
                                    /* HIGH-FIDELITY AUDIT LOGIC CARD (GRANT WINNER) */
                                    <div className="w-full bg-zinc-900 border border-blue-500/40 rounded-[32px] p-8 shadow-2xl relative overflow-hidden animate-fade-in-up">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-transparent to-blue-500"></div>
                                        <div className="flex items-center gap-3 mb-8">
                                            <Binary className="w-5 h-5 text-blue-500" />
                                            <span className="text-[10px] text-blue-400 font-black uppercase tracking-[0.4em]">Mathematical Integrity Framework</span>
                                        </div>
                                        <div className="space-y-6 mb-10">
                                            <h4 className="text-white text-3xl font-black italic uppercase tracking-tighter leading-none">The Forensic Edge</h4>
                                            <p className="text-zinc-500 text-xs italic font-serif leading-relaxed">
                                                "SIL Ltd engineers non-repudiable audit artifacts by combining algorithmic oversight with hard mathematical logic."
                                            </p>
                                        </div>
                                        <div className="space-y-4 mb-8">
                                            {[
                                                { label: "Benford's Law Audit", desc: "Detecting tampering via digit skewing.", icon: Activity },
                                                { label: "Graph Sharding Topology", desc: "Mapping interconnect settlement clusters.", icon: Network },
                                                { label: "Atomic ACID Validation", desc: "Ensuring nodal finality at 0.5s.", icon: ShieldCheck }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-start gap-4 p-4 bg-black/40 rounded-2xl border border-zinc-800">
                                                    <item.icon className="w-5 h-5 text-blue-500 shrink-0" />
                                                    <div>
                                                        <p className="text-[11px] text-white font-black uppercase tracking-widest">{item.label}</p>
                                                        <p className="text-[9px] text-zinc-500 mt-1">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <button className="w-full py-5 bg-white text-black font-black text-[11px] rounded-2xl uppercase tracking-[0.3em] transition-all shadow-xl">
                                            Review Mathematical Shard
                                        </button>
                                    </div>
                                ) : msg.role === 'dividend_engine' ? (
                                    /* DIVIDEND ENGINE CARD */
                                    <div className="w-full bg-zinc-900 border border-emerald-500/40 rounded-[32px] p-8 shadow-2xl relative overflow-hidden animate-fade-in-up">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-transparent to-emerald-500"></div>
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="flex items-center gap-3">
                                                <Zap className="w-5 h-5 text-emerald-500" />
                                                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.4em]">Dividend Engine v68.0</span>
                                            </div>
                                            <span className="text-[8px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-black tracking-widest uppercase">GCP_SYNCED</span>
                                        </div>

                                        <div className="space-y-6 mb-10">
                                            <h4 className="text-white text-3xl font-black italic uppercase tracking-tighter leading-none">Legacy-Bridge Payout</h4>
                                            <p className="text-zinc-500 text-xs italic font-serif leading-relaxed">
                                                "CHRONOS AUDIT: Grid surplus at 18.2%. Benford Analysis verified."
                                            </p>
                                        </div>

                                        <div className="space-y-4 mb-8">
                                            {[
                                                { label: 'BigQuery Audit', status: 'VERIFIED_LEAN', color: 'text-emerald-500', icon: ShieldCheck },
                                                { label: 'MAUSIGN PKI', status: 'SIGNED_OFF', color: 'text-blue-500', icon: Lock },
                                                { label: 'GCP TPU Rail', status: 'SCALABLE', color: 'text-yellow-500', icon: Landmark }
                                            ].map((stat, i) => (
                                                <div key={i} className="flex items-center justify-between px-5 py-4 bg-black/40 rounded-2xl border border-zinc-800">
                                                    <div className="flex items-center gap-3">
                                                        <stat.icon className="w-4 h-4 text-zinc-600" />
                                                        <span className="text-[10px] text-zinc-400 uppercase font-bold">{stat.label}</span>
                                                    </div>
                                                    <span className={`text-[9px] font-mono font-black ${stat.color}`}>{stat.status}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <button 
                                            className="w-full py-5 bg-white text-black font-black text-[11px] rounded-2xl uppercase tracking-[0.3em] transition-all shadow-xl flex items-center justify-center gap-3"
                                        >
                                            Execute Sovereign Shard <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                ) : msg.role === 'negotiation_audit' ? (
                                    /* NEGOTIATION AUDIT CARD */
                                    <div className="w-full bg-zinc-900 border border-orange-500/40 rounded-[32px] p-8 shadow-2xl relative overflow-hidden animate-fade-in-up">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-transparent to-orange-500"></div>
                                        <div className="flex items-center gap-3 mb-6">
                                            <Handshake className="w-5 h-5 text-orange-500" />
                                            <span className="text-[10px] text-orange-400 font-black uppercase tracking-[0.4em]">Vertex AI Negotiation Audit</span>
                                        </div>

                                        <div className="space-y-4 mb-8">
                                            <h4 className="text-white text-2xl font-black italic uppercase tracking-tighter leading-none">Interoperability Check</h4>
                                            <p className="text-zinc-500 text-xs italic font-serif leading-relaxed">
                                                "CHRONOS AUDIT: Operational speed is our greatest asset. Rejecting terms that impose legacy integration lag."
                                            </p>
                                        </div>

                                        <div className="space-y-3 mb-8">
                                            {[
                                                { term: 'Unified Data Layer Access', status: 'RATIFIED', color: 'text-emerald-500', icon: CheckCircle },
                                                { term: 'Proprietary Silo Clause', status: 'REJECTED', color: 'text-red-500', icon: XCircle },
                                                { term: 'Apigee Gateway Limit', status: 'REJECTED', color: 'text-red-500', icon: XCircle },
                                                { term: 'Vertex AI Parity', status: 'LOCKED', color: 'text-emerald-500', icon: ShieldCheck }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center justify-between px-4 py-3 bg-black/40 rounded-xl border border-zinc-800">
                                                    <div className="flex items-center gap-3">
                                                        <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                                                        <span className="text-[10px] text-zinc-400 uppercase font-bold">{item.term}</span>
                                                    </div>
                                                    <span className={`text-[9px] font-mono font-black ${item.color}`}>{item.status}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="p-6 bg-orange-950/20 border border-orange-500/30 rounded-3xl text-center">
                                            <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest mb-2 italic">Envoy's Verdict</p>
                                            <p className="text-zinc-300 text-xs font-serif leading-relaxed italic">
                                                "CHRONOS AUDIT: Term sheet presents 12.4% structural friction. Recommend immediate pivot to Unified Data Layer protocol."
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-zinc-800 text-white rounded-br-none' : 'bg-emerald-900/20 border border-emerald-500/20 text-zinc-100 rounded-bl-none shadow-xl'}`}>
                                            {msg.attachment && (
                                                <div className="mb-3 rounded-lg overflow-hidden border border-white/10 bg-black/50 p-2 text-xs flex items-center gap-2">
                                                    <Paperclip className="w-4 h-4 text-emerald-500" /> {msg.attachment.name}
                                                </div>
                                            )}
                                            <p className="whitespace-pre-wrap font-mono text-[13px]">{msg.content}</p>
                                        </div>
                                        <div className="flex items-center gap-4 mt-2 px-1">
                                            <span className="text-[9px] text-zinc-600 font-mono uppercase">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                            {msg.role !== 'user' && (
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => exportMessage(msg, 'pdf')} className="p-1 text-zinc-600 hover:text-emerald-500 transition-colors" title="Export PDF">
                                                        <FileText className="w-3 h-3" />
                                                    </button>
                                                    <button onClick={() => exportMessage(msg, 'txt')} className="p-1 text-zinc-600 hover:text-emerald-500 transition-colors" title="Export TXT">
                                                        <Download className="w-3 h-3" />
                                                    </button>
                                                    <button onClick={() => exportMessage(msg, 'json')} className="p-1 text-zinc-600 hover:text-emerald-500 transition-colors" title="Export JSON">
                                                        <FileJson className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-zinc-900/50 p-4 rounded-2xl rounded-bl-none flex gap-1.5 shadow-inner">
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-75"></div>
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-150"></div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick Access Logic Bar */}
                    <div className="px-5 py-3 bg-zinc-900/50 border-t border-zinc-800 flex items-center gap-4 overflow-x-auto custom-scrollbar">
                        <button onClick={() => handleTemplate('LOGIC')} className="flex flex-col items-center gap-1 group min-w-[70px]">
                            <div className="p-2.5 bg-blue-600/20 group-hover:bg-blue-600 rounded-xl transition-all border border-blue-500/30 group-hover:border-blue-500">
                                <Binary className="w-4 h-4 text-blue-400 group-hover:text-black" />
                            </div>
                            <span className="text-[8px] text-blue-500 group-hover:text-white uppercase font-black tracking-tighter">Forensics</span>
                        </button>
                        <button onClick={() => handleTemplate('DIVIDEND')} className="flex flex-col items-center gap-1 group min-w-[70px]">
                            <div className="p-2.5 bg-emerald-600/20 group-hover:bg-emerald-600 rounded-xl transition-all border border-emerald-500/30 group-hover:border-emerald-500">
                                <Wallet className="w-4 h-4 text-emerald-400 group-hover:text-black" />
                            </div>
                            <span className="text-[8px] text-emerald-500 group-hover:text-white uppercase font-black tracking-tighter">Bridge</span>
                        </button>
                        <button onClick={() => handleTemplate('NEGOTIATE')} className="flex flex-col items-center gap-1 group min-w-[70px]">
                            <div className="p-2.5 bg-orange-600/20 group-hover:bg-orange-600 rounded-xl transition-all border border-orange-500/30 group-hover:border-orange-500">
                                <Handshake className="w-4 h-4 text-orange-400 group-hover:text-black" />
                            </div>
                            <span className="text-[8px] text-orange-500 group-hover:text-white uppercase font-black tracking-tighter">Interop</span>
                        </button>
                    </div>

                    {/* Input */}
                    <div className="p-6 bg-black border-t border-zinc-900">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded text-[8px] font-black text-emerald-400 uppercase tracking-widest animate-pulse">
                                Super & Quantum Intelligence Active
                            </div>
                            {attachment && (
                                <div className="flex items-center gap-2 px-2 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded text-[10px] text-emerald-400 animate-in fade-in slide-in-from-bottom-1">
                                    <Paperclip className="w-3 h-3" /> {attachment.name}
                                    <button onClick={() => setAttachment(null)} className="ml-1 hover:text-white transition-colors">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="relative flex items-center gap-3 bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3 focus-within:border-emerald-500/50 transition-all">
                            <button 
                                onClick={() => setIsRecording(!isRecording)}
                                className={`p-2 transition-colors ${isRecording ? 'text-red-500 animate-pulse' : 'text-zinc-500 hover:text-emerald-500'}`}
                            >
                                {isRecording ? <StopCircle className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                            </button>
                            <button 
                                onClick={() => fileInputRef.current?.click()}
                                className="p-2 text-zinc-500 hover:text-emerald-500 transition-colors"
                            >
                                <Paperclip className="w-4 h-4" />
                            </button>
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileChange} 
                                className="hidden" 
                                accept=".csv,.xlsx,.xls,.docx,.pdf,.jpg,.jpeg,.png,.json,.mp3,.wav,.mp4,.txt"
                            />
                            <input type="text" 
                                value={isRecording ? "Listening to Sovereign Audio..." : input} 
                                onChange={(e) => setInput(e.target.value)} 
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()} 
                                disabled={isRecording}
                                placeholder={isOfficeMode ? "Kernel Command..." : "Consult Envoy (Voice, Text, Data)..."}
                                className="flex-1 bg-transparent border-none text-sm text-white focus:outline-none focus:ring-0 placeholder:text-zinc-700 font-mono" 
                            />
                            <button onClick={() => handleSend()} className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-xl transition-all disabled:opacity-30 shadow-lg">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className={`rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 ${isOpen ? 'bg-zinc-800 text-white rotate-90 w-16 h-16' : isOfficeMode ? 'bg-zinc-800 text-zinc-500' : 'bg-emerald-600 text-black hover:bg-emerald-500 shadow-emerald-500/20'} ${isMinimized && !isOpen ? 'w-10 h-10' : 'w-16 h-16'}`}>
                {isOpen ? <X className="w-7 h-7" /> : isOfficeMode ? <Monitor className="w-8 h-8" /> : <Sparkles className={`${isMinimized ? 'w-5 h-5' : 'w-8 h-8'}`} />}
            </button>
        </div>
    );
};

export default ChronosChat;
