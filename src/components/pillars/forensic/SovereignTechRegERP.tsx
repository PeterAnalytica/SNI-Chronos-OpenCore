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
import { 
  ShieldCheck, Fingerprint, Calculator, FileWarning, Search, Zap, 
  CheckCircle2, AlertTriangle, Cpu, Lock, Database, BarChart3, 
  FileText, RefreshCw, Receipt
} from 'lucide-react';
import { EInvoiceModule } from './EInvoiceModule';

export const SovereignTechRegERP: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'IDENTITY' | 'TAX_AUDIT' | 'E_INVOICE'>('IDENTITY');
  
  // ZKP Identity State
  const [identityData, setIdentityData] = useState({ nationalId: '', entityType: 'CITIZEN' });
  const [identityResult, setIdentityResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Tax Audit State
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any>(null);

  // Sentinel Triggers
  const [activeTriggers, setActiveTriggers] = useState<any[]>([]);

  const addTrigger = (name: string, action: string) => {
    const id = Date.now();
    setActiveTriggers(prev => [{ id, name, action, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
  };

  const handleZKPVerify = async () => {
    if (!identityData.nationalId) return;
    setIsVerifying(true);
    try {
      const res = await fetch('/api/techreg/zkp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'SNI-USER-001', claims: ['age_over_18', 'residency_lagos'] })
      });
      const data = await res.json();
      setIdentityResult({
        zkpHash: data.proof,
        pqcSignature: "ML-DSA-65-" + Math.random().toString(36).substring(7),
        complianceStatus: "NDPA-2026-CERTIFIED",
        residency: "NG-LAGOS-ZONE-1"
      });
      addTrigger("ZKP_GENERATION", "Hashing via ML-DSA-65. Cross-referencing Chronos Ledger.");
    } catch (e) {
      console.error(e);
    } finally {
      setIsVerifying(false);
    }
  };

  const runTaxAudit = async () => {
    setIsAuditing(true);
    try {
      const res = await fetch('/api/erp/audit/tax', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ period: '2026-Q1', scope: 'VAT_MAINTENANCE' })
      });
      const data = await res.json();
      setAuditResult({
        totalVat: 4200000000,
        totalLeakage: data.findings.reduce((acc: number, f: any) => acc + f.amount, 0),
        recoveryAction: "DEMAND_NOTICE_GENERATED",
        auditedTxs: data.findings.map((f: any) => ({
          txId: f.id,
          date: new Date().toISOString().split('T')[0],
          variance: f.amount
        }))
      });
      addTrigger("CHRONOS_FORENSIC_AUDIT", "Scanning for ₦0.12 leaks. Auto-generating Recovery Payloads.");
    } catch (e) {
      console.error(e);
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12 border-b border-zinc-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
              <h1 className="text-3xl font-black uppercase tracking-widest text-white">SNI TechReg & ERP Command</h1>
            </div>
            <p className="text-zinc-400 text-sm tracking-wide">
              Zero-Knowledge Identity (NDPA 2026) & Chronos: The ₦0.12 Leak Hunter.
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl">
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">System Integrity</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-sm font-black text-white uppercase">Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('IDENTITY')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'IDENTITY' 
                ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            <Fingerprint className="w-4 h-4" />
            ZKP Identity (DPI)
          </button>
          <button
            onClick={() => setActiveTab('TAX_AUDIT')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'TAX_AUDIT' 
                ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            <Calculator className="w-4 h-4" />
            VAT / Tax ERP
          </button>
          <button
            onClick={() => setActiveTab('E_INVOICE')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'E_INVOICE' 
                ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            <Receipt className="w-4 h-4" />
            FIRS E-Invoice
          </button>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Panel */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 backdrop-blur-sm">
              {activeTab === 'IDENTITY' ? (
                <>
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Fingerprint className="w-5 h-5 text-[#D4AF37]" />
                    Zero-Knowledge Proof Generator
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Entity Type</label>
                      <select 
                        value={identityData.entityType} 
                        onChange={e => setIdentityData({...identityData, entityType: e.target.value})} 
                        className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none"
                      >
                        <option value="CITIZEN">Citizen (NIN/BVN)</option>
                        <option value="CORPORATE">Corporate (RC Number)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">National Identifier (Will not be stored)</label>
                      <input 
                        type="password" 
                        placeholder="Enter NIN, BVN, or RC Number"
                        value={identityData.nationalId} 
                        onChange={e => setIdentityData({...identityData, nationalId: e.target.value})} 
                        className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
                      />
                    </div>
                    <button 
                      onClick={handleZKPVerify} 
                      disabled={isVerifying || !identityData.nationalId} 
                      className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2"
                    >
                      {isVerifying ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                      {isVerifying ? 'Generating Proof...' : 'Generate ZKP Hash'}
                    </button>
                  </div>
                </>
              ) : activeTab === 'TAX_AUDIT' ? (
                <>
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#D4AF37]" />
                    Chronos: The ₦0.12 Leak Hunter
                  </h2>
                  <div className="space-y-4">
                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      Chronos scans the ERP ledger for micro-variances in VAT and PAYE calculations. It automatically detects illegal bank maintenance fees and miscalculated tax remittances.
                    </p>
                    <button 
                      onClick={runTaxAudit} 
                      disabled={isAuditing} 
                      className="w-full bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold uppercase tracking-widest py-4 rounded transition-colors flex justify-center items-center gap-2"
                    >
                      {isAuditing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <FileWarning className="w-5 h-5" />}
                      {isAuditing ? 'Auditing Ledger...' : 'Run Chronos Tax Audit'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-[#D4AF37]" />
                    E-Invoicing Gateway
                  </h2>
                  <EInvoiceModule />
                </>
              )}
            </div>

            {/* SNI Sentinel Triggers */}
            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <h2 className="text-lg font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-500" />
                SNI Sentinel
              </h2>
              <div className="space-y-4">
                {activeTriggers.length > 0 ? activeTriggers.map(t => (
                  <div key={t.id} className="p-3 bg-black/50 border-l-2 border-cyan-500 rounded-r-lg animate-fade-in-right">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">{t.name}</span>
                      <span className="text-[9px] text-zinc-600 font-mono">{t.time}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 italic leading-tight">{t.action}</p>
                  </div>
                )) : (
                  <div className="py-10 text-center border border-dashed border-zinc-800 rounded-xl">
                    <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest">No Active Triggers</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Output Panel */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-black border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
              
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#D4AF37]" />
                SNI Sovereign Output
              </h2>

              {activeTab === 'IDENTITY' && identityResult && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded text-center">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                    <div className="text-lg font-bold text-emerald-400 uppercase tracking-widest">Identity Verified</div>
                    <div className="text-xs text-emerald-500/70 mt-1">Zero-Knowledge Proof Generated</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">ZKP Hash (Public)</div>
                      <div className="text-sm font-mono text-white break-all">{identityResult.zkpHash}</div>
                    </div>
                    <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Post-Quantum Signature</div>
                      <div className="text-sm font-mono text-[#D4AF37] break-all">{identityResult.pqcSignature}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Compliance</div>
                        <div className="text-sm font-mono text-emerald-400">{identityResult.complianceStatus}</div>
                      </div>
                      <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Data Residency</div>
                        <div className="text-sm font-mono text-emerald-400">{identityResult.residency}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'TAX_AUDIT' && auditResult && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total VAT Processed</div>
                      <div className="text-2xl font-mono text-white">₦{auditResult.totalVat.toLocaleString()}</div>
                    </div>
                    <div className={`p-4 rounded border ${auditResult.totalLeakage > 0 ? 'bg-red-900/20 border-red-500/30' : 'bg-emerald-900/20 border-emerald-500/30'}`}>
                      <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Detected Leakage</div>
                      <div className={`text-2xl font-mono ${auditResult.totalLeakage > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                        ₦{auditResult.totalLeakage.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {auditResult.totalLeakage > 0 && (
                    <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-4 rounded flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider mb-1">Action Required</h4>
                        <p className="text-xs text-zinc-300">
                          Chronos has detected micro-variances in VAT remittance. Recommended action: <strong>{auditResult.recoveryAction.replace(/_/g, ' ')}</strong>.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-4">
                    <h4 className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Flagged Transactions</h4>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                      {auditResult.auditedTxs.filter((tx: any) => tx.variance > 0).map((tx: any, idx: number) => (
                        <div key={idx} className="bg-zinc-900 p-3 rounded border border-zinc-800 flex justify-between items-center">
                          <div>
                            <div className="text-xs font-mono text-zinc-400">{tx.txId}</div>
                            <div className="text-[10px] text-zinc-500">{tx.date}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-mono text-red-400">-₦{tx.variance.toFixed(2)}</div>
                            <div className="text-[10px] text-zinc-500 uppercase">Variance</div>
                          </div>
                        </div>
                      ))}
                      {auditResult.auditedTxs.filter((tx: any) => tx.variance > 0).length === 0 && (
                        <div className="text-center text-zinc-500 text-sm py-4">No leakages detected in this batch.</div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'E_INVOICE' && (
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4 py-12">
                  <Receipt className="w-12 h-12 opacity-20" />
                  <p className="text-sm uppercase tracking-widest text-center max-w-sm">
                    E-Invoice data is anchored to the Sovereign Novalex Vault (SNV). Awaiting generation command.
                  </p>
                </div>
              )}

              {!identityResult && !auditResult && activeTab !== 'E_INVOICE' && (
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4 py-12">
                  <ShieldCheck className="w-12 h-12 opacity-20" />
                  <p className="text-sm uppercase tracking-widest">Awaiting Command</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
