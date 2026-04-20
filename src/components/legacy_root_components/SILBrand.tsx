/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { motion } from 'motion/react';

export const SILBrand = ({ size = 'md', isCollapsed = false }: { size?: 'sm' | 'md' | 'lg', isCollapsed?: boolean }) => {
  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };
  
  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-4xl'
  };

  return (
    <div className="flex items-center gap-4">
      <div className={`relative ${dimensions[size]} flex-shrink-0`}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
          {/* Outer Ring - Global Reach (US, UAE, China, etc.) */}
          <motion.circle 
            cx="50" cy="50" r="46" 
            stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.5"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          
          {/* The Sovereign Shield (TechReg & DPI) */}
          <motion.path
            d="M50 10L85 25V60C85 75 50 90 50 90C50 90 15 75 15 60V25L50 10Z"
            stroke="url(#emeraldGold)"
            strokeWidth="2"
            fill="rgba(10, 25, 47, 0.8)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* The North Star (Supernal Logic) */}
          <motion.path
            d="M50 20L54 46L80 50L54 54L50 80L46 54L20 50L46 46L50 20Z"
            fill="url(#goldGradient)"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
          />
          
          {/* Inner Core (Data Vault) */}
          <motion.circle 
            cx="50" cy="50" r="8" 
            fill="#10B981" 
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ delay: 1.2, duration: 0.5 }}
          />

          <defs>
            <linearGradient id="goldGradient" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#D4AF37" />
              <stop offset="1" stopColor="#8A6D1C" />
            </linearGradient>
            <linearGradient id="emeraldGold" x1="15" y1="10" x2="85" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {!isCollapsed && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col overflow-hidden"
        >
          <h1 className={`${textSizes[size]} font-black text-white tracking-tighter uppercase leading-none whitespace-nowrap`}>
            SIL <span className="text-[#D4AF37]">LTD</span>
          </h1>
          <p className="text-[8px] text-emerald-500 font-mono uppercase tracking-[0.3em] mt-1 font-bold whitespace-nowrap">
            Sovereign Infrastructure Logic
          </p>
        </motion.div>
      )}
    </div>
  );
};
