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
import { ShieldCheck, Database, FileText, ArrowRight, Lock, ShieldAlert, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export const SystemTransparency = () => {
  const [auditLog, setAuditLog] = useState<{ id: string; hash: string; type: string; timestamp: Date }[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [chronosOutput, setChronosOutput] = useState<string | null>(null);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [canaryStatus, setCanaryStatus] = useState<'ALIVE' | 'DEAD'>('ALIVE');

  const runTruthLedgerSync = () => {
    setActiveScenario("TRUTH_LEDGER");
    const digitalValue = 1500000000;
    const physicalValue = 1500075000; // 0.005% delta
    const delta = Math.abs(digitalValue - physicalValue);
    const deltaPercentage = (delta / physicalValue) * 100;
    
    setChronosOutput(JSON.stringify({
      "audit": "TRUTH LEDGER SYNC",
      "timestamp": new Date().toISOString(),
      "digital_assets_ngn": digitalValue,
      "physical_assets_ngn": physicalValue,
      "discrepancy_delta_ngn": delta,
      "discrepancy_percentage": `${deltaPercentage.toFixed(4)}%`,
      "status": deltaPercentage <= 0.005 ? "VERIFIED_SYNCED" : "DISCREPANCY_DETECTED",
      "threshold": "<= 0.005%"
    }, null, 2));
  };

  const triggerCanary = () => {
    setChronosOutput(JSON.stringify({
      "alert": "TRANSPARENCY CANARY TRIGGERED",
      "timestamp": new Date().toISOString(),
      "event": "Federal Data Request Logged",
      "action": "Global Board Alerted. Jurisdictional Breach Protocol Initiated.",
      "status": "IMMUTABLE_LOG_CREATED"
    }, null, 2));
  };

  const simulateTransaction = (type: string) => {
    setIsSimulating(true);
    setTimeout(() => {
      const newHash = "0x" + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setAuditLog(prev => [{ id: Math.random().toString(36).substr(2, 9), hash: newHash, type, timestamp: new Date() }, ...prev]);
      setIsSimulating(false);
    }, 1500);
  };

  const runChronosAudit = () => {
    setActiveScenario("MSME_TRADE");
    const output = {
      "transaction_id": "TX-2026-AF-01-SOLAR",
      "timestamp": new Date().toISOString(),
      "amount_naira": 1500000,
      "levy_4_percent": 60000,
      "compliance_flags": [
        "MISSING_TAX_ID",
        "DIGITAL_TIMESTAMP_VERIFIED"
      ],
      "status": "FLAGGED_FOR_REVIEW",
      "asv_hash": "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069"
    };
    setChronosOutput(JSON.stringify(output, null, 2));
  };

  const runEPCLeakAudit = () => {
    setActiveScenario("EPC_LEAK");
    const report = {
      "report_id": "ASI-AUDIT-2026-EPC-099",
      "entity": "Niger-Global EPC Ltd",
      "project": "Power Infrastructure Phase II",
      "audit_timestamp": new Date().toISOString(),
      "findings": {
        "declaration": "40% Offshore Exemption Claimed",
        "reality": "Customs Data Mismatch - Assets detected in local territory (Lagos/Ogun)",
        "violation": "Section 42 of 2026 Tax Reform Act (Onshore/Offshore Split Misclassification)"
      },
      "fiscal_impact": {
        "disputed_revenue": "₦12,400,000,000",
        "levy_shortfall_4_percent": "₦496,000,000",
        "penalty_accrued": "₦24,800,000"
      },
      "execution": {
        "status": "HASH_LOCKED_CORRECTION_ISSUED",
        "asv_proof": "0x9a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f"
      }
    };
    setChronosOutput(JSON.stringify(report, null, 2));
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          Probity, Accountability & Transparency
        </h3>
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded text-[9px] font-black text-emerald-400 uppercase tracking-widest">
            Leakage Prevention: ACTIVE
          </div>
          <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-[9px] font-black text-cyan-400 uppercase tracking-widest">
            Audit Trail: IMMUTABLE
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Live Schematic View */}
        <div className="glass-card p-8 border border-zinc-800 flex flex-col items-center justify-center relative overflow-hidden">
          <h4 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-8 self-start w-full border-b border-zinc-800 pb-4">
            Live Schematic Flow
          </h4>
          
          <div className="flex flex-col items-center space-y-6 w-full max-w-md">
            {/* User */}
            <div className="w-full p-4 bg-zinc-900 border border-zinc-700 rounded-xl flex items-center justify-between">
              <span className="text-xs font-black text-white uppercase tracking-widest">User / Client</span>
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                <FileText className="w-4 h-4 text-zinc-400" />
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-emerald-500 rotate-90" />

            {/* ASI (ERP) */}
            <div className="w-full p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-center justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />
              <span className="text-xs font-black text-emerald-400 uppercase tracking-widest relative z-10">ASI (ERP Logic)</span>
              <div className="w-8 h-8 rounded-full bg-emerald-900/50 flex items-center justify-center relative z-10">
                <Database className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-cyan-500 rotate-90" />

            {/* Chronos (Auditor) */}
            <div className="w-full p-4 bg-cyan-950/30 border border-cyan-500/30 rounded-xl flex items-center justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-cyan-500/5 animate-pulse" />
              <span className="text-xs font-black text-cyan-400 uppercase tracking-widest relative z-10">Chronos (Auditor)</span>
              <div className="w-8 h-8 rounded-full bg-cyan-900/50 flex items-center justify-center relative z-10">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-purple-500 rotate-90" />

            {/* ASV (Vault) */}
            <div className="w-full p-4 bg-purple-950/30 border border-purple-500/30 rounded-xl flex items-center justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-purple-500/5 animate-pulse" />
              <span className="text-xs font-black text-purple-400 uppercase tracking-widest relative z-10">ASV (Sovereign Vault)</span>
              <div className="w-8 h-8 rounded-full bg-purple-900/50 flex items-center justify-center relative z-10">
                <Lock className="w-4 h-4 text-purple-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Metadata Transparency & Audit Log */}
        <div className="glass-card p-8 border border-zinc-800 flex flex-col h-full">
          <h4 className="text-sm font-black text-cyan-400 uppercase tracking-widest mb-6 border-b border-zinc-800 pb-4">
            Metadata Transparency
          </h4>
          
          <div className="flex gap-4 mb-6">
            <button 
              onClick={() => simulateTransaction('TRADE_SETTLEMENT')}
              disabled={isSimulating}
              className="flex-1 py-3 bg-zinc-900 border border-zinc-700 hover:border-emerald-500/50 text-xs font-black text-white uppercase tracking-widest rounded-xl transition-colors disabled:opacity-50"
            >
              Submit Trade
            </button>
            <button 
              onClick={() => simulateTransaction('HEALTH_RECORD')}
              disabled={isSimulating}
              className="flex-1 py-3 bg-zinc-900 border border-zinc-700 hover:border-cyan-500/50 text-xs font-black text-white uppercase tracking-widest rounded-xl transition-colors disabled:opacity-50"
            >
              Submit Health Record
            </button>
          </div>

          <div className="flex-1 bg-black/50 border border-zinc-800 rounded-xl p-4 overflow-y-auto font-mono text-[10px] space-y-3 custom-scrollbar min-h-[200px] mb-6">
            {auditLog.length === 0 ? (
              <div className="h-full flex items-center justify-center text-zinc-600 uppercase tracking-widest">
                Waiting for transactions...
              </div>
            ) : (
              auditLog.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={log.id} 
                  className="p-3 bg-zinc-900/80 border border-zinc-800 rounded flex flex-col gap-2"
                >
                  <div className="flex justify-between items-center text-zinc-400">
                    <span className="text-emerald-400 font-bold">{log.type}</span>
                    <span>{log.timestamp.toLocaleTimeString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-500 break-all">
                    <Lock className="w-3 h-3 flex-shrink-0" />
                    <span>{log.hash}</span>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Chronos Audit Demo */}
          <div className="border-t border-zinc-800 pt-6">
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-500" />
              Chronos Audit Terminal
            </h4>
            <div className="bg-black border border-zinc-800 rounded-xl p-4 font-mono text-[10px] text-zinc-400">
              {!chronosOutput ? (
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-zinc-500">// MSME Trade Data Audit</p>
                    <button 
                      onClick={runChronosAudit}
                      className="w-full py-2 bg-emerald-900/20 border border-emerald-500/30 text-emerald-400 uppercase tracking-widest hover:bg-emerald-900/40 transition-colors rounded"
                    >
                      Audit: MSME Irrigation Invoice
                    </button>
                  </div>
                  <div>
                    <p className="mb-2 text-zinc-500">// EPC Cross-Border Leak Detection</p>
                    <button 
                      onClick={runEPCLeakAudit}
                      className="w-full py-2 bg-cyan-900/20 border border-cyan-500/30 text-cyan-400 uppercase tracking-widest hover:bg-cyan-900/40 transition-colors rounded"
                    >
                      Audit: Niger-Global EPC Ltd
                    </button>
                  </div>
                  <div>
                    <p className="mb-2 text-zinc-500">// Transparency Canary</p>
                    <button 
                      onClick={triggerCanary}
                      disabled={canaryStatus === 'DEAD'}
                      className="w-full py-2 bg-yellow-900/20 border border-yellow-500/30 text-yellow-400 uppercase tracking-widest hover:bg-yellow-900/40 transition-colors rounded disabled:opacity-50"
                    >
                      {canaryStatus === 'ALIVE' ? 'Trigger Federal Data Request' : 'CANARY DEAD'}
                    </button>
                  </div>
                  <div>
                    <p className="mb-2 text-zinc-500">// Truth Ledger Sync</p>
                    <button 
                      onClick={runTruthLedgerSync}
                      className="w-full py-2 bg-purple-900/20 border border-purple-500/30 text-purple-400 uppercase tracking-widest hover:bg-purple-900/40 transition-colors rounded"
                    >
                      Audit: Digital vs Physical Assets
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 animate-fade-in">
                  <p className="text-zinc-500">// {activeScenario === 'EPC_LEAK' ? 'Sovereign Audit Report' : 'Truth-Locked JSON'}</p>
                  <pre className="text-emerald-400 whitespace-pre-wrap break-all bg-zinc-900/50 p-3 rounded border border-zinc-800">
                    {chronosOutput}
                  </pre>
                  <button 
                    onClick={() => { setChronosOutput(null); setActiveScenario(null); }}
                    className="mt-2 text-xs text-zinc-500 hover:text-white underline"
                  >
                    Reset Terminal
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
