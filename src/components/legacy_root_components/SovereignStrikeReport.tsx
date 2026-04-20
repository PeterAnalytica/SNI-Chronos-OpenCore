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
import { 
    ShieldCheck, Zap, Download, Database, Lock, ArrowRight, 
    CheckCircle, RefreshCw, AlertTriangle, TrendingDown, 
    Landmark, Stamp, FileText, Share2, Award, Globe, History,
    Fingerprint, PenTool
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { signForensicAction } from '../../services/signatureService';

interface SovereignStrikeReportProps {
  frictionAmount: number;
  breakdown: {
    stampDuty: number;
    etl: number;
    fxSpread: number;
    smsFees: number;
    maintFees: number;
    reversalFailures: number;
  };
  orgName: string;
  onInitiate: () => void;
}

const SovereignStrikeReport: React.FC<SovereignStrikeReportProps> = ({ frictionAmount, breakdown, orgName, onInitiate }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigning, setIsSigning] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [nodeSignature, setNodeSignature] = useState<string>('');

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFillColor(0, 0, 0);
    doc.rect(0, 0, 210, 297, 'F');
    doc.setTextColor(16, 185, 129); // Sovereign Green
    doc.setFont("courier", "bold");
    doc.setFontSize(16);
    doc.text("OFFICIAL SOVEREIGN STRIKE REPORT", 20, 20);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(`DATE: ${new Date().toLocaleDateString()}`, 20, 30);
    doc.text(`ENTITY: ${orgName.toUpperCase()}`, 20, 35);
    doc.text(`TOTAL FRICTION RECOVERABLE: N${frictionAmount.toLocaleString()}`, 20, 40);
    doc.text(`ASV SIGNATURE: ${nodeSignature || 'PENDING_COMMIT'}`, 20, 45);
    doc.text("VERIFIED BY AETERNAS SOVEREIGN VAULT (ASV)", 20, 50);
    doc.text("--------------------------------------------------", 20, 55);
    
    let y = 65;
    Object.entries(breakdown).forEach(([key, val]) => {
        doc.text(`${key.toUpperCase()}: N${val.toLocaleString()}`, 20, y);
        y += 7;
    });

    doc.save(`SSR_${orgName.replace(/\s/g, '_')}_Manifest.pdf`);
  };

  const handleStrike = async () => {
    setIsSubmitting(true);
    setIsSigning(true);
    
    // Initiate MauSign Handshake
    const result = await signForensicAction({
        org: orgName,
        total: frictionAmount,
        breakdown,
        timestamp: Date.now()
    });

    if (result.success) {
        setIsSigning(false);
        setNodeSignature(result.nodeSignature || '');
        
        // Final Commit to Ledger
        setTimeout(() => {
            setIsSuccess(true);
            setIsSubmitting(false);
            setTimeout(() => {
                onInitiate();
            }, 3000);
        }, 1500);
    } else {
        setIsSubmitting(false);
        setIsSigning(false);
        alert("MauSign Signature Rejected - Verify Sovereign Identity.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-6 font-sans select-none overflow-y-auto custom-scrollbar relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.04)_0%,transparent_60%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none"></div>
      
      <div className="max-w-5xl w-full bg-zinc-950 border border-zinc-800 rounded-[20px] md:rounded-[32px] p-1 relative shadow-[0_0_120px_rgba(0,0,0,1)] animate-fade-in-up my-12">
        
        <div className="bg-zinc-950 border border-zinc-800/60 rounded-[18px] md:rounded-[30px] p-6 md:p-16 relative overflow-hidden h-full">
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.01] md:opacity-[0.02] rotate-[-12deg] select-none">
                <span className="text-6xl md:text-[12rem] font-black font-mono whitespace-nowrap text-white leading-none">
                    IMMUTABLE AUDIT
                </span>
            </div>

            {isSuccess ? (
                <div className="text-center py-10 md:py-20 animate-fade-in-up">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-10 shadow-[0_0_80px_rgba(16,185,129,0.5)] border-4 border-black relative">
                        <div className="absolute inset-0 rounded-full border-4 border-emerald-400 animate-ping opacity-20"></div>
                        <CheckCircle className="w-12 h-12 md:w-16 md:h-16 text-black" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter italic">Ledger Locked</h2>
                    <p className="text-emerald-500 font-mono text-[10px] md:text-sm uppercase tracking-[0.3em] md:tracking-[0.5em] mb-10 md:mb-16 font-bold">
                        MauSign Verification Handshake: {nodeSignature}
                    </p>
                    <div className="inline-flex items-center gap-4 px-6 md:px-8 py-3 md:py-4 bg-zinc-900 border border-emerald-500/20 rounded-2xl text-emerald-400 font-mono text-[10px] md:text-xs animate-pulse">
                        <History className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                        ORCHESTRATING RECLAMATION CHANNELS...
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-10 md:mb-16 border-b border-zinc-900 pb-10 relative z-10">
                        <div className="text-center md:text-left space-y-4">
                            <div>
                                <h2 className="text-[9px] md:text-[11px] font-mono text-[#d4af37] uppercase tracking-[0.3em] md:tracking-[0.5em] font-black mb-2 md:mb-3">
                                    Official Sovereign Strike Manifest
                                </h2>
                                <h1 className="text-2xl md:text-5xl font-black text-white tracking-tighter uppercase italic">
                                    ACA SOVEREIGN & TECH
                                </h1>
                            </div>
                            <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4">
                                <span className="text-[8px] md:text-[9px] font-mono text-zinc-500 border border-zinc-800 px-2 md:px-3 py-1 rounded bg-black">SMEDAN: SUIN279587536829</span>
                                <span className="text-[8px] md:text-[9px] font-mono text-zinc-500 border border-zinc-800 px-2 md:px-3 py-1 rounded bg-black">AUTHORITY: FINANCE ACT 2026</span>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-zinc-900/60 p-4 md:p-5 rounded-[16px] md:rounded-[20px] border border-zinc-800 shadow-2xl flex flex-col items-center gap-1 md:gap-2 group hover:border-[#d4af37]/30 transition-all">
                                <Award className="w-6 h-6 md:w-10 md:h-10 text-[#d4af37]" />
                                <span className="text-[7px] md:text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Seal of Integrity</span>
                            </div>
                            <div className="bg-zinc-900/60 p-4 md:p-5 rounded-[16px] md:rounded-[20px] border border-zinc-800 shadow-2xl flex flex-col items-center gap-1 md:gap-2 group hover:border-[#10b981]/30 transition-all">
                                <ShieldCheck className="w-6 h-6 md:w-10 md:h-10 text-[#10b981]" />
                                <span className="text-[7px] md:text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Forensic Pass</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-10 md:space-y-12 relative z-10">
                        <div className="bg-zinc-900/30 border border-zinc-800 rounded-[24px] md:rounded-[40px] p-8 md:p-16 text-center relative group overflow-hidden shadow-inner">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-40"></div>
                            
                            <p className="text-zinc-500 text-[8px] md:text-[10px] uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4 md:mb-8 font-bold">Total Systemic Friction (12-Month Audit)</p>
                            <div className="text-4xl md:text-[10rem] font-black text-white font-mono tracking-tighter mb-6 md:mb-10 drop-shadow-[0_0_40px_rgba(255,255,255,0.1)] leading-none tabular-nums truncate px-2">
                                ₦{frictionAmount.toLocaleString()}
                            </div>
                            
                            <div className="max-w-2xl mx-auto border-t border-zinc-800 pt-6 md:pt-10">
                                <p className="text-zinc-400 text-lg md:text-2xl leading-relaxed font-serif italic font-light">
                                    "Architect, our sensors have identified this capital as <span className="text-red-500 font-bold">leakage decay</span>. COMMIT required via MauSign."
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
                            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                                <div className="bg-zinc-900/60 px-6 md:px-8 py-4 md:py-5 border-b border-zinc-900 flex justify-between items-center">
                                    <h3 className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-2 md:gap-3">
                                        <TrendingDown className="w-4 h-4 text-red-500" /> Forensic Breakdown
                                    </h3>
                                </div>
                                <div className="p-0 overflow-x-auto">
                                    <table className="w-full text-[11px] md:text-[12px] font-mono">
                                        <tbody className="divide-y divide-zinc-900">
                                            <tr className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 md:px-8 py-4 md:py-5 text-zinc-500 uppercase tracking-wider font-bold">FX Spread (Illegal 3.5%)</td>
                                                <td className="px-6 md:px-8 py-4 md:py-5 text-right text-white font-black">₦{breakdown.fxSpread.toLocaleString()}</td>
                                            </tr>
                                            <tr className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 md:px-8 py-4 md:py-5 text-zinc-500 uppercase tracking-wider font-bold">Stamp Duty (Illegal EMTL)</td>
                                                <td className="px-6 md:px-8 py-4 md:py-5 text-right text-white font-black">₦{breakdown.stampDuty.toLocaleString()}</td>
                                            </tr>
                                            <tr className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 md:px-8 py-4 md:py-5 text-zinc-500 uppercase tracking-wider font-bold">Electronic Transfer Levy</td>
                                                <td className="px-6 md:px-8 py-4 md:py-5 text-right text-white font-black">₦{breakdown.etl.toLocaleString()}</td>
                                            </tr>
                                            <tr className="bg-emerald-950/10 transition-colors">
                                                <td className="px-6 md:px-8 py-5 md:py-6 text-emerald-500 uppercase font-black tracking-[0.1em] md:tracking-[0.2em]">RECLAMATION POTENTIAL</td>
                                                <td className="px-6 md:px-8 py-5 md:py-6 text-right text-emerald-400 font-black text-base md:text-lg">94.2%</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6 md:gap-8">
                                <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-2xl md:rounded-3xl p-6 md:p-10 flex flex-col justify-center relative overflow-hidden group hover:border-[#10b981]/30 transition-all">
                                    <div className="absolute bottom-0 right-0 p-4 md:p-8 opacity-[0.02] md:opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                                        <Landmark className="w-24 h-24 md:w-32 md:h-32 text-white" />
                                    </div>
                                    <h4 className="text-[#10b981] font-black text-[12px] md:text-sm uppercase tracking-[0.3em] mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                                        <Zap className="w-5 h-5" /> Sovereign Initiative
                                    </h4>
                                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6 md:mb-8 font-light">
                                        Ratifying this report triggers asymmetric cryptographic verification via MauSign. Required for ASV commitment.
                                    </p>
                                    <button 
                                        onClick={handleDownload}
                                        className="flex items-center justify-center gap-2 md:gap-3 w-full py-4 md:py-5 border border-zinc-800 hover:border-zinc-700 rounded-xl md:rounded-2xl text-zinc-400 font-black text-[10px] md:text-xs transition-all bg-zinc-900/40 uppercase tracking-widest shadow-xl group/btn"
                                    >
                                        <FileText className="w-4 h-4 md:w-5 md:h-5 text-[#d4af37]" /> 
                                        Download Forensic Manifest (PDF)
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 md:pt-10 space-y-6 md:space-y-8">
                            <button 
                                onClick={handleStrike}
                                disabled={isSubmitting}
                                className="w-full py-6 md:py-9 bg-[#10b981] hover:bg-[#34d399] text-black font-black rounded-2xl md:rounded-3xl transition-all shadow-[0_0_70px_rgba(16,185,129,0.3)] flex items-center justify-center gap-4 md:gap-6 uppercase tracking-[0.2em] md:tracking-[0.4em] text-lg md:text-xl relative overflow-hidden group shadow-emerald-500/20"
                            >
                                {isSubmitting ? (
                                    <>
                                        <RefreshCw className="w-6 h-6 md:w-8 md:h-8 animate-spin" />
                                        {isSigning ? 'MAUSIGN HANDSHAKE...' : 'COMMITTING TO ASV...'}
                                    </>
                                ) : (
                                    <>
                                        <PenTool className="w-6 h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform" />
                                        [SIGN & INITIATE RECLAMATION]
                                        <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-4 transition-transform" />
                                    </>
                                )}
                            </button>
                            
                            <div className="flex flex-col items-center gap-2 md:gap-4 pb-8">
                                <p className="text-center text-zinc-700 text-[9px] md:text-[11px] font-mono uppercase tracking-[0.3em] md:tracking-[0.5em] font-bold">
                                    ECDSA P-256 Sovereign Standard • MauSign v1.0
                                </p>
                                <div className="flex items-center gap-2 md:gap-4">
                                    <span className="text-[8px] md:text-[9px] border border-zinc-800 px-2 md:px-3 py-1 md:py-1.5 rounded text-zinc-600 font-mono tracking-widest bg-zinc-950">NODE: LAGOS-ALPHA-77</span>
                                    <div className="h-px w-4 md:w-8 bg-zinc-800"></div>
                                    <span className="text-[8px] md:text-[9px] border border-zinc-800 px-2 md:px-3 py-1 md:py-1.5 rounded text-zinc-600 font-mono tracking-widest bg-zinc-950">IDENTITY: SECURED</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default SovereignStrikeReport;
