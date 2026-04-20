/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldCheck, Server, Database, Fingerprint } from 'lucide-react';

const steps = [
  { id: 1, text: "Initiating Sovereign Handshake...", icon: Fingerprint },
  { id: 2, text: "Verifying Transaction Integrity...", icon: Database },
  { id: 3, text: "Auditing Ledger...", icon: Server },
  { id: 4, text: "Unlocking Vault Enclave...", icon: ShieldCheck },
];

export function VaultTransition() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const stepDuration = 2500 / steps.length;
    
    let stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(stepInterval);
        setIsUnlocked(true);
        return prev;
      });
    }, stepDuration);

    return () => clearInterval(stepInterval);
  }, []);

  const CurrentIcon = steps[currentStep].icon;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md text-green-400 font-mono overflow-hidden">
      {/* Matrix-like background effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at center, #00ff00 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center max-w-md w-full p-8 rounded-2xl border border-green-500/30 bg-black/50 shadow-[0_0_50px_rgba(0,255,0,0.1)]"
      >
        <div className="mb-8 relative">
          <AnimatePresence mode="wait">
            {!isUnlocked ? (
              <motion.div
                key="locked"
                initial={{ opacity: 0, rotateY: -90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: 90 }}
                transition={{ duration: 0.3 }}
              >
                <Lock className="w-24 h-24 text-green-500 animate-pulse" strokeWidth={1.5} />
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, rotateY: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1.2 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              >
                <Unlock className="w-24 h-24 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]" strokeWidth={1.5} />
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Scanning line effect */}
          {!isUnlocked && (
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-green-400/80 shadow-[0_0_10px_#4ade80]"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>

        <div className="h-16 flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-2"
            >
              <CurrentIcon className="w-6 h-6 text-green-500/70" />
              <p className="text-sm md:text-base tracking-widest uppercase">
                {steps[currentStep].text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-green-900/50 mt-8 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-green-500"
            initial={{ width: "0%" }}
            animate={{ width: isUnlocked ? "100%" : `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>
    </div>
  );
}
