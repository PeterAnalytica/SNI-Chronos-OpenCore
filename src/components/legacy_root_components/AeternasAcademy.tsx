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
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Award, CheckCircle2, PlayCircle, Lock, Star, ChevronRight, Users, Activity, ShieldCheck, Database } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: "NDPA Compliance & Data Sovereignty",
    modules: 4,
    duration: "12 hours",
    level: "Intermediate",
    progress: 100,
    locked: false,
    icon: ShieldCheck,
    color: "text-emerald-400"
  },
  {
    id: 2,
    title: "Zero-Knowledge Proofs in African DPI",
    modules: 6,
    duration: "18 hours",
    level: "Advanced",
    progress: 45,
    locked: false,
    icon: Lock,
    color: "text-[#D4AF37]"
  },
  {
    id: 3,
    title: "Sovereign Data Engineering",
    modules: 8,
    duration: "24 hours",
    level: "Masters",
    progress: 0,
    locked: false,
    icon: Database,
    color: "text-cyan-400"
  },
  {
    id: 4,
    title: "Algorithmic TechReg & Compliance",
    modules: 5,
    duration: "15 hours",
    level: "Post-Doc",
    progress: 0,
    locked: false,
    icon: Activity,
    color: "text-emerald-600"
  },
  {
    id: 5,
    title: "Smart Contracts & PAPSS Cross-Border Settlement",
    modules: 5,
    duration: "15 hours",
    level: "Advanced",
    progress: 0,
    locked: true,
    icon: Star,
    color: "text-zinc-500"
  }
];

const tasks = [
  { id: 1, title: "Audit 50 Mock MSME Applications in VirtualVault", credits: 250, status: "Active" },
  { id: 2, title: "Draft SNPA Compliance Report (Autonomous)", credits: 500, status: "Pending Review" },
  { id: 3, title: "Optimize Context Caching for Gemini 3.1", credits: 150, status: "Available" }
];

const AeternasAcademy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'courses' | 'sandbox'>('courses');

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight italic text-white flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-[#D4AF37]" />
            Sovereign Novalex Academy
          </h2>
          <p className="text-xs text-zinc-400 font-mono mt-1 uppercase tracking-[0.1em]">The Human Capital Moat & TechReg Certification</p>
        </div>
        <div className="flex bg-black/40 border border-white/10 rounded-xl p-1">
          <button 
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'courses' ? 'bg-[#D4AF37] text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            Learning Modules
          </button>
          <button 
            onClick={() => setActiveTab('sandbox')}
            className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'sandbox' ? 'bg-[#D4AF37] text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            Skills Sandbox
          </button>
        </div>
      </div>

      {activeTab === 'courses' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {courses.map((course, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={course.id}
                className={`glass-panel p-6 rounded-2xl relative overflow-hidden ${course.locked ? 'opacity-50 grayscale' : 'hover:border-[#D4AF37]/50 transition-colors cursor-pointer'}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center">
                      <course.icon className={`w-6 h-6 ${course.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{course.title}</h3>
                      <div className="flex items-center gap-4 mt-2 text-xs font-mono text-zinc-400">
                        <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {course.modules} Modules</span>
                        <span className="flex items-center gap-1"><PlayCircle className="w-3 h-3" /> {course.duration}</span>
                        <span className="px-2 py-0.5 bg-white/5 rounded-md border border-white/10">{course.level}</span>
                      </div>
                    </div>
                  </div>
                  {course.locked ? (
                    <Lock className="w-5 h-5 text-zinc-500" />
                  ) : course.progress === 100 ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-zinc-500" />
                  )}
                </div>
                
                {!course.locked && (
                  <div className="mt-6">
                    <div className="flex justify-between text-[10px] font-mono mb-2">
                      <span className="text-zinc-400">Course Progress</span>
                      <span className="text-[#D4AF37]">{course.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#D4AF37] rounded-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel p-6 rounded-2xl"
            >
              <h4 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest mb-4 flex items-center gap-2">
                <Award className="w-4 h-4" /> Your Certifications
              </h4>
              <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">TechReg Specialist</p>
                  <p className="text-[10px] font-mono text-emerald-400 mt-1">Issued: Oct 2025</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-2xl"
            >
              <h4 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest mb-4 flex items-center gap-2">
                <Users className="w-4 h-4" /> Cohort Leaderboard
              </h4>
              <div className="space-y-4">
                {[
                  { name: "Adebayo O.", score: 980, rank: 1 },
                  { name: "Chioma N.", score: 945, rank: 2 },
                  { name: "You", score: 890, rank: 3 },
                ].map((user) => (
                  <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg border ${user.name === 'You' ? 'bg-[#D4AF37]/10 border-[#D4AF37]/30' : 'bg-black/20 border-white/5'}`}>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-black ${user.rank === 1 ? 'text-[#D4AF37]' : 'text-zinc-500'}`}>#{user.rank}</span>
                      <span className="text-sm font-bold text-white">{user.name}</span>
                    </div>
                    <span className="text-xs font-mono text-[#D4AF37]">{user.score} XP</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-2xl"
          >
            <h3 className="text-lg font-bold text-white mb-2">Task-to-Credit Engine</h3>
            <p className="text-xs text-zinc-400 font-mono mb-6">Complete real-world R&D tasks on simulated Sovereign Vaults to earn placement credits.</p>
            
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="p-4 bg-black/30 border border-white/10 rounded-xl flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{task.title}</h4>
                    <span className={`inline-block mt-2 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border ${
                      task.status === 'Active' ? 'bg-emerald-950 text-emerald-500 border-emerald-500/50' :
                      task.status === 'Pending Review' ? 'bg-amber-950 text-amber-500 border-amber-500/50' :
                      'bg-white/5 text-zinc-400 border-white/10'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-[#D4AF37] flex items-center gap-1">
                      <Star className="w-4 h-4" /> {task.credits}
                    </span>
                    <p className="text-[9px] font-mono text-zinc-500 mt-1">Credits</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center min-h-[400px]"
          >
            <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-6">
              <Activity className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">VirtualVault Sandbox</h3>
            <p className="text-sm text-zinc-400 font-mono mb-8 max-w-md">
              Your isolated sandbox environment is ready. Operate strictly on synthetic Nigerian datasets to earn Aeternas Credits based on security and efficiency scores.
            </p>
            <button className="px-8 py-3 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-black rounded-xl uppercase tracking-widest text-xs transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] mb-8">
              Launch VirtualVault
            </button>

            <div className="w-full p-4 bg-black/30 border border-white/10 rounded-xl text-left">
              <h4 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-2 flex items-center gap-2">
                <Star className="w-3 h-3" /> Talent Pipeline Status
              </h4>
              <p className="text-xs text-zinc-400 font-mono mb-1">Current Rank: <span className="text-white font-bold">Senior Intern</span></p>
              <p className="text-xs text-zinc-400 font-mono">Next Tier: <span className="text-emerald-400 font-bold">Master-level Intern</span> (Eligible for internal scaling or external placement revenue)</p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AeternasAcademy;
