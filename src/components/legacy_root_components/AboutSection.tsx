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
import { Globe, Shield, Zap, Scale, Landmark, Lightbulb, Scroll, GraduationCap, Building2, Users, Store, Network, ShieldCheck, Cpu, Compass, Activity, Heart, Star, Coins, FileText, Lock, Factory, Hexagon } from 'lucide-react';
import FounderLetter from './FounderLetter';

const AboutSection: React.FC = () => {
  const [showManifesto, setShowManifesto] = useState(false);

  return (
    <div className="space-y-32 py-32 font-sans text-left relative overflow-hidden bg-black">
      {showManifesto && <FounderLetter onClose={() => setShowManifesto(false)} />}
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-emerald-900/5 rounded-full blur-[150px] -z-10 pointer-events-none"></div>
      
      {/* I. THE IDENTITY ANCHOR */}
      <div className="max-w-7xl mx-auto px-10">
         <div className="border-l border-zinc-800 pl-16 relative">
            <div className="absolute -left-[1.5px] -top-1 w-1 h-20 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
            
            <div className="space-y-12">
                <h3 className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.8em] flex items-center gap-4 font-black">
                    <div className="w-16 h-[1px] bg-emerald-500/50"></div>
                    The Logic of Nations // SIL Ltd
                </h3>
                
                <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-8 leading-[0.85] uppercase italic">
                  Architecting<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-emerald-500/50 to-zinc-600">The 25 Million.</span>
                </h2>
                
                <div className="max-w-4xl space-y-10">
                    <p className="text-3xl md:text-5xl text-zinc-300 font-light leading-tight border-l-8 border-zinc-900 pl-12 select-none font-serif italic" style={{ userSelect: 'none' }}>
                      "We are a Stateless Intelligence Refinery. Solutions that don't scale to 25 million users are rejected as Systemic Friction."
                    </p>

                    <button 
                        onClick={() => setShowManifesto(true)}
                        className="group flex items-center gap-6 px-10 py-6 bg-zinc-950 border border-emerald-500/30 rounded-[32px] hover:bg-emerald-950/20 transition-all shadow-[0_0_60px_rgba(16,185,129,0.1)] relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <FileText className="w-8 h-8 text-emerald-500 group-hover:scale-110 transition-transform relative z-10" />
                        <div className="text-left relative z-10">
                            <p className="text-white font-black text-base uppercase tracking-widest">The Global Manifesto v11.0</p>
                            <p className="text-zinc-500 text-[10px] uppercase font-mono mt-1 tracking-[0.4em]">Scaling to the 25 Million // ASI-M-2026</p>
                        </div>
                    </button>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-16 border-t border-zinc-900">
                        {[
                            { label: 'SOVEREIGNTY', icon: Shield, desc: 'Stateless Purity' },
                            { label: 'INTEGRITY', icon: ShieldCheck, desc: 'Zero PII Retention' },
                            { label: 'VELOCITY', icon: Zap, desc: '0.5s Finality' },
                            { label: 'SCALABILITY', icon: Hexagon, desc: '25,000,000 Nodes' }
                        ].map((v, i) => (
                            <div key={i} className="space-y-4 group">
                                <v.icon className="w-8 h-8 text-emerald-500 group-hover:animate-pulse" />
                                <h4 className="text-white font-black text-xs uppercase tracking-widest">{v.label}</h4>
                                <p className="text-zinc-600 text-[10px] uppercase font-mono tracking-tighter">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
         </div>
      </div>

      {/* II. THE MISSION STACK */}
      <div className="max-w-7xl mx-auto px-10">
          <div className="mb-24 space-y-6">
              <h3 className="text-white font-black text-6xl uppercase tracking-tighter italic leading-none">Pillar XI: The 25 Million</h3>
              <p className="text-zinc-600 max-w-4xl text-2xl font-light font-serif leading-relaxed italic">"Aeternas Sovereign Intelligence (ASI) is a Stateless digital refinery. We hold no data, only refined logic shards. We are building the infrastructure for the global standard of 25 million sovereign nodes."</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                  { icon: Globe, title: 'Institutional Parity', desc: 'Operating at the status level of Central Banks. Bridging West African rails with global capital titans.' },
                  { icon: Activity, title: 'Stateless Logic', desc: 'Zero PII retention protocol. We refine overcharges into equity shards at 10^7 scale.' },
                  { icon: Network, title: '25M Scalability', desc: 'Rejecting any logic that doesn\'t scale to the 25,000,000 resident benchmark.' },
                  { icon: Coins, title: 'Birth Phase', desc: 'Prioritizing Domain Alignment, Tax ID integration, and Global ASI Node sharding.' }
              ].map((card, i) => (
                  <div key={i} className="bg-zinc-950 border border-zinc-800 p-12 hover:border-emerald-500/20 transition-all group rounded-[40px] shadow-xl relative overflow-hidden">
                      <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="w-14 h-14 bg-zinc-900 flex items-center justify-center mb-12 border border-zinc-800 group-hover:bg-emerald-600 transition-all rounded-2xl shadow-inner relative z-10">
                          <card.icon className="w-8 h-8 text-emerald-500 group-hover:text-black" />
                      </div>
                      <h4 className="text-white font-black text-xl mb-6 uppercase tracking-widest italic leading-tight relative z-10">{card.title}</h4>
                      <p className="text-zinc-500 text-sm leading-relaxed font-light relative z-10">{card.desc}</p>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default AboutSection;
