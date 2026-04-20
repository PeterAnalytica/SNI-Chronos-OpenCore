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
import { Shield, ArrowRight, CheckCircle, Zap, Globe, Cpu, X } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

export default function OnboardingTour({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome to ASI Chronos",
      description: "You are now accessing the Sovereign Intelligence Vault. This is a secure, NDPA 2026 compliant environment.",
      icon: <Shield className="w-12 h-12 text-#D4AF37" />,
      color: "from-#D4AF37/20 to-transparent",
      borderColor: "border-#D4AF37/50"
    },
    {
      title: "Agentic Orchestrator",
      description: "Deploy autonomous AI agents to handle compliance, auditing, and revenue generation in real-time.",
      icon: <Cpu className="w-12 h-12 text-cyan-400" />,
      color: "from-cyan-500/20 to-transparent",
      borderColor: "border-cyan-500/50"
    },
    {
      title: "Forensic Leak Hunter",
      description: "Automatically scan financial ledgers to identify and recover micro-leakages with cryptographic proof.",
      icon: <Zap className="w-12 h-12 text-red-500" />,
      color: "from-red-500/20 to-transparent",
      borderColor: "border-red-500/50"
    },
    {
      title: "Global API Mesh",
      description: "Connect seamlessly with international and local gateways while maintaining 100% data sovereignty.",
      icon: <Globe className="w-12 h-12 text-emerald-400" />,
      color: "from-emerald-500/20 to-transparent",
      borderColor: "border-emerald-500/50"
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
      <div className="absolute top-6 right-6">
        <button 
          onClick={onComplete}
          className="p-2 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-colors group"
        >
          <X className="w-5 h-5 text-zinc-500 group-hover:text-white" />
        </button>
      </div>

      <div className="max-w-2xl w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`glass-card p-12 border ${steps[step].borderColor} relative overflow-hidden text-center`}
          >
            <div className={`absolute inset-0 bg-gradient-to-b ${steps[step].color} opacity-30`} />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-8 p-6 bg-black/50 rounded-full border border-white/10 shadow-2xl">
                {steps[step].icon}
              </div>
              
              <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-4">
                {steps[step].title}
              </h2>
              
              <p className="text-zinc-400 text-lg max-w-lg mx-auto leading-relaxed mb-12">
                {steps[step].description}
              </p>

              <div className="flex items-center justify-between w-full max-w-md mx-auto">
                <div className="flex gap-2">
                  {steps.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === step ? 'w-8 bg-white' : 'w-2 bg-zinc-800'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-colors flex items-center gap-3"
                >
                  {step === steps.length - 1 ? 'Initialize' : 'Next'}
                  {step === steps.length - 1 ? <CheckCircle className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
