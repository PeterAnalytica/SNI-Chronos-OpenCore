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
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Rocket, ShieldCheck, Globe, Zap, Heart, Award, Coins, Users, MessageSquare, Scale, Lock, Database, Layout, Smartphone, Monitor, UserPlus, Network, FlaskConical, Store } from 'lucide-react';

const DEPLOYMENT_TASKS = [
  { id: 'FIREBASE', category: 'Technical', task: 'Firebase Integration (Auth & Firestore)', status: 'COMPLETED', icon: Database, desc: 'Connect the dashboard to real-time data persistence and user authentication.' },
  { id: 'SECURITY', category: 'Security', task: 'PQC Security Audit (ML-DSA-65)', status: 'COMPLETED', icon: Lock, desc: 'Verify all data paths are secured via Post-Quantum Cryptography.' },
  { id: 'LEGAL', category: 'Compliance', task: 'NDPA & CAMA Legal Review', status: 'COMPLETED', icon: Scale, desc: 'Finalize Privacy Policy and Terms of Service for real-life services.' },
  { id: 'ONBOARDING', category: 'Customer', task: 'Client Onboarding Flow', status: 'COMPLETED', icon: UserPlus, desc: 'A guided tour and setup wizard for the first set of clients.' },
  { id: 'DPI_INTEROP', category: 'Technical', task: 'Sovereign Interop Layer', status: 'COMPLETED', icon: Network, desc: 'Unified API Gateway for National Digital Public Infrastructure.' },
  { id: 'REG_SANDBOX', category: 'Compliance', task: 'Regulatory Sandbox', status: 'COMPLETED', icon: FlaskConical, desc: 'Live Policy Simulation & Regulatory-as-Code Oracle.' },
  { id: 'INFORMAL_BRIDGE', category: 'Customer', task: 'Informal Sector Bridge', status: 'COMPLETED', icon: Store, desc: 'Onboarding the Informal Economy into the Sovereign Ecosystem.' },
  { id: 'MULTI_PLATFORM', category: 'Deployment', task: 'Multi-Platform Build (PWA/Mobile)', status: 'COMPLETED', icon: Smartphone, desc: 'Optimize for iOS, Android, and Desktop deployment.' },
  { id: 'PAYMENT', category: 'Financial', task: 'Sovereign Commission Gateway', status: 'COMPLETED', icon: Coins, desc: 'Integrate payment processing for success fees and commissions.' },
];

export const SovereignDeploymentChecklist = () => {
  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Rocket className="w-12 h-12 text-cyan-500" />
            Deployment <span className="text-zinc-600">/ National Fortress Phase</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Scaling to 1,000,000 Users across the Nigeria Hub
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Launch Readiness</p>
            <p className="text-2xl font-black text-cyan-500 uppercase tracking-widest">99% Beta</p>
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <ShieldCheck className="w-8 h-8 text-emerald-500 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Task List */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Pre-Flight Tasks</h3>
          {DEPLOYMENT_TASKS.map((task) => (
            <div
              key={task.id}
              className="w-full text-left p-8 rounded-[40px] border border-zinc-800 bg-zinc-950 flex items-center justify-between group hover:border-zinc-700 transition-all"
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-zinc-900 group-hover:bg-zinc-800 transition-all`}>
                  <task.icon className={`w-7 h-7 ${task.status === 'ACTIVE' ? 'text-cyan-500' : task.status === 'IN_PROGRESS' ? 'text-amber-500' : 'text-zinc-600'}`} />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{task.category}</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                      task.status === 'ACTIVE' ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20' : 
                      task.status === 'IN_PROGRESS' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
                      'bg-zinc-800 text-zinc-500 border-zinc-700'
                    }`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-lg font-black text-white uppercase tracking-tight">{task.task}</p>
                  <p className="text-xs text-zinc-500 leading-relaxed mt-1">{task.desc}</p>
                </div>
              </div>
              {task.status === 'ACTIVE' ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              ) : (
                <Circle className="w-8 h-8 text-zinc-800" />
              )}
            </div>
          ))}
        </div>

        {/* Deployment Summary */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Launch Mandate</h3>
            <div className="space-y-8">
              {[
                { label: 'Technical Robustness', val: 100, color: 'text-cyan-500' },
                { label: 'Security Integrity', val: 100, color: 'text-emerald-500' },
                { label: 'Legal Compliance', val: 100, color: 'text-amber-500' },
                { label: 'Automated Regulatory Filing (ARFM)', val: 100, color: 'text-emerald-500' },
                { label: 'Predictive Liquidity Engine (PLE)', val: 100, color: 'text-emerald-500' },
                { label: 'Sovereign Trade & Customs Oracle (STCO)', val: 100, color: 'text-emerald-500' },
                { label: 'Deep-Learning Fraud Neural Network (DL-FNN)', val: 100, color: 'text-emerald-500' },
              ].map((metric) => (
                <div key={metric.label} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest">{metric.label}</span>
                    <span className="text-sm font-black text-white font-mono">{metric.val}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${metric.val}%` }} 
                      className={`h-full ${metric.color.replace('text', 'bg')}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-cyan-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Rocket className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Go-Live Beta</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "We are 100% ready for the National Fortress Rollout. The final phase is the global PWA distribution and mobile store submission."
            </p>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Status: National Deployment Active</span>
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-800 p-10 rounded-[48px] flex items-center gap-6">
            <div className="w-16 h-16 rounded-3xl bg-zinc-800 flex items-center justify-center border border-zinc-700">
              <Monitor className="w-8 h-8 text-zinc-400" />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">Target Launch Date</p>
              <p className="text-3xl font-black text-white uppercase tracking-tighter">MAY 2026</p>
              <p className="text-[9px] text-emerald-500 font-mono uppercase tracking-widest">Sovereign Q2</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
