/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { RecruitmentWarRoom } from '../talent/RecruitmentWarRoom';
import { SkillsMatrix } from '../talent/SkillsMatrix';
import { SecureModal } from './SecureModal';
import { GlobalOperationsDashboard } from '../infrastructure/GlobalOperationsDashboard';
import { TechRegSentinel } from '../forensic/TechRegSentinel';
import { PersonnelManagementModule } from '../talent/PersonnelManagementModule';
import { SingaporeSovereignNode } from '../infrastructure/SingaporeSovereignNode';
import { SovereignIDGenerator } from './SovereignIDGenerator';
import { GlobalPayrollEngine } from '../talent/GlobalPayrollEngine';
import { TechnicalSchematic } from '../infrastructure/TechnicalSchematic';
import { ChronosForensicAuditor } from '../forensic/ChronosForensicAuditor';
import { SovereignVault } from './SovereignVault';
import { TaxShieldModule } from '../forensic/TaxShieldModule';
import { SovereignDispatcher } from './SovereignDispatcher';
import SovereignCheckpoint from './SovereignCheckpoint';
import { LogoGenerator } from '../economic/LogoGenerator';
import { DSaaSManager } from '../forensic/DSaaSManager';
import { Applicant } from '../../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const auditData = [
  { time: '08:00', found: 120000 },
  { time: '10:00', found: 450000 },
  { time: '12:00', found: 320000 },
  { time: '14:00', found: 890000 },
  { time: '16:00', found: 1452000 },
];

export const AdminCommandCentre = () => {
  const [stats, setStats] = useState({
    totalRecoverable: 1452000,
    activeMSMEs: 452,
    successfulRefunds: 890000,
    auditThroughput: 98
  });

  const [applicants] = useState<Applicant[]>([
    { id: '1', name: 'Chidi Okafor', experience: 7, stack: 'React/Node', score: 92, jurisdiction: 'NIGERIA', status: 'screening' },
    { id: '2', name: 'Amara Adeyemi', experience: 5, stack: 'Python/Go', score: 88, jurisdiction: 'SINGAPORE', status: 'vetted' },
    { id: '3', name: 'Babatunde Bello', experience: 9, stack: 'Java/AWS', score: 84, jurisdiction: 'UK', status: 'interview' },
    { id: '4', name: 'Li Wei', experience: 6, stack: 'C++/Rust', score: 95, jurisdiction: 'CHINA', status: 'screening' },
  ]);

  const [activeModule, setActiveModule] = useState<'overview' | 'recruitment' | 'singapore' | 'audit' | 'vault' | 'tax' | 'checkpoint' | 'payroll' | 'id-gen' | 'schematic' | 'logo' | 'dsaas'>('overview');

  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isRaaCOpen, setIsRaaCOpen] = useState(false);
  const [isPersonnelOpen, setIsPersonnelOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      {/* 🛰️ HEADER: GLOBAL NORTH STAR METRICS */}
      <header className="mb-12 border-b border-slate-800 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-blue-500">SNI COMMAND CENTRE</h1>
          <p className="text-slate-400 mt-2 font-mono">DPI TECHREG MONITORING | GLOBAL HUB v2026.3</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'overview', label: 'OVERVIEW' },
            { id: 'recruitment', label: 'WAR ROOM' },
            { id: 'singapore', label: 'SINGAPORE' },
            { id: 'audit', label: 'CHRONOS AUDIT' },
            { id: 'vault', label: 'VAULT' },
            { id: 'tax', label: 'TAX SHIELD' },
            { id: 'checkpoint', label: 'CHECKPOINT' },
            { id: 'logo', label: 'LOGO GEN' },
            { id: 'payroll', label: 'PAYROLL' },
            { id: 'id-gen', label: 'ID GEN' },
            { id: 'schematic', label: 'SCHEMATIC' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveModule(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest ${activeModule === tab.id ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'bg-slate-900 text-slate-500 hover:bg-slate-800'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeModule === 'overview' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
          {/* 📊 REAL-TIME AGGREGATES */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard title="Total Found Overcharges" value={`₦${stats.totalRecoverable.toLocaleString()}`} color="text-red-400" />
            <StatCard title="Pilot MSMEs" value={stats.activeMSMEs} color="text-blue-400" />
            <StatCard title="Refunds Recovered" value={`₦${stats.successfulRefunds.toLocaleString()}`} color="text-green-400" />
            <StatCard title="Chronos AI Efficiency" value={`${stats.auditThroughput}%`} color="text-cyan-400" />
          </div>

          {/* 📈 TREND ANALYSIS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900/50 rounded-3xl border border-slate-800 p-8 shadow-2xl h-80">
              <h3 className="text-xl font-bold mb-6 text-white">Forensic Audit Trend (Today)</h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={auditData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                  <Line type="monotone" dataKey="found" stroke="#ef4444" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-slate-900/50 rounded-3xl border border-slate-800 p-8 shadow-2xl">
              <h3 className="text-sm font-bold text-slate-500 uppercase mb-6 tracking-widest">Regional Heartbeat</h3>
              <div className="space-y-4">
                <HeartbeatRow label="Lagos Hub" status="ONLINE" latency="12ms" />
                <HeartbeatRow label="Singapore Node" status="ONLINE" latency="45ms" />
                <HeartbeatRow label="London Node" status="ONLINE" latency="28ms" />
                <HeartbeatRow label="New York Node" status="ONLINE" latency="32ms" />
              </div>
            </div>
          </div>

          {/* 🚀 EXPANSION MODULES */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <button onClick={() => setIsDashboardOpen(true)} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition-all text-left">
              <h3 className="text-lg font-bold text-white mb-2">Global Dashboard</h3>
              <p className="text-xs text-slate-500">Real-time telemetry across all Sovereign nodes.</p>
            </button>
            <button onClick={() => setIsRaaCOpen(true)} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition-all text-left">
              <h3 className="text-lg font-bold text-white mb-2">TechReg Sentinel</h3>
              <p className="text-xs text-slate-500">Jurisdiction-aware compliance engine (UK, EU, SG).</p>
            </button>
            <button onClick={() => setIsPersonnelOpen(true)} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition-all text-left">
              <h3 className="text-lg font-bold text-white mb-2">Personnel Management</h3>
              <p className="text-xs text-slate-500">Atomic assignments and skill versioning.</p>
            </button>
            <button onClick={() => setActiveModule('dsaas')} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-emerald-500 transition-all text-left">
              <h3 className="text-lg font-bold text-white mb-2">DSaaS Ingestion</h3>
              <p className="text-xs text-slate-500">Multi-modal forensic OCR & fiscal metadata extraction.</p>
            </button>
          </div>

          {/* 🤖 LIVE AUDIT STREAM & DISPATCHER */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <SovereignDispatcher />
            </div>
            <div className="lg:col-span-2 bg-slate-900/50 rounded-3xl border border-slate-800 p-8 shadow-2xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                Live Chronos Forensic Stream
              </h3>
              
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between p-3 bg-black/40 rounded-lg border-l-2 border-blue-500">
                  <span className="text-slate-500">[15:45:02]</span>
                  <span className="text-blue-300">MSME-0452:</span>
                  <span className="text-slate-300">Scanning Statement (Access Bank)...</span>
                  <span className="text-red-400 font-bold">+₦145,200 Found</span>
                </div>
                <div className="flex justify-between p-3 bg-black/40 rounded-lg border-l-2 border-emerald-500">
                  <span className="text-slate-500">[15:48:12]</span>
                  <span className="text-emerald-300">VAULT-SYNC:</span>
                  <span className="text-slate-300">vNIN Handshake (Seamfix)...</span>
                  <span className="text-emerald-400 font-bold">Identity Anchored</span>
                </div>
                <div className="flex justify-between p-3 bg-black/40 rounded-lg border-l-2 border-amber-500">
                  <span className="text-slate-500">[15:52:45]</span>
                  <span className="text-amber-300">TECHREG-SENTINEL:</span>
                  <span className="text-slate-300">Verifying MSME Eligibility (FIRS)...</span>
                  <span className="text-amber-400 font-bold">0% CIT Approved</span>
                </div>
              </div>
            </div>
          </div>

          <SkillsMatrix />
        </motion.div>
      )}

      {activeModule === 'recruitment' && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <RecruitmentWarRoom applicants={applicants} />
        </motion.div>
      )}

      {activeModule === 'singapore' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <SingaporeSovereignNode />
        </motion.div>
      )}

      {activeModule === 'audit' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <ChronosForensicAuditor />
        </motion.div>
      )}

      {activeModule === 'vault' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <SovereignVault />
        </motion.div>
      )}

      {activeModule === 'tax' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <TaxShieldModule />
        </motion.div>
      )}

      {activeModule === 'checkpoint' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <SovereignCheckpoint />
        </motion.div>
      )}

      {activeModule === 'logo' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <LogoGenerator />
        </motion.div>
      )}

      {activeModule === 'payroll' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlobalPayrollEngine />
        </motion.div>
      )}

      {activeModule === 'id-gen' && (
        <motion.div initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }}>
          <SovereignIDGenerator />
        </motion.div>
      )}

      {activeModule === 'schematic' && (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
          <TechnicalSchematic />
        </motion.div>
      )}

      {activeModule === 'dsaas' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <DSaaSManager />
        </motion.div>
      )}

      <SecureModal isOpen={isDashboardOpen} onClose={() => setIsDashboardOpen(false)} title="Global Operations Dashboard">
        <GlobalOperationsDashboard />
      </SecureModal>
      <SecureModal isOpen={isRaaCOpen} onClose={() => setIsRaaCOpen(false)} title="TechReg Sentinel Module">
        <TechRegSentinel />
      </SecureModal>
      <SecureModal isOpen={isPersonnelOpen} onClose={() => setIsPersonnelOpen(false)} title="Personnel Management">
        <PersonnelManagementModule />
      </SecureModal>
    </div>
  );
};

const StatCard = ({ title, value, color }: { title: string, value: string | number, color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl"
  >
    <p className="text-xs uppercase font-bold text-slate-500 mb-2">{title}</p>
    <p className={`text-2xl font-black ${color}`}>{value}</p>
  </motion.div>
);

const HeartbeatRow = ({ label, status, latency }: { label: string, status: string, latency: string }) => (
  <div className="flex justify-between items-center p-3 bg-black/40 rounded-xl border border-slate-800">
    <div>
      <p className="text-xs font-bold text-white">{label}</p>
      <p className="text-[8px] text-slate-500 font-mono uppercase">{latency} Latency</p>
    </div>
    <span className="bg-green-900/50 text-green-400 px-2 py-0.5 rounded text-[8px] font-bold">{status}</span>
  </div>
);
