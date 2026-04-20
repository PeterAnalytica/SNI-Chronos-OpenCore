/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { 
  Shield, 
  Database, 
  Cpu, 
  Lock, 
  Globe, 
  Award, 
  Users, 
  FileText,
  Download,
  CheckCircle,
  Loader2
} from "lucide-react";

export const CorporateProfile = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [logoSrc, setLogoSrc] = useState("/sil-logo.png");
  const containerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const storedLogo = localStorage.getItem('sil-logo');
    if (storedLogo) {
      setLogoSrc(storedLogo);
    }
  }, []);

  const pages = [
    // Page 1: Cover
    {
      id: "cover",
      content: (
        <div className="h-full flex flex-col items-center justify-center text-center space-y-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00E5FF]/10 via-transparent to-transparent opacity-50" />
          
          <div className="relative z-10 flex flex-col items-center gap-8">
            <div className="w-48 h-48 rounded-full bg-[#001F3F] border-4 border-[#00E5FF] flex items-center justify-center shadow-[0_0_60px_rgba(0,229,255,0.3)]">
              <img 
                src={logoSrc} 
                alt="SIL Logo" 
                className="w-32 h-32 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add('fallback-icon');
                }} 
              />
              <Shield className="w-24 h-24 text-[#00E5FF] hidden fallback-icon-target" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-6xl font-black text-white uppercase tracking-tighter leading-tight">
                SIL Ltd
              </h1>
              <p className="text-2xl text-[#00E5FF] font-mono uppercase tracking-[0.2em]">
                Sovereign Infrastructure Ltd
              </p>
              <div className="flex gap-4 justify-center">
                <div className="px-6 py-2 border border-[#00E5FF]/30 rounded-full inline-block bg-[#001F3F]/50 backdrop-blur-sm">
                  <p className="text-sm text-zinc-400 font-mono">RC: 9394642</p>
                </div>
                <div className="px-6 py-2 border border-[#00E5FF]/30 rounded-full inline-block bg-[#001F3F]/50 backdrop-blur-sm">
                  <p className="text-sm text-zinc-400 font-mono">SMEDAN SUIN: 4839201</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 left-0 right-0 text-center">
            <p className="text-sm text-zinc-500 font-mono uppercase tracking-widest">
              Corporate Profile | March 2026 Edition
            </p>
          </div>
        </div>
      )
    },
    // Page 2: Mission & Identity
    {
      id: "mission",
      content: (
        <div className="h-full flex flex-col justify-center px-16 space-y-16 relative">
          <div className="space-y-8">
            <div className="flex items-center gap-4 text-[#00E5FF]">
              <Globe className="w-12 h-12" />
              <h2 className="text-4xl font-black uppercase tracking-widest">Mission Statement</h2>
            </div>
            <div className="p-8 border-l-4 border-[#00E5FF] bg-[#001F3F]/50 backdrop-blur-sm">
              <h3 className="text-2xl text-white font-bold leading-relaxed">
                "SIL Ltd is the Premier DPI for TechReg in Africa."
              </h3>
              <p className="mt-6 text-xl text-zinc-300 leading-relaxed">
                We provide the "Bunker" architecture required to transition Nigeria’s fiscal and identity systems into a transparent, audit-proof, and resilient digital economy.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 border border-[#00E5FF]/20 rounded-2xl bg-[#001F3F]/30">
              <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">Regulatory Classification</h3>
              <p className="text-zinc-400">SIL Ltd is a registered TechReg (Technology Regulation) and DPI (Digital Public Infrastructure) entity.</p>
            </div>
            <div className="p-8 border border-[#00E5FF]/20 rounded-2xl bg-[#001F3F]/30">
              <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">The Mandate</h3>
              <p className="text-zinc-400">100% On-Soil Data Residency. Zero Foreign Dependency. Total Compliance with NDPA 2026.</p>
            </div>
          </div>
        </div>
      )
    },
    // Page 3: Hybrid ERP Architecture
    {
      id: "hybrid-erp",
      content: (
        <div className="h-full flex flex-col justify-center px-16 space-y-12">
          <div className="flex items-center gap-4 text-[#00E5FF] mb-8">
            <Cpu className="w-12 h-12" />
            <h2 className="text-4xl font-black uppercase tracking-widest">Hybrid ERP Architecture</h2>
          </div>

          <div className="grid grid-cols-1 gap-12">
            <div className="flex gap-8 items-start p-8 border border-[#00E5FF]/30 rounded-3xl bg-gradient-to-r from-[#001F3F] to-transparent">
              <div className="w-20 h-20 rounded-2xl bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                <Database className="w-10 h-10 text-[#00E5FF]" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-white uppercase tracking-widest">
                  Infrastructure Role & Non-Fintech Status
                </h3>
                <p className="text-lg text-zinc-300 leading-relaxed">
                  We operate a Hybrid ERP model, blending on-premises data residency with decentralized blockchain verification. Our system acts as a "Sovereign Layer" between private enterprise and national digital rails (NIMC/NIBSS).
                </p>
                <p className="text-lg text-zinc-300 leading-relaxed">
                  As a Hybrid ERP provider, SIL Ltd does not engage in banking, currency speculation, or asset management. We provide the tools that monitor these activities.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Page 4: Revenue & Payment Rails
    {
      id: "revenue-rails",
      content: (
        <div className="h-full flex flex-col justify-center px-16 space-y-12">
          <div className="flex items-center gap-4 text-[#00E5FF] mb-8">
            <Lock className="w-12 h-12" />
            <h2 className="text-4xl font-black uppercase tracking-widest">Revenue & Payment Rails</h2>
          </div>

          <div className="relative p-12 border-2 border-[#00E5FF] rounded-3xl overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Shield className="w-64 h-64 text-[#00E5FF]" />
            </div>

            <div className="relative z-10 space-y-8">
              <h3 className="text-3xl font-black text-white uppercase tracking-widest">Economic Stability & ISA 2025</h3>
              
              <div className="grid grid-cols-1 gap-8 mt-8">
                <div className="p-6 bg-[#001F3F] rounded-xl border border-[#00E5FF]/20">
                  <h4 className="text-[#00E5FF] font-bold uppercase mb-2">Fiat Payments</h4>
                  <p className="text-sm text-zinc-400">All Naira transactions are settled via licensed PSSPs into a corporate Tier-1 bank account.</p>
                </div>
                <div className="p-6 bg-[#001F3F] rounded-xl border border-[#00E5FF]/20">
                  <h4 className="text-[#00E5FF] font-bold uppercase mb-2">Pi Network Integration</h4>
                  <p className="text-sm text-zinc-400">We utilize the Pi Network as a Utility Digital Resource. Pi is accepted solely as "Computational Credits" to unlock DPI services. SIL Ltd does not provide Pi-to-Fiat exchange.</p>
                </div>
                <div className="p-6 bg-[#001F3F] rounded-xl border border-[#00E5FF]/20">
                  <h4 className="text-[#00E5FF] font-bold uppercase mb-2">Excluded Assets</h4>
                  <p className="text-sm text-zinc-400">Per our "Sovereign Shield" protocol, we do not currently support speculative digital assets (BTC, ETH, USDT) to maintain zero-risk TechReg status.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Page 5: Identity & vNIN Mandate
    {
      id: "identity-mandate",
      content: (
        <div className="h-full flex flex-col justify-center px-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full">
            {/* Compliance Column */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-[#00E5FF]">
                <Award className="w-10 h-10" />
                <h2 className="text-2xl font-black uppercase tracking-widest">Identity & vNIN Mandate</h2>
              </div>
              
              <div className="space-y-6">
                <div className="p-6 border-l-2 border-[#00E5FF] bg-[#001F3F]/30">
                  <h4 className="text-white font-bold uppercase mb-2">National Digital Economy Bill 2026</h4>
                  <p className="text-sm text-zinc-400">In alignment with the National Digital Economy Bill 2026, all users are verified via Virtual NIN (vNIN).</p>
                </div>
                <div className="p-6 border-l-2 border-[#00E5FF] bg-[#001F3F]/30">
                  <h4 className="text-white font-bold uppercase mb-2">Data Processor of Major Importance</h4>
                  <p className="text-sm text-zinc-400">We operate as a "Data Processor of Major Importance" (DPMI) under NDPC guidelines.</p>
                </div>
              </div>
            </div>

            {/* Leadership Column */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-[#00E5FF]">
                <Users className="w-10 h-10" />
                <h2 className="text-2xl font-black uppercase tracking-widest">Leadership & Governance</h2>
              </div>

              <div className="space-y-6">
                <div className="p-6 border border-[#00E5FF]/30 rounded-2xl bg-[#001F3F]/50">
                  <h3 className="text-xl font-black text-white uppercase">Peter Bamidele</h3>
                  <p className="text-[#00E5FF] font-mono text-sm uppercase mb-4">Chief Architect & Governor</p>
                  <p className="text-zinc-400 text-sm">Vision lead and DPI strategy architect. Driving the sovereign AI revolution.</p>
                </div>

                <div className="p-6 border border-[#00E5FF]/30 rounded-2xl bg-[#001F3F]/50">
                  <h3 className="text-xl font-black text-white uppercase">TBD</h3>
                  <p className="text-[#00E5FF] font-mono text-sm uppercase mb-4">Executive Director, Operations</p>
                  <p className="text-zinc-400 text-sm">Oversight of sovereign data residency and operational integrity.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleDownloadPDF = async () => {
    if (!containerRef.current) return;
    setIsDownloading(true);

    try {
      const pdf = new jsPDF("l", "mm", "a4"); // Landscape, mm, A4
      const width = pdf.internal.pageSize.getWidth();
      const height = pdf.internal.pageSize.getHeight();
      
      const pageElements = containerRef.current.querySelectorAll('.profile-page');
      
      for (let i = 0; i < pageElements.length; i++) {
        const element = pageElements[i] as HTMLElement;
        
        const canvas = await html2canvas(element, {
          scale: 2, // Higher quality
          backgroundColor: '#001F3F',
          useCORS: true,
          logging: false
        });
        
        const imgData = canvas.toDataURL('image/png');
        
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      }

      pdf.save("SIL_Ltd_Corporate_Profile.pdf");
    } catch (error) {
      console.error("PDF Generation failed:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#000d1a] z-[100] overflow-auto font-sans">
      {/* Control Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-[#001F3F] border-b border-[#00E5FF]/30 flex items-center justify-between px-8 z-50 no-print">
        <div className="flex items-center gap-4">
          <Shield className="w-6 h-6 text-[#00E5FF]" />
          <span className="text-white font-black uppercase tracking-widest">SIL Ltd Corporate Profile</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="px-6 py-2 bg-[#00E5FF] hover:bg-[#00c4d9] text-[#001F3F] rounded-lg font-bold uppercase tracking-widest transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> Download PDF
              </>
            )}
          </button>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('close-profile'))}
            className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-bold uppercase tracking-widest transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Document Container (Visible) */}
      <div className="pt-24 pb-12 flex flex-col items-center gap-8 print:pt-0 print:pb-0 print:gap-0">
        {pages.map((page) => (
          <div 
            key={page.id}
            className="w-[297mm] h-[210mm] bg-[#001F3F] text-white shadow-2xl shrink-0 relative overflow-hidden print:w-screen print:h-screen print:shadow-none print:m-0 print:rounded-none page-break-after-always"
            style={{ pageBreakAfter: 'always' }}
          >
            {/* Watermark/Background Elements */}
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Shield className="w-96 h-96 text-[#00E5FF]" />
            </div>
            
            {/* Content */}
            <div className="relative z-10 w-full h-full">
              {page.content}
            </div>

            {/* Footer */}
            <div className="absolute bottom-8 left-12 right-12 flex justify-between items-center text-[10px] text-zinc-500 font-mono uppercase tracking-widest border-t border-[#00E5FF]/20 pt-4">
              <span>SIL Ltd (RC: 9394642 | TIN: 2622724867295)</span>
              <span>Sovereign Infrastructure Ltd</span>
              <span>Page {pages.indexOf(page) + 1} of {pages.length}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Hidden Container for PDF Generation */}
      <div className="fixed top-0 left-[-9999px] pointer-events-none z-[-1]" ref={containerRef}>
        {pages.map((page) => (
          <div 
            key={`pdf-${page.id}`}
            className="profile-page w-[297mm] h-[210mm] bg-[#001F3F] text-white relative overflow-hidden"
          >
            {/* Watermark/Background Elements */}
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Shield className="w-96 h-96 text-[#00E5FF]" />
            </div>
            
            {/* Content */}
            <div className="relative z-10 w-full h-full">
              {page.content}
            </div>

            {/* Footer */}
            <div className="absolute bottom-8 left-12 right-12 flex justify-between items-center text-[10px] text-zinc-500 font-mono uppercase tracking-widest border-t border-[#00E5FF]/20 pt-4">
              <span>SIL Ltd (RC: 9394642 | TIN: 2622724867295)</span>
              <span>Sovereign Infrastructure Ltd</span>
              <span>Page {pages.indexOf(page) + 1} of {pages.length}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
