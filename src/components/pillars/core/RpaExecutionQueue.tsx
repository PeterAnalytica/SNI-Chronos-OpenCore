/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

// FILE_PATH: src/components/pillars/core/RpaExecutionQueue.tsx
// PURPOSE: Governor UI for Human-in-the-Loop review of automated RPA workflows.
// LAST_AUDIT_STAMP: SIL LTD // RC: 9394642 // SOVEREIGN_VAULT_ENTRY

import React, { useState } from 'react';
import { Bot, CheckCircle2, XCircle, Clock, SearchCode, Send } from 'lucide-react';

interface RpaTask {
  id: string;
  taskName: string;
  target: string;
  priority: 'CRITICAL' | 'HIGH' | 'NORMAL';
  payloadSummary: string;
  status: 'PENDING' | 'EXECUTING' | 'COMPLETED' | 'FAILED';
  chronosHash: string;
  botPhase?: 'INTEGRITY_CHECK' | 'DEDUPLICATION' | 'SEAMLESS_CONTINUE';
}

export const RpaExecutionQueue: React.FC = () => {
  const [tasks, setTasks] = useState<RpaTask[]>([
    {
      id: 'rpa-092-2026',
      taskName: 'Bank Overcharge Reclamation Letter Generation & Dispatch',
      target: 'Access Bank Portal / Email Gateway',
      priority: 'HIGH',
      payloadSummary: '₦1.2M identified in undocumented COT charges. Letter prepared for SWDC Account #009384812.',
      status: 'PENDING',
      chronosHash: '0x992B | NG | NDPA-2023 | S-RPA'
    },
    {
      id: 'rpa-093-2026',
      taskName: 'NTA 2026 ETR 15% Compliance Filing',
      target: 'FIRS TaxPro Max Portal',
      priority: 'CRITICAL',
      payloadSummary: 'Lafarge corporate audit completed. Uploading adjusted fiscal trial balance for Q1.',
      status: 'PENDING',
      chronosHash: '0xAF31 | NG | NTA-2026 | S-RPA'
    }
  ]);

  const handleApprove = (id: string) => {
    // 1. Initial State: Integrity Check
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'EXECUTING', botPhase: 'INTEGRITY_CHECK' } : t));
    
    // 2. State Transition: Deduplication
    setTimeout(() => {
      setTasks(current => current.map(t => t.id === id ? { ...t, botPhase: 'DEDUPLICATION' } : t));
    }, 1500);

    // 3. State Transition: Seamless Continue (Restoring velocity)
    setTimeout(() => {
      setTasks(current => current.map(t => t.id === id ? { ...t, botPhase: 'SEAMLESS_CONTINUE' } : t));
    }, 3000);

    // 4. Final State: Completed & Vaulted
    setTimeout(() => {
      setTasks(current => current.map(t => t.id === id ? { ...t, status: 'COMPLETED', botPhase: undefined } : t));
    }, 4500);
  };

  return (
    <div className="glass-card p-6 border border-zinc-800">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Bot className="w-5 h-5 text-cyan-400" />
          SNI-RPA Execution Queue
        </h3>
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-2 py-1 rounded">
          HITL Governance Required
        </span>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-xl relative overflow-hidden group">
            {/* Status indicator bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${
              task.status === 'PENDING' ? 'bg-amber-500' :
              task.status === 'EXECUTING' ? 'bg-cyan-500 animate-pulse' :
              task.status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-red-500'
            }`}></div>

            <div className="flex justify-between items-start mb-3 pl-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-xs font-black text-white uppercase">{task.taskName}</h4>
                  <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                    task.priority === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : 
                    task.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-400' : 
                    'bg-zinc-800 text-zinc-400'
                  }`}>
                    {task.priority}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                  <SearchCode className="w-3 h-3" /> Target: {task.target}
                </p>
              </div>
              
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 font-mono tracking-widest block">Hash</span>
                <span className="text-[8px] text-cyan-400 font-mono">{task.chronosHash}</span>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4 pl-2">
              {task.payloadSummary}
            </p>

            <div className="flex items-center justify-between border-t border-zinc-800 pt-3 mt-2 pl-2">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase">
                {task.status === 'PENDING' && <><Clock className="w-3 h-3 text-amber-500" /> <span className="text-amber-500">Awaiting Authorization</span></>}
                {task.status === 'EXECUTING' && (
                  <>
                    <Bot className="w-3 h-3 text-cyan-500 animate-bounce" /> 
                    <span className="text-cyan-500">
                      Phase: {task.botPhase === 'INTEGRITY_CHECK' ? 'Integrity Check...' : 
                             task.botPhase === 'DEDUPLICATION' ? 'Deduplicating Portal Logs...' : 
                             'Seamless Continue (Tx #843)...'}
                    </span>
                  </>
                )}
                {task.status === 'COMPLETED' && <><CheckCircle2 className="w-3 h-3 text-emerald-500" /> <span className="text-emerald-500">Executed & Vaulted</span></>}
              </div>
              
              {task.status === 'PENDING' && (
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded transition-colors flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Reject
                  </button>
                  <button 
                    onClick={() => handleApprove(task.id)}
                    className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] font-black uppercase tracking-widest rounded transition-colors shadow-[0_0_15px_rgba(34,211,238,0.2)] flex items-center gap-1"
                  >
                    <Send className="w-3 h-3" /> Approve Action
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {tasks.length === 0 && (
          <div className="text-center py-8">
            <Bot className="w-8 h-8 text-zinc-700 mx-auto mb-2" />
            <p className="text-xs text-zinc-500 font-mono uppercase">RPA Queue Empty</p>
          </div>
        )}
      </div>
    </div>
  );
};
