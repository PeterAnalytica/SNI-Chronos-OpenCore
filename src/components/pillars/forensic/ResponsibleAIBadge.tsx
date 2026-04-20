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
import { ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ResponsibleAIBadge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-blue-900/20 border border-blue-500/30 px-3 py-1.5 rounded-full hover:bg-blue-900/40 transition-all"
      >
        <ShieldCheck className="w-4 h-4 text-blue-400" />
        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Responsible AI</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-[#112240] border border-zinc-800 p-6 rounded-2xl max-w-sm w-full space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-black text-white uppercase tracking-widest">RAI Safety Rails</h3>
                <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="text-xs text-zinc-300 space-y-2 list-disc list-inside font-mono">
                <li>No demographic-based filtering.</li>
                <li>Multi-regional data parity (Nigeria, UAE, Singapore).</li>
                <li>Human-in-the-loop audit overrides.</li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
