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
import { Coins, TrendingUp, ArrowUpRight, ArrowDownLeft, ShieldCheck, Zap, Landmark, CreditCard, Wallet, Receipt, History, Activity, Plus, Trash2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useSovereignData } from '../../hooks/useSovereignData';

interface Settlement {
  id: string;
  type: 'SETTLEMENT' | 'TECHREG_FEE' | 'COMMISSION';
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  date: string;
  partner: string;
  createdAt?: any;
}

const COMMISSION_DATA = [
  { month: 'Jan', amount: 1200000 },
  { month: 'Feb', amount: 2100000 },
  { month: 'Mar', amount: 1800000 },
  { month: 'Apr', amount: 2800000 },
  { month: 'May', amount: 3500000 },
  { month: 'Jun', amount: 4200000 },
];

export const CommissionGateway = () => {
  const { data: settlements, addData: addSettlement, removeData: removeSettlement, loading: settleLoading } = useSovereignData<Settlement>('settlements');
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'HISTORY' | 'SETTLE'>('OVERVIEW');
  const [newSettle, setNewSettle] = useState({ amount: 0, rail: 'Flutterwave (NGN)', partner: 'Self' });

  const totalBalance = settlements
    .filter(s => s.status === 'COMPLETED')
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Coins className="w-10 h-10 text-amber-500" />
            Sovereign <span className="text-zinc-600">/ Commission Gateway</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            Real-Time Settlement & TechReg Fee Orchestration
          </p>
        </div>
        <div className="flex gap-2">
          {['OVERVIEW', 'HISTORY', 'SETTLE'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab 
                ? 'bg-amber-600 text-white shadow-[0_0_20px_rgba(245,158,11,0.3)]' 
                : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-8">
          {activeTab === 'OVERVIEW' && (
            <>
              {/* Balance Card */}
              <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5">
                  <Landmark className="w-48 h-48 text-white" />
                </div>
                <div className="relative z-10">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest mb-2">Total Settled Balance (NGN)</p>
                  <h3 className="text-6xl font-black text-white tracking-tighter mb-8">₦{totalBalance.toLocaleString()}</h3>
                  <div className="flex gap-4">
                    <button className="bg-white text-black px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-zinc-200 transition-all flex items-center gap-2">
                      Withdraw Funds <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button className="bg-zinc-900 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] border border-zinc-800 hover:bg-zinc-800 transition-all flex items-center gap-2">
                      View Ledger <Receipt className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Commission Growth (6M)</h4>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={COMMISSION_DATA}>
                      <defs>
                        <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis 
                        dataKey="month" 
                        stroke="#71717a" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{ fill: '#71717a' }}
                      />
                      <YAxis 
                        stroke="#71717a" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(val) => `₦${val/1000000}M`}
                        tick={{ fill: '#71717a' }}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '16px' }}
                        itemStyle={{ color: '#f59e0b', fontSize: '12px', fontWeight: 'bold' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="#f59e0b" 
                        strokeWidth={4}
                        fillOpacity={1} 
                        fill="url(#colorAmt)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {activeTab === 'HISTORY' && (
            <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Transaction History</h4>
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {settleLoading ? (
                  <div className="flex items-center justify-center py-20">
                    <Activity className="w-8 h-8 text-amber-500 animate-spin" />
                  </div>
                ) : settlements.length === 0 ? (
                  <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
                    <Coins className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                    <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">No settlements recorded in this vault.</p>
                  </div>
                ) : (
                  settlements.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800 hover:border-zinc-700 transition-all group">
                      <div className="flex items-center gap-6">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tx.amount > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                          {tx.amount > 0 ? <ArrowDownLeft className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
                        </div>
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">{tx.date} • {tx.partner}</p>
                          <p className="text-lg font-black text-white uppercase tracking-tight">{tx.type.replace('_', ' ')}</p>
                          <p className="text-[10px] text-zinc-600 font-mono">{tx.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className={`text-xl font-black font-mono ${tx.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>
                            {tx.amount > 0 ? '+' : ''}₦{Math.abs(tx.amount).toLocaleString()}
                          </p>
                          <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                            tx.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                          }`}>
                            {tx.status}
                          </span>
                        </div>
                        <button 
                          onClick={() => removeSettlement(tx.id)}
                          className="w-10 h-10 rounded-xl bg-zinc-800 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'SETTLE' && (
            <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Manual Settlement Request</h4>
              <div className="space-y-8">
                <div className="p-8 bg-amber-900/10 border border-amber-500/30 rounded-[32px]">
                  <p className="text-amber-500 text-sm font-bold uppercase tracking-tight mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> Instant Settlement Active
                  </p>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Settlements are typically automated via the Sovereign Logic Layer. Manual requests are processed within 120 seconds via the Pi Network or Flutterwave rails.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-2 block tracking-widest">Amount to Settle (NGN)</label>
                    <input 
                      type="number" 
                      value={newSettle.amount}
                      onChange={(e) => setNewSettle({...newSettle, amount: Number(e.target.value)})}
                      placeholder="e.g. 500000"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-2 block tracking-widest">Settlement Rail</label>
                    <select 
                      value={newSettle.rail}
                      onChange={(e) => setNewSettle({...newSettle, rail: e.target.value})}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 appearance-none"
                    >
                      <option>Flutterwave (NGN)</option>
                      <option>Pi Network (PI)</option>
                      <option>CBN Open Banking (eNaira)</option>
                    </select>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    addSettlement({
                      type: 'SETTLEMENT',
                      amount: newSettle.amount,
                      status: 'COMPLETED',
                      date: new Date().toISOString().split('T')[0],
                      partner: newSettle.rail.split(' ')[0]
                    });
                    setNewSettle({ amount: 0, rail: 'Flutterwave (NGN)', partner: 'Self' });
                  }}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(245,158,11,0.2)]"
                >
                  Initiate Settlement <Wallet className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Stats */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Partner Metrics</h4>
            <div className="space-y-6">
              {[
                { label: 'Flutterwave Volume', val: '₦12.4M', status: 'ACTIVE' },
                { label: 'Pi Network Nodes', val: '1,240', status: 'SYNCED' },
                { label: 'TechReg Fees (MTD)', val: '₦1.2M', status: 'COLLECTED' },
              ].map((m) => (
                <div key={m.label} className="flex justify-between items-center p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                  <div>
                    <p className="text-[8px] text-zinc-500 uppercase font-mono">{m.label}</p>
                    <p className="text-lg font-black text-white">{m.val}</p>
                  </div>
                  <span className="text-[8px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">{m.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px]">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Compliance Lock</h4>
            <div className="flex items-center gap-4 p-5 bg-emerald-900/10 border border-emerald-500/30 rounded-3xl">
              <ShieldCheck className="w-8 h-8 text-emerald-500" />
              <div>
                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Audit Ready</p>
                <p className="text-xs text-zinc-400">All settlements are anchored to the NDPA 2026 Sovereign Vault.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
