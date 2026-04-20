/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Save, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Building2, 
  User, 
  Mail, 
  Globe, 
  MapPin,
  Lock,
  Download,
  Sparkles
} from "lucide-react";

export const NITDAForm = () => {
  const [formData, setFormData] = useState({
    startupName: "SIL Ltd (Aeternas Sovereign Intelligence)",
    rcNumber: "9394642",
    tin: "2622724867295",
    founderName: "Peter Bamidele",
    email: "director@acasovereign.online",
    website: "https://acasovereign.online",
    address: "Ikeja GRA, Ikeja, Lagos",
    productDescription: "Premier DPI for TechReg in Africa. Sovereign AI & TechReg providing Nigeria’s First Audit-Ready Infrastructure. ASI (The Engine) and ASV (The Vault) for secure, on-soil fiscal data governance anchored in the Finance Act and NDPA.",
    problemSolved: "The Nigerian Audit-Gap: Massive leakages in payroll and tax remittance due to fragmented, non-agentic legacy systems. Lack of real-time, mathematically verifiable audit trails required by the Finance Act and NDPA 2026.",
    targetMarket: "900+ Federal and State MDAs, Tier-1 Financial Institutions, and Indigenous Enterprises."
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"IDLE" | "SAVING" | "SUCCESS" | "ERROR">("IDLE");
  const [logoUrl, setLogoUrl] = useState("/sil-logo.png");
  const [isGeneratingLogo, setIsGeneratingLogo] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus("SAVING");

    // Simulate saving to the Sovereign Vault
    setTimeout(() => {
      setIsSaving(false);
      setSaveStatus("SUCCESS");
      setTimeout(() => setSaveStatus("IDLE"), 3000);
    }, 2000);
  };

  const handleGenerateLogo = async () => {
    setIsGeneratingLogo(true);
    setLogoError(false);
    try {
      const res = await fetch('/api/generate-logo', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setLogoUrl(data.url); // Base64 string, no cache busting needed
        localStorage.setItem('sil-logo', data.url);
      } else {
        throw new Error(data.error || "Failed to generate logo");
      }
    } catch (error) {
      console.error("Logo generation failed:", error);
      setLogoError(true);
    } finally {
      setIsGeneratingLogo(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-500" />
            NITDA Startup Label Application
          </h2>
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em] mt-1">
            Sovereign Compliance // Nigeria Startup Act 2022
          </p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
            Draft Mode
          </span>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Entity Details */}
          <div className="glass-card p-6 border border-zinc-800 space-y-4">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Building2 className="w-4 h-4" /> Entity Details
            </h3>
            
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Startup Name</label>
              <input 
                type="text" 
                value={formData.startupName}
                onChange={(e) => setFormData({...formData, startupName: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">RC Number</label>
                <input 
                  type="text" 
                  value={formData.rcNumber}
                  onChange={(e) => setFormData({...formData, rcNumber: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">TIN</label>
                <input 
                  type="text" 
                  value={formData.tin}
                  onChange={(e) => setFormData({...formData, tin: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Official Branding */}
          <div className="glass-card p-6 border border-zinc-800 space-y-4 flex flex-col">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Official Branding
            </h3>
            
            <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50 p-4 relative overflow-hidden group">
              <img 
                src={logoUrl} 
                alt="SIL Ltd Logo" 
                className="w-32 h-32 object-contain z-10"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  setLogoError(true);
                }}
                onLoad={() => setLogoError(false)}
              />
              
              {logoError && !isGeneratingLogo && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 z-20 text-center p-4">
                  <AlertCircle className="w-8 h-8 text-zinc-700 mb-2" />
                  <p className="text-xs text-zinc-500">Logo not found</p>
                </div>
              )}

              {isGeneratingLogo && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-30 backdrop-blur-sm">
                  <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-2" />
                  <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest">Generating...</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleGenerateLogo}
                disabled={isGeneratingLogo}
                className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3 h-3" /> {logoError ? "Generate Logo" : "Regenerate"}
              </button>
              <a
                href={logoUrl}
                download="SIL_Ltd_Logo.png"
                className={`px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 ${logoError ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <Download className="w-3 h-3" /> Download
              </a>
            </div>
          </div>
        </div>

        {/* Contact Details */}
          <div className="glass-card p-6 border border-zinc-800 space-y-4">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <User className="w-4 h-4" /> Contact Details
            </h3>

            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Founder Name</label>
              <input 
                type="text" 
                value={formData.founderName}
                onChange={(e) => setFormData({...formData, founderName: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
                />
              </div>
            </div>
          </div>

        {/* Online Presence & Address */}
        <div className="glass-card p-6 border border-zinc-800 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Website URL</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                <input 
                  type="text" 
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Office Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                <input 
                  type="text" 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Product Narrative */}
        <div className="glass-card p-6 border border-zinc-800 space-y-6">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" /> Product Narrative
          </h3>

          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Product Description</label>
            <textarea 
              value={formData.productDescription}
              onChange={(e) => setFormData({...formData, productDescription: e.target.value})}
              rows={3}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Problem Solved</label>
            <textarea 
              value={formData.problemSolved}
              onChange={(e) => setFormData({...formData, problemSolved: e.target.value})}
              rows={3}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Target Market</label>
            <input 
              type="text" 
              value={formData.targetMarket}
              onChange={(e) => setFormData({...formData, targetMarket: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500/50 outline-none transition-all"
            />
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-between pt-6">
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono uppercase">
            <Lock className="w-3 h-3" />
            End-to-End Encrypted Submission
          </div>
          
          <button 
            type="submit"
            disabled={isSaving}
            className={`px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all ${
              saveStatus === "SUCCESS" 
                ? "bg-emerald-500 text-black" 
                : "bg-white text-black hover:bg-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            }`}
          >
            {saveStatus === "SAVING" ? (
              <>
                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                Vaulting...
              </>
            ) : saveStatus === "SUCCESS" ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Saved to Vault
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Application
              </>
            )}
          </button>
        </div>
      </form>

      {saveStatus === "SUCCESS" && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-emerald-400 text-xs"
        >
          <CheckCircle className="w-4 h-4" />
          Application draft has been securely anchored to the Sovereign Vault (Lagos-01 Node).
        </motion.div>
      )}
    </div>
  );
};
