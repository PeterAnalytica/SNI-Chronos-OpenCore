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
import { motion } from 'framer-motion';
import { Wallet, ShieldCheck, Database, Send, Activity, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface Employee {
  staffId: string;
  nin: string;
  grossPay: number;
}

interface AuditLog {
  staffId: string;
  status: string;
  signature: string;
  vaultId: string;
}

export const FiscalCommandCenter = () => {
  const [employees, setEmployees] = useState<Employee[]>([
    { staffId: 'EMP-001', nin: '12345678901', grossPay: 500000 },
    { staffId: 'EMP-002', nin: '10987654321', grossPay: 750000 },
  ]);
  
  const [newEmp, setNewEmp] = useState<Employee>({ staffId: '', nin: '', grossPay: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [systemStatus, setSystemStatus] = useState<string | null>(null);

  const handleAddEmployee = () => {
    if (newEmp.staffId && newEmp.nin.length === 11 && newEmp.grossPay > 0) {
      setEmployees([...employees, newEmp]);
      setNewEmp({ staffId: '', nin: '', grossPay: 0 });
    } else {
      alert("Please ensure NIN is 11 digits and all fields are filled.");
    }
  };

  const handleProcessPayroll = async () => {
    if (employees.length === 0) return;
    setIsProcessing(true);
    setSystemStatus('Ingesting IPPPS Data & Triggering Chronos...');
    
    try {
      const response = await fetch('/api/fiscal/engine/ippps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batch: employees }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setAuditLogs(data.records || []);
        setSystemStatus(`Success: ${data.message}`);
      } else {
        setSystemStatus(`Error: ${data.error}`);
      }
    } catch (error) {
      setSystemStatus('Fatal Error: Could not connect to Sovereign Vault.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex items-center justify-between mb-12 border-b border-zinc-800 pb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Wallet className="w-8 h-8 text-emerald-500" />
            Fiscal Command <span className="text-zinc-600">Center</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
            IPPPS Ingestion • NRS E-Invoicing • Open Banking Rails
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-500 uppercase">Vault Online</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Payroll Entry */}
        <div className="space-y-6">
          <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8">
            <h3 className="text-lg font-black text-white uppercase tracking-tight mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-500" />
              IPPPS Payroll Batch Entry
            </h3>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Staff ID</label>
                <input 
                  type="text" 
                  value={newEmp.staffId}
                  onChange={(e) => setNewEmp({...newEmp, staffId: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="EMP-003"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">NIN (11 Digits)</label>
                <input 
                  type="text" 
                  value={newEmp.nin}
                  onChange={(e) => setNewEmp({...newEmp, nin: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="12345678901"
                  maxLength={11}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Gross Pay (NGN)</label>
                <input 
                  type="number" 
                  value={newEmp.grossPay || ''}
                  onChange={(e) => setNewEmp({...newEmp, grossPay: Number(e.target.value)})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="500000"
                />
              </div>
            </div>
            
            <button 
              onClick={handleAddEmployee}
              className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all mb-8"
            >
              + Add to Batch
            </button>

            <div className="space-y-3 mb-8">
              {employees.map((emp, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800/50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{emp.staffId}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">NIN: {emp.nin}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-400">₦{emp.grossPay.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={handleProcessPayroll}
              disabled={isProcessing || employees.length === 0}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-black text-sm font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              {isProcessing ? (
                <><Activity className="w-5 h-5 animate-spin" /> Processing via Chronos...</>
              ) : (
                <><Send className="w-5 h-5" /> Execute Sovereign Payroll</>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Chronos Ledger & Status */}
        <div className="space-y-6">
          <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 h-full flex flex-col">
            <h3 className="text-lg font-black text-white uppercase tracking-tight mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-500" />
              Chronos Immutable Ledger
            </h3>

            {systemStatus && (
              <div className={`p-4 rounded-xl mb-6 border text-xs font-mono uppercase tracking-wider ${
                systemStatus.includes('Error') 
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              }`}>
                {systemStatus}
              </div>
            )}

            <div className="flex-1 bg-[#0a0a0a] border border-zinc-900 rounded-2xl p-6 font-mono text-xs overflow-y-auto relative">
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-transparent"></div>
              
              {auditLogs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4">
                  <Database className="w-8 h-8 opacity-20" />
                  <p className="uppercase tracking-widest">Awaiting Payroll Execution</p>
                </div>
              ) : (
                <div className="space-y-6 relative z-10">
                  {auditLogs.map((log, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      key={idx} 
                      className="border-l-2 border-emerald-500 pl-4 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{log.staffId} - {log.status}</span>
                      </div>
                      <div className="text-zinc-500 break-all">
                        <span className="text-zinc-700">VAULT_ID:</span> {log.vaultId}
                      </div>
                      <div className="text-zinc-400 break-all">
                        <span className="text-zinc-700">SHA256_HASH:</span> {log.signature}
                      </div>
                      <div className="text-[10px] text-cyan-600 mt-2 flex items-center gap-2">
                        <Send className="w-3 h-3" />
                        NRS E-INVOICE TRIGGERED &amp; OBR DISBURSED
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
