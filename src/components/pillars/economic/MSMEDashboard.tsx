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
import { ShieldCheck, TrendingUp, Wallet, ArrowRight } from 'lucide-react';

export const MSMEDashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-white">Welcome to your Sovereign Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Wallet className="text-emerald-500" />
            <h2 className="text-lg font-semibold text-white">Balance</h2>
          </div>
          <p className="text-3xl font-bold text-white">₦1,250,000</p>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
        >
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="text-blue-500" />
            <h2 className="text-lg font-semibold text-white">Tax Savings</h2>
          </div>
          <p className="text-3xl font-bold text-white">₦45,000</p>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
        >
          <div className="flex items-center space-x-3 mb-4">
            <ShieldCheck className="text-purple-500" />
            <h2 className="text-lg font-semibold text-white">Compliance</h2>
          </div>
          <p className="text-3xl font-bold text-emerald-500">Verified</p>
        </motion.div>
      </div>
      <button className="flex items-center space-x-2 bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-emerald-700 transition">
        <span>View Detailed Reports</span>
        <ArrowRight size={18} />
      </button>
    </div>
  );
};
