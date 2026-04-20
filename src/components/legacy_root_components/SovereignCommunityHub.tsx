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
import { MessageSquare, Users, Heart, Share2, Star, Award, ShieldCheck, UserPlus, Sparkles, TrendingUp, Search, Send, Bell, Globe, Handshake, Zap } from 'lucide-react';

const COMMUNITY_CHANNELS = [
  { id: 'GEN', name: 'General Assembly', icon: Globe, members: 12450, active: 890, desc: 'Global discussions on sovereign intelligence and DPI.' },
  { id: 'SME', name: 'MSME Growth Hub', icon: Handshake, members: 8500, active: 450, desc: 'Scaling strategies for small and medium enterprises.' },
  { id: 'DEV', name: 'Agentic Fleet Devs', icon: Users, members: 3200, active: 120, desc: 'Technical discussions on PQC and ethical AI agents.' },
  { id: 'GOV', name: 'Sovereign Policy', icon: ShieldCheck, members: 1200, active: 45, desc: 'Regulatory compliance and national prosperity frameworks.' },
];

export const SovereignCommunityHub = () => {
  const [activeChannel, setActiveChannel] = useState(COMMUNITY_CHANNELS[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-12 font-sans pb-24">
      {/* Community Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-zinc-800 pb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <MessageSquare className="w-12 h-12 text-emerald-500" />
            Community Hub <span className="text-zinc-600">/ Most Social</span>
          </h2>
          <p className="text-sm text-zinc-400 font-mono mt-3 uppercase tracking-[0.3em]">
            The Most Social & Community-Driven Engine in the Global Industry
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest">Global Members</p>
            <p className="text-2xl font-black text-emerald-500 uppercase tracking-widest">25.4K Alpha</p>
          </div>
          <div className="h-8 w-px bg-zinc-800 mx-2" />
          <Users className="w-8 h-8 text-cyan-500 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Channel Selector */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-6">Sovereign Channels</h3>
          {COMMUNITY_CHANNELS.map((channel) => (
            <button
              key={channel.id}
              onClick={() => setActiveChannel(channel)}
              className={`w-full text-left p-6 rounded-[32px] border transition-all flex items-center justify-between group ${
                activeChannel.id === channel.id 
                  ? 'bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/20' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  activeChannel.id === channel.id ? 'bg-black/10' : 'bg-zinc-900 group-hover:bg-zinc-800'
                }`}>
                  <channel.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight">{channel.name}</p>
                  <p className={`text-[10px] uppercase tracking-widest font-mono ${
                    activeChannel.id === channel.id ? 'text-black/60' : 'text-zinc-600'
                  }`}>{channel.members.toLocaleString()} Members</p>
                </div>
              </div>
              <div className={`w-2 h-2 rounded-full ${activeChannel.id === channel.id ? 'bg-black' : 'bg-emerald-500 animate-pulse'}`} />
            </button>
          ))}
        </div>

        {/* Channel Feed */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChannel.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-zinc-950 border border-zinc-800 p-10 rounded-[56px] relative overflow-hidden flex flex-col h-[600px]"
            >
              <div className="absolute top-0 right-0 p-10 opacity-5">
                <activeChannel.icon className="w-64 h-64 text-white" />
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-8 border-b border-zinc-800 pb-6">
                  <div>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-1">{activeChannel.name}</h3>
                    <p className="text-emerald-500 font-mono text-[10px] uppercase tracking-widest">{activeChannel.desc}</p>
                  </div>
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center text-[10px] font-black text-zinc-500">
                        U{i}
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-zinc-950 bg-emerald-500 flex items-center justify-center text-[10px] font-black text-black">
                      +{activeChannel.active}
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto space-y-6 pr-4 scrollbar-hide">
                  {[
                    { user: 'Sovereign_Admin', msg: 'The latest ₦0.12 leak audit is complete. Recovered ₦45M for SME_04.', time: '2m ago', color: 'text-emerald-500' },
                    { user: 'Global_MNO_Lead', msg: 'Agentic VAS scaling is reaching 85% penetration in Lagos.', time: '5m ago', color: 'text-cyan-500' },
                    { user: 'MSME_Founder_X', msg: 'The Sovereign OS free tier just saved us 40% on legal fees.', time: '12m ago', color: 'text-amber-500' },
                    { user: 'Chronos_Agent_01', msg: 'Monitoring AfCFTA bridge for liquidity variances... [NOMINAL]', time: '15m ago', color: 'text-zinc-500' },
                  ].map((chat, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center shrink-0 border border-zinc-800 group-hover:border-emerald-500/30 transition-all">
                        <Users className="w-5 h-5 text-zinc-600" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] font-black uppercase tracking-widest ${chat.color}`}>{chat.user}</span>
                          <span className="text-[9px] text-zinc-600 font-mono">{chat.time}</span>
                        </div>
                        <p className="text-sm text-zinc-400 leading-relaxed bg-zinc-900/30 p-4 rounded-2xl border border-zinc-800/50">
                          {chat.msg}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-800">
                  <div className="relative">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`Message ${activeChannel.name}...`}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-all pr-16"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-black hover:bg-emerald-400 transition-all">
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Social Features */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { title: 'Global Mesh', desc: 'Connecting sovereign entities across 150+ nations.', icon: Globe, color: 'text-cyan-500' },
          { title: 'Real-time Sync', desc: 'Instant updates on national prosperity and audits.', icon: Zap, color: 'text-amber-500' },
          { title: 'Sovereign Trust', desc: 'Every interaction is hashed via ML-DSA-65.', icon: ShieldCheck, color: 'text-emerald-500' },
          { title: 'Alpha Rewards', desc: 'Earn reputation points for social contributions.', icon: Award, color: 'text-rose-500' },
        ].map((feat, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 p-8 rounded-[40px] group hover:border-emerald-500/30 transition-all">
            <div className={`w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 ${feat.color}`}>
              <feat.icon className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-3">{feat.title}</h4>
            <p className="text-xs text-zinc-500 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
