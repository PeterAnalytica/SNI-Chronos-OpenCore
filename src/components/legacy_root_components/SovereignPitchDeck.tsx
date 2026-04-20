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
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Shield, 
  Zap, 
  Database, 
  Lock, 
  TrendingUp, 
  Globe,
  CheckCircle2,
  AlertCircle,
  Cpu,
  Scale
} from 'lucide-react';

const SLIDES = [
  {
    id: 'intro',
    title: 'SIL LTD: THE SOVEREIGN PITCH (v2026)',
    subtitle: '"Recovering the Missing ₦0.12, Securing the Next Trillion."',
    content: (
      <div className="space-y-6">
        <div className="p-8 bg-zinc-900/50 border border-#D4AF37/20 rounded-3xl backdrop-blur-xl">
          <p className="text-xl text-zinc-300 leading-relaxed italic">
            "We don't just build software. We build the digital bedrock of a sovereign nation."
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
            <p className="text-emerald-400 font-black text-2xl mb-1">₦0.12</p>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest">The Precision Target</p>
          </div>
          <div className="p-6 bg-blue-500/5 border border-blue-500/20 rounded-2xl">
            <p className="text-blue-400 font-black text-2xl mb-1">₦1T+</p>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest">The Sovereign Goal</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'problem',
    title: 'SLIDE 1: THE INVISIBLE DRAIN',
    subtitle: 'The Problem: Systemic Micro-Leakage',
    content: (
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4">
          {[
            {
              icon: AlertCircle,
              title: "The ₦0.12 Error",
              desc: "Systemic VAT miscalculations and hidden bank maintenance fees that go unnoticed by human auditors.",
              color: "text-red-400"
            },
            {
              icon: Lock,
              title: "The Trust Gap",
              desc: "Legacy databases are vulnerable to 'Quantum-Drift' and administrative tampering.",
              color: "text-amber-400"
            },
            {
              icon: Scale,
              title: "Compliance Drag",
              desc: "Businesses spend 30% of their time proving residency (NDPA) and tax status (FIRS).",
              color: "text-blue-400"
            }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-6 p-6 bg-zinc-900/30 border border-white/5 rounded-2xl hover:border-white/10 transition-colors">
              <item.icon className={`w-10 h-10 ${item.color} flex-shrink-0`} />
              <div>
                <h4 className={`text-lg font-bold ${item.color} mb-1`}>{item.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'solution',
    title: 'SLIDE 2: THE DUAL-CORE SOLUTION',
    subtitle: 'The Product: ASI + ASV',
    content: (
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="p-8 bg-blue-500/5 border border-blue-500/20 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
              <Cpu className="w-6 h-6 text-blue-400" />
            </div>
            <h4 className="text-2xl font-black text-blue-400 mb-4 uppercase tracking-tighter">ASI (Chronos Engine)</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              An agentic "Leak Hunter" that uses forensic accounting logic to scan every kobo in real-time.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-blue-500/10">
            <div className="flex items-center gap-2 text-[10px] text-blue-400 font-bold uppercase tracking-widest">
              <CheckCircle2 className="w-3 h-3" /> Real-time Forensic Sweep
            </div>
          </div>
        </div>

        <div className="p-8 bg-#D4AF37/5 border border-#D4AF37/20 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-#D4AF37/20 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-#D4AF37" />
            </div>
            <h4 className="text-2xl font-black text-#D4AF37 mb-4 uppercase tracking-tighter">ASV (The Enclave)</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              A Post-Quantum (ML-DSA-65) Vault that seals financial records, making them immutable by law.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-#D4AF37/10">
            <div className="flex items-center gap-2 text-[10px] text-#D4AF37 font-bold uppercase tracking-widest">
              <CheckCircle2 className="w-3 h-3" /> Post-Quantum Immutability
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'advantage',
    title: 'SLIDE 3: THE "UNCONQUERABLE" ADVANTAGE',
    subtitle: 'Technology & Compliance',
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Security', value: 'Post-Quantum', sub: 'ML-DSA-65' },
            { label: 'Compliance', value: 'NDPA 2026', sub: 'Lagos Zone 1' },
            { label: 'Precision', value: '₦0.12', sub: 'Micro-Forensics' }
          ].map((stat, idx) => (
            <div key={idx} className="p-6 bg-zinc-900/50 border border-white/5 rounded-2xl text-center">
              <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2">{stat.label}</p>
              <p className="text-xl font-black text-white mb-1">{stat.value}</p>
              <p className="text-#D4AF37 text-[9px] font-mono">{stat.sub}</p>
            </div>
          ))}
        </div>
        <div className="p-8 bg-zinc-900/30 border border-white/5 rounded-3xl">
          <h5 className="text-white font-bold mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-400" /> Jurisdictional Integrity
          </h5>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Our infrastructure is built natively for the Nigerian regulatory landscape, ensuring that data residency and tax provisions are hard-coded into the protocol.
          </p>
        </div>
      </div>
    )
  }
];

const SovereignPitchDeck: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 md:p-12"
    >
      <div className="absolute top-8 right-8 flex items-center gap-4">
        <div className="text-right">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Sovereign Pitch</p>
          <p className="text-[9px] text-#D4AF37 font-mono">v2026.03.21</p>
        </div>
        <button 
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
        >
          <X className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
        </button>
      </div>

      <div className="max-w-6xl w-full aspect-video relative flex flex-col">
        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col"
            >
              <div className="mb-12">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4"
                >
                  {SLIDES[currentSlide].title}
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl md:text-2xl text-#D4AF37 font-medium tracking-tight"
                >
                  {SLIDES[currentSlide].subtitle}
                </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="flex-1"
              >
                {SLIDES[currentSlide].content}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="h-24 flex items-center justify-between border-t border-white/5 mt-12">
          <div className="flex gap-2">
            {SLIDES.map((_, idx) => (
              <div 
                key={idx}
                className={`h-1 transition-all duration-500 rounded-full ${
                  idx === currentSlide ? "w-12 bg-#D4AF37" : "w-4 bg-zinc-800"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`w-14 h-14 rounded-full border border-white/10 flex items-center justify-center transition-all ${
                currentSlide === 0 ? "opacity-20 cursor-not-allowed" : "hover:bg-white/5 active:scale-95"
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlide === SLIDES.length - 1}
              className={`w-14 h-14 rounded-full bg-#D4AF37 text-black flex items-center justify-center transition-all ${
                currentSlide === SLIDES.length - 1 ? "opacity-20 cursor-not-allowed" : "hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-12 left-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-#D4AF37" />
          </div>
          <div>
            <p className="text-[10px] text-white font-black uppercase tracking-widest">Sovereign OS</p>
            <p className="text-[8px] text-zinc-500 uppercase tracking-widest">North Star Verified</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SovereignPitchDeck;
