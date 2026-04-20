/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from 'react';
import { Shield, Upload, FileText, Lock, CheckCircle2, AlertTriangle, ArrowRight, GraduationCap, CreditCard, Fingerprint, Trash2, Server } from 'lucide-react';
import { SovereignDataBridgeAgreement } from '../forensic/SovereignDataBridgeAgreement';
import { activateDataBridge } from '../../../use-cases/DataIngestionBridge';
import { motion, AnimatePresence } from 'framer-motion';

export const ClientPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upload' | 'status' | 'sdr' | 'academy'>('upload');
  const [showAgreement, setShowAgreement] = useState(false);
  const [bridgeStatus, setBridgeStatus] = useState<'idle' | 'active'>('idle');
  
  // Sovereign 1,000 Onboarding State
  const [identityStatus, setIdentityStatus] = useState<'unverified' | 'verifying' | 'verified'>('unverified');
  const [identityId, setIdentityId] = useState('');
  const [jurisdiction, setJurisdiction] = useState<'NG' | 'SG'>('NG');
  const [sessionTimer, setSessionTimer] = useState(900); // 15 minutes zero-footprint session

  // Zero-Footprint Session Timer
  useEffect(() => {
    if (identityStatus === 'verified' && sessionTimer > 0) {
      const timer = setInterval(() => setSessionTimer(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (sessionTimer === 0) {
      // Auto-logout / clear session
      setIdentityStatus('unverified');
      setBridgeStatus('idle');
      setIdentityId('');
      setSessionTimer(900);
      alert('Zero-Footprint Session Expired. All local cache cleared.');
    }
  }, [identityStatus, sessionTimer]);

  const handleVerifyIdentity = () => {
    if (identityId.length < 8) return;
    setIdentityStatus('verifying');
    setTimeout(() => {
      setIdentityStatus('verified');
    }, 2000);
  };

  const handleAcceptAgreement = async () => {
    setShowAgreement(false);
    // Simulate activation
    await activateDataBridge('CLIENT-001', 'full-ledger');
    setBridgeStatus('active');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      {showAgreement && (
        <SovereignDataBridgeAgreement 
          onAccept={handleAcceptAgreement} 
          onDecline={() => setShowAgreement(false)} 
        />
      )}

      <header className="p-6 border-b border-zinc-800 flex items-center justify-between bg-black">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-900/30 border border-blue-500/50 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tight">SIL Sovereign Portal</h1>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Sovereign 1,000 Onboarding</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {identityStatus === 'verified' && (
            <div className="flex items-center gap-2 px-3 py-1 bg-red-950/30 border border-red-900/50 rounded-full">
              <Trash2 className="w-3 h-3 text-red-500 animate-pulse" />
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Zero-Footprint: {formatTime(sessionTimer)}</span>
            </div>
          )}
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-950/30 border border-emerald-900/50 rounded-full">
            <Lock className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">End-to-End Encrypted</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-8">
        
        {/* Identity Anchoring Gate */}
        <AnimatePresence mode="wait">
          {identityStatus !== 'verified' ? (
            <motion.div 
              key="identity-gate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto mt-20"
            >
              <div className="bg-black border border-zinc-800 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-blue-900/20 border border-blue-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Fingerprint className="w-8 h-8 text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-widest">Identity Anchor</h2>
                  <p className="text-xs text-zinc-500 mt-2">Pilot Phase: Sovereign 1,000 Onboarding</p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-2 p-1 bg-zinc-900 rounded-lg">
                    <button 
                      onClick={() => setJurisdiction('NG')}
                      className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${jurisdiction === 'NG' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      Nigeria (vNIN)
                    </button>
                    <button 
                      onClick={() => setJurisdiction('SG')}
                      className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${jurisdiction === 'SG' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      Singapore (Singpass)
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                      {jurisdiction === 'NG' ? 'Enter 11-Digit vNIN' : 'Enter Singpass ID'}
                    </label>
                    <input 
                      type="text" 
                      value={identityId}
                      onChange={(e) => setIdentityId(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white font-mono tracking-widest focus:border-blue-500 outline-none transition-all"
                      placeholder={jurisdiction === 'NG' ? 'XXXX-XXXX-XXX' : 'SXXXXXXXA'}
                    />
                  </div>

                  <button 
                    onClick={handleVerifyIdentity}
                    disabled={identityStatus === 'verifying' || identityId.length < 8}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-2"
                  >
                    {identityStatus === 'verifying' ? (
                      <span className="animate-pulse">Verifying via {jurisdiction === 'NG' ? 'NIMC' : 'Singpass'} API...</span>
                    ) : (
                      <>
                        <Shield className="w-5 h-5" /> Anchor Identity
                      </>
                    )}
                  </button>

                  <button 
                    onClick={() => {
                      setIdentityId(jurisdiction === 'NG' ? '1234-5678-901' : 'S1234567A');
                      setIdentityStatus('verified');
                    }}
                    className="w-full bg-transparent hover:bg-zinc-800 text-zinc-500 text-[10px] font-black uppercase tracking-widest py-2 rounded-xl transition-all flex justify-center items-center gap-2 border border-zinc-800"
                  >
                    <Shield className="w-3 h-3" /> Preview Bypass (Auto-Fill & Login)
                  </button>
                  
                  <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 font-mono">
                    <Server className="w-3 h-3" />
                    <span>Routing to {jurisdiction === 'NG' ? 'Lagos Fortress Hub' : 'one-north Node'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="portal-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-8"
            >
              {/* Sidebar Navigation */}
              <div className="md:col-span-1 space-y-2">
                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 mb-6">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Anchored Identity</p>
                  <p className="text-sm font-mono text-emerald-400 break-all">{identityId}</p>
                  <div className="mt-2 pt-2 border-t border-zinc-800 flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-zinc-400 uppercase">{jurisdiction} Node Active</span>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveTab('upload')}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-between ${activeTab === 'upload' ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'}`}
                >
                  Secure Data Drop
                  <ArrowRight className={`w-4 h-4 ${activeTab === 'upload' ? 'opacity-100' : 'opacity-0'}`} />
                </button>
                <button 
                  onClick={() => setActiveTab('status')}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-between ${activeTab === 'status' ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'}`}
                >
                  Tax Shield Status
                  <ArrowRight className={`w-4 h-4 ${activeTab === 'status' ? 'opacity-100' : 'opacity-0'}`} />
                </button>
                <button 
                  onClick={() => setActiveTab('sdr')}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-between ${activeTab === 'sdr' ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'}`}
                >
                  Dispute Resolution
                  <ArrowRight className={`w-4 h-4 ${activeTab === 'sdr' ? 'opacity-100' : 'opacity-0'}`} />
                </button>
                <div className="pt-4 pb-2">
                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest px-4">Training & Certification</p>
                </div>
                <button 
                  onClick={() => setActiveTab('academy')}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-between ${activeTab === 'academy' ? 'bg-[#d4af37] text-black' : 'bg-zinc-900 text-[#d4af37] hover:bg-zinc-800'}`}
                >
                  Sovereign Novalex Academy
                  <ArrowRight className={`w-4 h-4 ${activeTab === 'academy' ? 'opacity-100' : 'opacity-0'}`} />
                </button>
              </div>

              {/* Main Content Area */}
              <div className="md:col-span-3">
                {activeTab === 'upload' && (
                  <div className="bg-black border border-zinc-800 rounded-xl p-8 space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-2">Secure Data Drop (Zero-Knowledge)</h2>
                      <p className="text-sm text-zinc-400">Upload financial ledgers, vendor contracts, or payroll data for Chronos Forensic Auditing. All PII is cryptographically masked on your device before transmission.</p>
                    </div>

                    <div className="border-2 border-dashed border-zinc-700 hover:border-blue-500 transition-colors rounded-xl p-12 flex flex-col items-center justify-center text-center cursor-pointer bg-zinc-900/50">
                      <Upload className="w-12 h-12 text-zinc-500 mb-4" />
                      <p className="text-sm font-bold text-white mb-1">Drag & Drop Files Here</p>
                      <p className="text-xs text-zinc-500">Supported formats: CSV, XML, JSON, PDF (Max 50MB)</p>
                      <button className="mt-6 px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors">
                        Browse Files
                      </button>
                    </div>

                    <div className="bg-blue-950/20 border border-blue-900/50 rounded-lg p-4 flex items-start gap-3">
                      <Shield className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-blue-400">NDPA 2023 Compliance Guarantee</p>
                        <p className="text-[10px] text-zinc-400 mt-1">This portal enforces Level-4 Sovereign Data Residency. Your data will never leave the {jurisdiction === 'NG' ? 'Nigerian' : 'Singaporean'} jurisdiction nodes.</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setShowAgreement(true)}
                      disabled={bridgeStatus === 'active'}
                      className={`w-full py-4 font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 ${bridgeStatus === 'active' ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                    >
                      {bridgeStatus === 'active' ? <CheckCircle2 className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                      {bridgeStatus === 'active' ? 'Data Bridge Active' : 'Initiate PoV Data-Bridge'}
                    </button>
                  </div>
                )}

                {activeTab === 'status' && (
                  <div className="bg-black border border-zinc-800 rounded-xl p-8 space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-2">Tax Shield & Audit Status</h2>
                      <p className="text-sm text-zinc-400">Real-time monitoring of your fiscal compliance and recovered capital.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Chronos Audit Status</p>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <p className="text-sm font-bold text-emerald-400">Active Scanning</p>
                        </div>
                      </div>
                      <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Potential Leakage Found</p>
                        <p className="text-xl font-black text-white">{jurisdiction === 'NG' ? '₦ 14,250,000' : 'S$ 12,500'}</p>
                      </div>
                    </div>

                    <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
                      <div className="p-4 border-b border-zinc-800 bg-zinc-950">
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Recent Anomalies</h3>
                      </div>
                      <div className="p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            <div>
                              <p className="text-sm font-bold text-white">WHT Miscalculation (Vendor A)</p>
                              <p className="text-[10px] text-zinc-500 font-mono">Ref: WHT-2026-04-01</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-amber-500">{jurisdiction === 'NG' ? '₦ 2,400,000' : 'S$ 2,400'}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <div>
                              <p className="text-sm font-bold text-white">Payroll Tax Shield Applied</p>
                              <p className="text-[10px] text-zinc-500 font-mono">Ref: PAY-2026-03</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-emerald-500">Resolved</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sdr' && (
                  <div className="bg-black border border-zinc-800 rounded-xl p-8 space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-2">Sovereign Dispute Resolution (SDR)</h2>
                      <p className="text-sm text-zinc-400">Initiate AI-arbitrated dispute resolution for vendor contracts or compliance fines.</p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-12 text-center border border-zinc-800 rounded-xl bg-zinc-900/30">
                      <FileText className="w-12 h-12 text-zinc-600 mb-4" />
                      <p className="text-sm font-bold text-zinc-300">No Active Disputes</p>
                      <p className="text-xs text-zinc-500 mt-2 max-w-md">Your smart contracts are currently executing without anomalies. If a vendor breaches an SLA, you can initiate an SDR claim here.</p>
                      <button className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors">
                        File New Claim
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'academy' && (
                  <div className="bg-black border border-[#d4af37]/30 rounded-xl p-8 space-y-6 relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#d4af37]/10 blur-3xl rounded-full pointer-events-none" />
                    
                    <div>
                      <h2 className="text-xl font-bold text-[#d4af37] mb-2 flex items-center gap-2">
                        <GraduationCap className="w-6 h-6" />
                        SIL TechReg Academy
                      </h2>
                      <p className="text-sm text-zinc-400">Master Regulation-as-Code (RaaC), AI Forensic Auditing, and Digital Public Infrastructure. Earn cryptographic certifications minted on the Probity Ledger.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Course 1 */}
                      <div className="bg-zinc-900 border border-zinc-800 hover:border-[#d4af37]/50 transition-colors rounded-xl p-6 flex flex-col">
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-4">
                            <span className="px-2 py-1 bg-blue-900/30 text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded">Corporate</span>
                            <span className="text-lg font-black text-white">{jurisdiction === 'NG' ? '₦500,000' : 'S$500'}</span>
                          </div>
                          <h3 className="text-md font-bold text-white mb-2">AI Forensic Auditing Masterclass</h3>
                          <p className="text-xs text-zinc-400 mb-4">For Compliance Officers & CFOs. Learn to deploy Chronos-style logic to detect WHT leakage and vendor fraud.</p>
                          <ul className="text-xs text-zinc-500 space-y-2 mb-6">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#d4af37]" /> 2-Day Intensive Virtual Lab</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#d4af37]" /> {jurisdiction === 'NG' ? 'NDPA 2023' : 'PDPA'} Compliance Framework</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#d4af37]" /> Executive Certification</li>
                          </ul>
                        </div>
                        <button className="w-full py-2 bg-[#d4af37] hover:bg-[#b5952f] text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2">
                          <CreditCard className="w-4 h-4" /> Enroll Now
                        </button>
                      </div>

                      {/* Course 2 */}
                      <div className="bg-zinc-900 border border-zinc-800 hover:border-[#d4af37]/50 transition-colors rounded-xl p-6 flex flex-col">
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-4">
                            <span className="px-2 py-1 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded">Student / Intern</span>
                            <span className="text-lg font-black text-white">{jurisdiction === 'NG' ? '₦50,000' : 'S$50'}</span>
                          </div>
                          <h3 className="text-md font-bold text-white mb-2">Certified TechReg Operator</h3>
                          <p className="text-xs text-zinc-400 mb-4">Entry-level certification for operating Sovereign Nodes. Top 10% of graduates are placed in our partner network.</p>
                          <ul className="text-xs text-zinc-500 space-y-2 mb-6">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#d4af37]" /> 4-Week Self-Paced Curriculum</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#d4af37]" /> Smart Contract Employment Basics</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#d4af37]" /> Direct Recruitment Pipeline</li>
                          </ul>
                        </div>
                        <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2">
                          <CreditCard className="w-4 h-4" /> Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

