/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { EXPANSION_REGIONS } from '../../../lib/sovereign/regions';
import { ForensicAuditDashboard } from '../forensic/ForensicAuditDashboard';
import { DiasporaInvestmentBridge } from '../economic/DiasporaInvestmentBridge';
import { PolicySimulator } from '../forensic/PolicySimulator';
import { TrustHandshake } from '../forensic/TrustHandshake';
import { ProbityLedger } from '../forensic/ProbityLedger';
import { SovereignDisputeResolution } from '../forensic/SovereignDisputeResolution';
import { JurisdictionalRouter } from '../forensic/JurisdictionalRouter';
import { StrikeCommandCenter } from './StrikeCommandCenter';

export const GlobalOperationsDashboard = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-500';
      case 'compliant': return 'bg-green-500';
      default: return 'bg-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      <JurisdictionalRouter />
      <StrikeCommandCenter />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ForensicAuditDashboard />
        <DiasporaInvestmentBridge />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PolicySimulator />
        <TrustHandshake />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProbityLedger />
        <SovereignDisputeResolution />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {EXPANSION_REGIONS.map((region) => (
          <div key={region.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <span className="font-bold text-white">{region.name}</span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${getStatusColor(region.status)}`} />
              <span className="text-xs text-slate-400 uppercase tracking-widest">{region.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
