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
import { Users, Heart, Target, Zap, MessageSquare, Star, Award, ShieldCheck, UserPlus, Sparkles, TrendingUp, Search } from 'lucide-react';

const CUSTOMER_SEGMENTS = [
  { id: 'GOV', name: 'Governments', icon: ShieldCheck, mood: 'Sovereign', need: 'Revenue & Trust', solution: '₦0.12 Leak Hunter & DPI' },
  { id: 'MNO', name: 'MNOs', icon: Zap, mood: 'Efficient', need: 'VAS Scaling', solution: 'Agentic Infrastructure' },
  { id: 'MSME', name: 'MSMEs', icon: Star, mood: 'Growth', need: 'Market Access', solution: 'Sovereign OS Free Tier' },
  { id: 'IND', name: 'Individuals', icon: Heart, mood: 'Prosperous', need: 'Privacy & Jobs', solution: 'Personal Data Vaults' },
];

export const SovereignCustomerAlpha = () => {
  const [activeSegment, setActiveSegment] = useState(CUSTOMER_SEGMENTS[0]);

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Users className="w-12 h-12 text-cyan-500" />
            Customer Centric <span className="text-zinc-600">/ Alpha Hub</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            The Most Relevant & Customer-Centric Engine in the Industry
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Customer Satisfaction</p>
            <p className="text-2xl font-black text-emerald-500 uppercase tracking-widest">99.9% Alpha</p>
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <Sparkles className="w-8 h-8 text-amber-500 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Segment Selector */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Customer Segments</h3>
          {CUSTOMER_SEGMENTS.map((segment) => (
            <button
              key={segment.id}
              onClick={() => setActiveSegment(segment)}
              className={`w-full text-left p-6 rounded-[32px] border transition-all flex items-center justify-between group ${
                activeSegment.id === segment.id 
                  ? 'bg-cyan-500 border-cyan-400 text-black shadow-lg shadow-cyan-500/20' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  activeSegment.id === segment.id ? 'bg-black/10' : 'bg-zinc-900 group-hover:bg-zinc-800'
                }`}>
                  <segment.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight">{segment.name}</p>
                  <p className={`text-[10px] uppercase tracking-widest font-mono ${
                    activeSegment.id === segment.id ? 'text-black/60' : 'text-zinc-600'
                  }`}>{segment.mood} Mode</p>
                </div>
              </div>
              <UserPlus className={`w-5 h-5 ${activeSegment.id === segment.id ? 'text-black' : 'text-zinc-800'}`} />
            </button>
          ))}
        </div>

        {/* Deep Personalization */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSegment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-zinc-950 border border-zinc-800 p-12 rounded-[56px] relative overflow-hidden h-full"
            >
              <div className="absolute top-0 right-0 p-12 opacity-5">
                <activeSegment.icon className="w-64 h-64 text-white" />
              </div>
              
              <div className="relative z-10 space-y-10">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Personalizing for {activeSegment.name}</h3>
                    <p className="text-cyan-500 font-mono text-sm uppercase tracking-widest">Mandate: Most Relevant & Customer-Centric</p>
                  </div>
                  <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-3xl text-center">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Relevance Score</p>
                    <p className="text-2xl font-black text-emerald-500 font-mono">100%</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-[40px] space-y-4">
                    <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Core Need</h4>
                    <p className="text-2xl font-black text-white uppercase tracking-tighter">{activeSegment.need}</p>
                  </div>
                  <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-[40px] space-y-4">
                    <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Sovereign Solution</h4>
                    <p className="text-2xl font-black text-cyan-500 uppercase tracking-tighter">{activeSegment.solution}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-black text-zinc-600 uppercase tracking-[0.3em]">Agentic Customer Logic</h4>
                  <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[40px] font-mono text-sm text-zinc-400 leading-relaxed">
                    <p className="mb-4 text-cyan-500 font-bold"># Customer_Centric_Alpha_v1.0</p>
                    <p>Analyzing <span className="text-white">"{activeSegment.name}"</span> behavior patterns...</p>
                    <p className="mt-2">Predicting next <span className="text-emerald-500">Value Milestone</span>...</p>
                    <p className="mt-2">Status: <span className="text-emerald-500">ULTRA-RELEVANT</span>. Customer lifetime value maximized.</p>
                    <p className="mt-4 text-zinc-600">// Every interaction is personalized via the Sovereign Agentic Fleet.</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6">
                  <button className="px-8 py-4 bg-cyan-500 text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20">
                    Launch Personalized Brief
                  </button>
                  <button className="px-8 py-4 bg-zinc-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs border border-zinc-800 hover:bg-zinc-800 transition-all">
                    View Customer Journey
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Relevance Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { title: 'Most Relevant', desc: 'Agentic AI predicts and fulfills customer needs before they arise.', icon: Search, color: 'text-cyan-500' },
          { title: 'Customer Centric', desc: 'Every line of code is written with the customer’s prosperity in mind.', icon: Heart, color: 'text-rose-500' },
          { title: 'Most Social', desc: 'Building communities of sovereign individuals and thriving MSMEs.', icon: MessageSquare, color: 'text-emerald-500' },
          { title: 'Most Valuable', desc: 'Delivering undeniable ROI that makes SIL Ltd indispensable.', icon: Award, color: 'text-amber-500' },
        ].map((feat, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] group hover:border-cyan-500/30 transition-all">
            <div className={`w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 ${feat.color}`}>
              <feat.icon className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-3">{feat.title}</h4>
            <p className="text-xs text-zinc-500 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
