/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from "react";
import {
  Shield,
  Briefcase,
  FileText,
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowRight,
  Terminal,
  Cpu,
  Globe,
  Star,
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const AgenticOrchestrator = () => {
  const [activeAgent, setActiveAgent] = useState<"BDM" | "PM" | "TECHREG" | "REPORTING">("REPORTING");
  const [isSimulating, setIsSimulating] = useState(false);
  const [governorApproval, setGovernorApproval] = useState<string | null>(null);
  const [dynamicBrief, setDynamicBrief] = useState<any>(null);

  const fetchDynamicBrief = async () => {
    setIsSimulating(true);
    try {
      const res = await fetch('/api/agentic/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemState: {
            liquidity: "85%",
            compliance: "100%",
            tps: "950k",
            active_nodes: 3,
            leakage_detected: "₦1.2M",
            last_audit: new Date().toISOString(),
            utilities: ['Payroll', 'AfCFTA', 'MNO-Scale'],
            economic_gain: "$125k (Projected)",
            market_share: "58%",
            security_integrity: "99.998%",
            encryption: "ML-DSA-65",
            alpha_status: "ACTIVE",
            takeover_progress: "78%",
            target_region: "WEST_AFRICA",
            research_readiness: "95%",
            mandate_horizon: "100 Years",
            current_phase: "1",
            leapfrog_status: "ACTIVE",
            fleet_status: "ALPHA",
            ethical_compliance: "100%",
            national_impact: "95%",
            brand_awareness: "78%",
            sovereign_trust: "95%",
            customer_relevance: "100%",
            esg_score: "AAA",
            liquidity_ratio: "10.5x",
            community_members: "25.4K",
            avg_roi: "12.4x"
          }
        })
      });
      const data = await res.json();
      setDynamicBrief(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSimulating(false);
    }
  };

  useEffect(() => {
    fetchDynamicBrief();
  }, []);

  const handleApprove = (actionId: string) => {
    setGovernorApproval(actionId);
    setTimeout(() => setGovernorApproval(null), 3000);
  };

  const renderBDMAgent = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-cyan-500" />
            BDM Agent
          </h3>
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest mt-1">
            Monitoring NITDA/Federal Tenders
          </p>
        </div>
        <div className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded text-cyan-400 text-[10px] font-black uppercase tracking-widest animate-pulse">
          Scanning Active
        </div>
      </div>

      {dynamicBrief && (
        <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl mb-6">
          <h4 className="text-[10px] font-black text-cyan-500 uppercase tracking-widest mb-2">Agentic Strategy</h4>
          <p className="text-xs text-zinc-300 italic">"{dynamicBrief.bdm_action}"</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            id: "RFP-2026-001",
            title: "National Identity Data Lake Expansion",
            agency: "NIMC",
            score: 94,
            status: "DRAFTING_RESPONSE",
          },
          {
            id: "RFP-2026-004",
            title: "Quantum-Resistant Vault Upgrade",
            agency: "NITDA",
            score: 98,
            status: "AWAITING_APPROVAL",
          },
        ].map((tender) => (
          <div key={tender.id} className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-cyan-500/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{tender.id}</p>
                <h4 className="text-sm font-bold text-white mt-1">{tender.title}</h4>
                <p className="text-xs text-zinc-400 mt-1">{tender.agency}</p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-cyan-500 flex items-center justify-center">
                <span className="text-sm font-black text-cyan-400">{tender.score}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                Status: <span className="text-white">{tender.status.replace("_", " ")}</span>
              </span>
              {tender.status === "AWAITING_APPROVAL" && (
                <button 
                  onClick={() => handleApprove(tender.id)}
                  className="px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 rounded text-emerald-400 text-[10px] font-black uppercase tracking-widest transition-colors"
                >
                  {governorApproval === tender.id ? "Approved" : "Authorize"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPMAgent = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-6 h-6 text-emerald-500" />
            Project Management Agent
          </h3>
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest mt-1">
            DPI-Integration Milestones
          </p>
        </div>
      </div>

      {dynamicBrief && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl mb-6">
          <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Agentic Strategy</h4>
          <p className="text-xs text-zinc-300 italic">"{dynamicBrief.pm_action}"</p>
        </div>
      )}

      <div className="space-y-4">
        {[
          {
            project: "FIRS WHT Integration",
            progress: 85,
            milestone: "API Handshake Verification",
            status: "ON_TRACK",
          },
          {
            project: "NIMC Biometric Sync",
            progress: 40,
            milestone: "Cold-Shard Protocol Testing",
            status: "BLOCKED",
          },
          {
            project: "AfDB $10B Nairobi Initiative",
            progress: 15,
            milestone: "Sovereign ERP Deployment",
            status: "ON_TRACK",
          }
        ].map((proj, idx) => (
          <div key={idx} className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-bold text-white">{proj.project}</h4>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${
                proj.status === 'ON_TRACK' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {proj.status.replace("_", " ")}
              </span>
            </div>
            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden mb-2">
              <div 
                className={`h-full ${proj.status === 'ON_TRACK' ? 'bg-emerald-500' : 'bg-red-500'}`} 
                style={{ width: `${proj.progress}%` }}
              />
            </div>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
              Current Milestone: <span className="text-zinc-300">{proj.milestone}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTechRegAgent = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Shield className="w-6 h-6 text-purple-500" />
            TechReg Agent
          </h3>
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest mt-1">
            Regulatory Gazette Monitoring
          </p>
        </div>
      </div>

      {dynamicBrief && (
        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl mb-6">
          <h4 className="text-[10px] font-black text-purple-500 uppercase tracking-widest mb-2">Agentic Strategy</h4>
          <p className="text-xs text-zinc-300 italic">"{dynamicBrief.techreg_action}"</p>
        </div>
      )}

      <div className="p-6 border border-purple-500/30 bg-purple-500/5 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-500/20 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-purple-400" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white">New NDPC Directive Detected</h4>
            <p className="text-xs text-zinc-400 mt-1 mb-4">
              NDPA 2026 Amendment: Enhanced Consent Requirements for Level 4 Data Sharding.
            </p>
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">Impact Analysis</p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-emerald-500" /> ASV Cold-Vault remains compliant.</li>
                <li className="flex items-center gap-2"><AlertTriangle className="w-3 h-3 text-yellow-500" /> Consent Portal UI requires explicit opt-in checkbox update.</li>
              </ul>
            </div>
            <div className="mt-4 flex justify-end">
              <button 
                onClick={() => handleApprove("TECHREG-001")}
                className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 rounded text-purple-400 text-[10px] font-black uppercase tracking-widest transition-colors"
              >
                {governorApproval === "TECHREG-001" ? "Update Authorized" : "Authorize Logic Update"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReporting = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-500" />
            Governor's Morning Brief
          </h3>
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest mt-1">
            Executive Summary & Proposed Actions
          </p>
        </div>
        <button 
          onClick={fetchDynamicBrief}
          className="px-3 py-2 bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 rounded-xl text-zinc-400 hover:text-amber-400 text-[10px] font-black uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <RefreshCw className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
          Regenerate Brief
        </button>
      </div>

      <div className="p-8 bg-zinc-900/80 border border-zinc-800 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
        
        <div className="space-y-8">
          {dynamicBrief ? (
            <>
              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  1. ASI System Summary
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {dynamicBrief.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  2. Supernal Strategic Insight
                </h4>
                <p className="text-sm text-amber-400/90 leading-relaxed font-serif italic">
                  "{dynamicBrief.supernal_insight}"
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  3. Sovereign ROI Projection
                </h4>
                <p className="text-sm text-emerald-400 font-mono leading-relaxed">
                  {dynamicBrief.roi_projection}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  4. Architectural Robustness Audit
                </h4>
                <p className="text-sm text-cyan-400 font-mono leading-relaxed">
                  {dynamicBrief.robustness_audit}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  5. Alpha Takeover Directive
                </h4>
                <p className="text-sm text-red-500 font-black uppercase leading-relaxed">
                  {dynamicBrief.alpha_directive}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  6. 100-Year Sovereign Mandate
                </h4>
                <p className="text-sm text-purple-400 font-bold leading-relaxed">
                  {dynamicBrief.hundred_year_mandate}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  7. Phased Strategy: Phase 1 (Leapfrog)
                </h4>
                <p className="text-sm text-emerald-500 font-black uppercase leading-relaxed">
                  {dynamicBrief.phased_strategy}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  8. Ethical Sentinel Audit
                </h4>
                <p className="text-sm text-cyan-400 font-mono leading-relaxed">
                  {dynamicBrief.ethical_audit}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  9. National Prosperity Recommendation
                </h4>
                <p className="text-sm text-emerald-400 font-bold leading-relaxed">
                  {dynamicBrief.prosperity_recommendation}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  10. Stakeholder Winning Strategy
                </h4>
                <p className="text-sm text-rose-400 font-bold leading-relaxed">
                  {dynamicBrief.stakeholder_strategy}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  11. Household Status Roadmap
                </h4>
                <p className="text-sm text-amber-400 font-black uppercase leading-relaxed">
                  {dynamicBrief.household_roadmap}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  12. Customer Alpha Directive
                </h4>
                <p className="text-sm text-cyan-400 font-bold leading-relaxed">
                  {dynamicBrief.customer_centric_directive}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  13. Social Impact & Community Insight
                </h4>
                <p className="text-sm text-rose-400 font-bold leading-relaxed">
                  {dynamicBrief.social_impact_insight}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-3 border-b border-zinc-800 pb-2">
                  14. Profitability, Liquidity & ROI Strategy
                </h4>
                <p className="text-sm text-amber-400 font-black uppercase leading-relaxed">
                  {dynamicBrief.financial_alpha_strategy}
                </p>
              </div>
            </>
          ) : (
            <div className="py-20 text-center">
              <RefreshCw className="w-8 h-8 text-zinc-700 mx-auto animate-spin mb-4" />
              <p className="text-zinc-500 font-mono uppercase tracking-widest text-xs">Synthesizing Sovereign Intelligence...</p>
            </div>
          )}

          <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl">
            <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Star className="w-3 h-3" /> Executive Action Required
            </h4>
            <ul className="space-y-2 text-xs text-zinc-300">
              <li className="flex items-center justify-between">
                <span>Authorize NITDA RFP Submission</span>
                <button onClick={() => handleApprove("EXEC-1")} className="text-amber-400 hover:text-amber-300 font-bold uppercase tracking-widest text-[10px]">
                  {governorApproval === "EXEC-1" ? "Authorized" : "Authorize"}
                </button>
              </li>
              <li className="flex items-center justify-between">
                <span>Authorize NDPA Logic Update</span>
                <button onClick={() => handleApprove("EXEC-2")} className="text-amber-400 hover:text-amber-300 font-bold uppercase tracking-widest text-[10px]">
                  {governorApproval === "EXEC-2" ? "Authorized" : "Authorize"}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">
            Agentic Orchestrator
          </h2>
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em] mt-1">
            SIL Ltd Command Center // Executive Oversight
          </p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
            Agents Active
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-2 border-b border-zinc-800 pb-4 overflow-x-auto custom-scrollbar">
        {[
          { id: "REPORTING", label: "Morning Brief", icon: FileText },
          { id: "BDM", label: "BDM Agent", icon: Briefcase },
          { id: "PM", label: "PM Agent", icon: Activity },
          { id: "TECHREG", label: "TechReg Agent", icon: Shield },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeAgent === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAgent(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                isActive
                  ? "bg-white text-black"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-700"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAgent}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeAgent === "REPORTING" && renderReporting()}
            {activeAgent === "BDM" && renderBDMAgent()}
            {activeAgent === "PM" && renderPMAgent()}
            {activeAgent === "TECHREG" && renderTechRegAgent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// Simple RefreshCw icon component since we didn't import it from lucide-react above
const RefreshCw = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);
