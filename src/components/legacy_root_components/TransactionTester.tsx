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
import { Shield, AlertTriangle, CheckCircle, Lock, Server } from 'lucide-react';

export const TransactionTester = () => {
  const [formData, setFormData] = useState({
    transaction_id: `TXN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
    timestamp: new Date().toISOString(),
    actor_id: 'ACTOR-001',
    data_packet: { amount: 500000, currency: 'NGN' },
    origin: 'NG_SOIL',
    destination: 'NG_SOIL',
    type: 'PROCUREMENT_BID',
    project_id: 'SIL-DPI-001'
  });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/transaction/commit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      setResult({ status: response.status, data });
    } catch (error: any) {
      setResult({ status: 500, data: { error: error.message } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Server className="w-8 h-8 text-emerald-500" />
            Sovereign Rule Tester
          </h2>
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em] mt-1">
            NDPA 2026 | P-COMS | Chronos Anchoring
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 border border-zinc-800 space-y-6">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <Lock className="w-4 h-4" /> Transaction Payload
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Origin</label>
                <select 
                  value={formData.origin}
                  onChange={(e) => setFormData({...formData, origin: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none"
                >
                  <option value="NG_SOIL">NG_SOIL (Nigeria)</option>
                  <option value="FOREIGN_SOIL">FOREIGN_SOIL (External)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Destination</label>
                <select 
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none"
                >
                  <option value="NG_SOIL">NG_SOIL (Nigeria)</option>
                  <option value="FOREIGN_SOIL">FOREIGN_SOIL (External)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none"
                >
                  <option value="PROCUREMENT_BID">PROCUREMENT_BID</option>
                  <option value="STANDARD_TRANSFER">STANDARD_TRANSFER</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Project ID</label>
                <input 
                  type="text"
                  value={formData.project_id}
                  onChange={(e) => setFormData({...formData, project_id: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none"
                />
                <p className="text-[9px] text-zinc-600">Active: PROJ-2026-A, SIL-DPI-001</p>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Commit Transaction'}
            </button>
          </form>
        </div>

        <div className="glass-card p-6 border border-zinc-800 space-y-6">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <Shield className="w-4 h-4" /> Execution Result
          </h3>
          
          {result ? (
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                result.status === 200 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}>
                {result.status === 200 ? <CheckCircle className="w-5 h-5 shrink-0" /> : <AlertTriangle className="w-5 h-5 shrink-0" />}
                <div>
                  <h4 className="font-bold text-sm mb-1">
                    {result.status === 200 ? 'Transaction Verified & Anchored' : 'Transaction Blocked'}
                  </h4>
                  <p className="text-xs opacity-80">{result.data.message || result.data.error}</p>
                </div>
              </div>

              <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 overflow-x-auto">
                <pre className="text-[10px] font-mono text-zinc-400">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-800 rounded-xl p-6 text-center">
              <Server className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-xs uppercase tracking-widest">Awaiting Transaction</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
