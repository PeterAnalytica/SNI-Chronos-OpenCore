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
import { captureLead } from '../../lib/asi/chronos';

export default function Waitlist() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [intent, setIntent] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SUBMITTING');
    
    const result = await captureLead({ name, email, intent });
    
    if (result.success) {
      setStatus('SUCCESS');
      setName('');
      setEmail('');
      setIntent('');
    } else {
      setStatus('ERROR');
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full border border-green-900 p-8 rounded-lg bg-black/80 shadow-2xl">
        <h1 className="text-2xl font-bold mb-4 uppercase tracking-widest">
          🛡️ SIL LTD: SOVEREIGN QUEUE
        </h1>
        <p className="text-sm mb-6 text-green-700">
          The Phase 1 Pilot (50/50 Users) is reaching maximum capacity. 
          Join the Priority Queue for the Phase 2 DPI Expansion.
        </p>
        
        {status === 'SUCCESS' ? (
          <div className="bg-green-900/20 border border-green-500 p-4 text-center">
            <p className="font-bold">APPLICATION RECEIVED</p>
            <p className="text-xs mt-2 text-green-400">The Commander will review your intent. Stand by for the Sovereign Welcome email.</p>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="ENTER FULL NAME" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border border-green-900 p-3 text-green-400 focus:border-green-400 outline-none"
              required
            />
            <input 
              type="email" 
              placeholder="ENTER SECURE EMAIL" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-green-900 p-3 text-green-400 focus:border-green-400 outline-none"
              required
            />
            <textarea 
              placeholder="STATE YOUR INTENT (Why do you need Sovereign Rails?)" 
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              className="w-full bg-black border border-green-900 p-3 text-green-400 focus:border-green-400 outline-none min-h-[100px]"
              required
            />
            <button 
              type="submit"
              disabled={status === 'SUBMITTING'}
              className="w-full bg-green-900 text-black font-bold py-3 hover:bg-green-400 transition-colors uppercase disabled:opacity-50"
            >
              {status === 'SUBMITTING' ? 'TRANSMITTING...' : 'JOIN PILOT'}
            </button>
            {status === 'ERROR' && (
              <p className="text-red-500 text-xs text-center mt-2">Transmission failed. Please try again.</p>
            )}
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-green-900 text-[10px] text-green-800">
          <p>CLASSIFICATION: TECHREG / HYBRID ERP v2026.2</p>
          <p>DATA PROTECTION: NDPC COMPLIANT (vNIN MANDATED)</p>
        </div>
      </div>
    </div>
  );
}
