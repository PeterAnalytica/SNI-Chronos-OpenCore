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
import { Store, ShieldCheck, Zap, ArrowRight, CheckCircle2, Coins, Building2, Landmark, UserPlus, FileText, Smartphone, Receipt, Activity } from 'lucide-react';
import { VaultTransition } from './VaultTransition';

const STEPS = [
  { id: 'REGISTER', title: 'Micro-Registration', icon: Store, desc: 'Register your business with just a phone number and vNIN via MNO USSD.' },
  { id: 'TAX_SHIELD', title: '0% CIT Activation', icon: ShieldCheck, desc: 'Automatically qualify for 0% Corporate Income Tax (Turnover < ₦25M).' },
  { id: 'BANKING', title: 'Sovereign Account', icon: Landmark, desc: 'Open a business settlement account instantly via CBN Open Banking.' },
  { id: 'CREDIT', title: 'Credit Score Anchor', icon: Coins, desc: 'Start building a sovereign credit score for future expansion loans.' },
];

export const InformalSectorBridge = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setSimulationComplete(true);
      }, 3000);
    }
  };

  const resetSimulation = () => {
    setCurrentStep(0);
    setSimulationComplete(false);
  };

  return (
    <>
      <VaultTransition isProcessing={isProcessing} />
      <div className="max-w-7xl mx-auto px-4 py-12 font-sans animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Store className="w-10 h-10 text-emerald-500" />
            Informal <span className="text-zinc-600">/ Sector Bridge</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Mass Acquisition & Monetization Engine (40M+ MSMEs)
          </p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-3">
            <Smartphone className="w-5 h-5 text-emerald-500" />
            <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">USSD Gateway Active: *555#</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <UserPlus className="w-64 h-64 text-white" />
            </div>

            <div className="relative z-10">
              {!simulationComplete ? (
                <>
                  <div className="flex gap-2 mb-12">
                    {STEPS.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                          i <= currentStep ? 'bg-emerald-500' : 'bg-zinc-800'
                        }`} 
                      />
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={currentStep}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex flex-col md:flex-row gap-12"
                    >
                      <div className="md:w-1/3">
                        <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                          {React.createElement(STEPS[currentStep].icon, { className: "w-10 h-10 text-emerald-500" })}
                        </div>
                        <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">{STEPS[currentStep].title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">{STEPS[currentStep].desc}</p>
                      </div>

                      <div className="md:w-2/3 space-y-6">
                        <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[32px]">
                          <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-6">Required Data</p>
                          <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                              <FileText className="w-5 h-5 text-zinc-600" />
                              <p className="text-xs text-zinc-400">vNIN Verification (NIMC)</p>
                            </div>
                            <div className="flex items-center gap-4 p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                              <Smartphone className="w-5 h-5 text-zinc-600" />
                              <p className="text-xs text-zinc-400">Mobile Phone Number (Verified)</p>
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={nextStep}
                          disabled={isProcessing}
                          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                        >
                          {isProcessing ? (
                            <><Activity className="w-5 h-5 animate-spin" /> Orchestrating...</>
                          ) : currentStep === STEPS.length - 1 ? (
                            'Activate Business & Deduct Fee'
                          ) : (
                            <>Continue <ArrowRight className="w-5 h-5" /></>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-24 h-24 bg-emerald-500/20 border border-emerald-500/50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                  </div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">MSME Successfully Onboarded</h3>
                  <p className="text-zinc-400 text-sm mb-12 max-w-lg mx-auto">
                    The business has been registered, 0% CIT activated, and the Sovereign TechReg Fee has been deducted and routed to the Commission Gateway.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
                    <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">MSME Benefit</p>
                        <ShieldCheck className="w-5 h-5 text-cyan-500" />
                      </div>
                      <p className="text-xl font-black text-white mb-1">0% CIT Certificate</p>
                      <p className="text-xs text-zinc-400">Issued via Finance Act 2026</p>
                    </div>
                    <div className="p-6 bg-amber-900/10 border border-amber-500/30 rounded-3xl">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-[10px] text-amber-500 uppercase font-mono tracking-widest">SIL Ltd Revenue</p>
                        <Receipt className="w-5 h-5 text-amber-500" />
                      </div>
                      <p className="text-xl font-black text-amber-400 mb-1">+ ₦1,000.00</p>
                      <p className="text-xs text-amber-500/70">TechReg Orchestration Fee Deducted</p>
                    </div>
                  </div>

                  <button 
                    onClick={resetSimulation}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white py-3 px-8 rounded-xl font-black uppercase tracking-widest text-xs transition-all border border-zinc-800"
                  >
                    Simulate Next MSME
                  </button>
                </motion.div>
              )}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Macro-Economic Impact Metrics</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'MSMEs Target', val: '40M+', icon: Store, color: 'text-emerald-500' },
                { label: 'Projected ARR', val: '₦480B', icon: Coins, color: 'text-amber-500', sub: 'From ₦1k Monthly Fee' },
                { label: 'Credit Unlocked', val: '₦2.5T', icon: Landmark, color: 'text-cyan-500' },
              ].map((stat) => (
                <div key={stat.label} className="p-8 bg-zinc-900/50 rounded-[32px] border border-zinc-800">
                  <stat.icon className={`w-6 h-6 mb-4 ${stat.color}`} />
                  <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-black text-white mb-1">{stat.val}</p>
                  {stat.sub && <p className="text-[9px] text-zinc-500 font-mono">{stat.sub}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">The Monetization Loop</h4>
            <div className="p-8 bg-amber-900/10 border border-amber-500/30 rounded-[32px] mb-8">
              <p className="text-amber-500 text-sm font-bold uppercase tracking-tight mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4" /> The N1,000 TechReg Fee
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed">
                We do not charge the government. We charge the MSME a micro-fee (₦1,000/month) for maintaining their 0% CIT compliance shield and sovereign ledger. At 40M MSMEs, this generates ₦40 Billion monthly.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                CAMA 2020 Compliant
              </div>
              <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Finance Act 2026 Enabled
              </div>
              <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Settled via Pi Network / eNaira
              </div>
            </div>
          </div>

          <div className="bg-emerald-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Building2 className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Economic Inclusion</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "Ensuring that the NorthStar of African DPI leaves no small business behind."
            </p>
            <button className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-zinc-900 transition-all">
              View Commission Gateway
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};
