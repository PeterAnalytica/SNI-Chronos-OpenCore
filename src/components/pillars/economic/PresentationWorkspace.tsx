/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from "react";
import {
  Eye,
  Shield,
  Cpu,
} from "lucide-react";

export const PresentationWorkspace = ({ demoMode, setDemoMode }: { demoMode: boolean, setDemoMode: (val: boolean) => void }) => {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2">
          <Eye className="w-5 h-5 text-#D4AF37" />
          System Presentation & Strategy
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-#D4AF37 shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
            <span className="text-[10px] font-black text-#D4AF37 uppercase tracking-widest">Vertex AI Sync: Active</span>
          </div>
          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              demoMode 
                ? "bg-#D4AF37 text-black shadow-[0_0_20px_rgba(212,175,55,0.3)]" 
                : "bg-zinc-900 border border-zinc-800 text-zinc-500"
            }`}
          >
            {demoMode ? "Demo Mode: ON" : "Demo Mode: OFF"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8 border border-zinc-800 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-#D4AF37/5 blur-[100px] rounded-full pointer-events-none" />
          <h4 className="text-[10px] font-black text-#D4AF37 uppercase tracking-[0.3em] mb-4">Global Mission</h4>
          <p className="text-2xl font-black text-white leading-tight font-serif italic mb-6">
            "To be the Global North Star for First AI, DPI, and TechReg infrastructure, starting from Africa."
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-lg w-fit">
            <Shield className="w-4 h-4 text-#D4AF37" />
            <span className="text-xs font-black text-zinc-300 uppercase tracking-widest">Unique Value: Sovereign AI for National Integrity</span>
          </div>
        </div>

        <div className="glass-card p-8 border border-zinc-800 flex flex-col">
          <h4 className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.3em] mb-6">Global Scaling Roadmap</h4>
          <div className="relative flex-1 flex flex-col justify-between">
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-zinc-800" />
            
            {[
              { phase: "Phase 1", region: "Nigeria", status: "Active Pilot", color: "gold" },
              { phase: "Phase 2", region: "ECOWAS", status: "Q3 2026", color: "cyan" },
              { phase: "Phase 3", region: "AU (African Union)", status: "2027", color: "zinc" },
              { phase: "Phase 4", region: "Global Emerging Markets", status: "2028+", color: "zinc" }
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-6 relative z-10">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center bg-zinc-900 border-2 ${
                  step.color === 'gold' ? 'border-#D4AF37 shadow-[0_0_10px_rgba(212,175,55,0.5)]' :
                  step.color === 'cyan' ? 'border-cyan-500' : 'border-zinc-700'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    step.color === 'gold' ? 'bg-#D4AF37' :
                    step.color === 'cyan' ? 'bg-cyan-500' : 'bg-zinc-700'
                  }`} />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">{step.phase}</p>
                  <p className={`text-sm font-black uppercase tracking-wider ${
                    step.color === 'gold' ? 'text-#D4AF37' :
                    step.color === 'cyan' ? 'text-cyan-400' : 'text-zinc-400'
                  }`}>{step.region}</p>
                </div>
                <div className="ml-auto">
                  <span className={`text-[10px] font-mono px-2 py-1 rounded ${
                    step.color === 'gold' ? 'bg-#D4AF37/20 text-#D4AF37' :
                    step.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-400' : 'text-zinc-600'
                  }`}>{step.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8 border border-zinc-800 relative min-h-[300px] flex flex-col items-center justify-center overflow-hidden">
          <div className="z-10 text-center space-y-6 w-full">
            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <h4 className="text-sm font-black text-white uppercase mb-4">SME Data Privacy (Demo Overlay)</h4>
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex justify-between items-center p-3 bg-black/40 rounded-lg border border-zinc-800">
                    <div className={`font-mono text-xs ${demoMode ? 'blur-sm select-none' : 'text-zinc-300'}`}>
                      {demoMode ? "SME_CONFIDENTIAL_NAME_0" + i : "Global Oil Logistics Ltd"}
                    </div>
                    <div className="text-xs font-black text-red-400 font-mono">
                      -₦12,400,000 (Leakage)
                    </div>
                  </div>
                ))}
              </div>
              {demoMode && (
                <p className="mt-4 text-[10px] text-#D4AF37 font-black uppercase tracking-widest animate-pulse">
                  Privacy Filter Active: SME Identities Redacted
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="glass-card p-8 border border-zinc-800 flex flex-col justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-500/20 rounded-xl border border-purple-500/30">
                <Cpu className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-widest">DPI Gateway</h4>
                <p className="text-[10px] text-zinc-400 font-mono uppercase">Aeternas Kernel API</p>
              </div>
            </div>
            
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              The Aeternas Kernel serves as foundational Digital Public Infrastructure (DPI). Third-party developers and GovTech startups can build compliant, sovereign applications on top of our secure API layer.
            </p>

            <div className="p-4 bg-black border border-zinc-800 rounded-lg font-mono text-[10px] text-zinc-500">
              <span className="text-#D4AF37">import</span> {"{ AeternasKernel }"} <span className="text-#D4AF37">from</span> <span className="text-amber-400">'@aeternas/dpi-sdk'</span>;<br/><br/>
              <span className="text-purple-400">const</span> kernel = <span className="text-purple-400">new</span> <span className="text-cyan-400">AeternasKernel</span>({"{"}<br/>
              &nbsp;&nbsp;region: <span className="text-amber-400">'ECOWAS'</span>,<br/>
              &nbsp;&nbsp;compliance: <span className="text-amber-400">'NDPR_STRICT'</span><br/>
              {"}"});<br/><br/>
              <span className="text-zinc-600">// Ready for third-party GovTech integration</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 border border-zinc-800 flex flex-col items-center justify-center space-y-4">
        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Founder Socials</h4>
        <div className="flex gap-6">
          <a href="https://x.com/PeterAnalytica" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:border-#D4AF37/50 hover:text-#D4AF37 transition-colors text-zinc-400">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.004 4.076H5.059z" />
            </svg>
          </a>
          <a href="https://facebook.com/PeterAnalytica" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:border-#D4AF37/50 hover:text-#D4AF37 transition-colors text-zinc-400">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
              <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="https://instagram.com/PeterAnalytica" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:border-#D4AF37/50 hover:text-#D4AF37 transition-colors text-zinc-400">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
              <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};
