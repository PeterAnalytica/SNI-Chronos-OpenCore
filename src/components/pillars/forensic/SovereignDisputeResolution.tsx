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
import { Gavel, CheckCircle, AlertOctagon, Clock } from 'lucide-react';

interface Dispute {
  id: string;
  project: string;
  issue: string;
  status: 'pending' | 'resolved' | 'escalated';
}

const MOCK_DISPUTES: Dispute[] = [
  { id: 'D-001', project: 'Lagos-Calabar Rail', issue: 'Material Cost Variance', status: 'pending' },
  { id: 'D-002', project: 'Abuja Power Grid', issue: 'Contractor Delay', status: 'resolved' },
];

export const SovereignDisputeResolution: React.FC = () => {
  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
        <Gavel className="w-4 h-4 text-amber-400" />
        Sovereign Dispute Resolution (SDR)
      </h3>

      <div className="space-y-4">
        {MOCK_DISPUTES.map((dispute) => (
          <div key={dispute.id} className="bg-black p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-white">{dispute.project}</p>
              <p className="text-xs text-zinc-400 font-mono">{dispute.issue}</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
              dispute.status === 'resolved' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-amber-900/50 text-amber-400'
            }`}>
              {dispute.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
