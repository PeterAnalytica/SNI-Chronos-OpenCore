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
import { VaultTransition } from '../core/VaultTransition';
import { Shield, CreditCard, ArrowRight } from 'lucide-react';

// Mock verification function matching the user's snippet
async function verifySovereignPayment(transactionId: string, expectedAmount: number) {
  console.log(`Verifying transaction ${transactionId} for ₦${expectedAmount}...`);
  // Simulate network delay for verification
  await new Promise(resolve => setTimeout(resolve, 1500));
  return true; // Assume success for demo
}

export function PaymentComponent() {
  const [showTransition, setShowTransition] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const onPaymentComplete = async (response: any) => {
    if (response.status === "successful") {
      setShowTransition(true); // 🚀 Start the animation

      // 1. Run the verification logic (from previous step)
      const isLegit = await verifySovereignPayment(response.transaction_id, 5000);

      if (isLegit) {
        // 2. Wait for the animation to look "thorough" (e.g., 2.5 seconds)
        setTimeout(() => {
          console.log(`Redirecting to: https://vault.acasovereign.online/auth/callback?token=${response.tx_ref}`);
          // window.location.href = `https://vault.acasovereign.online/auth/callback?token=${response.tx_ref}`;
          
          // Reset for demo purposes
          setTimeout(() => setShowTransition(false), 1000);
        }, 2500);
      } else {
        setShowTransition(false);
        alert("Payment verification failed. Sovereign Vault remains locked.");
      }
    }
  };

  const payWithFlutterwave = () => {
    setIsProcessing(true);
    // Simulate Flutterwave popup and successful payment after a short delay
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentComplete({
        status: "successful",
        transaction_id: "FLW_TX_" + Math.floor(Math.random() * 1000000),
        tx_ref: "SOV_REF_" + Date.now()
      });
    }, 1200);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {showTransition && <VaultTransition />}
      
      <div className="bg-[#0a0a0a] border border-green-900/50 rounded-2xl p-8 shadow-2xl shadow-green-900/20 text-gray-300 font-mono">
        <div className="flex items-center justify-center mb-6">
          <Shield className="w-12 h-12 text-green-500" strokeWidth={1.5} />
        </div>
        
        <h2 className="text-2xl font-bold text-center text-white mb-2 tracking-tight">
          Sovereign Vault Access
        </h2>
        <p className="text-sm text-center text-gray-400 mb-8">
          Secure identity verification and immutable ledgering via SIL Ltd.
        </p>

        <div className="space-y-4 mb-8">
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-gray-500">Service</span>
            <span className="text-white font-medium">Vault Unlocking</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-gray-500">TechReg Fee</span>
            <span className="text-white font-medium">₦1,000.00</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-gray-500">VAT (7.5%)</span>
            <span className="text-white font-medium">₦75.00</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-gray-400 font-bold">Total Due</span>
            <span className="text-green-400 font-bold text-xl">₦5,000.00</span>
          </div>
        </div>

        <button 
          onClick={payWithFlutterwave}
          disabled={isProcessing}
          className="w-full group relative flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-black font-bold py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_2s_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
          
          {isProcessing ? (
            <span className="animate-pulse flex items-center gap-2">
              <CreditCard className="w-5 h-5 animate-bounce" /> Processing...
            </span>
          ) : (
            <>
              <CreditCard className="w-5 h-5" />
              <span>Unlock Vault</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
        
        <p className="text-xs text-center text-gray-600 mt-6 uppercase tracking-widest">
          Secured by Sovereign Infrastructure Logic
        </p>
      </div>
    </div>
  );
}
