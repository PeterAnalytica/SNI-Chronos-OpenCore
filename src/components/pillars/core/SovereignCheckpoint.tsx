/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase/client';
import { Shield, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';

export default function SovereignCheckpoint() {
  const [pending, setPending] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPending = async () => {
    setIsLoading(true);
    try {
      let { data, error } = await supabase
        .from('sovereign_governance_logs')
        .select('*')
        .eq('founder_approval_required', true)
        .eq('approved_by_founder', false);
      
      if (error) throw error;
      setPending(data || []);
    } catch (error) {
      console.error("Error fetching pending actions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const approveAction = async (id: string) => {
    try {
      const { error } = await supabase
        .from('sovereign_governance_logs')
        .update({ approved_by_founder: true })
        .eq('id', id);
      
      if (error) throw error;
      
      // Refresh list
      setPending(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error("Error approving action:", error);
    }
  };

  return (
    <div className="p-6 bg-slate-900/50 text-white rounded-3xl border border-blue-500/30 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-600/20 rounded-xl">
            <Shield className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-black italic uppercase tracking-tighter">Sovereign Checkpoint</h2>
            <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em]">MAS 2026 Compliance Node</p>
          </div>
        </div>
        <button 
          onClick={fetchPending}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <RefreshCw className={`w-4 h-4 text-slate-500 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Querying Governance Ledger...</p>
        </div>
      ) : pending.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-500 space-y-3">
          <CheckCircle className="w-12 h-12 opacity-20" />
          <p className="text-xs uppercase tracking-[0.2em] font-bold">All clear. No high-risk actions pending.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((log: any) => (
            <div 
              key={log.id} 
              className="p-5 border border-slate-800 bg-black/40 rounded-2xl hover:border-red-500/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-900/20 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">High Risk Transaction</p>
                    <p className="text-sm font-black text-white mt-0.5">TX ID: {log.tx_id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-red-400 uppercase px-2 py-0.5 rounded border border-red-500/30 bg-red-500/10">
                    {log.risk_level}
                  </span>
                </div>
              </div>
              
              <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800/50 mb-4">
                <p className="text-[10px] text-slate-500 uppercase font-mono mb-1">Reasoning Hash</p>
                <p className="text-xs text-slate-300 italic leading-relaxed">{log.reasoning_hash}</p>
              </div>

              <button 
                onClick={() => approveAction(log.id)} 
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
              >
                <CheckCircle className="w-4 h-4" />
                Authorize Execution
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
