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
  Briefcase, 
  Clock, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Wallet, 
  FileCode2, 
  CheckCircle2, 
  Activity,
  ArrowRight,
  Server
} from 'lucide-react';

export const SmartContractEmployment: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'streams' | 'atomic' | 'compliance'>('overview');
  
  // Streaming payment simulation states
  const [devopsStream, setDevopsStream] = useState(1250.45);
  const [auditorStream, setAuditorStream] = useState(3400.20);
  const [designerStream, setDesignerStream] = useState(890.15);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate per-second streaming pay (Sablier/Zebec logic)
      setDevopsStream(prev => prev + 0.0138); // ~$50/hr
      setAuditorStream(prev => prev + 0.0222); // ~$80/hr
      setDesignerStream(prev => prev + 0.0125); // ~$45/hr
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-900/20 border border-emerald-500/30 rounded-xl">
            <Briefcase className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Global HR & Smart Contracts
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Sovereign Talent Liquidity | Streaming Pay | Atomic Tasks
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#112240] rounded-full border border-[#d4af37]/20">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">Sablier Protocol Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'overview' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-emerald-500/10'}`}
          >
            <Globe className="w-4 h-4" /> Global Talent Pool
          </button>
          <button 
            onClick={() => setActiveTab('streams')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'streams' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-emerald-500/10'}`}
          >
            <Clock className="w-4 h-4" /> Streaming Payroll
          </button>
          <button 
            onClick={() => setActiveTab('atomic')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'atomic' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-emerald-500/10'}`}
          >
            <Zap className="w-4 h-4" /> Atomic Assignments
          </button>
          <button 
            onClick={() => setActiveTab('compliance')}
            className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'compliance' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-[#112240] text-[#8892b0] hover:bg-[#112240]/80 border border-emerald-500/10'}`}
          >
            <ShieldCheck className="w-4 h-4" /> Node Compliance
          </button>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 bg-[#112240] border border-[#d4af37]/10 rounded-xl p-8 overflow-y-auto">
          
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Sovereign Talent Liquidity</h3>
                <p className="text-sm text-[#8892b0]">Transitioning from traditional W-2 staffing to fractional, smart-contract-based employment. Hire globally, pay by the second, enforce local laws automatically.</p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="bg-[#0a192f] p-6 rounded-xl border border-emerald-500/20">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Active Fractional Talent</p>
                  <p className="text-3xl font-black text-emerald-400 font-mono">3</p>
                  <p className="text-xs text-zinc-400 mt-2">Across 3 Jurisdictions</p>
                </div>
                <div className="bg-[#0a192f] p-6 rounded-xl border border-blue-500/20">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Total Streaming Payroll</p>
                  <p className="text-3xl font-black text-blue-400 font-mono">$175<span className="text-sm text-zinc-500">/hr</span></p>
                  <p className="text-xs text-zinc-400 mt-2">Real-time settlement</p>
                </div>
                <div className="bg-[#0a192f] p-6 rounded-xl border border-purple-500/20">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono mb-2">Escrowed Compliance Funds</p>
                  <p className="text-3xl font-black text-purple-400 font-mono">$1,240</p>
                  <p className="text-xs text-zinc-400 mt-2">Gratuity & Tax Reserves</p>
                </div>
              </div>

              <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Next Action: Hire Fractional DevOps</h4>
                  <p className="text-xs text-zinc-400 max-w-lg">Deploy a smart contract to hire a DevOps engineer for the Lagos Node setup. Pay streams only while infrastructure is being provisioned.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('streams')}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg transition-all flex items-center gap-2"
                >
                  <FileCode2 className="w-4 h-4" /> Draft Contract
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'streams' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Streaming Payroll (Sablier Protocol)</h3>
                <p className="text-sm text-[#8892b0]">Employees and contractors are paid continuously by the second. No more bi-weekly payroll runs. Funds are streamed directly to their Sovereign Wallets.</p>
              </div>

              <div className="space-y-4">
                {/* Contract 1 */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-emerald-500/30 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-900/30 rounded-full flex items-center justify-center border border-emerald-500/50">
                        <Server className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Fractional DevOps Engineer</h4>
                        <p className="text-[10px] text-zinc-500 font-mono">Node: AFRICA (NG) • Rate: $50/hr</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Streamed Balance</p>
                      <p className="text-2xl font-black text-emerald-400 font-mono tracking-wider">
                        ${devopsStream.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-[#112240] rounded-full h-1 relative z-10">
                    <div className="bg-emerald-500 h-1 rounded-full animate-pulse" style={{ width: '100%' }}></div>
                  </div>
                </div>

                {/* Contract 2 */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-blue-500/30 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-900/30 rounded-full flex items-center justify-center border border-blue-500/50">
                        <ShieldCheck className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Smart Contract Auditor</h4>
                        <p className="text-[10px] text-zinc-500 font-mono">Node: ASIA (IN) • Rate: $80/hr</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Streamed Balance</p>
                      <p className="text-2xl font-black text-blue-400 font-mono tracking-wider">
                        ${auditorStream.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-[#112240] rounded-full h-1 relative z-10">
                    <div className="bg-blue-500 h-1 rounded-full animate-pulse" style={{ width: '100%' }}></div>
                  </div>
                </div>

                {/* Contract 3 */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-purple-500/30 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-900/30 rounded-full flex items-center justify-center border border-purple-500/50">
                        <Globe className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">UI/UX Architect</h4>
                        <p className="text-[10px] text-zinc-500 font-mono">Node: EUROPE (UK) • Rate: $45/hr</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Streamed Balance</p>
                      <p className="text-2xl font-black text-purple-400 font-mono tracking-wider">
                        ${designerStream.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-[#112240] rounded-full h-1 relative z-10">
                    <div className="bg-purple-500 h-1 rounded-full animate-pulse" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'atomic' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Atomic Assignments</h3>
                <p className="text-sm text-[#8892b0]">Tasks are jurisdiction-aware and require versioned skills. A task cannot be assigned to a talent profile that lacks the required cryptographic skill badge.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Task 1 */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-zinc-800 hover:border-[#d4af37]/50 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-2 py-1 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded">Open Task</span>
                    <span className="text-xs font-mono text-zinc-500">Bounty: $1,500</span>
                  </div>
                  <h4 className="text-md font-bold text-white mb-2">Deploy Lagos Fortress Node</h4>
                  <p className="text-xs text-zinc-400 mb-4">Configure Bare-Metal racks at MainOne facility. Establish BGP peering.</p>
                  
                  <div className="space-y-2 mb-6">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Required Skill Version:</p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-[#112240] text-blue-400 text-[10px] font-mono rounded border border-blue-500/20">Infrastructure_v2026</span>
                      <span className="px-2 py-1 bg-[#112240] text-purple-400 text-[10px] font-mono rounded border border-purple-500/20">NDPA_Compliance_v2</span>
                    </div>
                  </div>
                  <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors">
                    Match Talent
                  </button>
                </div>

                {/* Task 2 */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-zinc-800 hover:border-[#d4af37]/50 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-2 py-1 bg-blue-900/30 text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded">In Progress</span>
                    <span className="text-xs font-mono text-zinc-500">Streaming</span>
                  </div>
                  <h4 className="text-md font-bold text-white mb-2">Audit Smart Contract (Sablier)</h4>
                  <p className="text-xs text-zinc-400 mb-4">Verify streaming payment logic against Zebec protocol standards.</p>
                  
                  <div className="space-y-2 mb-6">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Required Skill Version:</p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-[#112240] text-emerald-400 text-[10px] font-mono rounded border border-emerald-500/20">Solidity_Audit_v2026</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-[#112240] rounded-lg border border-zinc-800">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white">IN</div>
                    <span className="text-xs text-zinc-300">Assigned to: Auditor_0x99...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'compliance' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Jurisdictional Compliance (RaaC)</h3>
                <p className="text-sm text-[#8892b0]">Regulation-as-Code automatically enforces local labor laws based on the talent's assigned node.</p>
              </div>

              <div className="space-y-4">
                {/* India Node */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-zinc-800 flex items-start gap-4">
                  <div className="p-3 bg-orange-900/20 rounded-lg border border-orange-500/30 mt-1">
                    <Globe className="w-5 h-5 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-md font-bold text-white">Node: ASIA (IN)</h4>
                      <span className="px-2 py-1 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded border border-emerald-500/20">Enforced</span>
                    </div>
                    <p className="text-xs text-zinc-400 mb-3">Regulation: Payment of Gratuity Act, 1972</p>
                    <div className="p-3 bg-[#112240] rounded-lg border border-zinc-800">
                      <p className="text-[10px] text-zinc-300 font-mono"><span className="text-orange-400">Logic:</span> Automatically escrow 4.81% of streaming pay into Gratuity Reserve. Unlock after 12 months of continuous atomic assignments.</p>
                    </div>
                  </div>
                </div>

                {/* UK Node */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-zinc-800 flex items-start gap-4">
                  <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-500/30 mt-1">
                    <Globe className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-md font-bold text-white">Node: EUROPE (UK)</h4>
                      <span className="px-2 py-1 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded border border-emerald-500/20">Enforced</span>
                    </div>
                    <p className="text-xs text-zinc-400 mb-3">Regulation: UK Employment Rights Act 2025</p>
                    <div className="p-3 bg-[#112240] rounded-lg border border-zinc-800">
                      <p className="text-[10px] text-zinc-300 font-mono"><span className="text-blue-400">Logic:</span> Enforce Day-1 Statutory Sick Pay (SSP) and Parental Leave accruals via smart contract escrow.</p>
                    </div>
                  </div>
                </div>

                {/* NG Node */}
                <div className="bg-[#0a192f] p-6 rounded-xl border border-zinc-800 flex items-start gap-4">
                  <div className="p-3 bg-emerald-900/20 rounded-lg border border-emerald-500/30 mt-1">
                    <Globe className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-md font-bold text-white">Node: AFRICA (NG)</h4>
                      <span className="px-2 py-1 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded border border-emerald-500/20">Enforced</span>
                    </div>
                    <p className="text-xs text-zinc-400 mb-3">Regulation: Finance Act 2026 & Pension Reform Act</p>
                    <div className="p-3 bg-[#112240] rounded-lg border border-zinc-800">
                      <p className="text-[10px] text-zinc-300 font-mono"><span className="text-emerald-400">Logic:</span> Auto-deduct and remit 8% Pension and applicable PAYE taxes directly to Sovereign Vault APIs before streaming net pay to talent wallet.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
