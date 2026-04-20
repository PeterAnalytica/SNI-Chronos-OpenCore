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
import FileUpload from './FileUpload';
import { 
    ShieldCheck, Lock, Binary, Cpu, ArrowRight, Activity, 
    Globe, Server, Wifi, Database, Share2, Scan, Landmark, Building2
} from 'lucide-react';
import { UserTier } from '../../types';

interface JusticePilotProps {
  onFileSelect?: (content: string) => void;
  onLogin?: (name: string, email: string, org: string, tier: UserTier) => void;
}

const JusticePilot: React.FC<JusticePilotProps> = ({ onFileSelect, onLogin }) => {
  const [formData, setFormData] = useState({
    orgName: '',
    repName: '',
    email: '',
    tier: 'Corporate'
  });
  const [viewState, setViewState] = useState<'IDLE' | 'HANDSHAKE' | 'CONNECTED'>('IDLE');
  const [handshakeStep, setHandshakeStep] = useState(0);
  const [slotsFilled, setSlotsFilled] = useState(142);
  
  // Handshake Simulation Steps for a global syndicate
  const HANDSHAKE_LOGS = [
      "INITIATING SECURE HANDSHAKE...",
      "PINGING ASV PRIMARY NODES (LAGOS, LONDON, ASHBURN)... 12ms",
      "VALIDATING MULTI-NATIONAL SOVEREIGNTY KEYS...",
      "ALLOCATING ENCRYPTED OCI VAULT SHARDS...",
      "SYNCING WITH THE SOVEREIGN 10,000 ALLIANCE...",
      "ACCESS GRANTED: WELCOME TO THE GRID."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setViewState('HANDSHAKE');
  };

  useEffect(() => {
      if (viewState === 'HANDSHAKE') {
          if (handshakeStep < HANDSHAKE_LOGS.length) {
              const timer = setTimeout(() => {
                  setHandshakeStep(prev => prev + 1);
              }, 800);
              return () => clearTimeout(timer);
          } else {
              setTimeout(() => setViewState('CONNECTED'), 500);
          }
      }
  }, [viewState, handshakeStep]);

  const handleEnterTerminal = () => {
      if (onLogin) {
          const tierMap: Record<string, UserTier> = {
              'MSME': 'MSME',
              'Corporate': 'CONGLOMERATE',
              'Government': 'GOVERNMENT',
              'MNO': 'MNO'
          };
          onLogin(
              formData.repName, 
              formData.email, 
              formData.orgName, 
              tierMap[formData.tier] || 'CONGLOMERATE'
          );
      }
  };

  if (viewState === 'CONNECTED') {
    return (
      <div className="bg-zinc-950 border-y border-emerald-500/30 py-16 mt-12 animate-fade-in-up transition-all duration-500 ease-in-out font-sans relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-emerald-500/5 blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-950/50 border border-emerald-500/50 rounded-full mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs text-emerald-400 font-mono tracking-[0.2em] uppercase font-bold">Syndicate Node Initialized</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight uppercase italic">Accession Ratified</h2>
                <p className="text-zinc-400 max-w-xl mx-auto text-sm leading-relaxed">
                    Your entity is now a synchronized shard within <strong>The Sovereign 10,000 Alliance</strong>. 
                    Cryptographic proof of authority has been anchored to the Aeternas Sovereign Vault (ASV).
                </p>
            </div>

            <div className="max-w-2xl mx-auto perspective-1000">
                <div className="bg-gradient-to-br from-zinc-900 to-black p-1 rounded-xl shadow-2xl border border-emerald-500/30 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-500">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10 group-hover:bg-emerald-500/20 transition-all"></div>

                    <div className="bg-black/80 backdrop-blur-sm p-8 rounded-lg relative z-10 h-full flex flex-col justify-between">
                        <div className="flex justify-between items-start border-b border-zinc-800 pb-6 mb-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
                                    <ShieldCheck className="w-8 h-8 text-emerald-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white uppercase tracking-widest">Sovereign Writ</h3>
                                    <p className="text-[10px] text-emerald-500 font-mono mt-1">CLASS A // GLOBAL ALLIANCE NODE</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest">Syndicate Hash</p>
                                <p className="text-xs text-emerald-400 font-mono bg-emerald-950/30 px-2 py-1 rounded border border-emerald-500/20">
                                    0x{Math.random().toString(36).substring(2, 10).toUpperCase()}...Z7
                                </p>
                            </div>
                        </div>

                        <div className="space-y-8 font-serif text-zinc-300 leading-loose text-center italic px-4">
                            <p className="text-lg">
                                "This writ certifies that <strong className="text-white border-b border-emerald-500/50">{formData.orgName}</strong> is recognized as a sovereign peer within the Global Integrity Consortium."
                            </p>
                            <p className="text-sm text-zinc-500 uppercase tracking-widest font-sans font-bold">
                                <span className="text-emerald-400">Automated Forensic Strike</span> • <span className="text-emerald-400">DPI Access</span> • <span className="text-emerald-400">Liquidity Rails</span>
                            </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-zinc-800 flex justify-between items-end">
                            <div className="text-left">
                                <p className="text-[9px] text-zinc-500 font-mono uppercase mb-1">High Architect Envoy</p>
                                <p className="text-sm text-white font-bold">{formData.repName}</p>
                            </div>
                            <div className="flex items-center gap-2 opacity-50">
                                <Cpu className="w-6 h-6 text-emerald-500" />
                                <Scan className="w-6 h-6 text-emerald-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 flex flex-col items-center gap-6">
                <button 
                    onClick={handleEnterTerminal}
                    className="group relative px-10 py-4 bg-white hover:bg-zinc-200 text-black font-bold rounded-lg shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all flex items-center gap-3 overflow-hidden tracking-widest uppercase text-sm"
                >
                    <span className="relative z-10">Initialize Command Terminal</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="text-zinc-600 text-[10px] font-mono flex items-center gap-2 uppercase tracking-[0.3em]">
                    <Lock className="w-3 h-3" /> Secure Handshake Finalized
                </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950/50 border-y border-zinc-800 py-24 mt-12 animate-fade-in-up font-sans">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
                <div className="inline-block px-3 py-1 bg-emerald-900/20 rounded-full border border-emerald-500/20">
                    <span className="text-xs text-emerald-400 font-mono tracking-widest uppercase flex items-center gap-2">
                        <Activity className="w-3 h-3 animate-pulse" />
                        Infrastructure: LIVE (10,000 NODE CAPACITY)
                    </span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.9] uppercase italic tracking-tighter">
                    Accede to <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">The Sovereign 10,000 Alliance</span>
                </h2>
                
                <p className="text-zinc-400 text-xl leading-relaxed font-light">
                    An elite coalition of <strong>MNOs, Government Agencies, and Conglomerates</strong> pioneering the transition to autonomous financial integrity.
                </p>

                <div className="space-y-6">
                    <div className="flex items-center gap-5 p-5 bg-black border border-zinc-800 rounded-2xl hover:border-emerald-500/30 transition-all group">
                        <div className="p-3 bg-zinc-900 rounded-xl text-emerald-500 group-hover:bg-emerald-600 group-hover:text-black transition-all"><Building2 className="w-6 h-6"/></div>
                        <div>
                            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Institutional Synergy</h4>
                            <p className="text-zinc-500 text-xs mt-1">Automated audit reconciliation for Tier-1 corporate treasuries.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-5 p-5 bg-black border border-zinc-800 rounded-2xl hover:border-blue-500/30 transition-all group">
                        <div className="p-3 bg-zinc-900 rounded-xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all"><Landmark className="w-6 h-6"/></div>
                        <div>
                            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Sovereign Data Immunity</h4>
                            <p className="text-zinc-500 text-xs mt-1">100% on-shore data residency secured via ASV nodes.</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                    <span>Syndicate Slots Remaining: <span className="text-emerald-400">{10000 - slotsFilled}</span></span>
                    <span className="h-4 w-px bg-zinc-800"></span>
                    <span>Global Latency: <span className="text-white font-bold">12ms</span></span>
                </div>
            </div>

            <div className="relative">
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]"></div>
                <div className="bg-black border border-zinc-800 rounded-[32px] p-10 shadow-2xl relative z-10 min-h-[500px] flex flex-col justify-center">
                    {viewState === 'IDLE' ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-white font-black text-xl uppercase tracking-wider">Initialize Alliance Node</h3>
                                <p className="text-zinc-500 text-xs font-mono">ESTABLISHING CRYPTOGRAPHIC ACCESSION</p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-[10px] text-zinc-500 font-mono uppercase mb-2 block tracking-widest">Entity Name (Conglomerate/Agency)</label>
                                    <input 
                                        type="text" required value={formData.orgName}
                                        onChange={(e) => setFormData({...formData, orgName: e.target.value})}
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white text-sm focus:border-emerald-500 focus:outline-none transition-all font-mono"
                                        placeholder="E.G. FEDERAL MINISTRY OF FINANCE"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] text-zinc-500 font-mono uppercase mb-2 block tracking-widest">Authorized Signatory</label>
                                    <input 
                                        type="text" required value={formData.repName}
                                        onChange={(e) => setFormData({...formData, repName: e.target.value})}
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white text-sm focus:border-emerald-500 focus:outline-none transition-all font-mono"
                                        placeholder="FULL LEGAL NAME"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] text-zinc-500 font-mono uppercase mb-2 block tracking-widest">Entity Tier</label>
                                        <select 
                                            value={formData.tier} onChange={(e) => setFormData({...formData, tier: e.target.value})}
                                            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white text-sm focus:border-emerald-500 focus:outline-none font-mono"
                                        >
                                            <option value="Government">Government / Parastatal</option>
                                            <option value="Corporate">Conglomerate / Multi-national</option>
                                            <option value="MNO">MNO (Telecoms)</option>
                                            <option value="MSME">SME Independent Node</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-zinc-500 font-mono uppercase mb-2 block tracking-widest">Secure Node</label>
                                        <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-400 text-xs font-mono cursor-not-allowed">
                                            ASV-AFR-01
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                className="w-full mt-8 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                            >
                                <Wifi className="w-4 h-4" /> Ratify Accession
                            </button>
                        </form>
                    ) : (
                        <div className="font-mono text-[11px] h-full flex flex-col">
                            <div className="border-b border-zinc-800 pb-3 mb-6 flex justify-between items-center text-zinc-500 uppercase tracking-widest">
                                <span>Syndicate_ID: <span className="text-white">A10000_PROTO_INIT</span></span>
                                <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                            </div>
                            <div className="flex-1 space-y-4">
                                {HANDSHAKE_LOGS.map((log, i) => (
                                    <div key={i} className={`flex items-start gap-4 transition-opacity duration-300 ${i <= handshakeStep ? 'opacity-100' : 'opacity-0'}`}>
                                        <span className="text-zinc-700">[{new Date().toLocaleTimeString([], {hour12: false})}]</span>
                                        <span className={i === handshakeStep ? 'text-emerald-400 animate-pulse' : 'text-zinc-400'}>
                                            {i === handshakeStep ? `> ${log}` : log}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-10 border-t border-zinc-800 pt-6">
                                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                                    <div 
                                        className="bg-emerald-500 h-full transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,1)]"
                                        style={{ width: `${(handshakeStep / HANDSHAKE_LOGS.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default JusticePilot;