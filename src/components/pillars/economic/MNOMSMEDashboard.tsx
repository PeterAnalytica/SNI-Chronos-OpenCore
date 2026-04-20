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
import { getMSMEScore, MNOMSMEScore } from '../../../services/mnoIntegrationService';
import { Search, Zap, ShieldCheck, AlertCircle } from 'lucide-react';

export const MNOMSMEDashboard: React.FC = () => {
  const [msmeId, setMsmeId] = useState('');
  const [score, setScore] = useState<MNOMSMEScore | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!msmeId) return;
    setLoading(true);
    const result = await getMSMEScore(msmeId);
    setScore(result);
    setLoading(false);
  };

  return (
    <div className="glass-card p-6 border border-zinc-800 space-y-4">
      <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
        <Zap className="w-4 h-4 text-emerald-400" />
        MNO-MSME Data Axis
      </h3>
      <div className="flex gap-2">
        <input
          type="text"
          value={msmeId}
          onChange={(e) => setMsmeId(e.target.value)}
          placeholder="Enter MSME ID"
          className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-widest px-4 py-2 rounded transition-colors"
        >
          {loading ? '...' : <Search className="w-4 h-4" />}
        </button>
      </div>
      {score && (
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-zinc-500 uppercase">Forensic Score</span>
            <span className="text-xl font-black text-emerald-400 font-mono">{score.score}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-zinc-500 uppercase">Risk Level</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${score.riskLevel === 'LOW' ? 'bg-emerald-900/20 text-emerald-400' : 'bg-red-900/20 text-red-400'}`}>
              {score.riskLevel}
            </span>
          </div>
          <p className="text-[10px] text-zinc-600 font-mono">Last Updated: {new Date(score.lastUpdated).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};
