/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Map, 
  Users, 
  TrendingUp, 
  Satellite, 
  ShieldCheck, 
  Search, 
  Filter, 
  ChevronRight, 
  Activity,
  Globe,
  Building2,
  Zap
} from 'lucide-react';

interface WardData {
  id: string;
  name: string;
  lga: string;
  state: string;
  prosperityIndex: number;
  talentMapped: number;
  projectsActive: number;
  satelliteVerified: boolean;
  revenueGenerated: string;
}

const MOCK_WARDS: WardData[] = [
  { id: 'W001', name: 'Eti-Osa I', lga: 'Eti-Osa', state: 'Lagos', prosperityIndex: 88, talentMapped: 420, projectsActive: 12, satelliteVerified: true, revenueGenerated: '₦45.2M' },
  { id: 'W002', name: 'Ikeja G.R.A', lga: 'Ikeja', state: 'Lagos', prosperityIndex: 92, talentMapped: 850, projectsActive: 8, satelliteVerified: true, revenueGenerated: '₦120.5M' },
  { id: 'W003', name: 'Maitama', lga: 'AMAC', state: 'FCT', prosperityIndex: 95, talentMapped: 980, projectsActive: 5, satelliteVerified: true, revenueGenerated: '₦210.8M' },
  { id: 'W004', name: 'Asokoro', lga: 'AMAC', state: 'FCT', prosperityIndex: 91, talentMapped: 720, projectsActive: 7, satelliteVerified: true, revenueGenerated: '₦185.3M' },
  { id: 'W005', name: 'Port Harcourt I', lga: 'PHALGA', state: 'Rivers', prosperityIndex: 78, talentMapped: 310, projectsActive: 15, satelliteVerified: false, revenueGenerated: '₦32.1M' },
  { id: 'W006', name: 'Kano Central', lga: 'Kano Municipal', state: 'Kano', prosperityIndex: 65, talentMapped: 150, projectsActive: 22, satelliteVerified: false, revenueGenerated: '₦12.4M' },
];

export const SovereignWardLedger: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWard, setSelectedWard] = useState<WardData | null>(null);
  const [filterState, setFilterState] = useState('All');

  const filteredWards = MOCK_WARDS.filter(w => {
    const matchesSearch = w.name.toLowerCase().includes(searchTerm.toLowerCase()) || w.lga.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterState === 'All') return matchesSearch;
    if (filterState === 'SWDC') {
      const swStates = ['Lagos', 'Oyo', 'Ogun', 'Ondo', 'Osun', 'Ekiti'];
      return matchesSearch && swStates.includes(w.state);
    }
    if (filterState === 'NDDC') {
      const ndStates = ['Rivers', 'Delta', 'Akwa Ibom', 'Bayelsa', 'Cross River', 'Edo', 'Abia', 'Imo', 'Ondo'];
      return matchesSearch && ndStates.includes(w.state);
    }
    
    return matchesSearch && w.state === filterState;
  });

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#d4af37]/20 border border-[#d4af37]/30 rounded-xl">
            <Map className="w-6 h-6 text-[#d4af37]" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Ward Ledger
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              8,809 Wards | Talent Mapping | Prosperity Index
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-[#112240] border border-[#d4af37]/20 px-4 py-2 rounded-xl flex items-center gap-3">
            <Users className="w-4 h-4 text-blue-400" />
            <div>
              <p className="text-[8px] text-zinc-500 uppercase font-mono">Global Talent Mapped</p>
              <p className="text-sm font-black text-white font-mono">3,430 / 8.8M</p>
            </div>
          </div>
          <div className="bg-[#112240] border border-[#d4af37]/20 px-4 py-2 rounded-xl flex items-center gap-3">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-[8px] text-zinc-500 uppercase font-mono">Avg Prosperity Index</p>
              <p className="text-sm font-black text-white font-mono">74.2%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        {/* Ward List */}
        <div className="lg:col-span-2 bg-[#112240] border border-[#d4af37]/10 rounded-xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-zinc-800 flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search Wards or LGAs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#0a192f] border border-zinc-800 rounded-lg py-2 pl-10 pr-4 text-xs text-white outline-none focus:border-[#d4af37]/50"
              />
            </div>
            <select 
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
              className="bg-[#0a192f] border border-zinc-800 rounded-lg py-2 px-4 text-xs text-white outline-none"
            >
              <option value="All">All States</option>
              <option value="Lagos">Lagos</option>
              <option value="FCT">FCT</option>
              <option value="Rivers">Rivers</option>
              <option value="Kano">Kano</option>
              <option value="SWDC">SWDC Oversight</option>
              <option value="NDDC">NDDC Oversight</option>
            </select>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-[#112240] z-10">
                <tr className="border-b border-zinc-800">
                  <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase italic">Ward / LGA</th>
                  <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase italic text-center">Prosperity</th>
                  <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase italic text-center">Talent</th>
                  <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase italic text-center">Satellite</th>
                  <th className="p-4 text-[10px] font-mono text-zinc-500 uppercase italic text-right">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {filteredWards.map((ward) => (
                  <tr 
                    key={ward.id}
                    onClick={() => setSelectedWard(ward)}
                    className={`border-b border-zinc-800/50 cursor-pointer transition-colors hover:bg-[#d4af37]/5 ${selectedWard?.id === ward.id ? 'bg-[#d4af37]/10' : ''}`}
                  >
                    <td className="p-4">
                      <p className="text-sm font-bold text-white">{ward.name}</p>
                      <p className="text-[10px] text-zinc-500 uppercase font-mono">{ward.lga}, {ward.state}</p>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`text-xs font-mono font-bold ${ward.prosperityIndex > 80 ? 'text-emerald-400' : ward.prosperityIndex > 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                          {ward.prosperityIndex}%
                        </span>
                        <div className="w-12 bg-zinc-800 h-1 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${ward.prosperityIndex > 80 ? 'bg-emerald-500' : ward.prosperityIndex > 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${ward.prosperityIndex}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <p className="text-xs font-mono text-white">{ward.talentMapped}</p>
                      <p className="text-[8px] text-zinc-500 uppercase">/ 1,000</p>
                    </td>
                    <td className="p-4 text-center">
                      {ward.satelliteVerified ? (
                        <div className="flex items-center justify-center gap-1 text-emerald-400">
                          <Satellite className="w-3 h-3" />
                          <span className="text-[8px] font-bold uppercase">Verified</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-1 text-zinc-600">
                          <Satellite className="w-3 h-3" />
                          <span className="text-[8px] font-bold uppercase">Pending</span>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <p className="text-xs font-mono font-bold text-[#d4af37]">{ward.revenueGenerated}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ward Intelligence Detail */}
        <div className="lg:col-span-1 bg-[#0a192f] border border-[#d4af37]/20 rounded-xl p-6 flex flex-col overflow-hidden relative">
          <AnimatePresence mode="wait">
            {selectedWard ? (
              <motion.div 
                key={selectedWard.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 flex-1 flex flex-col"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">{selectedWard.name}</h3>
                    <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{selectedWard.id} • {selectedWard.state} Node</p>
                  </div>
                  <div className="p-2 bg-emerald-900/20 border border-emerald-500/30 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#112240] p-4 rounded-xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Active Projects</p>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-400" />
                      <span className="text-lg font-black text-white font-mono">{selectedWard.projectsActive}</span>
                    </div>
                  </div>
                  <div className="bg-[#112240] p-4 rounded-xl border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Talent Density</p>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-purple-400" />
                      <span className="text-lg font-black text-white font-mono">{(selectedWard.talentMapped / 10).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#112240] p-6 rounded-xl border border-[#d4af37]/10 space-y-4">
                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest border-b border-zinc-800 pb-2">Contract-to-Concrete Verification</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-zinc-500 uppercase">Satellite Hash</span>
                      <span className="text-[10px] text-blue-400 font-mono">0x7f3a...{selectedWard.id}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-zinc-500 uppercase">Physical Progress</span>
                      <span className="text-[10px] text-emerald-400 font-bold">85.4%</span>
                    </div>
                    <div className="w-full bg-[#0a192f] rounded-full h-1.5 overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[85%]"></div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-end">
                  <button className="w-full bg-[#d4af37] text-[#0a192f] font-black uppercase tracking-widest py-3 rounded-xl transition-all shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2">
                    <Activity className="w-4 h-4" /> Initiate Ward Audit
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-6 bg-[#112240] rounded-full border border-zinc-800">
                  <Map className="w-12 h-12 text-zinc-700" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest">Select a Ward</h4>
                  <p className="text-xs text-zinc-500 max-w-[200px] mx-auto">Select a ward from the ledger to view real-time prosperity intelligence and satellite verification.</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
