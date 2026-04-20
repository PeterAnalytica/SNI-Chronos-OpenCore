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
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Target, ArrowRight, CheckCircle2, Lock, Cpu, Globe } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const STEPS: Step[] = [
  {
    title: "Sovereign Identity",
    description: "Initialize your ML-DSA-65 encrypted identity. Your presence is now immutable within the Aeternas network.",
    icon: Shield,
    color: "text-emerald-500",
  },
  {
    title: "Chronos Ledger",
    description: "Syncing with the global forensic audit stream. Detecting ₦0.12 micro-leakages in real-time.",
    icon: Cpu,
    color: "text-amber-500",
  },
  {
    title: "Oracle Integration",
    description: "Connecting to Pillar VII Asset Optimization Logic. Your strategic runway is being calculated.",
    icon: Target,
    color: "text-blue-500",
  },
  {
    title: "Global Compliance",
    description: "NDPA 2026 Residency protocols active. Jurisdictional immunity established for all transactions.",
    icon: Globe,
    color: "text-purple-500",
  }
];

export const SovereignOnboarding: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinishing(true);
      setTimeout(onComplete, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center p-6 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <AnimatePresence mode="wait">
          {!isFinishing ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="bg-zinc-950 border border-zinc-800 p-12 rounded-[48px] shadow-2xl relative overflow-hidden"
            >
              {/* Step Indicator */}
              <div className="flex gap-2 mb-12">
                {STEPS.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i <= currentStep ? 'w-8 bg-emerald-500' : 'w-2 bg-zinc-800'
                    }`} 
                  />
                ))}
              </div>

              <div className="flex items-start gap-8 mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center border border-zinc-800 ${STEPS[currentStep].color}`}>
                  {React.createElement(STEPS[currentStep].icon, { size: 32 })}
                </div>
                <div>
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">
                    {STEPS[currentStep].title}
                  </h2>
                  <p className="text-lg text-zinc-400 leading-relaxed font-medium">
                    {STEPS[currentStep].description}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center mt-12">
                <div className="flex items-center gap-2 text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                  <Lock size={12} />
                  <span>Post-Quantum Secure</span>
                </div>
                <button
                  onClick={nextStep}
                  className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-black uppercase tracking-tighter hover:bg-emerald-500 hover:text-white transition-all active:scale-95"
                >
                  {currentStep === STEPS.length - 1 ? "Initialize OS" : "Continue"}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-8"
            >
              <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="text-emerald-500" size={48} />
              </div>
              <div>
                <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">
                  Sovereignty Established
                </h2>
                <p className="text-zinc-500 font-mono uppercase tracking-[0.3em] text-sm">
                  Welcome to Aeternas Sovereign OS v2.5
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
