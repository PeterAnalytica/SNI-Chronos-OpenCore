/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { motion } from "framer-motion";
import { Applicant } from "../../../types";

interface RecruitmentTrackerProps {
  applicants: Applicant[];
}

export const RecruitmentTracker = ({ applicants }: RecruitmentTrackerProps) => {
  return (
    <div className="mt-12 bg-slate-900/40 rounded-3xl border border-slate-800 p-8 shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-2xl font-bold text-white">Pioneer Talent Pipeline</h3>
          <p className="text-slate-400 text-sm mt-1">Lead Fullstack Software Architect (Ikeja/Ota)</p>
        </div>
        <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest">
          {applicants.length} Active Candidates
        </div>
      </div>

      {/* 🧬 APPLICANT MATRIX */}
      <div className="space-y-4">
        {applicants.map((candidate, index) => (
          <motion.div 
            key={candidate.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800 hover:border-blue-900/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-900 rounded-full flex items-center justify-center font-bold text-slate-400">
                {candidate.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-slate-200 group-hover:text-blue-400 transition-colors">{candidate.name}</p>
                <p className="text-xs text-slate-500 font-mono">{candidate.experience} Years • Stack: {candidate.stack}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* Technical Score (Simulated from AI vetting) */}
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase font-bold">Vetting Score</p>
                <p className={`text-lg font-black ${candidate.score > 85 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {candidate.score}%
                </p>
              </div>
              <button className="px-4 py-2 bg-slate-800 hover:bg-blue-600 text-white text-xs font-bold rounded-lg transition-all">
                Review Profile
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
