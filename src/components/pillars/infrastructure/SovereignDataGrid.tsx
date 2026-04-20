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
import { Network, ShieldCheck, Database, Lock, Server, Activity, RefreshCw, Coins, Terminal } from 'lucide-react';

export const SovereignDataGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'NODES' | 'TRUSTS' | 'LEDGER'>('NODES');
  const [isTraining, setIsTraining] = useState(false);
  const [trainingPhase, setTrainingPhase] = useState('');
  const [yieldEarned, setYieldEarned] = useState(1250000);
  const [logs, setLogs] = useState([
    { id: 1, hash: '0x8f4a...2b9c', action: 'CHRONOS_INFERENCE_PING', timestamp: new Date(Date.now() - 60000).toISOString() },
    { id: 2, hash: '0x3c1d...9a4f', action: 'WEIGHTS_AGGREGATION_SYNC', timestamp: new Date(Date.now() - 120000).toISOString() },
  ]);

  const initiateFederatedTraining = () => {
    setIsTraining(true);
    setTrainingPhase('Pushing untrained model to 5,000 Edge Nodes...');
    
    setTimeout(() => {
      setTrainingPhase('Local Epochs Processing (Encrypted Ledgers)...');
      
      setTimeout(() => {
        setTrainingPhase('Aggregating Encrypted Weights to SNV Core...');
        
        setTimeout(() => {
          setIsTraining(false);
          setTrainingPhase('Federated Aggregation Complete. Zero PII Exposed. Model Accuracy: 94.2%');
          setYieldEarned(prev => prev + 45000); // Monetization increase
          
          // Add new log
          setLogs(prev => [{
            id: Date.now(),
            hash: `0x${Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('')}...${Array.from({length: 4}, () => Math.floor(Math.random()*16).toString(16)).join('')}`,
            action: 'FEDERATED_TRAINING_EPOCH_COMPLETE',
            timestamp: new Date().toISOString()
          }, ...prev]);
        }, 3000);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-fade-in-up bg-zinc-950 p-2 rounded-xl border border-emerald-500/20">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-emerald-500/20">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-900/30 border border-emerald-500/50 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Network className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-emerald-400 font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Data Grid
            </h2>
            <p className="text-[10px] text-emerald-500/70 font-mono uppercase tracking-[0.3em]">
              Zero-Extraction Federated Learning Vault
            </p>
          </div>
        </div>
        <div className="px-4 py-2 bg-emerald-900/20 border border-emerald-500/50 rounded-lg flex items-center gap-2 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">SNV Core Online</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 px-4 overflow-x-auto pb-2 custom-scrollbar">
        {['NODES', 'TRUSTS', 'LEDGER'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800 hover:border-emerald-500/30 hover:text-emerald-400/70'
            }`}
          >
            {tab === 'NODES' ? 'Federated Nodes' : tab === 'TRUSTS' ? 'Data Trusts & Yield' : 'Cryptographic Ledger'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        {activeTab === 'NODES' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-black p-5 rounded-xl border border-emerald-500/30 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                  <Server className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] text-emerald-500/70 font-mono uppercase">Active B2G Nodes</span>
                </div>
                <p className="text-3xl font-black text-emerald-400 font-mono">5,000</p>
              </div>
              <div className="bg-black p-5 rounded-xl border border-emerald-500/30 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                  <RefreshCw className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] text-emerald-500/70 font-mono uppercase">Model Weights Synced</span>
                </div>
                <p className="text-3xl font-black text-emerald-400 font-mono">1.2M</p>
              </div>
              <div className="bg-black p-5 rounded-xl border border-emerald-500/30 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] text-emerald-500/70 font-mono uppercase">Raw Data Exposed</span>
                </div>
                <p className="text-3xl font-black text-emerald-400 font-mono">0 <span className="text-sm text-emerald-500/50">BYTES</span></p>
              </div>
            </div>

            <div className="bg-black p-6 rounded-xl border border-emerald-500/30">
              <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Federated Learning Command
              </h3>
              <p className="text-xs text-zinc-400 mb-6 max-w-2xl leading-relaxed">
                Train the Chronos AI model across 5,000 isolated MSME vaults simultaneously. The model learns local patterns and returns only mathematical weights. <strong className="text-emerald-400">Zero PII leaves the local device.</strong>
              </p>
              
              <div className="bg-zinc-900/50 border border-zinc-800 rounded p-4 mb-6 min-h-[80px] flex items-center justify-center">
                {isTraining ? (
                  <div className="flex items-center gap-3 text-emerald-400 font-mono text-xs">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span className="animate-pulse">{trainingPhase}</span>
                  </div>
                ) : trainingPhase ? (
                  <div className="flex items-center gap-3 text-emerald-400 font-mono text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{trainingPhase}</span>
                  </div>
                ) : (
                  <span className="text-zinc-600 font-mono text-xs uppercase">System Idle. Ready for Training Epoch.</span>
                )}
              </div>

              <button
                onClick={initiateFederatedTraining}
                disabled={isTraining}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-black font-black uppercase tracking-widest py-4 rounded transition-colors flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <Terminal className="w-5 h-5" />
                [ INITIATE FEDERATED TRAINING ]
              </button>
            </div>
          </div>
        )}

        {activeTab === 'TRUSTS' && (
          <div className="space-y-6">
            <div className="bg-black p-6 rounded-xl border border-emerald-500/30 flex flex-col items-center text-center">
              <Coins className="w-16 h-16 text-emerald-500 mb-4" />
              <h3 className="text-lg font-black text-emerald-400 uppercase tracking-widest mb-2">Sovereign Compute Yield</h3>
              <p className="text-xs text-zinc-400 max-w-md mb-6">
                MSMEs and LGAs earn micro-payments when their anonymized Level 2 (Financial) data is used to train the Sovereign AI. Data is an asset.
              </p>
              <div className="p-6 bg-emerald-900/20 border border-emerald-500/50 rounded-xl w-full max-w-sm">
                <p className="text-[10px] text-emerald-500/70 font-mono uppercase mb-2">Total Yield Earned (NGN)</p>
                <p className="text-4xl font-black text-emerald-400 font-mono">₦{yieldEarned.toLocaleString()}</p>
                <div className="mt-4 text-[10px] text-emerald-500 font-mono flex items-center justify-center gap-1">
                  <Activity className="w-3 h-3" /> +₦45,000 from last epoch
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Opt-In Registry</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">MSME Nodes</span>
                    <span className="text-emerald-400">4,850 Active</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">LGA Nodes</span>
                    <span className="text-emerald-400">150 Active</span>
                  </div>
                </div>
              </div>
              <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Data Classification</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">Level 1 (Public)</span>
                    <span className="text-zinc-500">Excluded</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">Level 2 (Financial)</span>
                    <span className="text-emerald-400">Anonymized & Hashed</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">Level 3 (Identity)</span>
                    <span className="text-red-500">Strictly Prohibited</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'LEDGER' && (
          <div className="bg-black p-6 rounded-xl border border-emerald-500/30 h-full flex flex-col">
            <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Database className="w-4 h-4" />
              Cryptographic Audit Log
            </h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
              {logs.map((log) => (
                <div key={log.id} className="p-3 bg-zinc-900/80 border border-zinc-800 rounded flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <div>
                      <p className="text-[10px] font-bold text-white uppercase tracking-wider">{log.action}</p>
                      <p className="text-[10px] text-emerald-500/70 font-mono">Hash: {log.hash}</p>
                    </div>
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono">
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
