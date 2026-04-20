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
import { motion } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  Database, 
  Scale, 
  Users, 
  TrendingUp,
  FileText,
  Briefcase,
  Leaf,
  Globe,
  Lock,
  Search,
  Cpu,
  Fingerprint
} from 'lucide-react';
import SankeyFlow from './SankeyFlow';
import HexGridLedger from './HexGridLedger';

import MultiRailHub from './MultiRailHub';
import IFMISBridgeModule from './IFMISBridgeModule';
import ASVHardwareCommand from './ASVHardwareCommand';
import GlobalDiplomaticGateway from './GlobalDiplomaticGateway';
import LexAutomata from './LexAutomata';
import SovereignCompliancePolicy from './SovereignCompliancePolicy';
import AfDBInitiativeDashboard from './AfDBInitiativeDashboard';
import NorthStarDashboard from './NorthStarDashboard';
import AeternasAcademy from './AeternasAcademy';
import LiquidityMonitor from './LiquidityMonitor';

interface LiveDashboardProps {
  pillarId: string;
  lang: string;
  demoMode: boolean;
  setDemoMode: (val: boolean) => void;
  onInvokeChronos: () => void;
  triggerChronosAlert: (msg: string) => void;
}

const LiveDashboard: React.FC<LiveDashboardProps> = ({ pillarId, lang, demoMode, setDemoMode, onInvokeChronos, triggerChronosAlert }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (pillarId === 'ACADEMY') {
    return <AeternasAcademy />;
  }
  
  if (pillarId === 'CASHFLOW' || pillarId === 'TAX') {
    return <LiquidityMonitor />;
  }

  const getPillarData = (id: string) => {
    switch (id) {
      case "DIPLOMACY":
        return {
          title: "Global Diplomatic Gateway",
          law: "Macro-Data Abstraction Protocol",
          stats: [
            { label: "API Health", value: "100%", status: "success" },
            { label: "Daily Queries", value: "4.6M", trend: "Active" },
            { label: "FDI Requests", value: "12", trend: "Pending" }
          ],
          tasks: [
            "Anonymizing SME data for IMF Macro-Health Index...",
            "Verifying ZKP signature for World Bank API request",
            "Processing FDI audit request for TechCorp NG"
          ],
          actions: ["Audit API Logs", "Manage FDI"]
        };
      case "HARDWARE":
        return {
          title: "ASV Bare-Metal Orchestrator",
          law: "Data Residency (NDPR 2.0) & Infrastructure",
          stats: [
            { label: "Primary Node", value: "Ikeja", status: "success" },
            { label: "Quantum State", value: "Secure", status: "success" },
            { label: "Edge Sync", value: "12ms", trend: "Optimal" }
          ],
          tasks: [
            "Monitoring CPU/Temp telemetry on Dell R740...",
            "Enforcing NDPR Geofence on SME_LEDGER_09",
            "Syncing Kano Agric Shard with Primary Node"
          ],
          actions: ["Force Sync", "Audit Hardware"]
        };
      case "IDENTITY":
        return {
          title: "Mausign Sovereign Identity",
          law: "NIMC Act 2026 & ZK-Proof Standards",
          stats: [
            { label: "Verified Residents", value: "1.2M", trend: "+50k/day" },
            { label: "ZK-Proof Success", value: "99.99%", status: "success" },
            { label: "Mausign ID Shards", value: "Active", status: "success" }
          ],
          tasks: [
            "Syncing with ZK-NIN/TIN decentralized registry...",
            "Verifying biometric hash against ASV-01 local node",
            "Issuing anonymous compliance tokens for MSME access"
          ],
          actions: ["Verify ZKP", "Issue ID Shard"]
        };
      case "COMMERCE":
        return {
          title: "Sovereign Commerce Rails",
          law: "CBN AML/CFT/CPF Framework & Open Banking",
          stats: [
            { label: "Cross-Border Rails", value: "12", trend: "Active" },
            { label: "Settlement Finality", value: "0.5s", trend: "Instant" },
            { label: "Bridge Liquidity", value: "₦12.5B", status: "success" }
          ],
          tasks: [
            "Real-time AML/CFT/CPF suspicious transaction detection...",
            "Reconciling e-Naira and CBDC settlement batches",
            "Monitoring Open Banking API health (CBN 2026)"
          ],
          actions: ["Clear Customs", "Sync Rails"]
        };
      case "CASHFLOW":
        return {
          title: "Predictive Liquidity Bridge",
          law: "IFRS 9 & IFMIS Bridge Protocol",
          stats: [
            { label: "Forecast Accuracy", value: "98.4%", trend: "+1.2%" },
            { label: "Bridge Sync", value: "Real-time", status: "success" },
            { label: "Detected Leakage", value: "₦0", status: "success" }
          ],
          tasks: [
            "Bridging manual ledgers to live bank feeds...",
            "Running predictive cashflow simulations (Q3 2026)",
            "Auditing IFMIS reconciliation shards"
          ],
          actions: ["Forecast Liquidity", "Reconcile Bridge"]
        };
      case "CRM":
        return {
          title: "Predictive Growth Engine",
          law: "AfCFTA Trade Protocol 2026",
          stats: [
            { label: "Autonomous Leads", value: "1,240", trend: "+12%" },
            { label: "Conversion Rate", value: "8.4%", trend: "+2.1%" },
            { label: "Market Signals", value: "Active", status: "success" }
          ],
          tasks: [
            "Scanning Government Gazettes for compliance gaps...",
            "Auto-pivoting value proposition for Lead #882 (Tax -> ESG)",
            "Drafting Standard English proposal for Enterprise X"
          ],
          actions: ["Initiate Lead Mining", "Optimize Outreach"]
        };
      case "LEGAL":
        return {
          title: "Self-Healing Regulatory Kernel",
          law: "Nigeria Tax Reform Act 2026",
          stats: [
            { label: "Active Contracts", value: "450", trend: "Self-Updating" },
            { label: "Compliance Queries", value: "12", trend: "Urgent" },
            { label: "Risk Horizon", value: "Clear", status: "success" }
          ],
          tasks: [
            "Monitoring IPSAS SRS 1 updates (Jan 29, 2026)...",
            "Auto-drafting dynamic clause for NRS 4% Levy update",
            "Issuing query to Client #44: Documentation Expiring"
          ],
          actions: ["Scan Horizon", "Audit CLM"]
        };
      case "VAULT":
        return {
          title: "Sovereign Vault Ledger",
          law: "Data Residency (NDPR 2.0)",
          stats: [
            { label: "Encrypted Blocks", value: "1.2M", trend: "Immutable" },
            { label: "Integrity Proofs", value: "100%", status: "success" },
            { label: "ZKP Verifications", value: "8.5k", trend: "Real-time" }
          ],
          tasks: [
            "Hashing transaction logs for Chronos Audit...",
            "Verifying data residency on-soil (Lagos Node)",
            "Rotating quantum-resistant encryption keys"
          ],
          actions: ["Verify Residency", "Rotate Keys"]
        };
      case "TAX":
        return {
          title: "National Revenue Dashboard",
          law: "NRS 2026 & IFRS 18",
          stats: [
            { label: "Total Remittance", value: "₦4.2B", trend: "+15%" },
            { label: "4% Levy Collected", value: "₦168M", trend: "Auto-Levy" },
            { label: "Audit Accuracy", value: "99.9%", status: "success" }
          ],
          tasks: [
            "Calculating 15% Minimum Effective Tax for Large Entities...",
            "Auto-reconciling B2B transactions against NRS ledger",
            "Generating Sovereign Compliance Certificates"
          ],
          actions: ["Reconcile Tax", "Generate Certificates"]
        };
      default:
        return {
          title: `${id} Operational Command`,
          law: "Sovereign OS Framework",
          stats: [
            { label: "Compliance", value: "98%", status: "success" },
            { label: "Active Tasks", value: "4", trend: "Processing" },
            { label: "Risk Level", value: "Low", status: "success" }
          ],
          tasks: [
            "Monitoring system integrity...",
            "Syncing with Chronos Agentic Brain",
            "Updating local regulatory kernel"
          ],
          actions: ["Run Audit", "Sync Logic"]
        };
    }
  };

  const data = getPillarData(pillarId);

  const handleAction = () => {
    setIsProcessing(true);
    onInvokeChronos();
    if (pillarId === "HR") {
      triggerChronosAlert("HR ONBOARDING: Initiating Autonomous Response for new hire. Chronos is coordinating with Lex Automata for contract generation, MultiRail for payroll setup, and Academy for enrollment. Compliance check: NRS 2026 Tax Bracket verified.");
    }
    setTimeout(() => setIsProcessing(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white uppercase tracking-tighter italic">
                {data.title}
              </h1>
              <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.3em] font-bold">
                {data.law}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {data.actions.map((action, i) => (
            <button
              key={i}
              onClick={handleAction}
              disabled={isProcessing}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] disabled:opacity-50"
            >
              {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 border border-white/5 bg-zinc-900/30">
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className={`text-2xl font-black ${stat.status === 'success' ? 'text-emerald-400' : 'text-white'}`}>
                {stat.value}
              </h3>
              {stat.trend && (
                <span className="text-[10px] text-emerald-500 font-mono font-bold">{stat.trend}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Visualizations */}
        <div className="lg:col-span-2 space-y-8">
          {pillarId === "NORTH_STAR" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <NorthStarDashboard triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "AFDB_GRANT" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <AfDBInitiativeDashboard triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "HARDWARE" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <ASVHardwareCommand triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "DIPLOMACY" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <GlobalDiplomaticGateway triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "LEGAL" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <LexAutomata triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "COMMERCE" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <MultiRailHub triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "CASHFLOW" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <IFMISBridgeModule triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "GOVERNANCE" ? (
            <div className="glass-card border border-white/5 bg-zinc-900/20 overflow-hidden rounded-[32px]">
              <SovereignCompliancePolicy triggerAlert={triggerChronosAlert} />
            </div>
          ) : pillarId === "IDENTITY" ? (
            <div className="space-y-8">
              <div className="glass-card p-8 border border-cyan-500/20 bg-cyan-950/10">
                <h4 className="text-xs font-black text-cyan-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Fingerprint className="w-4 h-4" />
                  Mausign Biometric Verification
                </h4>
                <div 
                  onClick={() => triggerChronosAlert("IDENTITY VERIFICATION: Mausign Biometric Scan initiated. ZK-Proof generated and verified against NIMC Decentralized Bridge. Identity Shard 0xAF...92 is valid and anchored to the Sovereign Vault.")}
                  className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-cyan-500/20 rounded-3xl group hover:border-cyan-500/40 transition-all cursor-pointer"
                >
                  <div className="w-24 h-24 bg-cyan-500/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Fingerprint className="w-12 h-12 text-cyan-400" />
                  </div>
                  <p className="text-white font-bold text-sm uppercase tracking-widest">Scan Mausign ID</p>
                  <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase">Place finger on sensor or scan QR</p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                    <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">ZK-Proof Status</p>
                    <p className="text-xs font-black text-emerald-400 font-mono">VERIFIED</p>
                  </div>
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                    <p className="text-[8px] text-zinc-500 uppercase font-mono mb-1">Identity Shard</p>
                    <p className="text-xs font-black text-cyan-400 font-mono">0xAF...92</p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 border border-white/5 bg-zinc-900/20">
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">Identity Ecosystem</h4>
                <div className="space-y-4">
                  {[
                    { label: "NIMC ZK-Bridge", status: "CONNECTED" },
                    { label: "TIN Decentralized Registry", status: "SYNCED" },
                    { label: "Biometric Hash (ASV-01)", status: "LOCAL_ONLY" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-zinc-800">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold">{item.label}</span>
                      <span className="text-[9px] text-emerald-500 font-mono font-black uppercase">{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : pillarId === "TAX" || pillarId === "REVENUE" || pillarId === "CRM" ? (
            <SankeyFlow triggerAlert={triggerChronosAlert} />
          ) : pillarId === "VAULT" ? (
            <HexGridLedger triggerAlert={triggerChronosAlert} />
          ) : (
            <div className="glass-card p-8 border border-white/5 bg-zinc-900/20 min-h-[400px] flex flex-col items-center justify-center text-center">
              <Cpu className="w-12 h-12 text-zinc-700 mb-4 animate-pulse" />
              <h4 className="text-sm font-black text-zinc-500 uppercase tracking-widest">Neural Flow Initializing</h4>
              <p className="text-xs text-zinc-600 mt-2 max-w-xs mb-8">Chronos is mapping the agentic decision paths for the {pillarId} module.</p>
              <button 
                onClick={() => triggerChronosAlert(`MODULE ACTIVATION: Requesting full logic deployment for the ${pillarId} module. Chronos is analyzing the institutional shards and strategic requirements. Deployment estimated in 12.5 seconds.`)}
                className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <Zap className="w-4 h-4" /> Request Module Activation
              </button>
            </div>
          )}

          {/* HR Autonomous Workflow Demo */}
          {pillarId === "HR" && (
            <div className="glass-card p-8 border border-emerald-500/20 bg-emerald-950/10">
              <h4 className="text-xs font-black text-emerald-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Autonomous Onboarding Engine
              </h4>
              <button 
                onClick={handleAction}
                className="w-full py-4 bg-emerald-500 text-black font-black uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-3"
              >
                <Zap className="w-5 h-5" />
                Hire New Employee (Trigger Autonomous Response)
              </button>
              {isProcessing && (
                <div className="mt-6 space-y-3">
                  {[
                    "Legal: Generating dynamic employment contract... [DONE]",
                    "CRM: Updating SIL Internal account... [DONE]",
                    "Finance: Setting up 2026 Tax bracket (₦800k threshold)... [DONE]",
                    "Sovereign Novalex Academy: Enrolling in Sovereign Onboarding... [DONE]"
                  ].map((step, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.4 }}
                      className="text-[10px] text-emerald-400 font-mono flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {step}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar: Chronos Active Tasks */}
        <div className="space-y-6">
          <div className="glass-card p-6 border border-emerald-500/20 bg-[#050505]">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Chronos Active Tasks</h4>
              <RefreshCw className="w-3 h-3 text-emerald-500 animate-spin" />
            </div>
            <div className="space-y-4">
              {data.tasks.map((task, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-1 h-auto bg-emerald-500/30 rounded-full flex-shrink-0" />
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    {task}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>Agentic Confidence</span>
                <span className="text-emerald-500">99.8%</span>
              </div>
              <div className="w-full h-1 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                <div className="w-[99.8%] h-full bg-emerald-500" />
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border border-white/5 bg-zinc-900/20">
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Regulatory Kernel Status</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-400 uppercase">NRS 2026</span>
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-400 uppercase">IPSAS SRS 1</span>
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-400 uppercase">NHIA Mandate</span>
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveDashboard;
