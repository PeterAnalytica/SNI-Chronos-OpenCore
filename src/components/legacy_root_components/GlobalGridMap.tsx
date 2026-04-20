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
import { Globe, Shield, TrendingUp, TrendingDown, Server, Layers, MapPin, Activity } from 'lucide-react';
import { JusticeParticipant } from '../../types';

interface GlobalGridMapProps {
  onStart: () => void;
  onObserverAccess: () => void;
  sri: number;
  participants: JusticeParticipant[];
}

const MARKET_TICKER = [
    { pair: 'NGN/USD', value: '1,650.00', trend: 'down', change: '-0.5%' },
    { pair: 'BRENT OIL', value: '$82.40', trend: 'up', change: '+1.2%' },
    { pair: 'BTC/USD', value: '$64,200', trend: 'up', change: '+2.4%' },
    { pair: 'CNY/NGN', value: '215.50', trend: 'flat', change: '0.0%' },
    { pair: 'UK GILTS', value: '4.1%', trend: 'down', change: '-2bps' },
    { pair: 'BRICS UNIT', value: '$124.20', trend: 'up', change: '+0.1%' },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const GlobalGridMap: React.FC<GlobalGridMapProps> = ({ onStart, onObserverAccess, sri, participants }) => {
  const activeCount = participants.filter(p => p.status === 'ACTIVE').length;
  
  const getPosition = (region: string, idx: number) => {
    const jitterX = (idx % 8) * 1.5; 
    const jitterY = (idx % 4) * 1.5;
    
    switch(region) {
        case 'USA': return { top: `${35 + jitterY}%`, left: `${20 + jitterX}%` };
        case 'CANADA': return { top: `${22 + jitterY}%`, left: `${18 + jitterX}%` };
        case 'UK': return { top: `${28 + jitterY}%`, left: `${46 + jitterX}%` };
        case 'NG': return { top: `${54 + jitterY}%`, left: `${48 + jitterX}%` };
        case 'SOUTH_AFRICA': return { top: `${78 + jitterY}%`, left: `${52 + jitterX}%` };
        case 'UAE': return { top: `${45 + jitterY}%`, left: `${58 + jitterX}%` };
        case 'INDIA': return { top: `${48 + jitterY}%`, left: `${68 + jitterX}%` };
        case 'CHINA': return { top: `${36 + jitterY}%`, left: `${76 + jitterX}%` };
        case 'OCEANIA': return { top: `${75 + jitterY}%`, left: `${86 + jitterX}%` };
        default: return { top: '50%', left: '50%' };
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[90vh] overflow-hidden bg-black font-sans">
      {/* Abstract Grid Architecture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* SOVEREIGN 10,000 NODES VISUALIZATION */}
      <div className="absolute inset-0 opacity-80 pointer-events-none">
         {participants.map((p, idx) => {
             const pos = getPosition(p.region, idx);
             const isGovTier = p.tier === 'TIER_1_SOVEREIGN';
             return (
                <div 
                    key={p.id}
                    className="absolute w-2 h-2 rounded-full transition-all duration-1000"
                    style={{ 
                        top: pos.top, 
                        left: pos.left,
                        backgroundColor: isGovTier ? '#fbbf24' : (p.status === 'ACTIVE' ? '#10b981' : '#27272a'),
                        boxShadow: p.status === 'ACTIVE' ? `0 0 ${isGovTier ? '15px' : '8px'} ${isGovTier ? '#fbbf24' : '#10b981'}` : 'none'
                    }}
                >
                    {p.status === 'ACTIVE' && (
                        <div className={`absolute inset-0 rounded-full animate-ping ${isGovTier ? 'bg-yellow-400/50' : 'bg-emerald-500/50'}`}></div>
                    )}
                </div>
             );
         })}
      </div>

      {/* Main Command UI Overlay */}
      <div className="relative z-10 text-center space-y-10 max-w-6xl px-6 animate-fade-in-up">
        
        <div className="flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-3 bg-zinc-900/90 border border-emerald-500/30 rounded-full px-8 py-3 backdrop-blur-md shadow-[0_0_40px_rgba(16,185,129,0.1)]">
                <div className="relative">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full absolute inline-flex animate-ping opacity-75"></span>
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full relative inline-flex"></span>
                </div>
                <span className="text-zinc-300 font-mono text-xs font-bold tracking-[0.2em] uppercase">
                    ASI Global Alliance: <span className="text-emerald-400">{activeCount + 242}</span> Residents Synced
                </span>
            </div>
            
            <div className="flex flex-col items-center">
                <span className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.4em] mb-2 font-bold">Global Recovery Index (GRI)</span>
                <div className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500 font-mono tracking-tighter tabular-nums drop-shadow-[0_0_40px_rgba(255,255,255,0.1)] leading-none italic">
                    {formatCurrency(sri)}
                </div>
                <span className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.5em]">Consolidated Capital Reclaimed (GRI-SYNC)</span>
            </div>
        </div>

        <div className="space-y-4">
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white leading-[0.8] uppercase italic">
                AETERNAS<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">SOVEREIGN INTELLIGENCE</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light tracking-wide max-w-4xl mx-auto leading-relaxed">
                The Predictive Intelligence Layer for <span className="text-white font-bold">National Governments, MNOs, Global Conglomerates & MSMEs</span>.
            </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
           <button 
             onClick={onStart}
             className="group relative px-12 py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm rounded-2xl transition-all shadow-[0_0_60px_rgba(16,185,129,0.3)] hover:scale-105 flex items-center gap-4 overflow-hidden tracking-[0.2em] uppercase"
           >
             <span className="relative z-10 italic">Initialize ASI Command</span>
             <Activity className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform" />
             <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
           </button>
           
           <button 
             onClick={onObserverAccess}
             className="px-12 py-6 border border-zinc-800 hover:border-zinc-500 text-zinc-400 hover:text-white rounded-2xl text-xs font-bold font-mono transition-all uppercase tracking-widest backdrop-blur-sm"
           >
             Consortium Partner (Observer)
           </button>
        </div>
      </div>

      {/* Global Node Telemetry */}
      <div className="absolute bottom-16 left-8 z-20 hidden lg:block space-y-3">
          <div className="flex items-center gap-4 p-5 bg-zinc-950/80 border border-emerald-500/20 rounded-[24px] backdrop-blur-xl">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                  <Server className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                  <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest">Global Master Node</p>
                  <p className="text-xs text-white font-bold font-mono">GENESIS-CORE-001</p>
              </div>
          </div>
          <div className="flex items-center gap-4 p-5 bg-zinc-950/80 border border-blue-500/20 rounded-[24px] backdrop-blur-xl opacity-60">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/30">
                  <Layers className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                  <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest">ASI Intelligence Sub-Grid</p>
                  <p className="text-xs text-white font-bold font-mono">ASHBURN-TRUST-NODE</p>
              </div>
          </div>
      </div>

      {/* LIVE MARKET TICKER */}
      <div className="absolute bottom-0 w-full bg-zinc-950/90 border-t border-zinc-800 py-3 z-30 overflow-hidden backdrop-blur-md">
          <div className="flex gap-12 animate-[marquee_40s_linear_infinite] whitespace-nowrap px-4">
              {[...MARKET_TICKER, ...MARKET_TICKER].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[11px] font-mono">
                      <span className="text-zinc-500 font-bold uppercase tracking-widest">{item.pair}</span>
                      <span className="text-white font-black">{item.value}</span>
                      <span className={`flex items-center gap-1 font-bold ${item.trend === 'up' ? 'text-emerald-500' : item.trend === 'down' ? 'text-red-500' : 'text-zinc-500'}`}>
                          {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : item.trend === 'down' ? <TrendingDown className="w-3 h-3" /> : <Activity className="w-3 h-3" />}
                          {item.change}
                      </span>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default GlobalGridMap;