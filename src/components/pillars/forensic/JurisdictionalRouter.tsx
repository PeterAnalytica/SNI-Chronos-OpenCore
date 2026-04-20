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
import { Globe2, Shield, Zap, Activity } from 'lucide-react';
import { EXPANSION_REGIONS } from '../../../lib/sovereign/regions';

export const JurisdictionalRouter: React.FC = () => {
  const [activeNode, setActiveNode] = useState('ng');

  const currentNode = EXPANSION_REGIONS.find(r => r.id === activeNode);

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-blue-900/50 space-y-6 relative overflow-hidden">
      {/* Background glow for active state */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />

      <div className="flex justify-between items-start">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-blue-400" />
          Global Jurisdictional Router
        </h3>
        <div className="flex items-center gap-2 bg-blue-950/50 border border-blue-900/50 px-3 py-1 rounded-full">
          <Activity className="w-3 h-3 text-blue-400 animate-pulse" />
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">SNI Active</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
        {EXPANSION_REGIONS.filter(r => ['ng', 'sg', 'uk', 'us', 'ae', 'cn', 'in'].includes(r.id)).map((region) => (
          <button
            key={region.id}
            onClick={() => setActiveNode(region.id)}
            className={`p-3 rounded-lg border text-left transition-all ${
              activeNode === region.id 
                ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                : 'bg-black border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <p className={`text-xs font-bold ${activeNode === region.id ? 'text-blue-400' : 'text-zinc-400'}`}>
              {region.name}
            </p>
            <p className="text-[10px] text-zinc-500 font-mono mt-1">Node: {region.id.toUpperCase()}</p>
          </button>
        ))}
      </div>

      {currentNode && (
        <div className="bg-black p-4 rounded-lg border border-zinc-800 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Active RaaC (Regulation as Code)</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Applied Framework</p>
              <p className="text-sm font-bold text-emerald-400">{currentNode.compliance.name}</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Tax Logic</p>
              <p className="text-sm font-bold text-white">{currentNode.compliance.taxRate}% CIT</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Data Sovereignty</p>
              <p className="text-sm font-bold text-white">{currentNode.compliance.dataPrivacy} Boundary</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
