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
import { CreditCard, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface FlutterwavePaymentModuleProps {
  vNIN: string;
}

const FlutterwavePaymentModule: React.FC<FlutterwavePaymentModuleProps> = ({ vNIN }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch('/api/payment/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 50000,
          email: 'user@example.com', // Should be dynamic
          tx_ref: 'user_id_123' // Should be dynamic
        })
      });
      const data = await response.json();
      if (data.status === 'success') {
        window.location.href = data.data.link;
      } else {
        throw new Error('Payment initiation failed.');
      }
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl h-full flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-5"><CreditCard className="w-32 h-32 text-orange-500" /></div>
      <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2 relative z-10">
        <Zap className="w-4 h-4" /> Flutterwave Payment Gateway
      </h2>
      
      <div className="flex-1 flex flex-col justify-between relative z-10">
        <div className="space-y-6">
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Identity provisionally verified via Merchant Bridge. Proceed to payment.
          </p>
          
          <div className="p-4 bg-black/50 border border-zinc-800 rounded font-mono text-[10px] text-zinc-500 space-y-2">
            <p className="text-yellow-500 flex items-center gap-2"><ShieldCheck className="w-3 h-3" /> Provisionally Verified Identity (MOCK)</p>
            <p>vNIN: {vNIN}</p>
            <p>Amount: ₦50,000.00</p>
            <p>Service: AaaS Subscription</p>
            <p className="text-zinc-600 italic mt-2 border-t border-zinc-800 pt-2">Note: No live NIMC API calls were made. No financial liabilities incurred.</p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {isPaid && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Payment Successful</p>
                <p className="text-[9px] text-zinc-400 font-mono mt-1">Receipt: FLW-TX-{Math.floor(Math.random() * 1000000)}</p>
              </div>
            </div>
          )}
          
          <button 
            onClick={handlePayment}
            disabled={isProcessing || isPaid}
            className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-white font-black uppercase tracking-widest text-[10px] rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <><Zap className="w-4 h-4 animate-spin" /> Processing Payment...</>
            ) : isPaid ? (
              <><CheckCircle2 className="w-4 h-4" /> Paid via Flutterwave</>
            ) : (
              <><CreditCard className="w-4 h-4" /> Pay ₦50,000.00</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlutterwavePaymentModule;
