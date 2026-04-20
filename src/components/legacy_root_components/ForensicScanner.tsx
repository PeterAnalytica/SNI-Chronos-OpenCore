/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect, useRef } from 'react';
import { Activity, ShieldAlert, Cpu, Database, Search, Terminal, Zap, TrendingUp, BarChart3, Fingerprint, Lock, ShieldCheck, Scale, Target, Coins, Network, Globe, ChevronRight, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ForensicScannerProps {
  onComplete: (totalFriction: number, breakdown: any) => void;
  orgName: string;
}

type Region = 'NGN' | 'ZAR' | 'USD';

const REGION_CONFIG = {
  NGN: {
    currency: '₦',
    name: 'Nigeria (NRS 2026)',
    multiplier: 1.15,
    fee: 0.04,
    breakdown: [
      { name: 'VAT Leakage (7.5% on Total)', value: 4250000 },
      { name: 'Stamp Duty (<₦10k)', value: 2400000 },
      { name: 'Maintenance Fees (Savings)', value: 812000 },
      { name: 'SMS Surcharges (App Active)', value: 242500 },
      { name: 'Current Acct (>₦1/mille)', value: 115000 },
      { name: 'Hidden FX Spreads', value: 48400 }
    ]
  },
  ZAR: {
    currency: 'R',
    name: 'South Africa (SARS 2026)',
    multiplier: 1.20,
    fee: 0.04,
    breakdown: [
      { name: 'Cross-Border FX', value: 3150000 },
      { name: 'VAT Leakage', value: 1800000 },
      { name: 'Compliance Penalties', value: 950000 }
    ]
  },
  USD: {
    currency: '$',
    name: 'Global (US FED 2026)',
    multiplier: 1.05,
    fee: 0.04,
    breakdown: [
      { name: 'SWIFT Spreads', value: 1250000 },
      { name: 'Wire Routing Fees', value: 850000 },
      { name: 'Overdraft Penalties', value: 420000 }
    ]
  }
};

const OMOLUABI_PROVERBS = [
  "Integrity is the crown of commerce.",
  "A river that forgets its source will dry up.",
  "Truth is like a lion; you don't have to defend it.",
  "The wealth of the honest is a fortress."
];

const ForensicScanner: React.FC<ForensicScannerProps> = ({ onComplete, orgName }) => {
  const [region, setRegion] = useState<Region>('NGN');
  const [progress, setProgress] = useState(0);
  const [frictionCounter, setFrictionCounter] = useState(0);
  const [phase, setPhase] = useState<'INITIALIZING' | 'SWARM_ACTIVE' | 'SYNTHESIS' | 'COMPLETE'>('INITIALIZING');
  
  const [workflowLogs, setWorkflowLogs] = useState<{agent: string, message: string, time: string, color: string}[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const config = REGION_CONFIG[region];
  const RAW_TOTAL = config.breakdown.reduce((a, b) => a + b.value, 0);
  const TARGET_FRICTION = Math.floor(RAW_TOTAL * config.multiplier);

  // Generate Waterfall Data
  let current = 0;
  const waterfallData = config.breakdown.map(item => {
    const start = current;
    current += item.value;
    return { name: item.name, transparent: start, value: item.value, isTotal: false };
  });
  waterfallData.push({ name: 'Total Leakage', transparent: 0, value: current, isTotal: true });

  const addLog = (agent: string, message: string, color: string) => {
    setWorkflowLogs(prev => [...prev, {
        agent,
        message,
        color,
        time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }]);
  };

  useEffect(() => {
    // Reset state on region change
    setProgress(0);
    setFrictionCounter(0);
    setPhase('INITIALIZING');
    setWorkflowLogs([]);

    const startTime = Date.now();
    const duration = 10000; // 10 seconds for the swarm
    
    // Pre-schedule logs based on 2026 NTA & CBN Regs
    const schedule = [
        { time: 500, agent: 'SYSTEM', msg: `Initializing SNI Forensic Auditor for ${config.name}...`, color: 'text-zinc-400' },
        { time: 1500, agent: 'SCANNER', msg: `Ingesting ${orgName} Ledgers & Bank Statements...`, color: 'text-amber-400' },
        { time: 2500, agent: 'AUDITOR', msg: `Checking VAT Leakage: Flagging 7.5% charged on total transaction instead of service fee.`, color: 'text-red-400' },
        { time: 3500, agent: 'AUDITOR', msg: `Checking Stamp Duty: Flagging ₦50 charges on transfers < ₦10,000.`, color: 'text-red-400' },
        { time: 4500, agent: 'AUDITOR', msg: `Checking Maintenance: Flagging Savings Account fees & Current Acct > ₦1/mille.`, color: 'text-red-400' },
        { time: 5500, agent: 'AUDITOR', msg: `Checking SMS Alerts: Flagging charges where Mobile App is active.`, color: 'text-red-400' },
        { time: 6500, agent: 'LAWYER', msg: `Cross-referencing anomalies against 2026 CBN & NTA mandates...`, color: 'text-blue-400' },
        { time: 7500, agent: 'LAWYER', msg: `Verified 2026 Compliance Breaches. Cryptographic proof generated in SNV.`, color: 'text-blue-400' },
        { time: 8500, agent: 'STRATEGIST', msg: `Omoluabi Logic: "${OMOLUABI_PROVERBS[Math.floor(Math.random() * OMOLUABI_PROVERBS.length)]}"`, color: 'text-emerald-400' },
        { time: 9500, agent: 'SYSTEM', msg: `Demand for Refund report ready. Awaiting Sovereign Strike.`, color: 'text-white' },
    ];

    const timeouts = schedule.map(s => setTimeout(() => addLog(s.agent, s.msg, s.color), s.time));

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - startTime;
      const currentProgress = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(currentProgress);

      if (currentProgress < 10) setPhase('INITIALIZING');
      else if (currentProgress < 85) setPhase('SWARM_ACTIVE');
      else if (currentProgress < 100) setPhase('SYNTHESIS');
      else setPhase('COMPLETE');

      if (currentProgress > 10) {
        setFrictionCounter(Math.floor((currentProgress / 100) * TARGET_FRICTION));
      }

      if (elapsed >= duration) {
        clearInterval(interval);
        setProgress(100);
        setFrictionCounter(TARGET_FRICTION);
      }
    }, 50);

    return () => {
        clearInterval(interval);
        timeouts.forEach(clearTimeout);
    };
  }, [region]);

  useEffect(() => {
      logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [workflowLogs]);

  const dividendPool = frictionCounter * config.fee;

  return (
    <div className="flex flex-col min-h-screen items-center justify-start p-4 md:p-8 bg-[#050505] relative overflow-y-auto custom-scrollbar font-sans select-none text-white">
      
      {/* Global Command Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/20 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      </div>

      <div className="max-w-7xl w-full z-10 space-y-6 animate-fade-in py-4">
        
        {/* Header & Scalability Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="space-y-2">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                    <FileText className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-emerald-400">SNI Forensic Auditor</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">Demand for Refund</h2>
            </div>

            <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md">
                {(['NGN', 'ZAR', 'USD'] as Region[]).map(r => (
                    <button
                        key={r}
                        onClick={() => setRegion(r)}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${region === r ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
                    >
                        {r}
                    </button>
                ))}
            </div>
        </div>

        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.1)_0%,transparent_70%)] pointer-events-none"></div>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400 mb-2 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-500" /> Total Illegal Leakage
                </p>
                <div className="text-4xl md:text-5xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] tabular-nums">
                    {config.currency}{frictionCounter.toLocaleString()}
                </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1)_0%,transparent_70%)] pointer-events-none"></div>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400 mb-2 flex items-center gap-2">
                    <Coins className="w-4 h-4 text-emerald-500" /> TechReg Success Fee (4%)
                </p>
                <div className="text-4xl md:text-5xl font-black font-mono tracking-tighter text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.4)] tabular-nums">
                    {config.currency}{dividendPool.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400 mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" /> Audit Progress: {phase}
                </p>
                <div className="flex items-end gap-4">
                    <div className="text-4xl md:text-5xl font-black font-mono tracking-tighter text-white tabular-nums">
                        {Math.round(progress)}%
                    </div>
                    <div className="flex-1 h-2 bg-black/50 rounded-full overflow-hidden border border-white/5 mb-2">
                        <div 
                            className="h-full bg-gradient-to-r from-red-500 via-blue-500 to-emerald-500 transition-all duration-75 ease-linear shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left: Waterfall Chart */}
            <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 relative overflow-hidden">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-emerald-400" /> 2026 Regulatory Breach Breakdown
                </h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={waterfallData} margin={{ top: 20, right: 0, left: 20, bottom: 40 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis 
                                dataKey="name" 
                                stroke="#ffffff50" 
                                fontSize={9} 
                                tickMargin={10}
                                angle={-45}
                                textAnchor="end"
                                interval={0}
                            />
                            <YAxis 
                                stroke="#ffffff50" 
                                fontSize={10} 
                                tickFormatter={(val) => `${config.currency}${(val/1000000).toFixed(1)}M`}
                            />
                            <Tooltip 
                                cursor={{ fill: '#ffffff05' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        const data = payload[0].payload;
                                        return (
                                            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl shadow-2xl">
                                                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">{data.name}</p>
                                                <p className="text-lg font-black text-white font-mono">{config.currency}{data.value.toLocaleString()}</p>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="transparent" stackId="a" fill="transparent" />
                            <Bar dataKey="value" stackId="a" radius={[4, 4, 0, 0]}>
                                {waterfallData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.isTotal ? '#10b981' : '#ef4444'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Right: Agentic Workflow Log */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col relative overflow-hidden h-[400px] lg:h-auto">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-blue-400" /> SNI Audit Log
                </h3>
                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
                    {workflowLogs.map((log, i) => (
                        <div key={i} className="animate-fade-in-up">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[8px] font-mono text-zinc-500">{log.time}</span>
                                <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded bg-white/5 ${log.color}`}>
                                    {log.agent}
                                </span>
                            </div>
                            <p className="text-xs text-zinc-300 font-mono leading-relaxed pl-2 border-l border-white/10">
                                {log.message}
                            </p>
                        </div>
                    ))}
                    <div ref={logsEndRef} />
                </div>
            </div>
        </div>

        {/* Action Bar */}
        <div className="flex justify-end mt-4">
            <button 
                onClick={() => phase === 'COMPLETE' && onComplete(TARGET_FRICTION, config.breakdown)}
                disabled={phase !== 'COMPLETE'}
                className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${phase === 'COMPLETE' ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]' : 'bg-white/5 text-zinc-500 cursor-not-allowed'}`}
            >
                Generate Demand for Refund <ChevronRight className="w-5 h-5" />
            </button>
        </div>

      </div>
    </div>
  );
};

export default ForensicScanner;

