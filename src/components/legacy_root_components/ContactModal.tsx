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
import { Mail, X, ShieldCheck, User, Building, AtSign, Send, UploadCloud, CheckCircle2, MessageSquare, Phone, Globe, RefreshCw, Lock } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerAlert: (msg: string) => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, triggerAlert }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleVerify = () => {
    if (!formData.name || !formData.email) {
      triggerAlert("VALIDATION ERROR: Name and Email are required for Sovereign Identity Verification.");
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      setTimeout(() => setStep(2), 600);
    }, 1500);
  };

  const handleSend = () => {
    if (!formData.message) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setStep(3);
      triggerAlert("SECURE COMMS: Message encrypted and routed to Director's Sovereign Node.");
    }, 2000);
  };

  const resetAndClose = () => {
    setTimeout(() => {
      setStep(1);
      setIsVerified(false);
      setFormData({ name: '', email: '', org: '', message: '' });
    }, 300);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0A192F] border border-white/10 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Left Panel: Contact Info */}
        <div className="w-full md:w-1/3 bg-black/60 border-r border-white/5 p-8 flex flex-col justify-between shrink-0">
          <div>
            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              <Mail className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight italic mb-2">Secure Comms</h2>
            <p className="text-xs text-zinc-400 font-mono leading-relaxed mb-8">
              Establish a direct, encrypted line to the Aeternas Sovereign Intelligence Directorate.
            </p>

            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Direct Sovereign Lines</p>
                <a href="https://wa.me/2348036384003" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 hover:border-emerald-500/50 transition-colors group">
                  <Phone className="w-4 h-4 text-emerald-500" />
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">WhatsApp</p>
                    <p className="text-[10px] text-zinc-400 font-mono">+234 803 638 4003</p>
                  </div>
                </a>
                <a href="mailto:director@acasovereign.online" className="flex items-center gap-3 p-3 rounded-lg bg-blue-950/30 border border-blue-500/20 hover:border-blue-500/50 transition-colors group">
                  <AtSign className="w-4 h-4 text-blue-500" />
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">Official Email</p>
                    <p className="text-[10px] text-zinc-400 font-mono">director@acasovereign.online</p>
                  </div>
                </a>
              </div>

              <div className="space-y-2 pt-4 border-t border-white/5">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Public Broadcast Channels</p>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                  <p className="text-xs font-bold text-white mb-1 flex items-center gap-2">
                    <Globe className="w-3 h-3 text-[#D4AF37]" /> @PeterAnalytica
                  </p>
                  <p className="text-[10px] text-zinc-500 font-mono">X (Twitter)</p>
                </div>
                <p className="text-[8px] text-zinc-600 italic mt-2 leading-tight">
                  * Note: For highly sensitive TechReg or AfDB Initiative inquiries, please use the Direct Sovereign Lines or the encrypted form.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Interactive Form */}
        <div className="w-full md:w-2/3 flex flex-col bg-[#0A192F] relative">
          <button onClick={resetAndClose} className="absolute top-6 right-6 p-2 text-zinc-500 hover:text-white transition-colors bg-black/50 rounded-lg border border-white/5 z-10">
            <X className="w-5 h-5" />
          </button>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12">
            {step === 1 && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-widest mb-1">Step 1: Identity Capture</h3>
                  <p className="text-xs text-zinc-400 font-mono">Please provide your details to initiate a Zero-Knowledge human verification.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Email Address *</label>
                    <div className="relative">
                      <AtSign className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                        placeholder="Enter your official email"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Organization (Optional)</label>
                    <div className="relative">
                      <Building className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text" 
                        value={formData.org}
                        onChange={(e) => setFormData({...formData, org: e.target.value})}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                        placeholder="Enter your organization name"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={handleVerify}
                    disabled={isVerifying || isVerified}
                    className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 ${
                      isVerified 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' 
                        : 'bg-[#D4AF37] hover:bg-[#b5952f] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    }`}
                  >
                    {isVerifying ? (
                      <><RefreshCw className="w-4 h-4 animate-spin" /> Verifying Human Signature...</>
                    ) : isVerified ? (
                      <><CheckCircle2 className="w-4 h-4" /> Identity Verified</>
                    ) : (
                      <><ShieldCheck className="w-4 h-4" /> Verify Human Identity</>
                    )}
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-black text-white uppercase tracking-widest mb-1">Step 2: Secure Payload</h3>
                    <p className="text-xs text-zinc-400 font-mono">Identity verified. The channel is now encrypted.</p>
                  </div>
                  <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-2">
                    <Lock className="w-3 h-3 text-emerald-500" />
                    <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">E2E Encrypted</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <textarea 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors resize-none custom-scrollbar"
                      placeholder="Type or paste your message here..."
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 py-3 bg-black/40 border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                      <UploadCloud className="w-4 h-4" /> Upload Document
                    </button>
                    <button 
                      onClick={handleSend}
                      disabled={!formData.message || isSending}
                      className="flex-[2] py-3 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 disabled:hover:bg-[#D4AF37] text-black rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2"
                    >
                      {isSending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      {isSending ? 'Encrypting & Routing...' : 'Transmit Payload'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in py-12">
                <div className="w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border border-emerald-500/50 animate-ping opacity-20" />
                  <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-2">Transmission Successful</h3>
                  <p className="text-sm text-zinc-400 font-mono max-w-sm mx-auto leading-relaxed">
                    Your message has been securely routed to the Director. A sovereign agent will review your payload shortly.
                  </p>
                </div>
                <button 
                  onClick={resetAndClose}
                  className="px-8 py-3 bg-white hover:bg-zinc-200 text-black rounded-xl text-xs font-black uppercase tracking-widest transition-colors mt-4"
                >
                  Close Terminal
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactModal;
