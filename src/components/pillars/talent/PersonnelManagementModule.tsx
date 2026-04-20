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

export const PersonnelManagementModule = () => {
  return (
    <div className="space-y-4">
      {EXPANSION_REGIONS.map((region) => (
        <div key={region.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
          <span className="font-bold text-white">{region.name} Office</span>
          <div className="text-xs text-slate-400">
            {region.status === 'active' ? 'Fully Staffed' : 'Recruiting'}
          </div>
        </div>
      ))}
    </div>
  );
};
