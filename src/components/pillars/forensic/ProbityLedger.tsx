/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { ShieldCheck, Lock, FileText, Hash } from 'lucide-react';

interface LedgerEntry {
  id: string;
  timestamp: string;
  action: string;
  hash: string;
  actor: string;
}

const MOCK_LEDGER: LedgerEntry[] = [
  { id: '001', timestamp: '2026-04-04 06:15:00', action: 'FAaaS Audit Cleared: Rail Project', hash: '0x8f2a...c9e1', actor: 'SNI-Forensic-Engine' },
  { id: '002', timestamp: '2026-04-04 06:18:22', action: 'Diaspora Investment Verified: London Node', hash: '0x4a1b...f2d3', actor: 'SNV-Vault-Enclave' },
  { id: '003', timestamp: '2026-04-04 06:20:05', action: 'Policy Simulation: CIT Reduction', hash: '0x9c3d...a1b2', actor: 'SNI-Policy-Simulator' },
  { id: '004', timestamp: '2026-04-04 06:22:45', action: 'Trust Handshake: MSME Credit Score', hash: '0x7e5f...b8c9', actor: 'AfCFTA-PAPSS-Bridge' },
];

export const ProbityLedger: React.FC = () => {
  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
        <Lock className="w-4 h-4 text-emerald-400" />
        Sovereign Probity Ledger (Immutable Archive)
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="text-zinc-500 uppercase">
            <tr>
              <th className="p-2">Timestamp</th>
              <th className="p-2">Action</th>
              <th className="p-2">Actor</th>
              <th className="p-2">SHA-256 Hash</th>
            </tr>
          </thead>
          <tbody className="text-zinc-300">
            {MOCK_LEDGER.map((entry) => (
              <tr key={entry.id} className="border-t border-zinc-800 hover:bg-zinc-900">
                <td className="p-2">{entry.timestamp}</td>
                <td className="p-2 text-white font-bold">{entry.action}</td>
                <td className="p-2">{entry.actor}</td>
                <td className="p-2 text-emerald-500">{entry.hash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
