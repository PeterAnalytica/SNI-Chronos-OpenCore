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
import { X, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

interface TourStep {
  targetId: string;
  title: string;
  content: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    targetId: 'tour-dispatcher',
    title: 'SNI Dispatcher',
    content: 'Your AI-driven strategic advisor. Start here to interact with the Sovereign OS, ask questions, and execute commands.'
  },
  {
    targetId: 'tour-audit',
    title: 'Chronos Forensic Auditor',
    content: 'Automated financial auditing. Upload ledgers to detect leakages, flag multiple taxation attempts, and recover funds.'
  },
  {
    targetId: 'tour-vault',
    title: 'Sovereign Novalex Vault',
    content: 'Level-4 secure data residency. All your sensitive files are cryptographically anchored here, remaining on-soil.'
  },
  {
    targetId: 'tour-strike',
    title: 'Sovereign Strike Command',
    content: 'The SNI Brain. Execute global commands (RECOVER, WARD SCAN) and monitor real-time satellite verification.'
  },
  {
    targetId: 'tour-wards',
    title: 'Ward Ledger',
    content: 'Track prosperity, talent mapping, and active projects across all 8,809 wards with Contract-to-Concrete verification.'
  },
  {
    targetId: 'tour-treasury',
    title: 'Sovereign Treasury',
    content: 'Manage T+0 settlements, B2B API licensing, and yield-generating strategies without VASP/Fintech classification.'
  }
];

interface SovereignTourGuideProps {
  onComplete: () => void;
}

export const SovereignTourGuide: React.FC<SovereignTourGuideProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  const updateTargetPosition = () => {
    const step = TOUR_STEPS[currentStep];
    const el = document.getElementById(step.targetId);
    if (el) {
      setTargetRect(el.getBoundingClientRect());
      // Scroll into view if needed
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      setTargetRect(null);
    }
  };

  useEffect(() => {
    updateTargetPosition();
    window.addEventListener('resize', updateTargetPosition);
    return () => window.removeEventListener('resize', updateTargetPosition);
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] pointer-events-none">
        {/* Overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 pointer-events-auto"
          onClick={onComplete}
        />

        {/* Highlight Cutout (Simulated with borders) */}
        {targetRect && (
          <motion.div
            initial={false}
            animate={{
              top: targetRect.top - 8,
              left: targetRect.left - 8,
              width: targetRect.width + 16,
              height: targetRect.height + 16,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute rounded-lg border-2 border-[#d4af37] shadow-[0_0_0_9999px_rgba(0,0,0,0.6)] pointer-events-none z-[101]"
            style={{ boxShadow: '0 0 0 9999px rgba(0,0,0,0.6), 0 0 20px rgba(212,175,55,0.5)' }}
          />
        )}

        {/* Tooltip */}
        {targetRect && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute z-[102] pointer-events-auto bg-[#112240] border border-[#d4af37]/30 rounded-xl p-6 w-80 shadow-2xl"
            style={{
              top: Math.max(20, Math.min(window.innerHeight - 200, targetRect.top)),
              left: targetRect.right + 24,
            }}
          >
            <button 
              onClick={onComplete}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-2">
              <span className="text-[10px] text-[#d4af37] font-black uppercase tracking-widest">
                Step {currentStep + 1} of {TOUR_STEPS.length}
              </span>
            </div>
            
            <h3 className="text-white font-bold text-lg mb-2">
              {TOUR_STEPS[currentStep].title}
            </h3>
            
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              {TOUR_STEPS[currentStep].content}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
              <button 
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="text-xs text-zinc-500 hover:text-white disabled:opacity-30 transition-colors flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              
              <button 
                onClick={handleNext}
                className="bg-[#d4af37] hover:bg-[#b8962f] text-[#0a192f] text-xs font-bold px-4 py-2 rounded flex items-center gap-1 transition-colors"
              >
                {currentStep === TOUR_STEPS.length - 1 ? (
                  <>Finish <CheckCircle2 className="w-4 h-4" /></>
                ) : (
                  <>Next <ChevronRight className="w-4 h-4" /></>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
};
