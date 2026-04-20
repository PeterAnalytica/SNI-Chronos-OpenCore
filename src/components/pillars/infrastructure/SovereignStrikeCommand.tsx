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
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Zap, 
  Search, 
  Globe, 
  Map, 
  Satellite, 
  Activity, 
  ShieldCheck, 
  Users, 
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';

type Command = 'RECOVER' | 'WARD SCAN' | 'TECHREG' | 'STATUS' | 'SOVEREIGN';

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'command';
  message: string;
}

export const SovereignStrikeCommand: React.FC = () => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeNode, setActiveNode] = useState<'NG' | 'GLOBAL'>('NG');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      type,
      message
    };
    setLogs(prev => [...prev, newLog]);
  };

  useEffect(() => {
    addLog('SNI MASTER SOVEREIGN SYSTEM (V2026.Q2) INITIALIZED', 'success');
    addLog('Entity: SIL LTD (RC: 9394642 | TIN: 2622724867295)', 'info');
    addLog('Node: AFRICA (NG) - Ward-to-World Router Active', 'info');
  }, []);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const cmd = input.trim().toUpperCase();
    addLog(`> ${cmd}`, 'command');
    setInput('');
    setIsProcessing(true);

    // Simulate processing
    setTimeout(() => {
      processCommand(cmd as Command);
      setIsProcessing(false);
    }, 1000);
  };

  const processCommand = (cmd: string) => {
    switch (cmd) {
      case 'RECOVER':
        addLog('CHRONOS: Initiating multi-state forensic audit...', 'info');
        addLog('Scanning Regional Commissions (SWDC, NDDC, NWDC)...', 'info');
        addLog('Leakage Detected: ₦245,000,000 in duplicate VAT billing.', 'warning');
        addLog('Action: Recovery protocol initiated. T+0 Settlement pending.', 'success');
        break;
      case 'WARD SCAN':
        addLog('SNI: Initiating 8,809 Ward Prosperity Scan...', 'info');
        addLog('Applying "Contract-to-Concrete" verification logic...', 'info');
        addLog('Sentinel-2 Satellite Hash: 0x7f3a... (Verified 85% progress)', 'success');
        addLog('Ward 42 (Lagos): Economic Empowerment Index +12%.', 'success');
        addLog('Ward 105 (FCT): Talent Density target (1,000/ward) at 98%.', 'info');
        addLog('Action: Prosperity Ledger updated. View "Ward Ledger" for full drill-down.', 'success');
        break;
      case 'TECHREG':
        addLog('SNI: Generating Regulatory Roadmap for G7 Markets...', 'info');
        addLog('Mapping NDPA 2023 to EU AI Act compliance...', 'info');
        addLog('Roadmap Generated: 14 MSMEs ready for UK/EU export.', 'success');
        break;
      case 'STATUS':
        addLog(`Active Node: ${activeNode}`, 'info');
        addLog('Vault Health: 100% (PQC Hardened)', 'success');
        addLog('Tax-Shield Eligibility: Verified (Finance Act 2026)', 'success');
        break;
      case 'SOVEREIGN':
        addLog('RE-ANCHORING IN SIL LTD MISSION: LEADING THE WORLD IN TECHREG', 'success');
        break;
      default:
        addLog(`Unknown command: ${cmd}. Available: RECOVER, WARD SCAN, TECHREG, STATUS, SOVEREIGN`, 'error');
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#d4af37]/20 border border-[#d4af37]/30 rounded-xl">
            <Terminal className="w-6 h-6 text-[#d4af37]" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Strike Command
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              SNI Brain | V2026.Q2 Global Execution
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => setActiveNode('NG')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border ${activeNode === 'NG' ? 'bg-[#d4af37] text-[#0a192f] border-[#d4af37]' : 'bg-[#112240] text-zinc-500 border-zinc-800'}`}
          >
            Node: AFRICA (NG)
          </button>
          <button 
            onClick={() => setActiveNode('GLOBAL')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border ${activeNode === 'GLOBAL' ? 'bg-blue-600 text-white border-blue-500' : 'bg-[#112240] text-zinc-500 border-zinc-800'}`}
          >
            Node: GLOBAL
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Console */}
        <div className="lg:col-span-2 bg-black border border-[#d4af37]/20 rounded-xl flex flex-col overflow-hidden shadow-2xl">
          <div className="bg-zinc-900/50 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">sni_brain_v2.0.sh</span>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 p-6 font-mono text-xs space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800"
          >
            {logs.map(log => (
              <div key={log.id} className="flex gap-3">
                <span className="text-zinc-600 shrink-0">[{log.timestamp}]</span>
                <span className={`
                  ${log.type === 'command' ? 'text-[#d4af37] font-bold' : ''}
                  ${log.type === 'success' ? 'text-emerald-400' : ''}
                  ${log.type === 'warning' ? 'text-yellow-400' : ''}
                  ${log.type === 'error' ? 'text-red-400' : ''}
                  ${log.type === 'info' ? 'text-zinc-400' : ''}
                `}>
                  {log.message}
                </span>
              </div>
            ))}
            {isProcessing && (
              <div className="flex gap-3 animate-pulse">
                <span className="text-zinc-600">[{new Date().toLocaleTimeString()}]</span>
                <span className="text-zinc-400">Processing...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleCommand} className="p-4 bg-zinc-900/50 border-t border-zinc-800">
            <div className="flex items-center gap-3">
              <span className="text-[#d4af37] font-bold font-mono">{'>'}</span>
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter Sovereign Command (e.g. RECOVER, WARD SCAN)..."
                className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs placeholder:text-zinc-600"
                autoFocus
              />
            </div>
          </form>
        </div>

        {/* Intelligence Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Satellite className="w-4 h-4 text-[#d4af37]" />
              Contract-to-Concrete
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-[#0a192f] rounded-lg border border-zinc-800">
                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Active Satellite Feed</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white font-bold">Sentinel-2 (Global)</span>
                  <span className="text-[10px] text-emerald-500 font-bold animate-pulse">LIVE</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-zinc-500">Project Verification</span>
                  <span className="text-emerald-400">85% Match</span>
                </div>
                <div className="w-full bg-[#0a192f] rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[85%]"></div>
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed italic">
                "If satellite data shows 0% progress, budget disbursement is automatically frozen in the TIN 2622724867295 ledger."
              </p>
            </div>
          </div>

          <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Map className="w-4 h-4 text-blue-400" />
              Ward-to-World Router
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-900/20 rounded border border-blue-500/30">
                  <Globe className="w-3 h-3 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">G7 Trade Readiness</p>
                  <p className="text-[10px] text-zinc-500">ISSB (IFRS S1/S2) Compliance: Active</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-900/20 rounded border border-emerald-500/30">
                  <Users className="w-3 h-3 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Ward Empowerment</p>
                  <p className="text-[10px] text-zinc-500">1,000 Talent Mapping: 42% Complete</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#d4af37]/10 to-transparent border border-[#d4af37]/20 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Sovereign Strike Active</span>
            </div>
            <p className="text-[10px] text-zinc-400 leading-relaxed">
              SNI Brain is proactively scanning for 20% increases in bank fees across all regional commissions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
