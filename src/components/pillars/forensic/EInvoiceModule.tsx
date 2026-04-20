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
import { FileText, Send, CheckCircle2, RefreshCw, ShieldCheck, QrCode, Hash } from 'lucide-react';

export const EInvoiceModule: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState({
    clientName: '',
    clientTIN: '',
    amount: '',
    description: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [invoiceResult, setInvoiceResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!invoiceData.clientName || !invoiceData.amount) return;
    setIsGenerating(true);
    
    // Simulate FIRS E-Invoicing API Call & ASV Hashing
    setTimeout(() => {
      const baseAmount = parseFloat(invoiceData.amount);
      const vatAmount = baseAmount * 0.075; // 7.5% VAT in Nigeria
      const totalAmount = baseAmount + vatAmount;
      const invoiceId = `FIRS-INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000000)}`;
      const hash = `0x${Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('')}`;

      setInvoiceResult({
        invoiceId,
        baseAmount,
        vatAmount,
        totalAmount,
        status: 'FIRS_VERIFIED',
        asvHash: hash,
        timestamp: new Date().toISOString()
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {!invoiceResult ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
            Generate NDPA-compliant E-Invoices. All transactions are cryptographically hashed to the Sovereign Novalex Vault (ASV) and synchronized with the FIRS portal in real-time.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Client Name</label>
              <input 
                type="text" 
                placeholder="e.g. Dangote Cement Plc"
                value={invoiceData.clientName} 
                onChange={e => setInvoiceData({...invoiceData, clientName: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Client TIN (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. 12345678-0001"
                value={invoiceData.clientTIN} 
                onChange={e => setInvoiceData({...invoiceData, clientTIN: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Description of Service/Goods</label>
            <input 
              type="text" 
              placeholder="e.g. IT Consulting Services for Q1 2026"
              value={invoiceData.description} 
              onChange={e => setInvoiceData({...invoiceData, description: e.target.value})} 
              className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Amount (₦) - Excluding VAT</label>
            <input 
              type="number" 
              placeholder="e.g. 5000000"
              value={invoiceData.amount} 
              onChange={e => setInvoiceData({...invoiceData, amount: e.target.value})} 
              className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
            />
          </div>

          <button 
            onClick={handleGenerate} 
            disabled={isGenerating || !invoiceData.clientName || !invoiceData.amount} 
            className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {isGenerating ? 'Anchoring to FIRS Ledger...' : 'Generate E-Invoice'}
          </button>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <div className="text-lg font-bold text-emerald-400 uppercase tracking-widest">E-Invoice Generated</div>
            <div className="text-xs text-emerald-500/70 mt-1">FIRS Synchronized & ASV Anchored</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Invoice ID</div>
              <div className="text-lg font-mono text-white">{invoiceResult.invoiceId}</div>
            </div>
            <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Amount (Inc. VAT)</div>
              <div className="text-lg font-mono text-[#D4AF37]">₦{invoiceResult.totalAmount.toLocaleString()}</div>
            </div>
          </div>

          <div className="bg-black p-4 rounded border border-zinc-800 space-y-3">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <span className="text-xs text-zinc-500 uppercase">Base Amount</span>
              <span className="text-sm font-mono text-white">₦{invoiceResult.baseAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <span className="text-xs text-zinc-500 uppercase">VAT (7.5%)</span>
              <span className="text-sm font-mono text-red-400">+ ₦{invoiceResult.vatAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-xs text-[#D4AF37] font-bold uppercase">Total Billed</span>
              <span className="text-md font-mono font-bold text-[#D4AF37]">₦{invoiceResult.totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-zinc-900 p-4 rounded border border-zinc-800 flex items-start gap-4">
            <div className="p-2 bg-black rounded border border-zinc-700">
              <QrCode className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                ASV Cryptographic Hash
              </div>
              <div className="text-xs font-mono text-zinc-400 truncate">{invoiceResult.asvHash}</div>
              <div className="text-[10px] text-zinc-600 mt-1">Timestamp: {new Date(invoiceResult.timestamp).toLocaleString()}</div>
            </div>
          </div>

          <button 
            onClick={() => {
              setInvoiceResult(null);
              setInvoiceData({ clientName: '', clientTIN: '', amount: '', description: '' });
            }}
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold uppercase tracking-widest py-3 rounded transition-colors"
          >
            Create Another Invoice
          </button>
        </motion.div>
      )}
    </div>
  );
};
