/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { 
  ChevronRight, 
  ChevronLeft, 
  Shield, 
  Database, 
  Cpu, 
  Globe, 
  Lock, 
  Activity, 
  Users, 
  Briefcase, 
  Award,
  Network,
  Zap,
  Loader2
} from "lucide-react";

// Simple AlertTriangle icon component
const AlertTriangle = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const slides = [
  {
    id: 1,
    title: "Title & Vision",
    headline: "SIL Ltd: Aeternas Sovereign Intelligence (ASI) & Vault (ASV)",
    subheadline: "Nigeria’s Premier Autonomous Digital Public Infrastructure (DPI) Node.",
    icon: Network,
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
        <div className="w-32 h-32 rounded-full border-2 border-yellow-500 flex items-center justify-center bg-yellow-500/10 shadow-[0_0_50px_rgba(234,179,8,0.2)]">
          <Network className="w-16 h-16 text-yellow-400" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-tight">
          SIL Ltd: Sovereign AI & TechReg <br/>
          <span className="text-yellow-500">Nigeria’s First Audit-Ready Infrastructure</span>
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 font-mono uppercase tracking-widest max-w-4xl">
          Premier DPI for TechReg in Africa. (Accelerator First-Timer)
        </p>
      </div>
    )
  },
  {
    id: 2,
    title: "The Nigerian Audit-Gap (The Problem)",
    headline: "The Nigerian Audit-Gap",
    icon: AlertTriangle,
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full items-center">
        <div className="p-8 bg-teal-950/50 border border-red-500/30 rounded-2xl space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-6">
            <Globe className="w-6 h-6 text-red-400" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest">The Issue</h3>
          <p className="text-zinc-400 leading-relaxed">Critical national fiscal data (Payroll, Tax, Identity) often resides on foreign-managed clouds, creating "Data Gravity" and sovereignty risks.</p>
        </div>
        <div className="p-8 bg-teal-950/50 border border-yellow-500/30 rounded-2xl space-y-4">
          <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center mb-6">
            <Shield className="w-6 h-6 text-yellow-400" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest">The Regulatory Pain</h3>
          <p className="text-zinc-400 leading-relaxed">Current systems lack real-time, mathematically verifiable audit trails required by the Finance Act and NDPA 2026.</p>
        </div>
        <div className="p-8 bg-teal-950/50 border border-orange-500/30 rounded-2xl space-y-4">
          <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mb-6">
            <Activity className="w-6 h-6 text-orange-400" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest">The Cost</h3>
          <p className="text-zinc-400 leading-relaxed">Massive leakages in payroll and tax remittance due to fragmented, non-agentic legacy systems.</p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "Our Solution – Sovereign Infrastructure-as-Compliance",
    headline: "Sovereign Infrastructure-as-Compliance",
    icon: Cpu,
    content: (
      <div className="flex flex-col h-full justify-center space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-10 bg-gradient-to-br from-teal-900/40 to-teal-950 border border-teal-500/30 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10"><Cpu className="w-32 h-32 text-teal-500" /></div>
            <h3 className="text-3xl font-black text-teal-400 uppercase tracking-widest mb-4">ASI (The Engine)</h3>
            <p className="text-lg text-zinc-300 leading-relaxed relative z-10">An agentic middleware that automates the "Handshake" between Identity (NIMC), Payroll (IPPPS), and Tax (NRS).</p>
          </div>
          <div className="p-10 bg-gradient-to-br from-yellow-900/40 to-teal-950 border border-yellow-500/30 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10"><Database className="w-32 h-32 text-yellow-500" /></div>
            <h3 className="text-3xl font-black text-yellow-400 uppercase tracking-widest mb-4">ASV (The Vault)</h3>
            <p className="text-lg text-zinc-300 leading-relaxed relative z-10">A Zero-Trust, on-soil data enclave for secure custody, anchored in the Finance Act and NDPA.</p>
          </div>
        </div>
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl text-center">
          <p className="text-xl font-mono text-white uppercase tracking-widest">
            <span className="text-emerald-500 font-black">Value Prop:</span> We don't just store data; we govern it autonomously.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Technical Architecture (The Unbeatable Edge)",
    headline: "Technical Architecture",
    icon: Lock,
    content: (
      <div className="space-y-8 h-full flex flex-col justify-center">
        <div className="flex items-start gap-6 p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <div className="p-4 bg-emerald-500/10 rounded-xl"><Lock className="w-8 h-8 text-emerald-400" /></div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Chronos Quantum Auditor</h3>
            <p className="text-zinc-400">Every transaction is signed with a SHA-256 integrity hash, creating an immutable, non-repudiable audit ledger.</p>
          </div>
        </div>
        <div className="flex items-start gap-6 p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <div className="p-4 bg-cyan-500/10 rounded-xl"><Zap className="w-8 h-8 text-cyan-400" /></div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Agentic Intelligence</h3>
            <p className="text-zinc-400">Autonomous "Sentinel" agents monitor regulatory shifts (NITDA/CBN) and self-correct system rules.</p>
          </div>
        </div>
        <div className="flex items-start gap-6 p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <div className="p-4 bg-purple-500/10 rounded-xl"><Globe className="w-8 h-8 text-purple-400" /></div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Deployment</h3>
            <p className="text-zinc-400">Cloud-native, scalable, and hosted on sovereign soil.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: "Regulatory Compliance (The 'TechReg' Pillar)",
    headline: "Regulatory Compliance",
    icon: Shield,
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full items-center">
        <div className="p-8 bg-zinc-900/80 border-t-4 border-emerald-500 rounded-xl shadow-lg">
          <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">NDPA 2026 Ready</h3>
          <p className="text-zinc-400">Automated generation of Compliance Audit Returns (CAR).</p>
        </div>
        <div className="p-8 bg-zinc-900/80 border-t-4 border-cyan-500 rounded-xl shadow-lg">
          <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">Data Sovereignty</h3>
          <p className="text-zinc-400">100% on-soil compute and storage, eliminating foreign dependency.</p>
        </div>
        <div className="p-8 bg-zinc-900/80 border-t-4 border-purple-500 rounded-xl shadow-lg">
          <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">Interoperability</h3>
          <p className="text-zinc-400">Built to the "Nigeria Stack" standards for seamless MDA integration.</p>
        </div>
      </div>
    )
  },
  {
    id: 6,
    title: "Use Case – National Fiscal Integrity",
    headline: "Use Case: National Fiscal Integrity",
    icon: Activity,
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-12">
        <div className="w-full max-w-4xl p-8 bg-zinc-900 border border-zinc-800 rounded-3xl relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-emerald-500 text-black font-black uppercase tracking-widest rounded-full text-sm">
            Scenario: Automated Civil Service Payroll Auditing
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-8">
            <div className="flex-1 text-center p-6 bg-zinc-950 rounded-2xl border border-zinc-800">
              <h4 className="text-cyan-500 font-mono uppercase tracking-widest mb-2 text-xs">Action</h4>
              <p className="text-white font-bold">ASI cross-references NIN-Identity with Payroll records in real-time.</p>
            </div>
            
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
              <ChevronRight className="w-6 h-6 text-zinc-500" />
            </div>
            
            <div className="flex-1 text-center p-6 bg-emerald-950/30 rounded-2xl border border-emerald-500/30">
              <h4 className="text-emerald-500 font-mono uppercase tracking-widest mb-2 text-xs">Outcome</h4>
              <p className="text-white font-bold">Instant detection of ghost workers and automated tax deduction/remittance to FIRS.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 7,
    title: "Market Opportunity & Traction",
    headline: "Market Opportunity & Traction",
    icon: Globe,
    content: (
      <div className="space-y-8 h-full flex flex-col justify-center max-w-4xl mx-auto">
        <div className="flex items-center gap-6 p-6 border-b border-zinc-800">
          <div className="text-4xl font-black text-cyan-500 w-32">Target</div>
          <p className="text-xl text-white">900+ Federal and State MDAs, Tier-1 Financial Institutions, and Indigenous Enterprises.</p>
        </div>
        <div className="flex items-center gap-6 p-6 border-b border-zinc-800">
          <div className="text-4xl font-black text-emerald-500 w-32">Status</div>
          <p className="text-xl text-white">Core Engine (ASI) and Vault (ASV) functional and deployed via Google Cloud infrastructure.</p>
        </div>
        <div className="flex items-center gap-6 p-6">
          <div className="text-4xl font-black text-purple-500 w-32">Goal</div>
          <p className="text-xl text-white">To become the default DPI-Node for African Economic Blocs.</p>
        </div>
      </div>
    )
  },
  {
    id: 8,
    title: "Business Model (The 'Utility' Approach)",
    headline: "Business Model: The 'Utility' Approach",
    icon: Briefcase,
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full items-center">
        <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl text-center hover:border-cyan-500/50 transition-colors">
          <Database className="w-12 h-12 text-cyan-500 mx-auto mb-6" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-4">Infrastructure-as-a-Service (IaaS)</h3>
          <p className="text-zinc-400">Leasing secure Vault space for sensitive government data.</p>
        </div>
        <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl text-center hover:border-emerald-500/50 transition-colors">
          <Shield className="w-12 h-12 text-emerald-500 mx-auto mb-6" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-4">Compliance-as-a-Service</h3>
          <p className="text-zinc-400">Automated regulatory filing for private sector firms.</p>
        </div>
        <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl text-center hover:border-purple-500/50 transition-colors">
          <Activity className="w-12 h-12 text-purple-500 mx-auto mb-6" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-4">Transaction Fees</h3>
          <p className="text-zinc-400">Per-audit/verification fee for fiscal reconciliations.</p>
        </div>
      </div>
    )
  },
  {
    id: 9,
    title: "The Leadership Team",
    headline: "The Leadership Team",
    icon: Users,
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-12">
        <div className="text-center space-y-4">
          <div className="w-32 h-32 rounded-full bg-zinc-800 border-4 border-emerald-500 mx-auto flex items-center justify-center overflow-hidden">
            <Users className="w-16 h-16 text-zinc-600" />
          </div>
          <h3 className="text-3xl font-black text-white uppercase tracking-widest">Peter Bamidele</h3>
          <p className="text-emerald-500 font-mono uppercase tracking-widest">Chief Architect / Governor</p>
          <p className="text-zinc-400 max-w-lg mx-auto">Visionary lead for Sovereign AI.</p>
        </div>
        
        <div className="w-full max-w-3xl p-6 bg-zinc-900 border border-zinc-800 rounded-2xl text-center">
          <h4 className="text-sm font-black text-zinc-500 uppercase tracking-widest mb-4">Advisory & Staffing Focus</h4>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-zinc-800 rounded-full text-white text-sm font-bold">TechReg</span>
            <span className="px-4 py-2 bg-zinc-800 rounded-full text-white text-sm font-bold">DPI Project Management</span>
            <span className="px-4 py-2 bg-zinc-800 rounded-full text-white text-sm font-bold">Cybersecurity Operations</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 10,
    title: "Call to Action",
    headline: "Join the Sovereign Revolution.",
    icon: Award,
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-10">
        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
          Join the <span className="text-emerald-500">Sovereign Revolution</span>
        </h2>
        
        <div className="p-8 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl max-w-3xl">
          <p className="text-2xl text-emerald-400 font-bold leading-relaxed">
            We are seeking NITDA "Startup Label" status to accelerate pilot integrations with Federal MDAs.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 mt-8">
          <div className="px-6 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 font-mono text-sm">
            director@acasovereign.online
          </div>
          <div className="px-6 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 font-mono text-sm">
            https://acasovereign.online
          </div>
          <div className="px-6 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 font-mono text-sm">
            Ikeja GRA, Ikeja, Lagos
          </div>
        </div>
      </div>
    )
  }
];

export const NITDAPitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const slidesRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(prev => prev - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const handleDownloadPDF = async () => {
    if (!slidesRef.current) return;
    setIsDownloading(true);

    try {
      const pdf = new jsPDF("l", "px", "a4"); // Landscape, pixels, A4
      const width = pdf.internal.pageSize.getWidth();
      const height = pdf.internal.pageSize.getHeight();
      
      const slideElements = slidesRef.current.querySelectorAll('.print-slide');
      
      for (let i = 0; i < slideElements.length; i++) {
        const element = slideElements[i] as HTMLElement;
        
        // Temporarily make visible and style for capture
        const originalDisplay = element.style.display;
        element.style.display = 'flex';
        element.style.width = '1200px'; // Fixed width for consistent capture
        element.style.height = '675px'; // 16:9 aspect ratio
        
        const canvas = await html2canvas(element, {
          scale: 2, // Higher quality
          backgroundColor: '#050505',
          useCORS: true,
          logging: false
        });
        
        // Restore style
        element.style.display = originalDisplay;
        element.style.width = '';
        element.style.height = '';

        const imgData = canvas.toDataURL('image/png');
        
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      }

      pdf.save("SIL_Ltd_NITDA_Pitch_Deck.pdf");
    } catch (error) {
      console.error("PDF Generation failed:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="fixed inset-0 bg-[#050505] z-[100] flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 shrink-0 no-print">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
            <Network className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-white font-black tracking-widest uppercase text-sm">SIL Ltd</h1>
            <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest">NITDA Pitch Deck</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-zinc-500 font-mono text-sm">
            {currentSlide + 1} / {slides.length}
          </span>
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Briefcase className="w-4 h-4" /> Download PDF
              </>
            )}
          </button>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('close-pitch-deck'))}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-bold uppercase tracking-widest transition-colors"
          >
            Exit Presentation
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative flex items-center justify-center p-12 no-print">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full h-full max-w-6xl"
          >
            {slide.id !== 1 && slide.id !== 10 && (
              <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-12 text-center">
                {slide.headline}
              </h2>
            )}
            <div className="h-[calc(100%-100px)]">
              {slide.content}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-zinc-900/80 border border-zinc-800 flex items-center justify-center text-white disabled:opacity-30 hover:bg-zinc-800 transition-all z-10"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-zinc-900/80 border border-zinc-800 flex items-center justify-center text-white disabled:opacity-30 hover:bg-zinc-800 transition-all z-10"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </main>

      {/* Hidden Container for PDF Generation */}
      <div className="fixed top-0 left-[-9999px] pointer-events-none z-[-1]" ref={slidesRef}>
        {slides.map((s) => (
          <div key={s.id} className="print-slide flex flex-col items-center justify-center p-16 bg-[#050505] text-white border border-zinc-800 w-[1200px] h-[675px]">
             {s.id !== 1 && s.id !== 10 && (
              <h2 className="text-4xl font-black text-white uppercase tracking-widest mb-16 text-center">
                {s.headline}
              </h2>
            )}
            <div className="w-full max-w-5xl flex-1">
              {s.content}
            </div>
            <div className="absolute bottom-8 left-12 text-xs text-zinc-500 font-mono uppercase tracking-widest">
              SIL Ltd (RC: 9394642) | NITDA Pitch Deck | Slide {s.id}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="h-12 border-t border-white/10 flex items-center justify-between px-8 shrink-0 bg-[#050505] no-print">
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">RC: 9394642</p>
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
          {window.location.origin}
        </p>
      </footer>
    </div>
  );
};
