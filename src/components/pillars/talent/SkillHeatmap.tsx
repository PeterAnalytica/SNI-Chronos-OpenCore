/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { Skill } from "../../../types";

interface SkillHeatmapProps {
  skillData: Skill[];
}

export const SkillHeatmap = ({ skillData }: SkillHeatmapProps) => {
  return (
    <div className="p-6 bg-slate-900 rounded-3xl border border-slate-800">
      <h3 className="text-xl font-black text-blue-400 mb-6">SOVEREIGN SKILL MATCH</h3>
      <div className="space-y-4">
        {skillData.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span>{skill.name}</span>
              <span className="text-blue-300">{skill.score}%</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-blue-500 h-full transition-all duration-1000" 
                style={{ width: `${skill.score}%` }} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
