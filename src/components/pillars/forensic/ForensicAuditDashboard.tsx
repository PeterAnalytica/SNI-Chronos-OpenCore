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
import { ShieldAlert, TrendingDown, CheckCircle2 } from 'lucide-react';

export const ForensicAuditDashboard: React.FC = () => {
  const projects = [
    { name: 'Lagos-Calabar Coastal Rail', leakage: 0.02, status: 'CLEARED' },
    { name: 'Abuja-Kano Expressway', leakage: 0.15, status: 'FLAGGED' },
    { name: 'Port Harcourt Refinery', leakage: 0.05, status: 'CLEARED' },
  ];

  return (
    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-4">
      <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 text-red-400" />
        Forensic Audit Dashboard (FAaaS)
      </h3>
      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.name} className="flex justify-between items-center bg-black p-3 rounded border border-zinc-800">
            <div>
              <p className="text-xs font-bold text-white">{project.name}</p>
              <p className="text-[10px] text-zinc-500">Leakage: {(project.leakage * 100).toFixed(0)}%</p>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${project.status === 'CLEARED' ? 'bg-emerald-900/20 text-emerald-400' : 'bg-red-900/20 text-red-400'}`}>
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
