/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { FORENSIC_AUDITOR_SKILLS } from "../../../constants/skills";

export const SkillsMatrix = () => {
  return (
    <div className="mt-12 bg-slate-900/40 rounded-3xl border border-slate-800 p-8 shadow-2xl">
      <h3 className="text-2xl font-bold text-white mb-8">Forensic Auditor Competency Matrix</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FORENSIC_AUDITOR_SKILLS.map((item) => (
          <div key={item.category} className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-lg font-bold text-blue-400">{item.category}</h4>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-900 px-2 py-1 rounded">
                {item.utility}
              </span>
            </div>
            <ul className="space-y-2">
              {item.skills.map((skill) => (
                <li key={skill} className="text-sm text-slate-300 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
