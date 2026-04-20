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
import { JusticeParticipant, ASVNodeHealth, StabilityTelemetry, AnomalySeverity } from '../../types';
import { 
    Globe, Shield, Activity, Lock, Users, BarChart3, 
    MapPin, Server, Zap, Cpu, ArrowRight, ShieldCheck, 
    CheckCircle, AlertTriangle, Fingerprint, Box, Scale,
    ThermometerSun, Award, Coins, Landmark, TrendingUp, Heart,
    PieChart as PieIcon, LineChart as LineIcon, DollarSign,
    ShieldAlert, TrendingDown, Wifi, Database, Crown, Calculator,
    ShieldOff, AlertCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, AreaChart, Area } from 'recharts';

interface ObserverDashboardProps {
  participants: JusticeParticipant[];
  sri: number;
  onExit: () => void;
}

const QUAD_CORE_NODES: ASVNodeHealth[] = [
    { 
        id: 'NODE-LOS-RC', 
        location: 'LAGOS_RACK_CENTRE', 
        status: 'OPTIMAL', 
        uptime: '99.99%', 
        load: 12, 
        latency: 8, 
        powerSource: 'BACKUP', 
        pqcMode: 'ACTIVE', 
        ambientTemp: 22, 
        coolingMode: 'AIR_CON', 
        pue: 1.25, 
        leasingModel: 'OWNED_BRAIN_RENTED_SPACE',
        hardwareModel: 'PowerEdge R740-Gold Series',
        storageConfig: 'RAID_10_FLASH',
        redundancy: 'REDUNDANT_PSU_ACTIVE',
        connectivity: 'FIBER_PRIMARY_STARLINK_FAILOVER',
        opExEfficiency: 98 
    },
    { 
        id: 'NODE-ABV-MDXI', 
        location: 'ABUJA_MDXI', 
        status: 'OPTIMAL', 
        uptime: '99.99%', 
        load: 8, 
        latency: 14, 
        powerSource: 'GRID', 
        pqcMode: 'ACTIVE', 
        ambientTemp: 24, 
        coolingMode: 'AIR_CON', 
        pue: 1.30, 
        leasingModel: 'OWNED_BRAIN_RENTED_SPACE',
        hardwareModel: 'PowerEdge R740-Gold Series',
        storageConfig: 'RAID_10_FLASH',
        redundancy: 'REDUNDANT_PSU_ACTIVE',
        connectivity: 'FIBER_PRIMARY_STARLINK_FAILOVER',
        opExEfficiency: 96 
    },
];

const STABILITY_SNAPSHOT: StabilityTelemetry = {
    digitalLedgerBalance: 1425000000,
    physicalAssetVerification: 1424985000,
    discrepancyDelta: 0.001,
    status: 'NOMINAL',
    lastPqcValidation: '2 mins ago',
    vfmIndex: 98.4,
    investorYield: 14.5, 
    revenuePerNode: 24500, 
    hedgedCapital: 10000000, 
    nationalEconomicGain: 124500000000, 
    forensicHeartbeat: 'STEADY',
    networkEfficiency: 96,
    realTimeRoi: 22.4, 
    capitalUtilized: 4500000,
    stablecoinRatio: 48.5,
    infrastructureSavings: 45000,
    liquidityCoreTotal: 4500000,
    lastOnlineTimestamp: Date.now(),
    hardwareAssetValueNgn: 12400000,
    annualDepreciationRate: 0.20,
    // Fix: Updated property names to match types.ts
    warrantyDays_Remaining: 330,
    runwayDays_Remaining: 172,
    dlaOutstandingNgn: 87500,
    isExternalDebtFree: true,
    turnoverNgn: 12450000,
    // Fix: Added missing required property 'turnover_Ngn'
    turnover_Ngn: 12450000,
    governanceMode: 'SOLE_DIRECTOR',
    secretaryStatus: 'EXEMPTED'
};

const ObserverDashboard: React.FC<ObserverDashboardProps> = ({ participants, sri, onExit }) => {
  const [activeTab, setActiveTab] = useState<'STABILITY' | 'INFRA' | 'LIQUIDITY_CORE' | 'ROI' | 'ASSETS'>('STABILITY');

  const formatCurrency = (amount: number | undefined, symbol: string = '$') => {
      if (typeof amount === 'undefined') return symbol + '---';
      return new Intl.NumberFormat('en-US', {
        style: symbol === '₦' ? 'currency' : 'currency',
        currency: symbol === '₦' ? 'NGN' : 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount);
  };

  // Asset Logic Calculations
  const purchaseDate = new Date('2025-03-01');
  const monthsOwned = 11; // Hardcoded for demo
  const monthlyDepreciation = (STABILITY_SNAPSHOT.hardwareAssetValueNgn * STABILITY_SNAPSHOT.annualDepreciationRate) / 12;
  const currentValuation = STABILITY_SNAPSHOT.hardwareAssetValueNgn - (monthlyDepreciation * monthsOwned);

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 overflow-y-auto custom-scrollbar relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.02)_0%,transparent_80%)] pointer-events-none"></div>

      {/* STAKEHOLDER HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-zinc-800 pb-8 gap-6 relative z-10">
         <div className="flex items-center gap-6">
            <div className="bg-zinc-950 p-4 rounded-2xl border border-emerald-500/30 relative">
                <Globe className="w-8 h-8 text-emerald-500 animate-[spin_10s_linear_infinite]" />
            </div>
            <div>
                <h1 className="text-3xl font-black tracking-tighter uppercase italic leading-none">The Glass Box <span className="text-zinc-500">Observer Portal</span></h1>
                <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em] mt-2 flex items-center gap-2">
                    <Crown className="w-3 h-3 text-yellow-500" /> 
                    Lean Capital Protocol Active // Owned Brain Architecture
                </p>
            </div>
         </div>

         <div className="flex flex-wrap gap-4 items-center">
             <div className="flex bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 backdrop-blur-xl overflow-x-auto">
                {(['STABILITY', 'INFRA', 'ASSETS', 'LIQUIDITY_CORE', 'ROI'] as const).map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2.5 rounded-lg text-[10px] font-black font-mono transition-all uppercase tracking-widest whitespace-nowrap ${activeTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        {tab.replace('_', ' ')}
                    </button>
                ))}
             </div>
             <button onClick={onExit} className="px-6 py-2.5 border border-zinc-800 rounded-xl text-[10px] font-mono hover:bg-zinc-900 text-zinc-500 transition-all uppercase font-black tracking-widest">
                 Exit Portal
             </button>
         </div>
      </div>

      {/* CONTENT: ASSETS & DEPRECIATION */}
      {activeTab === 'ASSETS' && (
          <div className="animate-fade-in-up space-y-8 relative z-10">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 col-span-2 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Calculator className="w-64 h-64 text-emerald-500" /></div>
                        <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-8 font-black">Hardware Balance Sheet (Internal)</h3>
                        
                        <div className="grid grid-cols-2 gap-12 mb-12 relative z-10">
                            <div className="space-y-1">
                                <p className="text-zinc-500 text-[9px] uppercase tracking-widest font-black">Initial Hardware Valuation (CapEx)</p>
                                <p className="text-4xl font-bold font-mono text-white tracking-tighter">₦{STABILITY_SNAPSHOT?.hardwareAssetValueNgn?.toLocaleString() ?? '---'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-zinc-500 text-[9px] uppercase tracking-widest font-black">Depreciated Book Value (Net)</p>
                                <p className="text-4xl font-bold font-mono text-emerald-400 tracking-tighter">₦{currentValuation?.toLocaleString() ?? '---'}</p>
                            </div>
                        </div>

                        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 mb-8">
                             <div className="flex justify-between items-center mb-4">
                                 <h4 className="text-white font-bold text-sm uppercase tracking-widest">Depreciation Protocol</h4>
                                 <span className="text-[10px] text-emerald-500 font-mono font-black">STRAIGHT-LINE 20% P.A.</span>
                             </div>
                             <div className="grid grid-cols-3 gap-4 text-[10px] font-mono">
                                 <div>
                                     <p className="text-zinc-600 mb-1">Months Elapsed</p>
                                     <p className="text-white font-black">{monthsOwned} Months</p>
                                 </div>
                                 <div>
                                     <p className="text-zinc-600 mb-1">Monthly Decay</p>
                                     <p className="text-red-500 font-black">-₦{monthlyDepreciation?.toLocaleString() ?? '---'}</p>
                                 </div>
                                 <div>
                                     <p className="text-zinc-600 mb-1">Fiscal Treatment</p>
                                     <p className="text-blue-400 font-black">CAPEX_ADJUSTMENT</p>
                                 </div>
                             </div>
                        </div>
                    </div>

                    <div className="bg-zinc-950 border border-yellow-500/20 rounded-[32px] p-10 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><AlertCircle className="w-32 h-32 text-yellow-500" /></div>
                        <div>
                            <p className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] mb-6 font-black">Maintenance Countdown</p>
                            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                                {/* Fix: Updated to match types.ts property name */}
                                <span className="text-4xl font-black text-white font-mono">{STABILITY_SNAPSHOT?.warrantyDays_Remaining ?? '---'}</span>
                                <div className="absolute inset-0 rounded-full border-4 border-yellow-500/10 border-t-yellow-500 animate-[spin_10s_linear_infinite]"></div>
                            </div>
                            <p className="text-center text-zinc-400 text-[10px] mt-6 font-mono uppercase tracking-widest">Days Until Warranty Expiry</p>
                        </div>
                        <div className="pt-6 border-t border-zinc-800">
                             <div className="bg-yellow-950/20 border border-yellow-500/30 p-3 rounded-xl flex items-center gap-3">
                                 <AlertTriangle className="w-5 h-5 text-yellow-500" />
                                 <p className="text-[9px] text-yellow-200 leading-tight uppercase font-black">Renewal Alert: Initiate Maintenance Contract Refined at T-30 Days.</p>
                             </div>
                        </div>
                    </div>
               </div>
          </div>
      )}

      {/* CONTENT: LIQUIDITY CORE */}
      {activeTab === 'LIQUIDITY_CORE' && (
          <div className="animate-fade-in-up space-y-8 relative z-10">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 col-span-2 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Coins className="w-64 h-64 text-emerald-500" /></div>
                        <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-8 font-black">Multi-Chain Liquidity Core (Pillar III)</h3>
                        <div className="grid grid-cols-2 gap-12 mb-12">
                            <div className="space-y-1">
                                <p className="text-zinc-500 text-[9px] uppercase tracking-widest">Pillar III Core Balance</p>
                                <p className="text-6xl font-bold font-mono text-white tracking-tighter">{formatCurrency(STABILITY_SNAPSHOT?.liquidityCoreTotal)}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-zinc-500 text-[9px] uppercase tracking-widest">Savings Redirected (₦65M+)</p>
                                <p className="text-6xl font-bold font-mono text-emerald-400 tracking-tighter">₦65,000,000</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {['SOLANA', 'BNB_CHAIN', 'ETHEREUM', 'STABLES'].map((rail, i) => (
                                <div key={i} className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800 text-center">
                                    <p className="text-[8px] text-zinc-500 uppercase font-black mb-1">{rail}</p>
                                    <p className="text-sm font-bold text-white">25%</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-900/40 to-black border border-emerald-500/30 rounded-[32px] p-10 text-center flex flex-col justify-between items-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 opacity-50"></div>
                        <div>
                            <p className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] mb-6 font-black">ASV 0.1% Carry</p>
                            <div className="relative w-40 h-40 flex items-center justify-center">
                                <Award className="w-24 h-24 text-yellow-500 animate-pulse" />
                                <div className="absolute inset-0 rounded-full border-4 border-yellow-500/10 border-t-yellow-500 animate-[spin_5s_linear_infinite]"></div>
                            </div>
                            <p className="text-xl font-black text-white font-mono mt-4 uppercase tracking-widest">ASV CARRY ACTIVE</p>
                        </div>
                        <div className="w-full pt-6 border-t border-zinc-800">
                             <p className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Systemic Priority</p>
                             <span className="text-emerald-400 text-xs font-black uppercase">0.1% GTV ROYALTY • NATIVE DEDUCTION</span>
                        </div>
                    </div>
               </div>
          </div>
      )}

      {/* CONTENT: INFRASTRUCTURE (OWNED BRAIN) */}
      {activeTab === 'INFRA' && (
          <div className="animate-fade-in-up space-y-8 relative z-10">
              <div className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-6">
                    <Database className="w-12 h-12 text-blue-500" />
                    <div>
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none">Owned Brain // Rented Space</h3>
                        <p className="text-zinc-400 text-sm mt-2 font-light">100% Physical Server Ownership • Grade-A Enterprise Stack</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black">OPEX_LEAN: ₦0 CONSTRUCTION CAPEX</span>
                      <span className="text-[9px] text-zinc-500 uppercase mt-1">Tier-III DC Hosting Verified</span>
                  </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {QUAD_CORE_NODES.map(node => (
                      <div key={node.id} className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 transition-all group hover:border-emerald-500/40">
                          <div className="flex justify-between items-start mb-8">
                              <div className="p-4 rounded-2xl bg-zinc-900 shadow-inner group-hover:scale-105 transition-transform">
                                  <Server className="w-8 h-8 text-emerald-500" />
                              </div>
                              <div className="text-right">
                                  <span className="text-[10px] font-black text-emerald-500 border border-emerald-900/50 px-2 py-1 rounded-full uppercase tracking-widest">
                                      {node.status}
                                  </span>
                                  <p className="text-[9px] text-zinc-600 font-mono mt-2 uppercase tracking-widest">PID: {node.id}</p>
                              </div>
                          </div>
                          
                          <div className="mb-6">
                              <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter">{node.location.replace(/_/g, ' ')}</h4>
                              <p className="text-zinc-500 text-xs mt-1 font-mono uppercase tracking-widest flex items-center gap-2">
                                  <MapPin className="w-3 h-3 text-blue-500" /> MDXi / Rack Centre Colocation
                              </p>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-8">
                              <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
                                  <p className="text-[9px] text-zinc-500 uppercase font-black mb-1">Model Spec</p>
                                  <p className="text-[10px] font-bold text-white uppercase italic">{node.hardwareModel}</p>
                              </div>
                              <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
                                  <p className="text-[9px] text-zinc-500 uppercase font-black mb-1">OpEx Leverage</p>
                                  <p className="text-sm font-bold text-emerald-400">11.2% Arbitrage</p>
                              </div>
                          </div>

                          <div className="pt-6 border-t border-zinc-900 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                              <div className="flex items-center gap-2">
                                  <Wifi className="w-3 h-3 text-emerald-500" /> Primary Fiber + Starlink Failover
                              </div>
                              <div className="flex items-center gap-2">
                                  <Activity className="w-3 h-3 text-emerald-500" /> RAID-10 Verified
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      )}

      {/* ROI CONTENT */}
      {activeTab === 'ROI' && (
           <div className="animate-fade-in-up space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 flex flex-col justify-between h-[300px] group hover:border-emerald-500/20 transition-all">
                        <div>
                            <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Unit Economic: Integrity Fee</p>
                            <h2 className="text-7xl font-black text-white font-mono tracking-tighter">0.5%</h2>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                            Pillar I Integrity Fee applied to all successful wealth recoveries processed through the Grid.
                        </p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 flex flex-col justify-between h-[300px] group hover:border-yellow-500/20 transition-all">
                        <div>
                            <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-4">Unit Economic: ASV Carry</p>
                            <h2 className="text-7xl font-black text-yellow-500 font-mono tracking-tighter">0.1%</h2>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                            Hard-coded systemic royalty for the Architect. Deducted in native asset at point of transaction.
                        </p>
                    </div>
                </div>
           </div>
      )}

      {/* STABILITY Dashboard remains as reference */}
      {activeTab === 'STABILITY' && (
          <div className="animate-fade-in-up space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 col-span-1 md:col-span-2 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5"><Scale className="w-48 h-48 text-emerald-500" /></div>
                    <div>
                        <h3 className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-12 font-black flex items-center gap-2">
                           <Fingerprint className="w-4 h-4 text-emerald-500" /> Universal Truth Ledger
                        </h3>
                        <div className="grid grid-cols-2 gap-12">
                            <div className="space-y-1">
                                <p className="text-zinc-500 text-[9px] uppercase tracking-widest">Digital Consensus</p>
                                <p className="text-5xl font-bold font-mono text-white tracking-tighter">${(STABILITY_SNAPSHOT?.digitalLedgerBalance/1e6)?.toFixed(1) ?? '---'}M</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-zinc-500 text-[9px] uppercase tracking-widest">Hardware Proof</p>
                                <p className="text-5xl font-bold font-mono text-emerald-400 tracking-tighter">${(STABILITY_SNAPSHOT?.physicalAssetVerification/1e6)?.toFixed(1) ?? '---'}M</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-zinc-900 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-xs font-black uppercase tracking-widest text-emerald-500">TRUTH STATUS: {STABILITY_SNAPSHOT?.status ?? '---'}</span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-600">LEAN DELTA: {STABILITY_SNAPSHOT?.discrepancyDelta ?? '---'}%</span>
                    </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-10 flex flex-col justify-center text-center">
                    <p className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] mb-4 font-black">Global Recovery Index</p>
                    <h2 className="text-7xl font-black text-white font-mono tracking-tighter mb-2 italic">{formatCurrency(sri)}</h2>
                    <p className="text-[9px] text-emerald-500 font-mono tracking-widest uppercase">Verified Grid Liquidity</p>
                </div>
            </div>
          </div>
      )}
    </div>
  );
};

export default ObserverDashboard;
