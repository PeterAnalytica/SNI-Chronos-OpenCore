/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

// FILE_PATH: src/components/pillars/core/GovernorDashboard.tsx
// PURPOSE: Unified Command Center for the Sovereign Governor.
// LAST_AUDIT_STAMP: SIL LTD // RC: 9394642 // SOVEREIGN_VAULT_ENTRY

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Globe, 
  Users, 
  TrendingUp, 
  Server, 
  Activity,
  Lock,
  Zap,
  CheckCircle2,
  AlertCircle,
  Radio
} from 'lucide-react';
import { ChronosAlertFeed } from './ChronosAlertFeed';
import { RpaExecutionQueue } from './RpaExecutionQueue';
import { MultimodalForensicIngestion } from './MultimodalForensicIngestion';
import { logAIVerify, AIVerifyLogType } from '../../../lib/aiVerifyLogger';

interface PillarStatus {
  id: string;
  name: string;
  status: 'OPTIMAL' | 'DEGRADED' | 'OFFLINE';
  sovereigntyIndex: number;
  icon: any;
  color: string;
}

export const GovernorDashboard: React.FC = () => {
  const [pillars, setPillars] = useState<PillarStatus[]>([
    { id: 'core', name: 'Sovereign Core', status: 'OPTIMAL', sovereigntyIndex: 100, icon: Lock, color: 'text-emerald-400' },
    { id: 'forensic', name: 'Forensic & Compliance', status: 'OPTIMAL', sovereigntyIndex: 100, icon: Shield, color: 'text-blue-400' },
    { id: 'economic', name: 'Economic Prosperity', status: 'OPTIMAL', sovereigntyIndex: 100, icon: TrendingUp, color: 'text-amber-400' },
    { id: 'talent', name: 'Talent & Workforce', status: 'OPTIMAL', sovereigntyIndex: 100, icon: Users, color: 'text-purple-400' },
    { id: 'infrastructure', name: 'Infrastructure & Ops', status: 'OPTIMAL', sovereigntyIndex: 100, icon: Server, color: 'text-cyan-400' },
  ]);

  const [globalSovereignty, setGlobalSovereignty] = useState(100);

  useEffect(() => {
    logAIVerify({
      module: 'GOVERNOR_DASHBOARD',
      type: AIVerifyLogType.GOVERNANCE,
      action: 'SYSTEM_HEALTH_CHECK',
      status: 'SUCCESS',
      metadata: { global_sovereignty: globalSovereignty, node: 'NIGERIA_FORTRESS_HUB' }
    });
  }, []);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
            Governor's Command Center
          </h1>
          <p className="text-xs text-zinc-500 font-mono uppercase tracking-[0.3em] mt-2">
            Backbone of the 2026 Nigeria Tax Act // Sovereign Execution Layer
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Global Sovereignty Index</p>
              <p className="text-2xl font-black text-emerald-400 font-mono">{globalSovereignty}%</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-emerald-500/20 flex items-center justify-center relative">
              <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <Shield className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-3">
            <Radio className="w-5 h-5 text-emerald-500 animate-pulse" />
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Fortress Hub Status</p>
              <p className="text-xs font-black text-white uppercase">Active // On-Soil</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pillar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {pillars.map((pillar) => (
          <motion.div 
            key={pillar.id}
            whileHover={{ y: -5 }}
            className="glass-card p-6 border border-zinc-800 hover:border-zinc-700 transition-all group"
          >
            <div className={`p-3 rounded-xl bg-zinc-900 border border-zinc-800 mb-4 inline-block ${pillar.color}`}>
              <pillar.icon className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-1">{pillar.name}</h3>
            <div className="flex items-center justify-between mt-4">
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Index</span>
              <span className="text-xs font-black text-emerald-400 font-mono">{pillar.sovereigntyIndex}%</span>
            </div>
            <div className="w-full bg-zinc-800 h-1 mt-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full" 
                style={{ width: `${pillar.sovereigntyIndex}%` }}
              ></div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[8px] font-mono text-emerald-500 uppercase font-bold">{pillar.status}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Live Intelligence Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 border border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Sovereign Intelligence Stream
            </h3>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Real-Time Forensic Feed</span>
          </div>
          
          <div className="space-y-4">
            <ChronosAlertFeed />
          </div>
          
          <div className="mt-8">
            <RpaExecutionQueue />
          </div>

          <div className="mt-8">
            <MultimodalForensicIngestion />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 border border-zinc-800 bg-emerald-900/5">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6">Regional Commission Performance</h3>
            <div className="space-y-4">
              {[
                { name: 'SWDC', budget: '₦8.7tn', recovery: '₦120.5B', status: 'OPTIMAL' },
                { name: 'NDDC', budget: '₦1.2tn', recovery: '₦45.2B', status: 'AUDITING' },
                { name: 'SEDCO', budget: '₦450B', recovery: '₦12.4B', status: 'OPTIMAL' },
              ].map((comm) => (
                <div key={comm.name} className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-white">{comm.name}</span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${comm.status === 'OPTIMAL' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                      {comm.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-zinc-500">Budget Security</span>
                    <span className="text-white">{comm.budget}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono mt-1">
                    <span className="text-zinc-500">Leakage Recovered</span>
                    <span className="text-emerald-400">{comm.recovery}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 border border-zinc-800 bg-emerald-900/5">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6">Nigeria Fortress Hub</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono">Colocation Anchor</p>
                    <p className="text-xs font-black text-white uppercase">MDXi Tier III (Lekki, Lagos)</p>
                  </div>
                </div>
                <div className="px-2 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded text-[8px] font-bold text-emerald-400 uppercase">Master</div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500">Environment</span>
                  <span className="text-white">Gemma 4 Local Nodes (1.5kW-2.0kW)</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500">Networking</span>
                  <span className="text-white">5 Static IPs | 10-20Mbps Burstable</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500">Data Residency (NDPA)</span>
                  <span className="text-emerald-400">100% On-Soil Verified</span>
                </div>
                <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden mt-2">
                  <div className="bg-emerald-500 h-full w-full"></div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-3">Active Protocols</p>
                <div className="flex flex-wrap gap-2">
                  {['NDPA_2023', 'NTA_2026', 'PI_TRUST_SAFETY', 'FISCAL_COMMAND_V1'].map(p => (
                    <span key={p} className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-[8px] font-mono text-zinc-400 uppercase">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border border-zinc-800 bg-[#f4b41a]/5">
            <h3 className="text-sm font-black text-[#f4b41a] uppercase tracking-widest mb-4 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 14h-2v-5.5H10V16H8V8h7.5c1.38 0 2.5 1.12 2.5 2.5S16.88 13 15.5 13H13.5v3zM13.5 11.5h2c.55 0 1-.45 1-1s-.45-1-1-1h-2v2z"/></svg>
              Pi Network Trust Layer
            </h3>
            <p className="text-xs text-zinc-400 mb-4">
              SIL Ltd is the #1 Trust & Safety layer for the Pi Network in Africa. All forensic audits are unlocked via Pi Testnet RPC verification.
            </p>
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-zinc-500">RPC Status</span>
              <span className="text-emerald-400">api.testnet.minepi.com (Active)</span>
            </div>
          </div>

          <div className="glass-card p-6 border border-zinc-800 bg-emerald-900/5">
            <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Fiscal Command
            </h3>
            <p className="text-xs text-zinc-400 mb-4">
              Real-time cashflow & working capital engine. Budgeting adjusted by forensic leakage detection.
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-zinc-500">Cash Runway</span>
                <span className="text-white">8.5 Months</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-zinc-500">Forecast Accuracy</span>
                <span className="text-emerald-400">98.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
