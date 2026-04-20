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
    BrainCircuit, Cpu, Globe, Scale, Code, Sparkles, 
    Infinity, Play, FastForward, Rewind, StopCircle, 
    Layers, Zap, ShieldCheck, Terminal, Activity,
    FlaskConical, Lightbulb, Briefcase, Rocket, 
    Factory, Dna, Lock, Atom, Scroll, Library, 
    Image as ImageIcon, Video, FileText, FileSpreadsheet, Download,
    Palette, Hammer, Cloud, Wrench, Newspaper, Radio, Users, Landmark, MapPin,
    Wifi, Leaf, Bitcoin, GraduationCap, Hourglass, BarChart3
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { queryOmniMind, generateOmniImage, generateOmniVideo } from '../../services/geminiService';
import { OracleMode } from '../../types';

interface ThoughtChain {
    step: string;
    status: 'PENDING' | 'PROCESSING' | 'COMPLETE';
    duration: number;
}

// Added isCanvas prop to fix Type '{ isCanvas: boolean; }' is not assignable to type 'IntrinsicAttributes' error in App.tsx
const OmniMind: React.FC<{ isCanvas?: boolean }> = ({ isCanvas = false }) => {
    const [input, setInput] = useState('');
    const [mode, setMode] = useState<OracleMode>('UNIVERSAL');
    const [isProcessing, setIsProcessing] = useState(false);
    const [output, setOutput] = useState<string | null>(null);
    const [thoughtChain, setThoughtChain] = useState<ThoughtChain[]>([]);
    const [coreSpeed, setCoreSpeed] = useState(10); // Animation speed
    
    // Artifact States
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
    const [isGeneratingMedia, setIsGeneratingMedia] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const handleExecute = async () => {
        if (!input.trim()) return;
        setIsProcessing(true);
        setOutput(null);
        setGeneratedImage(null);
        setGeneratedVideo(null);
        setCoreSpeed(0.1); // Hyper-speed rotation

        // 1. Simulate Thought Process
        let steps = [
            "Initializing Universal Neural Lattice...",
            "Accessing Akashic Records...",
            "Synthesizing Cross-Domain Logic...",
            "Validating against Physical Laws...",
            "Finalizing Output..."
        ];

        if (mode === 'DIGITAL_TWIN') steps = ["Mapping Macro-Economic Variables...", "Constructing Neural Market Model...", "Injecting Stress Shocks...", "Extrapolating 90-Day Delta..."];
        if (mode === 'PREDICTIVE_GOVERNANCE') steps = ["Loading Policy Frameworks...", "Simulating Societal Impact...", "Analyzing Consensus Vectors...", "Projecting Legislative Success..."];

        let chain: ThoughtChain[] = steps.map(s => ({ step: s, status: 'PENDING', duration: 0 }));
        setThoughtChain(chain);

        // Process steps visually
        for (let i = 0; i < steps.length; i++) {
            setThoughtChain(prev => {
                const newChain = [...prev];
                newChain[i].status = 'PROCESSING';
                return newChain;
            });
            await new Promise(r => setTimeout(r, 600)); 
            setThoughtChain(prev => {
                const newChain = [...prev];
                newChain[i].status = 'COMPLETE';
                newChain[i].duration = Math.floor(Math.random() * 300) + 50;
                return newChain;
            });
        }

        try {
            const response = await queryOmniMind(input, mode);
            setOutput(response);
        } catch (e) {
            setOutput("OMNI-MIND CONNECTION SEVERED.");
        } finally {
            setIsProcessing(false);
            setCoreSpeed(10); 
        }
    };

    const handleGenerateImage = async () => {
        if (!output) return;
        setIsGeneratingMedia(true);
        try {
            const imageBase64 = await generateOmniImage(`Hyper-realistic empire visualization: ${input}. Context: ${output.substring(0, 200)}`);
            setGeneratedImage(`data:image/jpeg;base64,${imageBase64}`);
        } catch (e) {
            alert("Visual Cortex Overload.");
        } finally {
            setIsGeneratingMedia(false);
        }
    };

    const handleGenerateVideo = async () => {
        if (!output) return;
        setIsGeneratingMedia(true);
        try {
            const videoUrl = await generateOmniVideo(`Cinematic temporal stream: ${input}`);
            setGeneratedVideo(videoUrl);
        } catch (e) {
            alert("Veo-3.1 Busy.");
        } finally {
            setIsGeneratingMedia(false);
        }
    };

    const handleExportPDF = () => {
        if (!output) return;
        const doc = new jsPDF();
        doc.setFillColor(0, 0, 0);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setTextColor(16, 185, 129);
        doc.setFont("courier", "bold");
        doc.setFontSize(16);
        doc.text(`AETERNAS OMNI-MIND REPORT`, 20, 20);
        const splitText = doc.splitTextToSize(output.replace(/[*#]/g, ''), 170);
        doc.text(splitText, 20, 50);
        doc.save(`Aeternas_${mode}_Report.pdf`);
    };

    const getModeColor = () => {
        switch(mode) {
            case 'DIGITAL_TWIN': return 'text-cyan-400 border-cyan-500/50 shadow-cyan-500/30';
            case 'PREDICTIVE_GOVERNANCE': return 'text-purple-400 border-purple-500/50 shadow-purple-500/30';
            case 'UNIVERSAL': return 'text-white border-white/50 shadow-white/30';
            default: return 'text-emerald-400 border-emerald-500/30 shadow-emerald-500/20';
        }
    };

    const getModeIcon = () => {
        switch(mode) {
            case 'DIGITAL_TWIN': return <BarChart3 className="w-12 h-12" />;
            case 'PREDICTIVE_GOVERNANCE': return <Gavel className="w-12 h-12" />;
            case 'UNIVERSAL': return <Infinity className="w-12 h-12" />;
            case 'CHRONOS': return <Hourglass className="w-12 h-12" />;
            default: return <BrainCircuit className="w-12 h-12" />;
        }
    };

    return (
        <div className={`h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative transition-all duration-500 ${isCanvas ? 'max-w-7xl mx-auto' : ''}`}>
            <div className="p-4 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl flex flex-col md:flex-row justify-between items-center z-20 relative gap-4">
                <div className="flex items-center gap-4">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                        <div className={`absolute inset-0 rounded-full animate-ping opacity-20 bg-emerald-500`}></div>
                        <BrainCircuit className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-widest flex items-center gap-2">
                            OMNI-MIND <span className="text-[10px] bg-zinc-900 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">EMPIRE CORE</span>
                        </h2>
                    </div>
                </div>

                <div className="flex bg-zinc-900/50 p-1 rounded-lg border border-zinc-800 backdrop-blur-md overflow-x-auto max-w-full custom-scrollbar">
                    {(['UNIVERSAL', 'DIGITAL_TWIN', 'PREDICTIVE_GOVERNANCE', 'ECONOMY', 'WEB3', 'FUTURE', 'CHRONOS'] as OracleMode[]).map((m) => (
                        <button
                            key={m}
                            onClick={() => setMode(m)}
                            className={`px-4 py-2 rounded text-[10px] font-bold font-mono transition-all flex items-center gap-2 whitespace-nowrap ${mode === m ? `bg-emerald-600 text-white shadow-lg` : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden relative z-10">
                <div className="w-full md:w-1/3 border-r border-zinc-800 bg-zinc-950/30 hidden md:flex flex-col items-center justify-center relative p-8">
                    <div className="relative w-72 h-72 flex items-center justify-center mb-12 perspective-1000">
                        <div className={`absolute w-full h-full border-2 border-dashed border-emerald-500/30 rounded-full`} style={{ animation: `spin ${coreSpeed * 3}s linear infinite` }}></div>
                        <div className={`relative w-32 h-32 rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(0,0,0,0.8)] backdrop-blur-md border border-emerald-500/50`}>
                            <div className="text-emerald-500">{getModeIcon()}</div>
                        </div>
                    </div>

                    <div className="w-full max-w-sm space-y-2">
                        <h4 className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest mb-4 border-b border-zinc-800 pb-2">Neural Thought Chain</h4>
                        {thoughtChain.map((item, i) => (
                            <div key={i} className="flex justify-between items-center text-xs font-mono">
                                <div className="flex items-center gap-2">
                                    <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'COMPLETE' ? 'bg-emerald-500' : 'bg-zinc-800'}`}></div>
                                    <span className={item.status === 'PROCESSING' ? 'text-white' : 'text-zinc-500'}>{item.step}</span>
                                </div>
                                {item.status === 'COMPLETE' && <span className="text-emerald-500 text-[9px]">{item.duration}ms</span>}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 flex flex-col bg-black/50">
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
                        {output ? (
                            <div className="animate-fade-in-up space-y-6">
                                <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-4 mb-4">
                                    <button onClick={handleGenerateImage} disabled={isGeneratingMedia} className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-700 rounded text-xs text-zinc-300">
                                        <ImageIcon className="w-3 h-3 text-purple-400" /> Visualize
                                    </button>
                                    <button onClick={handleGenerateVideo} disabled={isGeneratingMedia} className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-700 rounded text-xs text-zinc-300">
                                        <Video className="w-3 h-3 text-red-400" /> Simulate
                                    </button>
                                    <button onClick={handleExportPDF} className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-700 rounded text-xs text-zinc-300">
                                        <FileText className="w-3 h-3 text-white" /> Export PDF
                                    </button>
                                </div>

                                {generatedImage && <img src={generatedImage} className="w-full max-w-lg rounded-lg border border-zinc-800 shadow-2xl" />}
                                {generatedVideo && <video controls src={generatedVideo} className="w-full max-w-lg rounded-lg border border-zinc-800 shadow-2xl" />}
                                
                                <div className="prose prose-invert max-w-none text-sm md:text-base leading-relaxed font-mono whitespace-pre-wrap text-zinc-300">
                                    {output}
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                                {getModeIcon()}
                                <h3 className="text-2xl font-bold text-white mt-4">{mode.replace('_', ' ')} READY</h3>
                            </div>
                        )}
                    </div>

                    <div className="p-6 border-t border-zinc-800 bg-zinc-900/80 backdrop-blur-lg">
                        <div className="relative flex items-center gap-4 bg-zinc-900 border border-emerald-500/30 rounded-xl p-4">
                            <Terminal className="w-5 h-5 text-emerald-500" />
                            <textarea 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleExecute())}
                                placeholder="Issue high-level directive..."
                                className="flex-1 bg-transparent border-none text-white text-sm font-mono focus:ring-0 placeholder:text-zinc-600 resize-none h-12"
                            />
                            <button onClick={handleExecute} disabled={isProcessing || !input.trim()} className="p-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-all disabled:opacity-50">
                                {isProcessing ? <Activity className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-white" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Gavel = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </svg>
);

export default OmniMind;
