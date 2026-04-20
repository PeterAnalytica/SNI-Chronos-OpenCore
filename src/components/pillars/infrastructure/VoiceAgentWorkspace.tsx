/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Volume2,
  Settings,
  ShieldCheck,
  Globe,
  Zap,
} from "lucide-react";

export const VoiceAgentWorkspace = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = ["English", "Yoruba", "Igbo", "Hausa", "Pidgin"];

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate speaking after a short delay
      setTimeout(() => {
        setIsSpeaking(true);
        setTimeout(() => setIsSpeaking(false), 3000);
      }, 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
          <Mic className="w-5 h-5 text-#D4AF37" />
          Sovereign Voice Agent
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded">
            <Globe className="w-3 h-3 text-zinc-500" />
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-transparent text-[10px] font-black text-white uppercase tracking-widest outline-none cursor-pointer"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang} className="bg-zinc-900">
                  {lang}
                </option>
              ))}
            </select>
          </div>
          <div className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/50 rounded text-emerald-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck className="w-3 h-3" />
            End-to-End Encrypted
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Voice Interface */}
        <div className="lg:col-span-2 glass-card p-8 border border-zinc-800 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          {/* Background Pulse */}
          <AnimatePresence>
            {isListening && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                className="absolute w-64 h-64 bg-#D4AF37 rounded-full"
              />
            )}
          </AnimatePresence>

          {/* Voice Visualizer */}
          <div className="flex items-center justify-center gap-1 h-32 mb-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                animate={
                  isListening || isSpeaking
                    ? {
                        height: [10, Math.random() * 80 + 20, 10],
                      }
                    : { height: 10 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 0.5,
                  delay: i * 0.05,
                }}
                className={`w-1 rounded-full ${
                  isSpeaking ? "bg-emerald-500" : "bg-#D4AF37"
                }`}
              />
            ))}
          </div>

          {/* Control Button */}
          <button
            onClick={toggleListening}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 relative z-10 ${
              isListening
                ? "bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.5)]"
                : "bg-#D4AF37 shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:scale-105"
            }`}
          >
            {isListening ? (
              <MicOff className="w-10 h-10 text-white" />
            ) : (
              <Mic className="w-10 h-10 text-zinc-900" />
            )}
          </button>

          <div className="mt-8 text-center">
            <p className="text-white font-black uppercase tracking-widest mb-2">
              {isListening
                ? isSpeaking
                  ? "Agent is speaking..."
                  : "Listening..."
                : "Tap to start conversation"}
            </p>
            <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
              Processing locally in {selectedLanguage}
            </p>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="glass-card p-6 border border-zinc-800">
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-500" />
              Live Transcription
            </h4>
            <div className="space-y-4 h-[200px] overflow-y-auto pr-2 custom-scrollbar">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-#D4AF37 uppercase tracking-widest">
                  User
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  "How much can ASI recover from my 2024 bank statements?"
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                  Agent
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed italic">
                  "Analyzing your Chronos ledger... I've identified ₦124,500 in
                  excess VAT and maintenance fees. Would you like me to draft a
                  recovery payload?"
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border border-zinc-800">
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-zinc-500" />
              Agent Settings
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                  Voice Model
                </span>
                <span className="text-[10px] font-black text-white uppercase tracking-widest">
                  Sovereign-V2
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                  Latency
                </span>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                  124ms
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                  Privacy Mode
                </span>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
