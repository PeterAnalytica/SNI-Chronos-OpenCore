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
import { X, PenTool, Sparkles, Shield, Compass, Download, Share2, Lock } from 'lucide-react';
import { UserProfile } from '../../types';

interface FounderLetterProps {
    onClose: () => void;
    user?: UserProfile | null;
}

const FounderLetter: React.FC<FounderLetterProps> = ({ onClose, user }) => {
    const isArchitect = user?.isArchitect || false;

    return (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 animate-fade-in">
            <div className="max-w-4xl w-full bg-white text-zinc-900 rounded-[2px] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Security Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
                
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-2 h-full bg-emerald-600"></div>
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Compass className="w-96 h-96 text-black" />
                </div>

                {/* Header */}
                <div className="p-12 pb-0 flex justify-between items-start z-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-zinc-900 flex items-center justify-center rounded-sm">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400">Authority: Sovereign Infrastructure Logic</span>
                        </div>
                        <h1 className="text-5xl font-serif italic font-bold tracking-tight text-zinc-900 leading-none">The Sovereign Manifesto</h1>
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">Document ID: ASI-M-2026-ALPHA // READ-ONLY CANVAS</p>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-3 hover:bg-zinc-100 rounded-full transition-colors text-zinc-400 hover:text-zinc-900"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content Area - CANVAS PROTOCOL: Non-selectable */}
                <div 
                    className="flex-1 overflow-y-auto custom-scrollbar p-16 pt-12 space-y-12 z-10 font-serif leading-relaxed text-xl text-zinc-800 select-none cursor-default"
                    style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
                >
                    <div className="space-y-6">
                        <p>Architect,</p>
                        <p>
                            We exist at the intersection of decay and restoration. For too long, the legacy financial engines of Africa have operated on a logic of extraction. Every transaction, every settlement, every ledger entry has carried a hidden "friction tax"—a steady evaporation of wealth that should have fueled MSME prosperity.
                        </p>
                        <p>
                            Sovereign Infrastructure Logic was founded not just to audit, but to enforce truth. Through <span className="font-bold border-b-2 border-emerald-500/30">Aeternas Sovereign Intelligence (ASI)</span> and the <span className="font-bold border-b-2 border-emerald-500/30">Aeternas Sovereign Vault (ASV)</span>, we are providing the unshakeable digital rails that turn systemic friction back into collective equity.
                        </p>
                        <p>
                            Our mission is to become the Premier DPI for TechReg in Africa.
                        </p>
                        <p>
                            This is not a project; it is a restoration. By aligning with us, you are not just an investor—you are an architect of a new fiscal reality.
                        </p>
                    </div>

                    {/* Signature Block */}
                    <div className="pt-16 border-t border-zinc-100 flex justify-between items-end">
                        <div className="space-y-4">
                            <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">Confirmed by the High Architect</p>
                            <div className="relative">
                                <span className="text-4xl italic font-bold text-zinc-900 border-b-2 border-zinc-200 inline-block pb-1 pr-12">Peter Bamidele</span>
                                <Sparkles className="w-5 h-5 text-emerald-500 absolute -top-4 -right-4 animate-pulse" />
                            </div>
                            <div className="flex items-center gap-2 mt-4">
                                <PenTool className="w-4 h-4 text-emerald-600" />
                                <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-700 font-bold">DIGITALLY RATIFIED // ASI-ASV-01-HASH</span>
                            </div>
                        </div>
                        <div className="text-right opacity-10">
                            <Shield className="w-24 h-24 text-black" />
                        </div>
                    </div>
                </div>

                {/* Footer Bar / Actions */}
                <div className="bg-zinc-50 border-t border-zinc-100 p-6 flex flex-col md:flex-row items-center justify-between gap-4 z-10 px-12">
                    <p className="font-mono text-[8px] text-zinc-400 uppercase tracking-[0.5em]">Logic • Integrity • Sovereignty // © 2026 Sovereign Infrastructure Logic</p>
                    
                    <div className="flex gap-4">
                        {isArchitect ? (
                            <>
                                <button className="flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs transition-all uppercase tracking-widest">
                                    <Download className="w-4 h-4" /> Download
                                </button>
                                <button className="flex items-center gap-2 px-6 py-2 border border-zinc-300 hover:bg-zinc-100 text-zinc-600 rounded font-bold text-xs transition-all uppercase tracking-widest">
                                    <Share2 className="w-4 h-4" /> Share
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center gap-2 text-[9px] text-zinc-400 font-bold uppercase tracking-widest bg-zinc-100 px-4 py-2 rounded border border-zinc-200">
                                <Lock className="w-3 h-3" /> Artifact Restricted to Architect
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FounderLetter;
