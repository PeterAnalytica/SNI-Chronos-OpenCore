/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

/**
 * FILE_PATH: /src/components/SovereignDataBridgeAgreement.tsx
 * PURPOSE: Secure legal agreement for PoV data access.
 * LAST_AUDIT_STAMP: (RC: 9394642)
 */

import React from 'react';
import { Shield, Lock, FileText } from 'lucide-react';

interface Props {
  onAccept: () => void;
  onDecline: () => void;
}

export const SovereignDataBridgeAgreement: React.FC<Props> = ({ onAccept, onDecline }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
      <div className="bg-zinc-950 border border-[#d4af37]/30 rounded-2xl p-8 max-w-2xl w-full space-y-6">
        <div className="flex items-center gap-3 text-[#d4af37]">
          <FileText className="w-8 h-8" />
          <h2 className="text-2xl font-black uppercase tracking-tighter">Sovereign Data-Bridge Agreement</h2>
        </div>

        <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 text-sm text-zinc-400 space-y-4 max-h-96 overflow-y-auto">
          <p>By clicking "Accept", you authorize SIL Ltd to initiate a 7-day read-only PoV data bridge for Chronos Forensic Auditing.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Data Sovereignty:</strong> All data remains on-soil (Nigeria Node).</li>
            <li><strong>Cryptographic Masking:</strong> All PII is masked before ingestion.</li>
            <li><strong>Zero-Knowledge:</strong> SIL Ltd does not store raw PII.</li>
            <li><strong>Audit Logging:</strong> All access is logged to the Probity Ledger (RC: 9394642).</li>
          </ul>
          <p className="font-bold text-white">This agreement is compliant with NDPA 2023.</p>
        </div>

        <div className="flex gap-4">
          <button onClick={onDecline} className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition-colors">
            Decline
          </button>
          <button onClick={onAccept} className="flex-1 py-3 bg-[#d4af37] hover:bg-[#b5952f] text-black font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" /> Accept & Initiate
          </button>
        </div>
      </div>
    </div>
  );
};
