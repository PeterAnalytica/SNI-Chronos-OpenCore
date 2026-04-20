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
import { GraduationCap, Users, Award, TrendingUp, Search, ShieldCheck } from 'lucide-react';

const COHORTS = [
  { id: 'c1', name: 'Q2 2026 Corporate Compliance', type: 'Corporate', students: 12, revenue: '₦6,000,000', status: 'Active' },
  { id: 'c2', name: 'SIL Internal Engineering Pipeline', type: 'Intern', students: 45, revenue: '₦2,250,000', status: 'Active' },
  { id: 'c3', name: 'NDPA 2023 Auditors Masterclass', type: 'Corporate', students: 8, revenue: '₦4,000,000', status: 'Enrolling' },
];

export const SovereignLabManager: React.FC = () => {
  const [selectedCohort, setSelectedCohort] = useState(COHORTS[0].id);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#112240] p-4 rounded-xl border border-[#d4af37]/20">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-4 h-4 text-[#d4af37]" />
            <h3 className="text-xs font-bold text-[#8892b0] uppercase tracking-wider">Total Enrolled</h3>
          </div>
          <p className="text-2xl font-black text-white">65</p>
        </div>
        <div className="bg-[#112240] p-4 rounded-xl border border-[#d4af37]/20">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold text-[#8892b0] uppercase tracking-wider">YTD Revenue</h3>
          </div>
          <p className="text-2xl font-black text-white">₦12.25M</p>
        </div>
        <div className="bg-[#112240] p-4 rounded-xl border border-[#d4af37]/20">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-bold text-[#8892b0] uppercase tracking-wider">Certificates Minted</h3>
          </div>
          <p className="text-2xl font-black text-white">142</p>
        </div>
        <div className="bg-[#112240] p-4 rounded-xl border border-[#d4af37]/20">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-purple-400" />
            <h3 className="text-xs font-bold text-[#8892b0] uppercase tracking-wider">Pipeline Placements</h3>
          </div>
          <p className="text-2xl font-black text-white">18</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-[#112240] rounded-xl border border-[#d4af37]/20 overflow-hidden">
          <div className="p-4 border-b border-[#d4af37]/10 bg-[#0a192f]">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Cohorts</h3>
          </div>
          <div className="p-2 space-y-2">
            {COHORTS.map(cohort => (
              <button
                key={cohort.id}
                onClick={() => setSelectedCohort(cohort.id)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  selectedCohort === cohort.id 
                    ? 'bg-[#d4af37]/10 border-[#d4af37] shadow-[0_0_10px_rgba(212,175,55,0.1)]' 
                    : 'bg-[#0a192f] border-transparent hover:border-[#d4af37]/30'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    cohort.type === 'Corporate' ? 'bg-blue-900/50 text-blue-400' : 'bg-emerald-900/50 text-emerald-400'
                  }`}>
                    {cohort.type}
                  </span>
                  <span className="text-[10px] text-[#8892b0]">{cohort.status}</span>
                </div>
                <p className={`text-xs font-bold ${selectedCohort === cohort.id ? 'text-[#d4af37]' : 'text-white'}`}>
                  {cohort.name}
                </p>
                <div className="flex justify-between items-center mt-2 text-[10px] text-[#8892b0] font-mono">
                  <span>{cohort.students} Students</span>
                  <span>{cohort.revenue}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#112240] rounded-xl border border-[#d4af37]/20 p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">Cohort Management</h2>
              <p className="text-xs text-[#8892b0] font-mono mt-1">Manage curriculum, grades, and cryptographic certifications.</p>
            </div>
            <button className="px-4 py-2 bg-[#d4af37] hover:bg-[#b5952f] text-[#0a192f] text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Mint Certificates
            </button>
          </div>

          <div className="bg-[#0a192f] border border-[#d4af37]/10 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Search className="w-4 h-4 text-[#8892b0]" />
              <input 
                type="text" 
                placeholder="Search students by MAu-Sig or Name..." 
                className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-[#8892b0]"
              />
            </div>
            
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-[10px] text-[#8892b0] uppercase tracking-wider border-b border-[#d4af37]/10">
                  <th className="pb-2 font-medium">Student Name</th>
                  <th className="pb-2 font-medium">Progress</th>
                  <th className="pb-2 font-medium">Exam Score</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-xs">
                <tr className="border-b border-[#d4af37]/5">
                  <td className="py-3 text-white font-medium">Adebayo O.</td>
                  <td className="py-3"><div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="w-[100%] h-full bg-emerald-500"></div></div></td>
                  <td className="py-3 text-emerald-400 font-mono">94%</td>
                  <td className="py-3"><span className="text-[10px] px-2 py-1 bg-emerald-900/30 text-emerald-400 rounded">Ready to Mint</span></td>
                </tr>
                <tr className="border-b border-[#d4af37]/5">
                  <td className="py-3 text-white font-medium">Sarah J.</td>
                  <td className="py-3"><div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="w-[60%] h-full bg-blue-500"></div></div></td>
                  <td className="py-3 text-[#8892b0] font-mono">--</td>
                  <td className="py-3"><span className="text-[10px] px-2 py-1 bg-blue-900/30 text-blue-400 rounded">In Progress</span></td>
                </tr>
                <tr>
                  <td className="py-3 text-white font-medium">Michael T.</td>
                  <td className="py-3"><div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="w-[100%] h-full bg-emerald-500"></div></div></td>
                  <td className="py-3 text-emerald-400 font-mono">88%</td>
                  <td className="py-3"><span className="text-[10px] px-2 py-1 bg-emerald-900/30 text-emerald-400 rounded">Ready to Mint</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
