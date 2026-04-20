/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Hash, Calendar, BookOpen, MoreVertical, Paperclip, Terminal, Scale } from 'lucide-react';
import { ChatMessage } from '../../types';
import { chatWithOracle } from '../../services/geminiService';

const Journal: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: '0', role: 'system', content: 'AETERNAS ORACLE UPLINK ESTABLISHED.\nCHANNEL: SECURE (AES-256).\nMODE: SOVEREIGN ADVISORY.\n\nAwaiting Query...', timestamp: Date.now() }
    ]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    const handleSend = async (prompt?: string) => {
        const messageToSend = prompt || input;
        if (!messageToSend.trim()) return;
        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: messageToSend,
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsThinking(true);

        // Fix: Removed third argument from chatWithOracle as it expects 2
        const responseText = await chatWithOracle(messages, messageToSend);
        
        const aiMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'system',
            content: responseText,
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, aiMsg]);
        setIsThinking(false);
    };

    const handleDraftReport = async () => {
        const reportPrompt = "Draft an internal audit report titled 'Internal Audit: How SIL Ltd’s Agentic Engine Prevented a ₦12M Annual Liquidity Leak'. Focus on how the ASI Auditor (Chronos) identified and blocked a high-risk payroll entry, saving the company from a potential liquidity crisis.";
        await handleSend(reportPrompt);
    };

    return (
        <div className="flex flex-col h-full bg-zinc-950/90 backdrop-blur-md rounded-xl overflow-hidden border border-zinc-800 animate-fade-in-up shadow-2xl">
            {/* Header */}
            <div className="h-14 border-b border-zinc-800 bg-black/60 flex items-center justify-between px-6">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-3">
                        <Terminal className="w-5 h-5 text-emerald-500" />
                        <div>
                            <h3 className="text-white font-bold text-sm tracking-wide">ORACLE UPLINK</h3>
                            <p className="text-[10px] text-emerald-500/70 font-mono animate-pulse">● LIVE CONNECTION</p>
                        </div>
                    </div>
                </div>
                <button onClick={handleDraftReport} className="text-emerald-500 hover:text-emerald-300 text-[10px] font-bold uppercase tracking-widest">Draft Report</button>
                <button className="text-zinc-500 hover:text-white"><MoreVertical className="w-4 h-4" /></button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" ref={scrollRef}>
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-sm p-4 relative ${
                            msg.role === 'user' 
                            ? 'bg-zinc-900 text-zinc-200 border-l-2 border-zinc-600' 
                            : 'bg-emerald-950/10 text-emerald-100 border-l-2 border-emerald-500'
                        }`}>
                             {msg.role === 'system' && (
                                 <div className="flex items-center gap-2 mb-2 pb-2 border-b border-emerald-500/20">
                                     <Scale className="w-3 h-3 text-emerald-500" />
                                     <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">SOVEREIGN TRUTH</span>
                                 </div>
                             )}
                             <p className="text-xs md:text-sm whitespace-pre-wrap font-mono leading-relaxed">{msg.content}</p>
                             <div className="mt-2 text-[9px] text-zinc-500 text-right opacity-60 font-mono uppercase tracking-widest">
                                 {new Date(msg.timestamp).toLocaleTimeString()} // ID: {msg.id.substring(0,4)}
                             </div>
                        </div>
                    </div>
                ))}
                {isThinking && (
                    <div className="flex justify-start">
                         <div className="bg-emerald-950/10 border-l-2 border-emerald-500/50 px-4 py-3 rounded-sm flex items-center gap-2">
                             <span className="text-[10px] text-emerald-500 font-mono animate-pulse">COMPUTING SOVEREIGN LOGIC...</span>
                         </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-black border-t border-zinc-800">
                <div className="relative flex items-center gap-2 bg-zinc-900 border border-zinc-700 rounded-sm p-2 focus-within:border-emerald-500/50 transition-colors">
                    <span className="pl-2 text-emerald-500 font-mono text-xs">{'>'}</span>
                    <input 
                        type="text" 
                        value={input} 
                        onChange={(e) => setInput(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()} 
                        placeholder="Query the Oracle (e.g. 'What is the tax liability of X?')" 
                        className="flex-1 bg-transparent border-none text-white text-xs font-mono focus:ring-0 placeholder:text-zinc-600 h-10" 
                    />
                    <button 
                        onClick={() => handleSend()}
                        className="p-2 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 border border-emerald-500/30 rounded-sm transition-colors uppercase text-[10px] font-bold tracking-wider px-4"
                    >
                        EXECUTE
                    </button>
                </div>
                <div className="flex justify-between items-center mt-2 px-1">
                     <span className="text-[9px] text-zinc-600 font-mono">AETERNAS SOVEREIGN OS v2.5</span>
                     <span className="text-[9px] text-emerald-500/50 font-mono">ENCRYPTION: QUANTUM-RESISTANT</span>
                </div>
            </div>
        </div>
    );
};

export default Journal;
