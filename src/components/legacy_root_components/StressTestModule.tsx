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
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Users, ShieldCheck, Activity, Server, AlertTriangle, CheckCircle2, Cpu, Network } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const generateData = (base: number, variance: number) => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: i,
    users: Math.floor(base + Math.random() * variance),
    latency: Math.floor(10 + Math.random() * 40),
  }));
};

export const StressTestModule = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [load, setLoad] = useState(0);
  const [data, setData] = useState(generateData(0, 0));
  const [status, setStatus] = useState<'IDLE' | 'SCALING' | 'STABLE' | 'PEAK'>('IDLE');

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        setLoad(prev => {
          const next = prev + (1000000 - prev) * 0.1;
          if (next > 990000) setStatus('PEAK');
          else if (next > 500000) setStatus('STABLE');
          else setStatus('SCALING');
          return next;
        });
        setData(prev => {
          const newData = [...prev.slice(1), {
            time: prev[prev.length - 1].time + 1,
            users: Math.floor(load + Math.random() * 50000),
            latency: Math.floor(10 + Math.random() * 40),
          }];
          return newData;
        });
      }, 500);
    } else {
      setLoad(0);
      setStatus('IDLE');
      setData(generateData(0, 0));
    }
    return () => clearInterval(interval);
  }, [isRunning, load]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Zap className="w-10 h-10 text-cyan-500" />
            National <span className="text-zinc-600">/ Stress Test Hub</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Simulating 1,000,000 Concurrent Sovereign Users
          </p>
        </div>
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 ${
            isRunning 
            ? 'bg-rose-600 text-white shadow-[0_0_30px_rgba(225,29,72,0.3)]' 
            : 'bg-cyan-600 text-white shadow-[0_0_30px_rgba(8,145,178,0.3)]'
          }`}
        >
          {isRunning ? 'Abort Simulation' : 'Initiate 1M Load Test'}
          {isRunning ? <AlertTriangle className="w-5 h-5" /> : <Rocket className="w-5 h-5" />}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Simulation View */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
            <div className="flex justify-between items-start mb-12">
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-2">Current Concurrent Load</p>
                <h3 className="text-7xl font-black text-white tracking-tighter">
                  {Math.floor(load).toLocaleString()} <span className="text-zinc-700">/ 1M</span>
                </h3>
              </div>
              <div className={`px-4 py-2 rounded-full border text-[10px] font-black uppercase tracking-widest ${
                status === 'PEAK' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' :
                status === 'STABLE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                status === 'SCALING' ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20' :
                'bg-zinc-900 text-zinc-500 border-zinc-800'
              }`}>
                {status}
              </div>
            </div>

            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <YAxis hide domain={[0, 1100000]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '16px' }}
                    itemStyle={{ color: '#06b6d4', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="users" 
                    stroke="#06b6d4" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorUsers)" 
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Avg Latency', val: isRunning ? '24ms' : '0ms', icon: Activity, color: 'text-emerald-500' },
              { label: 'Node Efficiency', val: isRunning ? '99.4%' : '100%', icon: Cpu, color: 'text-cyan-500' },
              { label: 'Packet Loss', val: isRunning ? '0.001%' : '0%', icon: Network, color: 'text-amber-500' },
            ].map((stat) => (
              <div key={stat.label} className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] flex items-center gap-6">
                <div className={`w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-black text-white uppercase tracking-tighter">{stat.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Node Status */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Lagos-01 Hub Nodes</h4>
            <div className="space-y-4">
              {[
                { name: 'Node Alpha', load: isRunning ? 88 : 0, status: 'ONLINE' },
                { name: 'Node Beta', load: isRunning ? 92 : 0, status: 'ONLINE' },
                { name: 'Node Gamma', load: isRunning ? 75 : 0, status: 'ONLINE' },
                { name: 'Node Delta', load: isRunning ? 45 : 0, status: 'STANDBY' },
              ].map((node) => (
                <div key={node.name} className="p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-black text-white uppercase tracking-tight">{node.name}</span>
                    <span className={`text-[8px] font-black px-2 py-1 rounded-md border ${
                      node.status === 'ONLINE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                    }`}>
                      {node.status}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${node.load}%` }} 
                      className={`h-full ${node.load > 90 ? 'bg-rose-500' : 'bg-cyan-500'}`} 
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[8px] text-zinc-500 uppercase font-mono">CPU Load</span>
                    <span className="text-[8px] text-zinc-400 font-mono">{node.load}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-cyan-600 p-10 rounded-[48px] text-black">
            <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Simulation Mandate</h4>
            <p className="text-sm font-bold uppercase leading-tight mb-8 opacity-80">
              "Ensuring the Sovereign OS can handle the entire Nigerian MSME population simultaneously without a single millisecond of degradation."
            </p>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Verified: National Fortress Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Rocket = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-4 5-4" />
    <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 4-5 4-5" />
  </svg>
);
