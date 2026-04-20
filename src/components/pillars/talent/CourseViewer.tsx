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
import { ArrowLeft, CheckCircle, Play, Shield, Award } from 'lucide-react';
import { Course } from './CourseCard';

interface CourseViewerProps {
  course: Course;
  onBack: () => void;
  onComplete: (courseId: string) => void;
  completedLessons: string[];
}

export const CourseViewer: React.FC<CourseViewerProps> = ({ course, onBack, onComplete, completedLessons }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [localCompleted, setLocalCompleted] = useState<string[]>(completedLessons);
  
  const activeLesson = course.lessons[activeLessonIndex];
  const isLastLesson = activeLessonIndex === course.lessons.length - 1;
  const isCourseComplete = localCompleted.length === course.lessons.length;

  const handleCompleteLesson = () => {
    if (!localCompleted.includes(activeLesson.id)) {
      const newCompleted = [...localCompleted, activeLesson.id];
      setLocalCompleted(newCompleted);
      
      if (newCompleted.length === course.lessons.length) {
        onComplete(course.id);
      }
    }
    
    if (!isLastLesson) {
      setActiveLessonIndex(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] text-white animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#0a0a0a]">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-black tracking-tight uppercase italic">{course.title}</h2>
            <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.3em]">
              {course.certificationType} Certification • {course.pillar} Pillar
            </p>
          </div>
        </div>
        
        {isCourseComplete && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/50 rounded-lg text-emerald-400 font-black text-xs uppercase tracking-widest">
            <Award className="w-4 h-4" />
            Certified
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-64 border-r border-white/5 bg-[#0a0a0a]/50 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          <h3 className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-4 px-2">
            Course Modules
          </h3>
          {course.lessons.map((lesson, index) => {
            const isCompleted = localCompleted.includes(lesson.id);
            const isActive = index === activeLessonIndex;
            
            return (
              <button
                key={lesson.id}
                onClick={() => setActiveLessonIndex(index)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                  isActive 
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                    : 'hover:bg-zinc-800/50 text-zinc-400 hover:text-white'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isCompleted ? 'bg-emerald-500/20 text-emerald-500' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  {isCompleted ? <CheckCircle className="w-4 h-4" /> : <span className="text-[10px] font-bold">{index + 1}</span>}
                </div>
                <span className="text-xs font-bold leading-tight truncate">
                  {lesson.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Video/Content Area */}
        <div className="flex-1 flex flex-col p-8 overflow-y-auto custom-scrollbar bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
          <div className="max-w-4xl mx-auto w-full space-y-8">
            {/* Mock Video Player */}
            <div className="aspect-video bg-zinc-900 rounded-2xl border border-zinc-800 relative overflow-hidden group flex items-center justify-center shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <img 
                src={`https://picsum.photos/seed/${course.id}-${activeLesson.id}/1280/720?blur=2`} 
                alt="Lesson Cover" 
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
              />
              
              <button className="relative z-20 w-20 h-20 bg-emerald-500/20 hover:bg-emerald-500/40 border border-emerald-500/50 rounded-full flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <Play className="w-8 h-8 text-emerald-400 ml-1" />
              </button>
              
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight drop-shadow-lg">
                    {activeLesson.title}
                  </h3>
                  <p className="text-sm text-zinc-300 font-mono mt-1">
                    Module {activeLessonIndex + 1} of {course.lessons.length}
                  </p>
                </div>
                <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 text-xs font-mono text-emerald-400">
                  12:45
                </div>
              </div>
            </div>

            {/* Content Text */}
            <div className="glass-card p-8 border border-zinc-800 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-emerald-500" />
                <h3 className="text-emerald-500 font-black uppercase tracking-widest text-sm">
                  Sovereign Briefing
                </h3>
              </div>
              
              <p className="text-zinc-300 leading-relaxed text-lg">
                {activeLesson.content}
              </p>
              
              <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-xl mt-8">
                <h4 className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-2">
                  2026 Compliance Note
                </h4>
                <p className="text-amber-400/80 text-sm">
                  Completion of this module directly impacts your Sovereign Integrity Score. Ensure all protocols are understood before proceeding.
                </p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex justify-end pt-4">
              <button
                onClick={handleCompleteLesson}
                className={`px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${
                  localCompleted.includes(activeLesson.id)
                    ? 'bg-zinc-800 text-zinc-500 cursor-default'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:-translate-y-1'
                }`}
                disabled={localCompleted.includes(activeLesson.id)}
              >
                {localCompleted.includes(activeLesson.id) ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Module Completed
                  </>
                ) : (
                  <>
                    Mark as Complete
                    {isLastLesson ? ' & Certify' : ' & Continue'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
