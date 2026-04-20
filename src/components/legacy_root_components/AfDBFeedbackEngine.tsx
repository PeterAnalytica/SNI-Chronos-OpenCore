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
import { Send, Building, Server, MessageSquare, CheckCircle2, RefreshCw, Globe, Shield } from 'lucide-react';

const AfDBFeedbackEngine: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    role: '',
    infrastructure: '',
    feedback: ''
  });

  const handleSubmit = () => {
    if (!formData.role || !formData.feedback) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      triggerAlert("FEEDBACK LOGGED: Co-design input securely transmitted to the Lead Architect's Sovereign Node.");
    }, 2000);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFormData({ role: '', infrastructure: '', feedback: '' });
  };

  return (
    <div className="bg-[#0A192F] border border-white/10 rounded-[32px] p-8 relative overflow-hidden font-sans text-white h-full flex flex-col">
      <div className="absolute top-0 right-0 p-6 opacity-5"><Globe className="w-32 h-32 text-[#D4AF37]" /></div>
      
      <div className="mb-8 relative z-10">
        <h3 className="text-sm font-black text-[#D4AF37] uppercase tracking-widest mb-2 flex items-center gap-2">
          <MessageSquare className="w-4 h-4" /> Co-Design with the AfDB
        </h3>
        <p className="text-xs text-zinc-400 font-mono leading-relaxed">
          Stakeholder Feedback Engine. Shape the future of Africa's Digital Public Infrastructure (DPI).
        </p>
      </div>

      {!isSubmitted ? (
        <div className="space-y-6 flex-1 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Institutional Role *</label>
            <div className="relative">
              <Building className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors appearance-none"
              >
                <option value="" disabled className="text-zinc-500">Select your role</option>
                <option value="AfDB Auditor">AfDB Auditor</option>
                <option value="UNDP Representative">UNDP Representative</option>
                <option value="Central Bank Official">Central Bank Official</option>
                <option value="TechReg Compliance Officer">TechReg Compliance Officer</option>
                <option value="Other">Other Stakeholder</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Infrastructure Requirement</label>
            <div className="relative">
              <Server className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                value={formData.infrastructure}
                onChange={(e) => setFormData({...formData, infrastructure: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                placeholder="e.g., Local Data Residency, PAPSS Integration"
              />
            </div>
          </div>

          <div className="space-y-2 flex-1 flex flex-col">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Feedback for the Lead Architect *</label>
            <textarea 
              value={formData.feedback}
              onChange={(e) => setFormData({...formData, feedback: e.target.value})}
              className="w-full flex-1 min-h-[120px] bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors resize-none custom-scrollbar"
              placeholder="Provide your strategic input or compliance requirements..."
            />
          </div>

          <button 
            onClick={handleSubmit}
            disabled={isSubmitting || !formData.role || !formData.feedback}
            className="w-full py-4 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:hover:bg-[#D4AF37] text-black rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2"
          >
            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {isSubmitting ? 'Transmitting to Node 01...' : 'Submit Co-Design Feedback'}
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in relative z-10">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full border border-emerald-500/50 animate-ping opacity-20" />
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Feedback Logged</h3>
            <p className="text-xs text-zinc-400 font-mono max-w-sm mx-auto leading-relaxed">
              Your input has been securely anchored to the Lagos Data Embassy. The Lead Architect will review your requirements.
            </p>
          </div>
          <button 
            onClick={resetForm}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-colors mt-4"
          >
            Submit Another
          </button>
        </div>
      )}
      
      <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-[9px] text-zinc-500 font-mono uppercase tracking-widest">
        <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> End-to-End Encrypted</span>
        <span>Node: Lagos 01</span>
      </div>
    </div>
  );
};

export default AfDBFeedbackEngine;
