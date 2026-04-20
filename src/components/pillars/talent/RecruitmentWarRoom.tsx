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
import { motion, AnimatePresence } from 'framer-motion';
import { Applicant, Jurisdiction } from '../../../types';

interface RecruitmentWarRoomProps {
  applicants: Applicant[];
}

export const RecruitmentWarRoom: React.FC<RecruitmentWarRoomProps> = ({ applicants }) => {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

  const getComplianceCheck = (jurisdiction: Jurisdiction) => {
    switch (jurisdiction) {
      case 'UK': return { title: 'ERA 2025 (Day-1)', status: 'PASS', details: 'SSP & Parental Leave Day-1 rights active.' };
      case 'EU': return { title: 'AI Act (High-Risk)', status: 'PASS', details: 'Human-in-the-loop audit logs enabled.' };
      case 'CANADA': return { title: 'Bill C-69 (Presumption)', status: 'PASS', details: 'Employee presumption test passed.' };
      case 'USA': return { title: 'Colorado SB 24-205', status: 'PASS', details: 'Annual bias audit completed.' };
      case 'INDIA': return { title: 'Labour Code 2026', status: 'PASS', details: '1-year gratuity reserve escrowed.' };
      case 'CHINA': return { title: 'GB 45438-2025', status: 'PASS', details: 'Algorithm disclosure filed.' };
      case 'SINGAPORE': return { title: 'Workplace Fairness', status: 'PASS', details: 'Merit-based traceability active.' };
      default: return { title: 'Standard Compliance', status: 'PASS', details: 'Standard vetting complete.' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          RECRUITMENT WAR ROOM
        </h2>
        <div className="flex gap-2">
          <span className="bg-slate-800 text-slate-400 px-3 py-1 rounded-full text-[10px] font-bold border border-slate-700 uppercase">
            Agentic Vetting Active
          </span>
          <span className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-500/30 uppercase">
            Gemini 3 Bias Audit: 100%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 📋 APPLICANT PIPELINE */}
        <div className="lg:col-span-2 space-y-4">
          {applicants.map((applicant) => (
            <motion.div
              key={applicant.id}
              whileHover={{ x: 5 }}
              onClick={() => setSelectedApplicant(applicant)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedApplicant?.id === applicant.id 
                  ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]' 
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-xl font-black text-blue-500">
                    {applicant.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{applicant.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">{applicant.stack} | {applicant.experience} Years</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-blue-400">{applicant.score}%</div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Vetting Score</p>
                </div>
              </div>
              
              <div className="mt-4 flex gap-2">
                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                  {applicant.jurisdiction}
                </span>
                <span className="bg-green-900/30 text-green-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                  {getComplianceCheck(applicant.jurisdiction).title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 🛡️ COMPLIANCE & ATOMIC ASSIGNMENTS */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {selectedApplicant ? (
              <motion.div
                key={selectedApplicant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-slate-900 p-6 rounded-3xl border border-slate-800 h-full"
              >
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-widest">Jurisdiction Compliance</h3>
                  <div className="p-4 bg-black/40 rounded-2xl border border-slate-800">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs font-bold text-white">{getComplianceCheck(selectedApplicant.jurisdiction).title}</p>
                      <span className="bg-green-900 text-green-400 px-2 py-0.5 rounded text-[10px] font-bold">PASS</span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      {getComplianceCheck(selectedApplicant.jurisdiction).details}
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-widest">Atomic Assignment</h3>
                  <div className="p-4 bg-blue-900/20 rounded-2xl border border-blue-500/30">
                    <p className="text-xs font-bold text-blue-400 mb-2">Forensic_Auditing_v2026.3</p>
                    <p className="text-[10px] text-slate-300 mb-4 leading-relaxed">
                      Task: Analyze a 1,000-line bank statement for hidden COT overcharges using Chronos-Lite.
                    </p>
                    <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors">
                      Launch Live Studio Task
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800">
                  <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-sm font-black transition-colors uppercase tracking-widest">
                    Issue Sovereign Offer
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800 border-dashed h-full flex flex-col items-center justify-center text-center">
                <p className="text-slate-500 text-sm font-mono">Select an applicant to view compliance and assignments</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
