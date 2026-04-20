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
import { 
  Bot, 
  Search, 
  Lock, 
  Shield, 
  Settings, 
  Users, 
  Globe, 
  Cpu,
  Menu,
  X,
  Fingerprint,
  LayoutDashboard,
  Radio,
  GraduationCap, 
  TrendingUp, 
  Server, 
  Landmark, 
  Handshake, 
  FileSignature, 
  Briefcase, 
  Terminal, 
  Map,
  Bell,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ConnectIdentity,
  SovereignDispatcher,
  ChronosForensicAuditor,
  SovereignVault,
  GovernorDashboard,
  TechRegSentinel,
  AdminCommandCentre,
  RecruitmentWarRoom,
  GlobalOperationsDashboard,
  SingaporeSovereignNode,
  SovereignLabManager,
  MarketMonetizationDashboard,
  FortressInfrastructureHub,
  SovereignTreasury,
  SovereignFiscalCommand,
  EcosystemPartnerships,
  SovereignSmartContracts,
  SmartContractEmployment,
  SovereignStrikeCommand,
  SovereignWardLedger,
  SovereignTourGuide,
  Footer,
  PortalSelector,
  ClientPortal
} from './components';
import { Applicant } from './types';

type ModuleId = string;
type PillarId = 'core' | 'forensic' | 'economic' | 'talent' | 'infrastructure';

const MOCK_APPLICANTS: Applicant[] = [
  { id: '1', name: 'John Doe', experience: 8, stack: 'React, Node, Python', score: 92, jurisdiction: 'UK', status: 'vetted' },
  { id: '2', name: 'Jane Smith', experience: 5, stack: 'Go, Kubernetes, AWS', score: 88, jurisdiction: 'SINGAPORE', status: 'screening' },
  { id: '3', name: 'Peter Bamidele', experience: 15, stack: 'Sovereign Logic, DPI, AI', score: 99, jurisdiction: 'NIGERIA', status: 'hired' },
];

function App() {
  const [view, setView] = useState<'selector' | 'identity' | 'dashboard' | 'client'>('selector');
  const [activePillar, setActivePillar] = useState<PillarId>('core');
  const [activeModule, setActiveModule] = useState<string>('governor');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showTour, setShowTour] = useState(false);

  const pillars: { id: PillarId; name: string; icon: any }[] = [
    { id: 'core', name: 'Sovereign Core', icon: Lock },
    { id: 'forensic', name: 'Forensic & Compliance', icon: Shield },
    { id: 'economic', name: 'Economic Prosperity', icon: TrendingUp },
    { id: 'talent', name: 'Talent & Workforce', icon: Users },
    { id: 'infrastructure', name: 'Infrastructure & Ops', icon: Server },
  ];

  const modules = [
    // CORE
    { id: 'governor', name: 'Governor Dashboard', icon: LayoutDashboard, component: GovernorDashboard, pillar: 'core' },
    { id: 'dispatcher', name: 'SNI Dispatcher', icon: Bot, component: SovereignDispatcher, pillar: 'core' },
    { id: 'vault', name: 'Sovereign Vault (SNV)', icon: Lock, component: SovereignVault, pillar: 'core' },
    { id: 'admin', name: 'Admin Centre', icon: Settings, component: AdminCommandCentre, pillar: 'core' },
    
    // FORENSIC
    { id: 'audit', name: 'SNI Chronos', icon: Search, component: ChronosForensicAuditor, pillar: 'forensic' },
    { id: 'tax', name: 'TechReg Sentinel', icon: Shield, component: TechRegSentinel, pillar: 'forensic' },
    
    // ECONOMIC
    { id: 'fiscal', name: 'Fiscal Command', icon: BarChart3, component: SovereignFiscalCommand, pillar: 'economic' },
    { id: 'treasury', name: 'Sovereign Treasury', icon: Landmark, component: SovereignTreasury, pillar: 'economic' },
    { id: 'market', name: 'Market & ROI', icon: TrendingUp, component: MarketMonetizationDashboard, pillar: 'economic' },
    { id: 'wards', name: 'Ward Ledger', icon: Map, component: SovereignWardLedger, pillar: 'economic' },
    { id: 'partnerships', name: 'B2B & Partners', icon: Handshake, component: EcosystemPartnerships, pillar: 'economic' },
    
    // TALENT
    { id: 'recruitment', name: 'Recruitment', icon: Users, component: () => <RecruitmentWarRoom applicants={MOCK_APPLICANTS} />, pillar: 'talent' },
    { id: 'sce', name: 'Global HR (SCE)', icon: Briefcase, component: SmartContractEmployment, pillar: 'talent' },
    { id: 'lab', name: 'Sovereign Lab', icon: GraduationCap, component: SovereignLabManager, pillar: 'talent' },
    
    // INFRASTRUCTURE
    { id: 'fortress', name: 'Fortress Hub', icon: Server, component: FortressInfrastructureHub, pillar: 'infrastructure' },
    { id: 'global', name: 'Global Ops', icon: Globe, component: GlobalOperationsDashboard, pillar: 'infrastructure' },
    { id: 'singapore', name: 'Singapore Node', icon: Cpu, component: SingaporeSovereignNode, pillar: 'infrastructure' },
    { id: 'strike', name: 'Sovereign Strike', icon: Terminal, component: SovereignStrikeCommand, pillar: 'infrastructure' },
  ];

  const activeModuleData = modules.find(m => m.id === activeModule) || modules[0];
  const ActiveComponent = activeModuleData.component;

  if (view === 'selector') {
    return (
      <PortalSelector 
        onSelect={(portal) => {
          if (portal === 'governor') setView('identity');
          if (portal === 'client') setView('client');
          if (portal === 'bypass') setView('dashboard');
        }} 
      />
    );
  }

  if (view === 'client') {
    return <ClientPortal />;
  }

  if (view === 'identity') {
    return (
      <div className="min-h-screen bg-[#0a192f] flex flex-col">
        <header className="p-8 border-b border-[#112240] flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#d4af37]">Sovereign Novalex Intelligence OS (SNI v2026.2)</h1>
            <p className="text-sm text-[#8892b0]">Backbone of the 2026 Nigeria Tax Act // Sovereign Command Center</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-[#112240] rounded-full border border-[#d4af37]/20">
            <Fingerprint className="w-4 h-4 text-[#d4af37]" />
            <span className="text-[10px] font-mono text-[#8892b0] uppercase tracking-widest">Awaiting Identity Anchor</span>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center">
          <ConnectIdentity onSuccess={(isNewUser) => {
            setView('dashboard');
            if (isNewUser) setShowTour(true);
          }} />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050b14] text-[#e6f1ff] flex overflow-hidden font-sans">
      {showTour && <SovereignTourGuide onComplete={() => setShowTour(false)} />}
      
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-20'} bg-[#050b14] border-r border-zinc-800 transition-all duration-300 flex flex-col z-20 shadow-2xl`}>
        <div className="p-6 flex items-center justify-between border-b border-zinc-800/50">
          {isSidebarOpen && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white italic tracking-tighter">SNI OS</h1>
                <p className="text-[8px] font-mono text-emerald-500 uppercase tracking-widest">Sovereign v2026</p>
              </div>
            </div>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 transition-colors">
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex">
          {/* Pillar Icons (Always visible) */}
          <div className="w-20 border-r border-zinc-800/50 flex flex-col items-center py-6 space-y-6">
            {pillars.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setActivePillar(p.id);
                  const firstModule = modules.find(m => m.pillar === p.id);
                  if (firstModule) setActiveModule(firstModule.id);
                }}
                className={`p-3 rounded-xl transition-all relative group ${
                  activePillar === p.id 
                    ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' 
                    : 'text-zinc-500 hover:text-emerald-400 hover:bg-zinc-800'
                }`}
                title={p.name}
              >
                <p.icon className="w-6 h-6" />
                {activePillar === p.id && (
                  <motion.div 
                    layoutId="pillar-active"
                    className="absolute -right-[1px] top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-500 rounded-l-full"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Module List (Visible when sidebar open) */}
          {isSidebarOpen && (
            <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide bg-zinc-900/20">
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] mb-4 px-2">
                  {pillars.find(p => p.id === activePillar)?.name}
                </p>
                <div className="space-y-1">
                  {modules.filter(m => m.pillar === activePillar).map((mod) => (
                    <button
                      key={mod.id}
                      onClick={() => setActiveModule(mod.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all group ${
                        activeModule === mod.id 
                          ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/20' 
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                      }`}
                    >
                      <mod.icon className={`w-4 h-4 shrink-0 ${activeModule === mod.id ? 'text-emerald-400' : 'group-hover:scale-110 transition-transform'}`} />
                      <span className="text-xs font-bold uppercase tracking-wider truncate">{mod.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Status */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Governor" alt="Avatar" />
            </div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-black text-white truncate uppercase">Governor Peters</p>
                <p className="text-[10px] text-emerald-500 font-mono truncate">SECURE_SESSION_ACTIVE</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[#050b14]">
        {/* Top Header */}
        <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-900/20 backdrop-blur-xl z-10">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <h2 className="text-lg font-black text-white uppercase tracking-tighter">
                {activeModuleData.name}
              </h2>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Sovereignty Status: 100% On-Soil</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Nigeria Fortress Hub Badge */}
            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Globe className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-[8px] text-zinc-500 uppercase font-mono tracking-widest leading-none mb-1">Physical Node</p>
                <p className="text-[10px] font-black text-white uppercase tracking-wider">Nigeria Fortress Hub</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 text-zinc-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-zinc-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <div className="h-8 w-[1px] bg-zinc-800 mx-2"></div>
              <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20">
                <Lock className="w-3 h-3" />
                Sovereign Lock
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ActiveComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
