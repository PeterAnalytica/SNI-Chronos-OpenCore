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
import Editor from "@monaco-editor/react";
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

interface TalentSandboxProps {
  applicantId: string;
}

export const TalentSandbox = ({ applicantId }: TalentSandboxProps) => {
  const [code, setCode] = useState("// Write your Forensic Parser here...");

  const submitTest = async () => {
    // 1. Save code to Supabase
    const { error } = await supabase
      .from('technical_tests')
      .insert([{ applicant_id: applicantId, code_submission: code, status: 'submitted' }]);

    if (error) {
      toast.error("Failed to submit test.");
      console.error(error);
      return;
    }

    // 2. Trigger Gemini to grade it (Edge Function)
    try {
      await fetch('/api/grade-test', { 
        method: 'POST', 
        body: JSON.stringify({ applicantId }),
        headers: {
          'Content-Type': 'application/json'
        }
      });
      toast.success("Test submitted to the SIL Sovereign Engine.");
    } catch (err) {
      toast.error("Failed to trigger grading engine.");
      console.error(err);
    }
  };

  return (
    <div className="h-screen bg-slate-900 p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-blue-400 font-bold uppercase tracking-widest">Project Chronos-Lite</h2>
        <button onClick={submitTest} className="bg-blue-600 px-6 py-2 rounded-lg font-bold text-white hover:bg-blue-700 transition-colors">Submit Assessment</button>
      </div>
      <Editor 
        height="80vh" 
        theme="vs-dark" 
        defaultLanguage="javascript" 
        value={code} 
        onChange={(val) => setCode(val || "")} 
      />
    </div>
  );
};
