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
import { runForensicAudit } from '@/lib/asi/forensics';
import { Play, ShieldAlert, Cpu, Lock } from 'lucide-react';

/**
 * @page SovereignDemo
 * @description Real-time simulation of SNI/SNV Handshake.
 */
export default function SovereignDemo() {
  const [stage, setStage] = useState<'IDLE' | 'SCANNING' | 'DETECTED' | 'SEALING' | 'COMPLETE'>('IDLE');
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

  const startSimulation = async () => {
    setStage('SCANNING');
    addLog("SNI INITIALIZED: Ingesting Bank Shard...");
    
    try {
      // Step 1: SNI Reasoning (Real or Simulated)
      const result = await runForensicAudit('DEMO_STATEMENT_001');
      
      setStage('DETECTED');
      addLog(`SNI ALERT: ${result.message}`);
      addLog(`ANALYSIS: Recovery Estimate: ₦${result.recoveryEstimate.toLocaleString()}`);
      addLog(`REPORT_ID: ${result.reportId}`);
      addLog("RESULT: Leakage identified (VAT Rounding Error).");

      // Step 2: Trigger SNV Handshake
      setTimeout(() => {
        setStage('SEALING');
        addLog("SNV HANDSHAKE: Requesting ML-DSA-65 Signature...");
        addLog("ENCLAVE: Validating SNI-NG-01 Node Residency...");
      }, 2000);

      // Step 3: Completion
      setTimeout(() => {
        setStage('COMPLETE');
        addLog("SOVEREIGN SUCCESS: Recovery Payload Signed & Sealed.");
        addLog(`INTEGRITY: 100% | REPORT: ${result.reportId}`);
      }, 4500);
    } catch (error: any) {
      addLog(`SNI_ERROR: ${error.message}`);
      setStage('IDLE');
    }
  };

  return (
    <div className="h-full bg-black text-white p-6 md:p-12 font-mono rounded-3xl">
      <div className="max-w-3xl mx-auto border border-slate-800 rounded-3xl overflow-hidden bg-slate-900/20">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/40">
          <h1 className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase">SNI_DEMO_v3.1</h1>
          <div className="flex gap-2">
            <div className={`w-2 h-2 rounded-full ${stage === 'COMPLETE' ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'}`} />
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* THE VISUAL STAGES */}
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className={`p-4 rounded-xl border ${stage === 'SCANNING' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-800 opacity-40'}`}>
              <Cpu className="mx-auto mb-2" size={20} />
              <p className="text-[10px]">SCAN</p>
            </div>
            <div className={`p-4 rounded-xl border ${stage === 'DETECTED' ? 'border-red-500 bg-red-500/10' : 'border-slate-800 opacity-40'}`}>
              <ShieldAlert className="mx-auto mb-2" size={20} />
              <p className="text-[10px]">DETECT</p>
            </div>
            <div className={`p-4 rounded-xl border ${stage === 'SEALING' ? 'border-yellow-500 bg-yellow-500/10' : 'border-slate-800 opacity-40'}`}>
              <Lock className="mx-auto mb-2" size={20} />
              <p className="text-[10px]">SEAL</p>
            </div>
            <div className={`p-4 rounded-xl border ${stage === 'COMPLETE' ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-800 opacity-40'}`}>
              <ShieldAlert className="mx-auto mb-2 text-emerald-500" size={20} />
              <p className="text-[10px]">SOVEREIGN</p>
            </div>
          </div>

          {/* THE LOG CONSOLE */}
          <div className="h-48 bg-black/60 rounded-xl p-4 overflow-y-auto border border-slate-800 text-[11px] leading-relaxed custom-scrollbar">
            {log.length === 0 && <p className="text-slate-600 italic">SYSTEM_IDLE: Awaiting Launch Command...</p>}
            {log.map((l, i) => (
              <p key={i} className={l.includes('ALERT') ? 'text-red-400' : l.includes('SUCCESS') ? 'text-emerald-400' : 'text-slate-300'}>
                {l}
              </p>
            ))}
          </div>

          <button
            onClick={startSimulation}
            disabled={stage !== 'IDLE' && stage !== 'COMPLETE'}
            className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <Play size={18} fill="currentColor" />
            INITIATE FORENSIC SWEEP
          </button>
        </div>
      </div>
    </div>
  );
}
