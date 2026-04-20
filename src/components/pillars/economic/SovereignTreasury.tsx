/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Landmark, 
  TrendingUp, 
  Activity, 
  ArrowRightLeft, 
  Code2, 
  ShieldCheck, 
  Wallet, 
  Zap, 
  Clock, 
  CheckCircle2,
  RefreshCw,
  Lock,
  Search
} from 'lucide-react';

export const SovereignTreasury: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'settlements' | 'b2b' | 'retention'>('overview');
  const [streamingRevenue, setStreamingRevenue] = useState(245890.50);

  // Simulate streaming revenue (Sablier/Zebec logic)
  useEffect(() => {
    const interval = setInterval(() => {
      setStreamingRevenue(prev => prev + (Math.random() * 0.5));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#d4af37]/20 border border-[#d4af37]/30 rounded-xl">
            <Landmark className="w-6 h-6 text-[#d4af37]" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Treasury & Revenue Engine
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              T+0 Settlement | Streaming MRR | B2B API Licensing
            </p>
          </div>
        </div>

        <div className="text-right bg-[#112240] border border-[#d4af37]/20 p-3 rounded-xl">
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Live Streaming MRR (USD)</p>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span className="text-xl font-black text-emerald-400 font-mono">
              ${streamingRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'overview' ? 'bg-[#d4af37] text-[#0a192f] shadow-lg shadow-[#d4af37]/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-[#d4af37]/10'}`}
          >
            <TrendingUp className="w-4 h-4" /> Revenue Overview
          </button>
          <button 
            onClick={() => setActiveTab('settlements')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'settlements' ? 'bg-[#d4af37] text-[#0a192f] shadow-lg shadow-[#d4af37]/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-[#d4af37]/10'}`}
          >
            <ArrowRightLeft className="w-4 h-4" /> T+0 Success Fees
          </button>
          <button 
            onClick={() => setActiveTab('b2b')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'b2b' ? 'bg-[#d4af37] text-[#0a192f] shadow-lg shadow-[#d4af37]/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-[#d4af37]/10'}`}
          >
            <Code2 className="w-4 h-4" /> B2B API Licensing
          </button>
          <button 
            onClick={() => setActiveTab('retention')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'retention' ? 'bg-[#d4af37] text-[#0a192f] shadow-lg shadow-[#d4af37]/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-[#d4af37]/10'}`}
          >
            <ShieldCheck className="w-4 h-4" /> Client Retention (Yield)
          </button>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 bg-[#112240] border border-[#d4af37]/20 rounded-xl p-8 overflow-y-auto">
          
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Fiscal Autonomy Command</h3>
                <p className="text-sm text-[#8892b0]">Real-time aggregation of SIL Ltd's monetization streams. Securing regional fiscal autonomy for DAWN/SWDC through automated bank-charge clawbacks.</p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Bank-Charge Clawbacks (YTD)</p>
                  <p className="text-2xl font-black text-emerald-400 font-mono">$1,245,000</p>
                  <p className="text-xs text-emerald-500/70 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +14% MoM</p>
                </div>
                <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">B2B API Licensing (MRR)</p>
                  <p className="text-2xl font-black text-blue-400 font-mono">$245,890</p>
                  <p className="text-xs text-blue-500/70 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +22% MoM</p>
                </div>
                <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Sovereign Vault Subscriptions</p>
                  <p className="text-2xl font-black text-purple-400 font-mono">$85,500</p>
                  <p className="text-xs text-purple-500/70 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +5% MoM</p>
                </div>
              </div>

              <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Revenue Composition</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#8892b0]">Chronos Audits (15% Cut)</span>
                      <span className="text-emerald-400 font-mono">65%</span>
                    </div>
                    <div className="w-full bg-[#112240] rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#8892b0]">TechReg Sentinel API (B2B)</span>
                      <span className="text-blue-400 font-mono">25%</span>
                    </div>
                    <div className="w-full bg-[#112240] rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#8892b0]">Sovereign Vault (DSaaS)</span>
                      <span className="text-purple-400 font-mono">10%</span>
                    </div>
                    <div className="w-full bg-[#112240] rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'settlements' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">T+0 Success Fee Settlement</h3>
                <p className="text-sm text-[#8892b0]">Smart contracts automatically deduct SIL's 15% success fee the moment Chronos recovers funds for a client.</p>
              </div>

              <div className="space-y-4">
                {[
                  { client: 'MegaCorp Logistics', recovered: '₦ 14,250,000', fee: '₦ 2,137,500', status: 'STREAMING', progress: 45 },
                  { client: 'TechStart Hub', recovered: '₦ 2,400,000', fee: '₦ 360,000', status: 'SETTLED', progress: 100 },
                  { client: 'GlobalTrade SG', recovered: 'S$ 45,000', fee: 'S$ 6,750', status: 'STREAMING', progress: 12 },
                ].map((tx, i) => (
                  <div key={i} className="bg-[#0a192f] p-5 rounded-xl border border-[#d4af37]/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${tx.status === 'SETTLED' ? 'bg-emerald-900/30 text-emerald-400' : 'bg-blue-900/30 text-blue-400'}`}>
                        {tx.status === 'SETTLED' ? <CheckCircle2 className="w-5 h-5" /> : <RefreshCw className="w-5 h-5 animate-spin" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{tx.client}</p>
                        <p className="text-[10px] text-zinc-500 font-mono">Recovered: {tx.recovered}</p>
                      </div>
                    </div>
                    
                    <div className="flex-1 max-w-xs mx-8">
                      <div className="flex justify-between text-[10px] font-mono mb-1">
                        <span className="text-[#8892b0]">SIL Cut (15%)</span>
                        <span className="text-[#d4af37]">{tx.fee}</span>
                      </div>
                      <div className="w-full bg-[#112240] rounded-full h-1.5 overflow-hidden">
                        <div className={`h-full rounded-full ${tx.status === 'SETTLED' ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${tx.progress}%` }}></div>
                      </div>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${tx.status === 'SETTLED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'}`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'b2b' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">B2B API Licensing</h3>
                <p className="text-sm text-[#8892b0]">Monetize the TechReg Sentinel and Chronos engines by licensing them to African Fintechs and Banks.</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#0a192f] p-6 rounded-xl border border-blue-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10"><Code2 className="w-16 h-16 text-blue-500" /></div>
                  <h4 className="text-blue-400 font-bold mb-1 uppercase tracking-widest text-xs">TechReg Sentinel API</h4>
                  <p className="text-2xl font-black text-white font-mono mb-4">$150,000 <span className="text-xs text-zinc-500 font-sans">/ MRR</span></p>
                  <p className="text-xs text-[#8892b0] mb-4">Used by Paystack & Flutterwave for real-time compliance routing.</p>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 bg-[#112240] p-2 rounded border border-zinc-800">
                    <Zap className="w-3 h-3 text-yellow-500" /> 14.2M Calls / Month
                  </div>
                </div>

                <div className="bg-[#0a192f] p-6 rounded-xl border border-emerald-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10"><Search className="w-16 h-16 text-emerald-500" /></div>
                  <h4 className="text-emerald-400 font-bold mb-1 uppercase tracking-widest text-xs">Chronos Audit API</h4>
                  <p className="text-2xl font-black text-white font-mono mb-4">$95,890 <span className="text-xs text-zinc-500 font-sans">/ MRR</span></p>
                  <p className="text-xs text-[#8892b0] mb-4">Used by Tier-1 Banks for internal ledger reconciliation.</p>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 bg-[#112240] p-2 rounded border border-zinc-800">
                    <Zap className="w-3 h-3 text-yellow-500" /> 2.1M Calls / Month
                  </div>
                </div>
              </div>

              <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Active Enterprise Keys</h4>
                <div className="space-y-3">
                  {['pk_live_paystack_99x...', 'pk_live_moniepoint_88y...', 'pk_live_stanbic_77z...'].map((key, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-[#112240] rounded-lg border border-zinc-800">
                      <div className="flex items-center gap-3">
                        <Lock className="w-4 h-4 text-zinc-500" />
                        <span className="text-xs font-mono text-zinc-300">{key}</span>
                      </div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded uppercase font-bold">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'retention' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Customer Retention: Sovereign Yield</h3>
                <p className="text-sm text-[#8892b0]">Keep clients in the SIL ecosystem by offering auto-staking of their recovered funds into high-yield, risk-free government bonds.</p>
              </div>

              <div className="bg-gradient-to-br from-[#0a192f] to-[#112240] p-8 rounded-2xl border border-[#d4af37]/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="flex items-start justify-between relative z-10">
                  <div className="max-w-md">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-6 h-6 text-[#d4af37]" />
                      <h4 className="text-lg font-black text-white uppercase tracking-widest">The "Lock-In" Strategy</h4>
                    </div>
                    <p className="text-sm text-[#8892b0] mb-6 leading-relaxed">
                      When Chronos recovers ₦10M for an MSME, instead of them withdrawing it to a traditional bank, SIL offers a 1-click "Sovereign Yield" auto-stake. Funds are deployed into FGN Treasury Bills via our API partners.
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                          <span className="text-emerald-400 font-black text-xs">1</span>
                        </div>
                        <p className="text-xs text-zinc-300"><strong className="text-white">Client Benefit:</strong> Earns 14% APY on recovered "Found Money".</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                          <span className="text-blue-400 font-black text-xs">2</span>
                        </div>
                        <p className="text-xs text-zinc-300"><strong className="text-white">SIL Benefit:</strong> Acts as a Non-Custodial API Router. We charge a 1% "Software Orchestration Fee" while licensed partners handle custody.</p>
                      </div>
                    </div>

                    <div className="mt-6 p-3 bg-emerald-900/20 border border-emerald-500/30 rounded-lg flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Regulatory Firewall Active</p>
                        <p className="text-[10px] text-zinc-400 mt-1">SIL Ltd holds ZERO client funds. All yields are routed directly to SEC-licensed asset managers (e.g., Stanbic IBTC) via API. We are a TechReg provider, exempt from VASP/Fintech licensing.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/20 text-center min-w-[200px]">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Partner-Held AUM (Routed)</p>
                    <p className="text-3xl font-black text-[#d4af37] font-mono mb-1">$4.2M</p>
                    <p className="text-[10px] text-emerald-500 uppercase font-bold">+ $120k this week</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
