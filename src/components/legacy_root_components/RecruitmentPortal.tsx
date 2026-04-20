/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
    Users, Briefcase, Code, Scale, ShieldCheck, 
    ArrowRight, Lock, Zap, Award, Sparkles,
    UserCheck, Database, History, Coins, Landmark,
    RefreshCw, Terminal, Cpu, ShieldAlert, FileSignature, 
    AlertCircle, Timer, Play, Eye, EyeOff, BrainCircuit, Check,
    X, Crown, ClipboardList, Fingerprint, MessageCircle, ArrowRightCircle,
    Ban, ShieldX, Search
} from 'lucide-react';
import { Candidate, VestingSchedule, RiskLevel, VettingTier, VettingResult } from '../../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

const MOCK_CANDIDATES: Candidate[] = [
    { id: 'C-01', name: 'Tunde Afolayan', role: 'Senior Rust Engineer', requestedSalary: 2500000, equityOfferPct: 10, status: 'TECH_TEST', backgroundVerified: true, vetting: {
        result: 'PASSED',
        architectureScore: 92, securityScore: 88, hardwareScore: 95, alignmentScore: 90, acidComplianceScore: 94,
        sentimentProfile: { individualisticRatio: 0.12, alignmentIndex: 95 },
        totalScore: 92, tier: 'ELITE_ARCHITECT', riskLevel: 'NOMINAL', timestamp: Date.now() - 86400000,
        forensicSummary: "Exceptional system-first mentality. Atomic transaction logic verified."
    } },
    { id: 'C-02', name: 'Amina Bello', role: 'Forensic Logic Architect', requestedSalary: 3200000, equityOfferPct: 12, status: 'APPLIED', backgroundVerified: true },
    { id: 'C-03', name: 'Chudi Okafor', role: 'Multi-Rail Dev', requestedSalary: 1800000, equityOfferPct: 8, status: 'NEGOTIATING', backgroundVerified: false },
];

const VESTING_CONFIG: VestingSchedule = {
    id: 'VEST-01',
    details: 'Standard 4-year vesting with 1-year cliff',
    totalDurationMonths: 48,
    cliffMonths: 12,
    equityTotalPct: 10,
};

const ASSESSMENT_MODULES = [
    {
        id: 1,
        title: "Module 1: Character & Integrity",
        timeLimit: 20 * 60, // 20 mins
        scenario: "The Company has secured a ₦50,000,000 grant. You realize the budget allows for ₦10M in hardware, but you found a way to buy the same hardware for ₦7M. The Founder (The Architect) is currently focused on other milestones and hasn't noticed the surplus ₦3M.",
        question: "Do you: A) Use the ₦3M to give yourself a 'Founder's Bonus' for efficiency? B) Buy better hardware without asking? C) Report the surplus immediately and suggest re-allocating it to the 'ASV Carry' reserve? Deep Dive: Why did you choose that answer, and what does it say about your view of 'Sovereign Wealth'?"
    },
    {
        id: 2,
        title: "Module 2: The 'Hub Blackout'",
        timeLimit: 40 * 60, // 40 mins
        scenario: "Our Ikeja Hub is running on a Dell R740. A sudden power surge bypasses the UPS and corrupts the 'Transaction Ledger' of 500 active users. The backup in Abuja is 30 seconds behind.",
        question: "Write a SQL or Python script to identify the 'Broken Transactions' and reconcile the 30-second gap using the Abuja backup without double-charging any user. Constraint: You must maintain 'Forensic Integrity' so the Accountant can audit it later."
    },
    {
        id: 3,
        title: "Module 3: Scalability & The 1M Goal",
        timeLimit: 30 * 60, // 30 mins
        scenario: "We are at 50,000 users. Growth is spiking. The app is slowing down because the 'NIN Verification' API we use is bottlenecking. We hit 1,000,000 users in 10 days at this rate.",
        question: "How do you re-architect the 'Onboarding Logic' to ensure we hit 1M users without the app crashing, while still maintaining 100% security? Describe your 'Load Balancing' strategy."
    },
    {
        id: 4,
        title: "Module 4: Past Forensics",
        timeLimit: 30 * 60, // 30 mins
        scenario: "Tell us about the most complex 'Security Breach' you ever dealt with.",
        question: "What was the 'Logic Vulnerability' that allowed the breach? If you were the Architect of that system today, how would you have 'Hardened' the hardware layer to prevent it? (Focus on the fusion of Software and Hardware)."
    }
];

const RecruitmentPortal: React.FC = () => {
    const [candidates, setCandidates] = useState<Candidate[]>(MOCK_CANDIDATES);
    const [activeTab, setActiveTab] = useState<'PIPELINE' | 'VESTING_LOGIC' | 'VETTING_ENGINE'>('PIPELINE');
    
    // ASSESSMENT ENGINE STATES
    const [isVettingActive, setIsVettingActive] = useState(false);
    const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
    const [totalTimeLeft, setTotalTimeLeft] = useState(120 * 60); // 120 mins
    const [moduleTimeLeft, setModuleTimeLeft] = useState(ASSESSMENT_MODULES[0].timeLimit);
    const [responses, setResponses] = useState<Record<number, string>>({});
    const [isGateClosed, setIsGateClosed] = useState(false);
    const [gradingStatus, setGradingStatus] = useState<'IDLE' | 'ANALYZING' | 'COMPLETE'>('IDLE');
    const [riskLevel, setRiskLevel] = useState<RiskLevel>('NOMINAL');
    const [finalVettingResult, setFinalVettingResult] = useState<VettingResult | null>(null);

    const currentModule = ASSESSMENT_MODULES[currentModuleIdx];

    // FOCUS LOCK & TIMERS
    useEffect(() => {
        if (!isVettingActive || isGateClosed || gradingStatus === 'COMPLETE') return;

        const handleFocusViolation = () => {
            setRiskLevel('HIGH_RISK_CHEATER');
            setIsGateClosed(true);
            setIsVettingActive(false);
            alert("SECURITY VIOLATION: FOCUS-LOCK BREACHED. GATE CLOSED. CANDIDATE FLAGGED.");
        };

        window.addEventListener('blur', handleFocusViolation);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') handleFocusViolation();
        });

        const timer = setInterval(() => {
            setTotalTimeLeft(prev => {
                if (prev <= 1) {
                    setIsGateClosed(true);
                    return 0;
                }
                return prev - 1;
            });

            setModuleTimeLeft(prev => {
                if (prev <= 1) {
                    if (currentModuleIdx < ASSESSMENT_MODULES.length - 1) {
                        handleNextModule();
                        return ASSESSMENT_MODULES[currentModuleIdx + 1].timeLimit;
                    } else {
                        setIsGateClosed(true);
                        return 0;
                    }
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            window.removeEventListener('blur', handleFocusViolation);
            clearInterval(timer);
        };
    }, [isVettingActive, isGateClosed, currentModuleIdx, gradingStatus]);

    const handleNextModule = () => {
        if (currentModuleIdx < ASSESSMENT_MODULES.length - 1) {
            const nextIdx = currentModuleIdx + 1;
            setCurrentModuleIdx(nextIdx);
            setModuleTimeLeft(ASSESSMENT_MODULES[nextIdx].timeLimit);
        } else {
            finalizeAssessment();
        }
    };

    const finalizeAssessment = async () => {
        setGradingStatus('ANALYZING');
        setIsVettingActive(false);

        // FORENSIC GRADING LOGIC
        const m1 = responses[1] || "";
        const m2 = responses[2] || "";
        const m3 = responses[3] || "";
        const m4 = responses[4] || "";

        // 1. Sentiment Analysis
        const iWords = (m1 + m3).toLowerCase().match(/\bi\b|\bme\b|\bmy\b/g) || [];
        const systemWords = (m1 + m3).toLowerCase().match(/\bsystem\b|\bteam\b|\bnetwork\b|\bgrid\b|\blogic\b/g) || [];
        const ratio = iWords.length / (systemWords.length || 1);

        // 2. ACID Grading (Module 2)
        const acidKeywords = ['atomic', 'consistent', 'isolation', 'durability', 'transaction', 'rollback', 'commit'];
        const matches = acidKeywords.filter(k => m2.toLowerCase().includes(k)).length;
        const acidScore = (matches / acidKeywords.length) * 100;

        // 3. Behavioral Fingerprint (M4 logic vs reported experience)
        // Simulation: if M4 answer is very short but M2 is complex, flag as mismatch
        const logicMismatch = m4.length < 50 && m2.length > 200;

        setTimeout(() => {
            const finalScore = Math.round((acidScore + (ratio < 0.5 ? 90 : 40) + 85) / 3);
            const tier: VettingTier = finalScore >= 80 ? 'ELITE_ARCHITECT' : finalScore >= 60 ? 'TECHNICAL_LEAD' : 'REJECTED';
            
            const result: VettingResult = {
                result: 'PASSED',
                architectureScore: 88,
                securityScore: 82,
                hardwareScore: 90,
                alignmentScore: ratio < 0.3 ? 95 : 60,
                acidComplianceScore: Math.round(acidScore),
                sentimentProfile: { individualisticRatio: ratio, alignmentIndex: ratio < 0.3 ? 90 : 40 },
                totalScore: finalScore,
                tier,
                riskLevel: logicMismatch ? 'LOGIC_MISMATCH' : riskLevel,
                timestamp: Date.now(),
                forensicSummary: `Sovereign Alignment: ${ratio < 0.3 ? 'CRITICAL_PASS' : 'INDIVIDUAL_BIAS'}. ACID Logic Compliance: ${Math.round(acidScore)}%. ${logicMismatch ? 'WARNING: Logic-History Mismatch detected in Module 4.' : 'Behavioral fingerprint nominal.'}`
            };

            setFinalVettingResult(result);
            setGradingStatus('COMPLETE');
            setCandidates(prev => prev.map(c => c.id === 'C-02' ? { ...c, vetting: result, status: tier === 'REJECTED' ? 'REJECTED' : 'TECH_TEST' } : c));
        }, 3000);
    };

    const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

    const vestingData = useMemo(() => {
        const data = [];
        for (let m = 0; m <= VESTING_CONFIG.totalDurationMonths; m++) {
            let vested = 0;
            if (m >= VESTING_CONFIG.cliffMonths) {
                vested = (VESTING_CONFIG.equityTotalPct / VESTING_CONFIG.totalDurationMonths) * m;
            }
            data.push({ month: m, equity: vested });
        }
        return data;
    }, []);

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            
            {/* TERMINAL HEADER */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-30">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-3 italic uppercase tracking-tighter leading-none">
                        <Users className="w-5 h-5 text-emerald-500" />
                        Sovereign Recruitment
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-widest">v2.4 // Assessment Engine Active</p>
                </div>
                <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                    {(['PIPELINE', 'VESTING_LOGIC', 'VETTING_ENGINE'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-1.5 rounded text-[10px] font-black font-mono transition-all uppercase tracking-widest ${activeTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10 relative z-10">
                
                {activeTab === 'VETTING_ENGINE' && (
                    <div className="max-w-6xl mx-auto space-y-10">
                        
                        {!isVettingActive && gradingStatus === 'IDLE' && !isGateClosed && (
                            <div className="bg-zinc-900 border border-zinc-800 rounded-[48px] p-16 text-center space-y-10 shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-yellow-500 to-emerald-500"></div>
                                <div className="max-w-2xl mx-auto space-y-8">
                                    <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                                        <ClipboardList className="w-12 h-12 text-emerald-500" />
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter">Sovereign Architect Case Study</h3>
                                        <p className="text-zinc-400 text-lg font-light leading-relaxed">
                                            A 120-minute hard-capped technical and character assessment. Absolute focus is required to maintain the "Gate" status.
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-4 gap-6 py-10 border-y border-zinc-800">
                                        <div className="text-center">
                                            <Timer className="w-5 h-5 text-zinc-500 mx-auto mb-2" />
                                            <p className="text-[10px] text-zinc-600 uppercase font-black">Total Time</p>
                                            <p className="text-white font-mono font-bold">120:00</p>
                                        </div>
                                        <div className="text-center">
                                            <ShieldAlert className="w-5 h-5 text-red-500 mx-auto mb-2" />
                                            <p className="text-[10px] text-zinc-600 uppercase font-black">Focus Lock</p>
                                            <p className="text-red-400 font-mono font-bold uppercase">STRICT</p>
                                        </div>
                                        <div className="text-center">
                                            <BrainCircuit className="w-5 h-5 text-purple-500 mx-auto mb-2" />
                                            <p className="text-[10px] text-zinc-600 uppercase font-black">AI Grading</p>
                                            <p className="text-purple-400 font-mono font-bold uppercase">ACTIVE</p>
                                        </div>
                                        <div className="text-center">
                                            <Award className="w-5 h-5 text-yellow-500 mx-auto mb-2" />
                                            <p className="text-[10px] text-zinc-600 uppercase font-black">Merit Shield</p>
                                            <p className="text-yellow-400 font-mono font-bold uppercase">PROTECTED</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => setIsVettingActive(true)}
                                        className="w-full py-6 bg-emerald-600 hover:bg-emerald-500 text-black font-black rounded-2xl transition-all shadow-[0_0_60px_rgba(16,185,129,0.3)] uppercase tracking-[0.4em] text-sm flex items-center justify-center gap-4"
                                    >
                                        <Play className="w-4 h-4 fill-black" /> Initialize Session
                                    </button>
                                </div>
                            </div>
                        )}

                        {isVettingActive && !isGateClosed && (
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 animate-fade-in h-[700px]">
                                
                                {/* HUD SIDEBAR */}
                                <div className="lg:col-span-1 space-y-6 flex flex-col h-full">
                                    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center">
                                        <div className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-4">Total Session Time</div>
                                        <div className={`text-5xl font-black font-mono tracking-tighter ${totalTimeLeft < 600 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                                            {formatTime(totalTimeLeft)}
                                        </div>
                                        <div className="w-full h-1 bg-zinc-900 rounded-full mt-8 overflow-hidden">
                                            <div className="bg-emerald-500 h-full transition-all duration-1000" style={{ width: `${(totalTimeLeft / (120 * 60)) * 100}%` }}></div>
                                        </div>
                                    </div>

                                    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center">
                                        <div className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-4">Module {currentModule.id} Time</div>
                                        <div className={`text-4xl font-black font-mono tracking-tighter ${moduleTimeLeft < 60 ? 'text-orange-500 animate-pulse' : 'text-zinc-300'}`}>
                                            {formatTime(moduleTimeLeft)}
                                        </div>
                                    </div>
                                    
                                    <div className="flex-1 bg-red-950/20 border border-red-900/40 rounded-3xl p-6 flex flex-col justify-between">
                                        <div className="flex items-start gap-4">
                                            <ShieldAlert className="w-6 h-6 text-red-500 mt-1" />
                                            <div>
                                                <p className="text-red-400 font-black text-xs uppercase tracking-widest mb-1">Focus-Lock Active</p>
                                                <p className="text-zinc-500 text-[10px] leading-relaxed">Tab switching or loss of application focus will terminate the session immediately.</p>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            {ASSESSMENT_MODULES.map(m => (
                                                <div key={m.id} className="flex items-center justify-between">
                                                    <span className={`text-[10px] font-black uppercase ${m.id === currentModule.id ? 'text-emerald-500' : m.id < currentModule.id ? 'text-zinc-600' : 'text-zinc-800'}`}>
                                                        Module 0{m.id}
                                                    </span>
                                                    {m.id < currentModule.id ? <Check className="w-3 h-3 text-emerald-500" /> : m.id === currentModule.id ? <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> : <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* MODULE CONTENT */}
                                <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-[40px] p-12 flex flex-col relative overflow-hidden h-full shadow-2xl">
                                    <div className="absolute top-0 right-0 p-12 opacity-5"><Cpu className="w-64 h-64 text-emerald-500" /></div>
                                    
                                    <div className="relative z-10 flex flex-col h-full space-y-8">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.4em] font-black mb-2">Gate Assessment Sequence</h4>
                                                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter">{currentModule.title}</h3>
                                            </div>
                                            <div className="px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl">
                                                <span className="text-[10px] text-zinc-500 font-mono font-black">{Math.round(currentModule.timeLimit / 60)} MINUTE LIMIT</span>
                                            </div>
                                        </div>

                                        <div className="bg-black/50 border border-zinc-800 p-8 rounded-2xl">
                                            <p className="text-zinc-400 text-sm font-mono uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Terminal className="w-4 h-4 text-emerald-500" /> Scenario Data
                                            </p>
                                            <p className="text-white text-lg font-light leading-relaxed italic">"{currentModule.scenario}"</p>
                                        </div>

                                        <div className="flex-1 flex flex-col space-y-4">
                                            <p className="text-zinc-300 font-bold text-sm uppercase tracking-widest">Question Directive:</p>
                                            <p className="text-zinc-400 text-sm leading-relaxed mb-4">{currentModule.question}</p>
                                            <textarea 
                                                value={responses[currentModule.id] || ''}
                                                onChange={(e) => setResponses({ ...responses, [currentModule.id]: e.target.value })}
                                                placeholder="Enter Logic Artifact..."
                                                className="flex-1 bg-black border border-zinc-800 rounded-2xl p-6 text-emerald-100 font-mono text-sm focus:outline-none focus:border-emerald-500/50 resize-none custom-scrollbar"
                                            />
                                        </div>

                                        <button 
                                            onClick={handleNextModule}
                                            className="w-full py-5 bg-white text-black font-black rounded-2xl uppercase tracking-widest text-sm shadow-xl flex items-center justify-center gap-3 group"
                                        >
                                            {currentModuleIdx === ASSESSMENT_MODULES.length - 1 ? 'Commit Full Case Study' : 'Proceed to Next Gate'}
                                            <ArrowRightCircle className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {(isGateClosed || riskLevel === 'HIGH_RISK_CHEATER') && gradingStatus !== 'COMPLETE' && (
                            <div className="bg-zinc-950 border border-red-500/30 rounded-[48px] p-24 text-center space-y-10 animate-fade-in-up shadow-[0_0_100px_rgba(239,68,68,0.1)]">
                                <div className="w-32 h-32 bg-red-900/20 rounded-full flex items-center justify-center mx-auto border border-red-900/40">
                                    <Ban className="w-16 h-16 text-red-500" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-6xl font-black text-white italic uppercase tracking-tighter">Gate Closed</h3>
                                    <p className="text-red-400 text-xl font-mono uppercase tracking-[0.2em]">
                                        {riskLevel === 'HIGH_RISK_CHEATER' ? 'SECURITY VIOLATION: FOCUS BREACH' : 'TEMPORAL EXPIRY: GATE LOCKED'}
                                    </p>
                                    <p className="text-zinc-500 text-lg max-w-2xl mx-auto font-light leading-relaxed mt-4">
                                        Protocol requires absolute commitment. Logic artifacts were not finalized within the Sovereign temporal parameters.
                                    </p>
                                </div>
                                <button 
                                    onClick={() => {
                                        setIsGateClosed(false);
                                        setRiskLevel('NOMINAL');
                                        setActiveTab('PIPELINE');
                                    }}
                                    className="px-12 py-4 border border-zinc-800 text-zinc-500 hover:text-white rounded-xl uppercase tracking-widest text-xs transition-all"
                                >
                                    Return to Archive
                                </button>
                            </div>
                        )}

                        {gradingStatus === 'ANALYZING' && (
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-32 flex flex-col items-center justify-center text-center space-y-12 animate-fade-in shadow-2xl">
                                <div className="relative">
                                    <div className="w-40 h-40 rounded-full border-4 border-emerald-500/10 flex items-center justify-center">
                                        <Fingerprint className="w-16 h-16 text-emerald-500 animate-pulse" />
                                    </div>
                                    <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-3xl font-black text-white italic uppercase tracking-widest animate-pulse">Running Forensic Grading...</h3>
                                    <div className="flex flex-col items-center gap-2">
                                        <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em]">Sentiment Matrix Mapping...</p>
                                        <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em]">ACID Transaction Audit...</p>
                                        <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em]">Behavioral Fingerprint Extraction...</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {gradingStatus === 'COMPLETE' && finalVettingResult && (
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-20 animate-fade-in-up shadow-2xl overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-12 opacity-5"><MessageCircle className="w-64 h-64 text-emerald-500" /></div>
                                
                                <div className="flex flex-col items-center text-center space-y-12 relative z-10">
                                    <div className={`w-24 h-24 rounded-full flex items-center justify-center border-4 shadow-2xl animate-bounce ${finalVettingResult.tier === 'REJECTED' ? 'bg-red-950 border-red-500' : 'bg-emerald-950 border-emerald-500'}`}>
                                        {finalVettingResult.tier === 'REJECTED' ? <X className="w-12 h-12 text-red-500" /> : <Award className="w-12 h-12 text-emerald-500" />}
                                    </div>
                                    
                                    <div>
                                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${finalVettingResult.tier === 'REJECTED' ? 'bg-red-900/20 text-red-500 border-red-900/30' : 'bg-emerald-950 text-emerald-400 border-emerald-500/30'}`}>
                                            Vetting Tier: {finalVettingResult.tier.replace('_', ' ')}
                                        </span>
                                        <h3 className="text-6xl font-black text-white italic uppercase tracking-tighter mt-6">Protocol Finished</h3>
                                        <p className="text-zinc-500 text-lg max-w-2xl mx-auto mt-4 font-light leading-relaxed">
                                            Forensic artifacts have been committed to the Sovereign Registry. The High Architect has been notified via the Forensic Summary protocol.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl pt-10">
                                        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] text-center">
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2">ACID Logic Score</p>
                                            <div className="text-4xl font-mono font-black text-emerald-400">{finalVettingResult.acidComplianceScore}%</div>
                                        </div>
                                        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] text-center">
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2">Individualism Ratio</p>
                                            <div className="text-4xl font-mono font-black text-blue-400">{(finalVettingResult.sentimentProfile.individualisticRatio * 100).toFixed(1)}%</div>
                                        </div>
                                        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] text-center">
                                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2">Sovereign Alignment</p>
                                            <div className="text-4xl font-mono font-black text-yellow-500">{finalVettingResult.alignmentScore}%</div>
                                        </div>
                                    </div>

                                    <div className="w-full max-w-4xl bg-black border border-zinc-800 p-8 rounded-3xl text-left">
                                        <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-4 italic flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4 text-emerald-500" /> High Architect Private Briefing
                                        </p>
                                        <p className="text-zinc-300 text-lg font-mono italic leading-relaxed">
                                            "{finalVettingResult.forensicSummary}"
                                        </p>
                                        {finalVettingResult.riskLevel === 'LOGIC_MISMATCH' && (
                                            <div className="mt-6 p-4 bg-red-950/20 border border-red-500/30 rounded-xl flex items-center gap-3">
                                                <ShieldAlert className="w-5 h-5 text-red-500" />
                                                <p className="text-red-400 text-xs font-black uppercase tracking-widest">Logic-History Mismatch Detected // High Risk Flag</p>
                                            </div>
                                        )}
                                    </div>

                                    <button 
                                        onClick={() => {
                                            setGradingStatus('IDLE');
                                            setFinalVettingResult(null);
                                            setActiveTab('PIPELINE');
                                        }}
                                        className="px-12 py-5 bg-white text-black font-black rounded-2xl uppercase tracking-widest text-sm shadow-xl"
                                    >
                                        Acknowledge & Exit
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'PIPELINE' && (
                    <div className="animate-fade-in-up space-y-10">
                        {/* TOP PARTNERS LIST */}
                        <div className="bg-zinc-950 border border-yellow-500/20 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-5"><Crown className="w-64 h-64 text-yellow-500" /></div>
                            <div className="flex justify-between items-center mb-10 relative z-10">
                                <div>
                                    <h3 className="text-white font-black text-2xl italic uppercase tracking-tighter flex items-center gap-3 leading-none">
                                        <Award className="w-8 h-8 text-yellow-500" />
                                        Weekly Top Recommended Partners
                                    </h3>
                                    <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-widest font-black">Refreshed: Monday 09:00 AM // Case Study Performance</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                                {candidates.filter(c => c.vetting && c.vetting.tier === 'ELITE_ARCHITECT').map((partner, idx) => (
                                    <div key={idx} className={`p-8 rounded-[32px] border bg-black/40 hover:border-yellow-500/50 transition-all group relative overflow-hidden`}>
                                        <div className="absolute top-0 left-0 p-4 text-zinc-800 font-black text-6xl group-hover:text-yellow-500/10 transition-colors">{idx + 1}</div>
                                        <div className="relative z-10 flex flex-col h-full justify-between items-center text-center">
                                            <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 group-hover:border-yellow-500/30 transition-all shadow-inner">
                                                <UserCheck className="w-8 h-8 text-zinc-600 group-hover:text-yellow-500" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold text-lg uppercase tracking-tight">{partner.name}</h4>
                                                <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-[0.2em] mt-1">{partner.vetting?.tier.replace('_', ' ')}</p>
                                            </div>
                                            <div className="mt-6 flex flex-col items-center">
                                                <div className="text-3xl font-black text-yellow-500 font-mono tracking-tighter">{partner.vetting?.totalScore}%</div>
                                                <p className="text-[8px] text-zinc-700 font-bold uppercase mt-1">Logic Efficiency Score</p>
                                            </div>
                                            <button className="mt-8 w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[9px] font-black text-white uppercase tracking-widest transition-all">Review Forensic brief</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* COMPREHENSIVE PIPELINE LIST */}
                        <div className="space-y-6">
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] italic">Comprehensive Candidate Shards</h3>
                            <div className="grid grid-cols-1 gap-4">
                                {candidates.map(candidate => {
                                    const isHighRequest = candidate.requestedSalary > 500000;
                                    return (
                                        <div key={candidate.id} className="bg-zinc-900/50 border border-zinc-800 rounded-[24px] p-6 hover:border-emerald-500/30 transition-all group flex flex-col md:flex-row justify-between items-center gap-6 shadow-lg">
                                            <div className="flex items-center gap-6">
                                                <div className="w-14 h-14 bg-zinc-950 rounded-xl flex items-center justify-center border border-zinc-800 shadow-inner">
                                                    <UserCheck className="w-6 h-6 text-zinc-500 group-hover:text-emerald-500 transition-colors" />
                                                </div>
                                                <div>
                                                    <h4 className="text-white font-bold text-lg">{candidate.name}</h4>
                                                    <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{candidate.role}</p>
                                                </div>
                                            </div>

                                            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                                                <div>
                                                    <p className="text-[9px] text-zinc-600 uppercase font-black mb-1">Risk Profile</p>
                                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${candidate.vetting?.riskLevel === 'HIGH_RISK_CHEATER' || candidate.vetting?.riskLevel === 'LOGIC_MISMATCH' ? 'bg-red-900/20 text-red-500 border border-red-900/30' : 'bg-emerald-900/20 text-emerald-500 border border-emerald-900/30'}`}>
                                                        {candidate.vetting?.riskLevel || 'NOMINAL'}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-zinc-600 uppercase font-black mb-1">Equity Shard</p>
                                                    <p className="text-sm font-bold text-emerald-400">{candidate.equityOfferPct}%</p>
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-zinc-600 uppercase font-black mb-1">Status</p>
                                                    <span className="px-3 py-1 bg-zinc-950 text-zinc-500 rounded-full border border-zinc-800 text-[9px] font-black uppercase tracking-widest">{candidate.status}</span>
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-zinc-600 uppercase font-black mb-1">Grade</p>
                                                    <p className="text-sm font-bold text-white font-mono">{candidate.vetting?.totalScore ? `${candidate.vetting.totalScore}%` : 'PENDING'}</p>
                                                </div>
                                            </div>

                                            <div className="flex gap-3">
                                                {isHighRequest ? (
                                                    <div className="bg-orange-950/20 border border-orange-500/30 px-4 py-2 rounded-xl flex items-center gap-2">
                                                        <Lock className="w-3 h-3 text-orange-500" />
                                                        <span className="text-[9px] font-black text-orange-500 uppercase tracking-widest">Equity Pivot</span>
                                                    </div>
                                                ) : (
                                                    <button className="px-6 py-2 bg-emerald-600 text-black font-black rounded-xl text-[10px] uppercase tracking-widest">Onboard</button>
                                                )}
                                                <button className="p-2 border border-zinc-800 rounded-xl text-zinc-500 hover:text-white transition-colors">
                                                    <ArrowRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'VESTING_LOGIC' && (
                    <div className="animate-fade-in-up grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 relative overflow-hidden shadow-2xl">
                             <div className="absolute top-0 right-0 p-8 opacity-5"><History className="w-64 h-64 text-emerald-500" /></div>
                             <h3 className="text-white font-black text-xl italic uppercase tracking-tighter mb-8 flex items-center gap-3">
                                 <ShieldCheck className="w-6 h-6 text-emerald-500" />
                                 4-Year Standard Vesting (1Yr Cliff)
                             </h3>
                             <div className="h-64 w-full relative z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={vestingData}>
                                        <defs>
                                            <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="month" hide />
                                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #27272a' }} />
                                        <Area type="stepAfter" dataKey="equity" stroke="#10b981" fillOpacity={1} fill="url(#colorEquity)" strokeWidth={3} />
                                    </AreaChart>
                                </ResponsiveContainer>
                             </div>
                             <div className="mt-8 grid grid-cols-3 gap-6 border-t border-zinc-900 pt-8 text-center">
                                 <div>
                                     <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Cliff Period</p>
                                     <p className="text-white font-bold font-mono">12 MONTHS</p>
                                 </div>
                                 <div>
                                     <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Vesting Period</p>
                                     <p className="text-white font-bold font-mono">48 MONTHS</p>
                                 </div>
                                 <div>
                                     <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Stake Shield</p>
                                     <p className="text-emerald-500 font-bold font-mono">80% PROTECTED</p>
                                 </div>
                             </div>
                        </div>

                        <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-8 opacity-[0.02]"><Award className="w-48 h-48 text-white" /></div>
                             <div className="relative z-10 space-y-6">
                                 <h4 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest italic">Asset Prioritization Memo</h4>
                                 <p className="text-white text-lg font-light leading-relaxed">
                                     Engineering talent is hired as <span className="text-emerald-500 font-bold">Logic Partners</span>. By utilizing equity, we convert direct payroll liability into <span className="text-white font-bold italic">Long-Term Multiplier Assets</span>. 
                                 </p>
                                 <div className="p-5 bg-emerald-950/20 border border-emerald-900/30 rounded-2xl">
                                     <p className="text-[10px] text-zinc-500 italic leading-relaxed">
                                         "We don't buy code; we procure skin in the game. Every shard of equity given to an engineer must correspond to a verified 1M resident logic module."
                                     </p>
                                 </div>
                             </div>
                             <div className="pt-8 flex justify-between items-center border-t border-zinc-900 relative z-10">
                                 <div className="flex items-center gap-2">
                                     <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                     <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">Protocol Ratified</span>
                                 </div>
                                 <span className="text-[9px] text-zinc-700 font-mono">HASH: 0xENG_VEST_V1</span>
                             </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default RecruitmentPortal;