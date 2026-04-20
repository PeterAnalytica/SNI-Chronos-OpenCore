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
import { Network, Link2, ShieldCheck, Zap, Globe, Database, RefreshCw, Activity } from 'lucide-react';

const CONNECTIONS = [
  { id: 'NIMC', name: 'NIMC Identity Registry', status: 'SYNCED', latency: '12ms', protocol: 'ZKP/gRPC' },
  { id: 'CBN', name: 'CBN Open Banking Rail', status: 'ACTIVE', latency: '8ms', protocol: 'ISO 20022' },
  { id: 'FIRS', name: 'FIRS Tax Oracle', status: 'SYNCED', latency: '15ms', protocol: 'REST/OAuth2' },
  { id: 'PAPSS', name: 'PAPSS Settlement Node', status: 'ACTIVE', latency: '45ms', protocol: 'SWIFT/MT' },
  { id: 'NITDA', name: 'NITDA Data Sovereignty', status: 'SYNCED', latency: '10ms', protocol: 'Blockchain/IPFS' },
];

export const SovereignInteropLayer = () => {
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Network className="w-10 h-10 text-cyan-500" />
            Sovereign <span className="text-zinc-600">/ Interop Layer (DPI)</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Unified API Gateway for National Digital Public Infrastructure
          </p>
        </div>
        <button
          onClick={triggerSync}
          disabled={isSyncing}
          className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(8,145,178,0.3)]"
        >
          {isSyncing ? 'Syncing DPI Nodes...' : 'Force Global Sync'}
          <RefreshCw className={`w-5 h-5 ${isSyncing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Globe className="w-64 h-64 text-white" />
            </div>
            
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-12">Active DPI Connections</h4>
            
            <div className="space-y-4 relative z-10">
              {CONNECTIONS.map((conn) => (
                <div key={conn.id} className="flex items-center justify-between p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800 hover:border-cyan-500/30 transition-all group">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-cyan-500 group-hover:scale-110 transition-transform">
                      <Link2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">{conn.protocol} • {conn.latency}</p>
                      <p className="text-lg font-black text-white uppercase tracking-tight">{conn.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {conn.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Traffic Telemetry</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Requests / Sec', val: '12,450', icon: Activity, color: 'text-cyan-500' },
                { label: 'Success Rate', val: '99.99%', icon: ShieldCheck, color: 'text-emerald-500' },
                { label: 'Payload Volume', val: '1.2 TB/d', icon: Database, color: 'text-amber-500' },
              ].map((stat) => (
                <div key={stat.label} className="p-8 bg-zinc-900/50 rounded-[32px] border border-zinc-800">
                  <stat.icon className={`w-6 h-6 mb-4 ${stat.color}`} />
                  <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-black text-white">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">DPI Mandate</h4>
            <div className="p-6 bg-cyan-900/10 border border-cyan-500/30 rounded-3xl mb-8">
              <p className="text-cyan-500 text-sm font-bold uppercase tracking-tight mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4" /> Zero-Latency Interop
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed">
                The Sovereign Interop Layer ensures that all national registries talk to each other in real-time using Post-Quantum encrypted tunnels.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                NDPA 2026 Compliant
              </div>
              <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                ISO 20022 Standardized
              </div>
            </div>
          </div>

          <div className="bg-cyan-600 p-10 rounded-[48px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Network className="w-32 h-32" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">NorthStar Interop</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8">
              "Connecting the fragmented African digital landscape into a single, sovereign, and interoperable ecosystem."
            </p>
            <button className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-zinc-900 transition-all">
              Manage API Keys
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
