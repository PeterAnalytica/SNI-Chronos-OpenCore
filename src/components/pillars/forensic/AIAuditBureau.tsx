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
import { Microscope, ShieldCheck, Cpu, Award, FileSignature, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';

export const AIAuditBureau: React.FC = () => {
  const [auditData, setAuditData] = useState({
    modelName: '',
    owningEntity: '',
    purpose: 'FINANCIAL_SCORING'
  });
  
  const [isAuditing, setIsAuditing] = useState(false);
  const [certificate, setCertificate] = useState<any>(null);

  const runAudit = () => {
    if (!auditData.modelName || !auditData.owningEntity) return;
    setIsAuditing(true);
    
    // Simulate Chronos AI Audit
    setTimeout(() => {
      const isCompliant = Math.random() > 0.2; // 80% chance of passing
      setCertificate({
        certId: `SIL-CERT-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000)}`,
        status: isCompliant ? 'COMPLIANT' : 'NON_COMPLIANT',
        ndpaScore: isCompliant ? (Math.random() * (100 - 90) + 90).toFixed(1) : (Math.random() * (89 - 60) + 60).toFixed(1),
        biasScore: isCompliant ? (Math.random() * (5 - 0) + 0).toFixed(2) : (Math.random() * (20 - 6) + 6).toFixed(2),
        dataSovereignty: isCompliant ? 'VERIFIED_ON_SOIL' : 'FOREIGN_EXPOSURE_DETECTED',
        timestamp: new Date().toISOString()
      });
      setIsAuditing(false);
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-fuchsia-900/30 border border-fuchsia-500/30 rounded-xl">
            <Microscope className="w-6 h-6 text-fuchsia-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              AI TechReg Certification Bureau
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              NDPA 2026 & AI Act Compliance Auditing
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Input Panel */}
        <div className="glass-card p-6 border border-zinc-800 flex flex-col">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-fuchsia-400" />
            Submit Model for Audit
          </h3>
          
          <div className="space-y-4 flex-1">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Model Name / Version</label>
              <input 
                type="text" 
                placeholder="e.g. CreditScorer v2.1"
                value={auditData.modelName} 
                onChange={e => setAuditData({...auditData, modelName: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-fuchsia-500 outline-none" 
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Owning Entity (Company)</label>
              <input 
                type="text" 
                placeholder="e.g. Acme FinTech Ltd"
                value={auditData.owningEntity} 
                onChange={e => setAuditData({...auditData, owningEntity: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-fuchsia-500 outline-none" 
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Primary Purpose</label>
              <select 
                value={auditData.purpose} 
                onChange={e => setAuditData({...auditData, purpose: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-fuchsia-500 outline-none"
              >
                <option value="FINANCIAL_SCORING">Financial Scoring / Lending</option>
                <option value="BIOMETRIC_ID">Biometric Identification</option>
                <option value="HR_RECRUITMENT">HR / Recruitment Screening</option>
                <option value="MEDICAL_DIAGNOSIS">Medical Diagnosis</option>
              </select>
            </div>
            
            <div className="mt-6 p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Audit Parameters</h4>
              <ul className="text-[10px] text-zinc-500 space-y-2 font-mono">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> NDPA 2026 Data Residency Check</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Algorithmic Bias & Fairness Test</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Explainability (XAI) Verification</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Vibe Proving / Formal Verification</li>
              </ul>
            </div>
          </div>

          <button 
            onClick={runAudit} 
            disabled={isAuditing || !auditData.modelName || !auditData.owningEntity} 
            className="w-full mt-6 bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold uppercase tracking-widest py-4 rounded transition-colors flex justify-center items-center gap-2"
          >
            {isAuditing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
            {isAuditing ? 'Chronos Running Formal Verification...' : 'Initiate TechReg Audit'}
          </button>
        </div>

        {/* Output Panel */}
        <div className="glass-card p-6 border border-zinc-800 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent opacity-50"></div>
          
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <Award className="w-4 h-4 text-fuchsia-400" />
            Sovereign Certification
          </h3>

          {!certificate && !isAuditing && (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 space-y-4">
              <FileSignature className="w-16 h-16 opacity-20" />
              <p className="text-sm uppercase tracking-widest text-center max-w-xs">
                Awaiting Model Submission. Audit results and certificates will appear here.
              </p>
            </div>
          )}

          {isAuditing && (
             <div className="flex-1 flex flex-col items-center justify-center text-fuchsia-500 space-y-6">
               <RefreshCw className="w-12 h-12 animate-spin opacity-50" />
               <div className="space-y-2 text-center font-mono text-xs">
                 <p className="animate-pulse">Injecting Adversarial Prompts...</p>
                 <p className="animate-pulse" style={{ animationDelay: '0.5s' }}>Measuring Demographic Parity...</p>
                 <p className="animate-pulse" style={{ animationDelay: '1s' }}>Tracing Training Data Lineage...</p>
               </div>
             </div>
          )}

          {certificate && !isAuditing && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex-1 space-y-6">
              <div className={`p-6 rounded-xl border text-center ${certificate.status === 'COMPLIANT' ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-red-900/20 border-red-500/30'}`}>
                {certificate.status === 'COMPLIANT' ? (
                  <ShieldCheck className="w-12 h-12 mx-auto mb-3 text-emerald-500" />
                ) : (
                  <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-red-500" />
                )}
                <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Audit Status</div>
                <div className={`text-xl font-black tracking-widest ${certificate.status === 'COMPLIANT' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {certificate.status.replace(/_/g, ' ')}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">NDPA 2026 Score</p>
                  <p className={`text-xl font-black font-mono ${parseFloat(certificate.ndpaScore) >= 90 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {certificate.ndpaScore}/100
                  </p>
                </div>
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Bias Variance</p>
                  <p className={`text-xl font-black font-mono ${parseFloat(certificate.biasScore) <= 5 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {certificate.biasScore}%
                  </p>
                </div>
              </div>

              <div className="bg-black p-4 rounded-lg border border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-mono uppercase mb-2">Data Sovereignty Status</p>
                <p className={`text-xs font-bold uppercase tracking-widest ${certificate.dataSovereignty === 'VERIFIED_ON_SOIL' ? 'text-emerald-500' : 'text-red-500'}`}>
                  {certificate.dataSovereignty.replace(/_/g, ' ')}
                </p>
              </div>

              {certificate.status === 'COMPLIANT' && (
                <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2 text-xs">
                  <FileSignature className="w-4 h-4" />
                  Download Sovereign Certificate (PDF)
                </button>
              )}

              <div className="text-center pt-4 border-t border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                  Cert ID: {certificate.certId} | Issued: {new Date(certificate.timestamp).toLocaleString()}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
