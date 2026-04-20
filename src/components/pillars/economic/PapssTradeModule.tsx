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
import { Globe, ArrowRightLeft, ShieldCheck, RefreshCw, CheckCircle2, Link as LinkIcon, Lock } from 'lucide-react';

export const PapssTradeModule: React.FC = () => {
  const [tradeData, setTradeData] = useState({
    counterpartyName: '',
    counterpartyCountry: 'ZAF',
    amountNGN: '',
    invoiceHash: ''
  });
  
  const [isSettling, setIsSettling] = useState(false);
  const [tradeResult, setTradeResult] = useState<any>(null);

  // Simulated live exchange rates (Vibe Proving: Deterministic Oracle Simulation)
  const exchangeRates: Record<string, number> = {
    'ZAF': 0.012, // 1 NGN = 0.012 ZAR
    'KEN': 0.085, // 1 NGN = 0.085 KES
    'GHA': 0.008, // 1 NGN = 0.008 GHS
    'EGY': 0.031  // 1 NGN = 0.031 EGP
  };

  const currencies: Record<string, string> = {
    'ZAF': 'ZAR',
    'KEN': 'KES',
    'GHA': 'GHS',
    'EGY': 'EGP'
  };

  const handleSettle = async () => {
    if (!tradeData.counterpartyName || !tradeData.amountNGN) return;
    setIsSettling(true);
    
    // Simulate PAPSS Settlement & RWA Tokenization
    setTimeout(() => {
      const amountNGN = parseFloat(tradeData.amountNGN);
      const rate = exchangeRates[tradeData.counterpartyCountry];
      const targetAmount = amountNGN * rate;
      const targetCurrency = currencies[tradeData.counterpartyCountry];
      
      const settlementId = `PAPSS-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000000)}`;
      const rwaTokenId = tradeData.invoiceHash ? `RWA-TKN-${Math.floor(Math.random() * 99999)}` : null;

      setTradeResult({
        settlementId,
        amountNGN,
        targetAmount,
        targetCurrency,
        rate,
        status: 'SETTLED_VIA_PAPSS',
        rwaTokenId,
        timestamp: new Date().toISOString()
      });
      setIsSettling(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {!tradeResult ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
            Execute cross-border AfCFTA trade without USD correspondent banks. Route payments natively via PAPSS and optionally tokenize E-Invoices as Real-World Assets (RWA) for instant liquidity.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Counterparty Name</label>
              <input 
                type="text" 
                placeholder="e.g. Shoprite Holdings"
                value={tradeData.counterpartyName} 
                onChange={e => setTradeData({...tradeData, counterpartyName: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Destination Country</label>
              <select 
                value={tradeData.counterpartyCountry} 
                onChange={e => setTradeData({...tradeData, counterpartyCountry: e.target.value})} 
                className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none"
              >
                <option value="ZAF">South Africa (ZAR)</option>
                <option value="KEN">Kenya (KES)</option>
                <option value="GHA">Ghana (GHS)</option>
                <option value="EGY">Egypt (EGP)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Settlement Amount (₦)</label>
            <input 
              type="number" 
              placeholder="e.g. 15000000"
              value={tradeData.amountNGN} 
              onChange={e => setTradeData({...tradeData, amountNGN: e.target.value})} 
              className="w-full bg-black border border-zinc-800 rounded p-3 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" 
            />
          </div>

          <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg">
            <label className="block text-xs text-[#D4AF37] uppercase tracking-wider mb-2 flex items-center gap-2">
              <LinkIcon className="w-3 h-3" />
              RWA Tokenization (Optional)
            </label>
            <input 
              type="text" 
              placeholder="Paste FIRS E-Invoice ASV Hash to Tokenize"
              value={tradeData.invoiceHash} 
              onChange={e => setTradeData({...tradeData, invoiceHash: e.target.value})} 
              className="w-full bg-black border border-zinc-800 rounded p-3 text-zinc-400 font-mono text-xs focus:border-[#D4AF37] outline-none" 
            />
            <p className="text-[10px] text-zinc-500 mt-2 italic">
              Linking an ASV Hash converts the invoice into a tradable Real-World Asset token for factoring.
            </p>
          </div>

          <button 
            onClick={handleSettle} 
            disabled={isSettling || !tradeData.counterpartyName || !tradeData.amountNGN} 
            className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2"
          >
            {isSettling ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRightLeft className="w-4 h-4" />}
            {isSettling ? 'Routing via PAPSS...' : 'Execute Sovereign Settlement'}
          </button>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <div className="text-lg font-bold text-emerald-400 uppercase tracking-widest">Settlement Complete</div>
            <div className="text-xs text-emerald-500/70 mt-1">Routed via Pan-African Payment System</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">PAPSS Routing ID</div>
              <div className="text-sm font-mono text-white">{tradeResult.settlementId}</div>
            </div>
            <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Exchange Rate Applied</div>
              <div className="text-sm font-mono text-[#D4AF37]">1 NGN = {tradeResult.rate} {tradeResult.targetCurrency}</div>
            </div>
          </div>

          <div className="bg-black p-4 rounded border border-zinc-800 flex justify-between items-center">
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Debited (Local)</div>
              <div className="text-xl font-mono text-red-400">-₦{tradeResult.amountNGN.toLocaleString()}</div>
            </div>
            <ArrowRightLeft className="w-6 h-6 text-zinc-600" />
            <div className="text-right">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Credited (Destination)</div>
              <div className="text-xl font-mono text-emerald-400">+{tradeResult.targetAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} {tradeResult.targetCurrency}</div>
            </div>
          </div>

          {tradeResult.rwaTokenId && (
            <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-4 rounded flex items-start gap-4">
              <div className="p-2 bg-black rounded border border-[#D4AF37]/50">
                <Lock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                  RWA Token Minted
                </div>
                <div className="text-sm font-mono text-white">{tradeResult.rwaTokenId}</div>
                <div className="text-[10px] text-zinc-400 mt-1">Invoice successfully factored. Liquidity unlocked.</div>
              </div>
            </div>
          )}

          <button 
            onClick={() => {
              setTradeResult(null);
              setTradeData({ counterpartyName: '', counterpartyCountry: 'ZAF', amountNGN: '', invoiceHash: '' });
            }}
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold uppercase tracking-widest py-3 rounded transition-colors"
          >
            Execute New Trade
          </button>
        </motion.div>
      )}
    </div>
  );
};
