/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';
import { BookOpen, CheckCircle, Lock, PlayCircle } from 'lucide-react';

export interface Lesson {
  id: string;
  title: string;
  content: string;
}

export interface Course {
  id: string;
  title: string;
  certificationType: string;
  pillar: string;
  lessons: Lesson[];
}

interface CourseCardProps {
  course: Course;
  progress: number; // 0 to 100
  isLocked?: boolean;
  onClick: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, progress, isLocked, onClick }) => {
  return (
    <div 
      onClick={() => !isLocked && onClick(course.id)}
      className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        isLocked 
          ? 'bg-zinc-900/50 border-zinc-800 cursor-not-allowed opacity-75' 
          : 'bg-[#0a0a0a] border-emerald-500/20 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] cursor-pointer group'
      }`}
    >
      {/* Top Accent */}
      <div className={`h-1 w-full ${isLocked ? 'bg-zinc-800' : 'bg-gradient-to-r from-emerald-500 to-amber-500'}`} />
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-xl ${isLocked ? 'bg-zinc-800' : 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20'}`}>
            {isLocked ? <Lock className="w-6 h-6 text-zinc-500" /> : <BookOpen className="w-6 h-6" />}
          </div>
          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${
            isLocked ? 'bg-zinc-800 text-zinc-500' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}>
            {course.certificationType}
          </span>
        </div>

        <h3 className={`text-lg font-black tracking-tight mb-2 ${isLocked ? 'text-zinc-500' : 'text-white'}`}>
          {course.title}
        </h3>
        
        <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mb-6">
          Pillar: {course.pillar} • {course.lessons.length} Modules
        </p>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
            <span className={isLocked ? 'text-zinc-600' : 'text-zinc-400'}>Completion</span>
            <span className={progress === 100 ? 'text-emerald-400' : isLocked ? 'text-zinc-600' : 'text-white'}>
              {progress}%
            </span>
          </div>
          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${
                progress === 100 ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Hover Action */}
      {!isLocked && progress < 100 && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="flex items-center gap-2 text-emerald-400 font-black uppercase tracking-widest text-sm">
            <PlayCircle className="w-5 h-5" />
            {progress === 0 ? 'Start Course' : 'Resume'}
          </div>
        </div>
      )}
      
      {!isLocked && progress === 100 && (
        <div className="absolute top-6 right-6">
          <CheckCircle className="w-6 h-6 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
        </div>
      )}
    </div>
  );
};
