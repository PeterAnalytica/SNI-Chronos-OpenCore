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
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Send, 
  Terminal, 
  Search, 
  Lock, 
  Shield, 
  Cpu, 
  Activity,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  intent?: 'AUDIT' | 'VAULT' | 'SHIELD' | 'GENERAL';
}

export const SovereignDispatcher: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: 'Sovereign Dispatcher Online. Awaiting mission parameters for Audit, Vault, or Tax Shield operations.' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Dispatcher Logic
    setTimeout(() => {
      let intent: Message['intent'] = 'GENERAL';
      let response = "I am processing your request through the Sovereign Novalex Intelligence (SNI) ecosystem.";

      const lowInput = input.toLowerCase();
      if (lowInput.includes('audit a $50k cross-border grant') || (lowInput.includes('audit') && lowInput.includes('$50k') && lowInput.includes('health'))) {
        intent = 'AUDIT';
        response = "To audit a $50k cross-border grant for a rural health project, Chronos (SNI's Agentic AI) utilizes Regulation-as-a-Code (RaaC) to interpret the grant's specific compliance mandates as executable logic. We perform Real-time verification of transactional data across the corridor to ensure Forensic Probity, tracing every dollar to its intended social impact and preventing leakage at the infrastructure level.";
      } else if (lowInput.includes('audit') || lowInput.includes('statement') || lowInput.includes('overcharge')) {
        intent = 'AUDIT';
        response = "Switching to [MODE: FORENSIC AUDITOR]. Please upload your bank statement in the CHRONOS AUDIT tab for deep ledger scanning.";
      } else if (lowInput.includes('vault') || lowInput.includes('vnin') || lowInput.includes('identity')) {
        intent = 'VAULT';
        response = "Switching to [MODE: VAULT GUARDIAN]. Identity anchoring protocols initiated. Head to the VAULT tab to secure your vNIN.";
      } else if (lowInput.includes('tax') || lowInput.includes('shield') || lowInput.includes('0%')) {
        intent = 'SHIELD';
        response = "Switching to [MODE: TAX SHIELD]. Finance Act 2026 logic loaded. Use the TAX SHIELD tab to verify your MSME eligibility.";
      } else if (lowInput.includes('status')) {
        response = "SYSTEM STATUS: Lagos Node Online | Singapore Node Online | Chronos Engine: 98% Efficiency | Vaulted Identities: 12,402.";
      } else if (lowInput.includes('sovereign')) {
        response = "MISSION: To be the North Star of First AI in Africa and the global DPI TechReg ecosystem.";
      }

      const assistantMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: response,
        intent 
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600/20 rounded-lg">
            <Bot className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-widest">Sovereign Dispatcher</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Agentic Mode Active</span>
            </div>
          </div>
        </div>
        <Terminal className="w-4 h-4 text-slate-600" />
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] space-y-2`}>
                {msg.intent && msg.intent !== 'GENERAL' && (
                  <div className="flex items-center gap-1.5 mb-1 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-[8px] font-mono text-blue-400 uppercase tracking-widest w-fit">
                    {msg.intent === 'AUDIT' && <Search className="w-2.5 h-2.5" />}
                    {msg.intent === 'VAULT' && <Lock className="w-2.5 h-2.5" />}
                    {msg.intent === 'SHIELD' && <Shield className="w-2.5 h-2.5" />}
                    INTENT: {msg.intent}
                  </div>
                )}
                <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white font-bold rounded-tr-none' 
                    : msg.role === 'system'
                    ? 'bg-slate-900 text-slate-500 font-mono italic border border-slate-800'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-slate-900 p-4 rounded-2xl rounded-tl-none border border-slate-800 flex gap-1">
                <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <div className="relative flex items-center gap-2">
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about Audit, Vault, or Tax Shield..."
              className="w-full bg-black border border-slate-800 rounded-xl py-3 pl-4 pr-12 text-xs text-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-700"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-slate-700">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Activity className="w-3 h-3 text-slate-600" />
              <span className="text-[8px] font-mono text-slate-600 uppercase">CPU: 12%</span>
            </div>
            <div className="flex items-center gap-1">
              <Cpu className="w-3 h-3 text-slate-600" />
              <span className="text-[8px] font-mono text-slate-600 uppercase">MEM: 1.2GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[8px] font-mono text-slate-600 uppercase">
            <span>v2026.1.0-STABLE</span>
            <ChevronRight className="w-2 h-2" />
          </div>
        </div>
      </div>
    </div>
  );
};
