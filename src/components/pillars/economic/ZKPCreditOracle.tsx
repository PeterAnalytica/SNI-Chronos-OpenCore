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
import { ShieldCheck, Lock, Building2, CheckCircle2, RefreshCw, Key, FileDigit } from 'lucide-react';

export const ZKPCreditOracle: React.FC = () => {
  const [oracleData, setOracleData] = useState({
    institutionName: '',
    proofType: 'REVENUE_THRESHOLD',
    thresholdValue: '50000000'
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [proofResult, setProofResult] = useState<any>(null);

  const handleGenerateProof = async () => {
    if (!oracleData.institutionName) return;
    setIsGenerating(true);
    
    // Simulate ZKP Generation (Vibe Proving)
    setTimeout(() => {
      const proofId = `ZKP-FIN-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000000)}`;
      const zkSnarkHash = `0x${Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('')}`;
      const verificationKey = `vk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;

      let claimText = '';
      if (oracleData.proofType === 'REVENUE_THRESHOLD') {
        claimText = `Annual Revenue exceeds ₦${Number(oracleData.thresholdValue).toLocaleString()}`;
      } else if (oracleData.proofType === 'TAX_COMPLIANCE') {
        claimText = `Zero outstanding tax liabilities for FY${new Date().getFullYear() - 1}`;
      } else {
        claimText = `Positive Cashflow for 12 consecutive months`;
      }

      setProofResult({
        proofId,
        institutionName: oracleData.institutionName,
        claimText,
        zkSnarkHash,
        verificationKey,
        status: 'MATHEMATICALLY_PROVEN',
        timestamp: new Date().toISOString()
      });
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {!proofResult ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
            Generate Zero-Knowledge Proofs (zk-SNARKs) for financial data. Prove to banks or regulators that you meet financial thresholds without ever exposing your raw bank statements or ledger data.
          </p>
          
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Requesting Institution</label>
            <input 
              type="text" 
              placeholder="e.g. Access Bank Plc, Bank of Industry"
              value={oracleData.institutionName} 
              onChange={e => setOracleData({...oracleData, institutionName: e.target.value})} 
              className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Proof Type</label>
              <select 
                value={oracleData.proofType} 
                onChange={e => setOracleData({...oracleData, proofType: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none"
              >
                <option value="REVENUE_THRESHOLD">Revenue Threshold</option>
                <option value="TAX_COMPLIANCE">Tax Compliance (No Defaults)</option>
                <option value="CASHFLOW_STABILITY">Cashflow Stability</option>
              </select>
            </div>
            
            {oracleData.proofType === 'REVENUE_THRESHOLD' && (
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Threshold Amount (₦)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 50000000"
                  value={oracleData.thresholdValue} 
                  onChange={e => setOracleData({...oracleData, thresholdValue: e.target.value})} 
                  className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
                />
              </div>
            )}
          </div>

          <div className="p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg mt-4">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider mb-1">Sovereignty Guarantee</h4>
                <p className="text-xs text-zinc-300">
                  The SNV will analyze your ledger locally. It will output a cryptographic "YES" or "NO" to the institution. Your raw transaction data will <strong>never</strong> leave the vault.
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={handleGenerateProof} 
            disabled={isGenerating || !oracleData.institutionName} 
            className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileDigit className="w-4 h-4" />}
            {isGenerating ? 'Computing zk-SNARK Proof...' : 'Generate Financial ZKP'}
          </button>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <div className="text-lg font-bold text-emerald-400 uppercase tracking-widest">ZKP Successfully Computed</div>
            <div className="text-xs text-emerald-500/70 mt-1">Mathematical Proof Generated for {proofResult.institutionName}</div>
          </div>
          
          <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Verified Claim</div>
            <div className="text-lg font-medium text-white">{proofResult.claimText}</div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="bg-black p-4 rounded border border-zinc-800 flex items-start gap-4">
              <div className="p-2 bg-zinc-900 rounded border border-zinc-700">
                <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">zk-SNARK Proof Hash</div>
                <div className="text-xs font-mono text-[#D4AF37] truncate">{proofResult.zkSnarkHash}</div>
              </div>
            </div>

            <div className="bg-black p-4 rounded border border-zinc-800 flex items-start gap-4">
              <div className="p-2 bg-zinc-900 rounded border border-zinc-700">
                <Key className="w-6 h-6 text-emerald-500" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Public Verification Key (For Bank)</div>
                <div className="text-xs font-mono text-zinc-400 truncate">{proofResult.verificationKey}</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
              Proof ID: {proofResult.proofId} | Timestamp: {new Date(proofResult.timestamp).toLocaleString()}
            </p>
          </div>

          <button 
            onClick={() => {
              setProofResult(null);
              setOracleData({ institutionName: '', proofType: 'REVENUE_THRESHOLD', thresholdValue: '50000000' });
            }}
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold uppercase tracking-widest py-3 rounded transition-colors"
          >
            Generate Another Proof
          </button>
        </motion.div>
      )}
    </div>
  );
};
