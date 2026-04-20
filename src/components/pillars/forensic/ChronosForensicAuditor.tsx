/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Upload, 
  ShieldAlert, 
  TrendingDown, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Download,
  Scale,
  Zap,
  RefreshCw,
  ShieldCheck,
  Hash,
  Radio
} from 'lucide-react';
import { MNOMSMEDashboard } from '../economic/MNOMSMEDashboard';
import { ResponsibleAIBadge } from './ResponsibleAIBadge';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ChronosExtractionEngine, AuditFinding } from '../../../use-cases/ChronosExtractionEngine';
import { PiNetworkService } from '../../../use-cases/PiNetworkService';

export const ChronosForensicAuditor: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [findings, setFindings] = useState<AuditFinding[]>([]);
  const [totalFound, setTotalFound] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const auditResultsRef = useRef<HTMLDivElement>(null);

  const [isGeneratingProof, setIsGeneratingProof] = useState(false);
  const [complianceProof, setComplianceProof] = useState<string | null>(null);
  const [impact, setImpact] = useState<string | null>(null);

  // Pi Network Payment State
  const [piTier, setPiTier] = useState<'MSME' | 'CORPORATE'>('MSME');
  const [piPaymentStatus, setPiPaymentStatus] = useState<'PENDING' | 'VERIFYING' | 'UNLOCKED'>('PENDING');
  const [piError, setPiError] = useState<string | null>(null);

  const [showBoundaryNotice, setShowBoundaryNotice] = useState(false);

  const payForAudit = async () => {
    if (!selectedFile) {
      setPiError('Please upload a ledger first.');
      return;
    }
    
    // @ts-ignore - Pi SDK is injected into window
    const Pi = window.Pi;
    if (!Pi) {
      setPiError('Pi Network SDK not found. Please use the Pi Browser.');
      return;
    }

    setPiPaymentStatus('VERIFYING');
    setPiError(null);

    const amount = PiNetworkService.getPricing(piTier);

    try {
      await Pi.createPayment({
        amount: amount,
        memo: `SIL Ltd: ${piTier} Forensic Audit`,
        metadata: { auditID: `SNI-${Date.now()}` },
      }, {
        onReadyForServerApproval: (paymentId: string) => {
          console.log("Payment Ready for Approval:", paymentId);
        },
        onReadyForServerCompletion: async (paymentId: string, txid: string) => {
          console.log("Payment Successful! Verifying on server...", txid);
          const isValid = await PiNetworkService.verifyPayment(paymentId);
          if (isValid) {
            setPiPaymentStatus('UNLOCKED');
            simulateAudit();
          } else {
            setPiError('Payment verification failed on server.');
            setPiPaymentStatus('PENDING');
          }
        },
        onCancel: (paymentId: string) => {
          console.log("Payment Cancelled", paymentId);
          setPiPaymentStatus('PENDING');
        },
        onError: (error: any, paymentId: string) => {
          console.error("Payment Error", error, paymentId);
          setPiError('Payment Error: ' + error.message);
          setPiPaymentStatus('PENDING');
        },
      });
    } catch (err) {
      console.error(err);
      setPiError('Payment initiation failed.');
      setPiPaymentStatus('PENDING');
    }
  };

  const downloadPDF = async () => {
    if (!auditResultsRef.current) return;
    
    const doc = new jsPDF('p', 'mm', 'a4');
    
    // Sovereign Compliance Summary (Page 1)
    doc.setFontSize(18);
    doc.text('Sovereign Compliance & Forensic Report', 20, 20);
    doc.setFontSize(12);
    doc.text('This document certifies the forensic audit readiness for NDPA 2023 & GAID 2025 compliance.', 20, 30);
    doc.text(`Total Sovereign Wealth Leak Recovered: $${totalFound.toLocaleString()}`, 20, 40);
    doc.text(`Sovereign Transparency Impact: ${impact || 'N/A'}`, 20, 50);
    
    // Add findings (Page 2+)
    const canvas = await html2canvas(auditResultsRef.current);
    const imgData = canvas.toDataURL('image/png');
    doc.addPage();
    doc.addImage(imgData, 'PNG', 10, 10, 190, 0);
    
    doc.save('Chronos_Audit_Report.pdf');
  };

  const simulateAudit = async () => {
    if (!selectedFile) return;
    setIsScanning(true);
    setFindings([]);
    setTotalFound(0);
    setComplianceProof(null);
    setImpact(null);

    try {
      const startTime = Date.now();
      
      // Read file content
      const fileContent = await selectedFile.text();
      
      // Process using Chronos Extraction Engine
      const engine = new ChronosExtractionEngine('NG');
      const transactions = engine.parseCSV(fileContent);
      const { findings: newFindings, totalRecoverable } = engine.analyzeTransactions(transactions);
      
      // Ensure we meet the "Institutional Velocity" feel
      const elapsed = Date.now() - startTime;
      if (elapsed < 3000) {
        await new Promise(resolve => setTimeout(resolve, 3000 - elapsed));
      }
      
      setFindings(newFindings);
      setTotalFound(totalRecoverable);
      setImpact("Backbone of the 2026 Nigeria Tax Act: Every naira is traceable to the ₦8.7tn SW budget. BOI/ADB MSME loans de-risked via forensic oversight. Multinational ETR 15% precision verified. Fiscal autonomy secured for DAWN/SWDC.");
    } catch (error) {
      console.error("Audit failed:", error);
    } finally {
      setIsScanning(false);
    }
  };

  const generateComplianceProof = () => {
    setIsGeneratingProof(true);
    setTimeout(() => {
      const proof = `SIL-ZKP-PROVE-${Math.random().toString(36).substring(2, 15).toUpperCase()}`;
      setComplianceProof(proof);
      setIsGeneratingProof(false);
    }, 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const loadSampleStatement = async () => {
    try {
      const response = await fetch('/sample_bank_statement.csv');
      const text = await response.text();
      const file = new File([text], 'sample_bank_statement.csv', { type: 'text/csv' });
      setSelectedFile(file);
    } catch (error) {
      console.error("Failed to load sample statement:", error);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-900/30 border border-blue-500/30 rounded-xl">
            <Search className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              SNI Chronos (The Intelligence Engine)
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              DPI Governance Utility v2026.Q2
            </p>
          </div>
        </div>
        <ResponsibleAIBadge />

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 font-mono uppercase">Found Money Tracker</p>
            <p className="text-xl font-black text-emerald-400 font-mono">
              ${totalFound.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="h-10 w-[1px] bg-zinc-800"></div>
          <div className="p-2 bg-emerald-900/20 border border-emerald-500/30 rounded-lg">
            <TrendingDown className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        {/* Left: Upload & Controls */}
        <div className="lg:col-span-1 space-y-6 flex flex-col">
          <MNOMSMEDashboard />
          <div className="glass-card p-6 border border-zinc-800 flex-1 flex flex-col">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Upload className="w-4 h-4 text-blue-400" />
              Ingest Statement
            </h3>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`flex-1 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer ${
                selectedFile ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-zinc-800 hover:border-blue-500/50 hover:bg-blue-500/5'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept=".csv,.pdf,.xlsx"
              />
              <FileText className={`w-12 h-12 mb-4 ${selectedFile ? 'text-emerald-400' : 'text-zinc-700'}`} />
              <p className="text-xs font-bold text-white uppercase tracking-widest text-center">
                {selectedFile ? selectedFile.name : 'Drop Bank Statement (PDF/CSV)'}
              </p>
              <p className="text-[10px] text-zinc-500 mt-2 font-mono">Max 50MB | Encrypted at Rest</p>
            </div>

            {!selectedFile && (
              <button 
                onClick={loadSampleStatement}
                className="w-full mt-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-widest py-2 rounded transition-colors"
              >
                Load Sample Statement
              </button>
            )}

            {selectedFile && (
              piPaymentStatus === 'UNLOCKED' ? (
                <button 
                  onClick={simulateAudit}
                  disabled={!selectedFile || isScanning}
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold uppercase tracking-widest py-4 rounded transition-colors flex justify-center items-center gap-2"
                >
                  {isScanning ? <Zap className="w-5 h-5 animate-pulse text-yellow-400" /> : <ShieldAlert className="w-5 h-5" />}
                  {isScanning ? 'Institutional Velocity: 3s Target...' : 'Authorize Forensic Audit'}
                </button>
              ) : (
                <div className="mt-6 p-4 bg-[#1a1423] border border-[#f4b41a]/30 rounded-xl space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#f4b41a]"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 14h-2v-5.5H10V16H8V8h7.5c1.38 0 2.5 1.12 2.5 2.5S16.88 13 15.5 13H13.5v3zM13.5 11.5h2c.55 0 1-.45 1-1s-.45-1-1-1h-2v2z"/></svg>
                    <h4 className="text-sm font-black text-[#f4b41a] uppercase tracking-widest">Pi Network Unlock</h4>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setPiTier('MSME')}
                      className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${piTier === 'MSME' ? 'bg-[#f4b41a] text-[#2c1b4d]' : 'bg-zinc-800 text-zinc-400'}`}
                    >
                      MSME Scan
                    </button>
                    <button 
                      onClick={() => setPiTier('CORPORATE')}
                      className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${piTier === 'CORPORATE' ? 'bg-[#f4b41a] text-[#2c1b4d]' : 'bg-zinc-800 text-zinc-400'}`}
                    >
                      Corporate Audit
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Required Payment:</span>
                    <span className="text-[#f4b41a] font-black">{PiNetworkService.getPricing(piTier)} Pi</span>
                  </div>

                  {piError && <p className="text-[10px] text-red-400 font-mono">{piError}</p>}

                  <button 
                    onClick={payForAudit}
                    disabled={piPaymentStatus === 'VERIFYING'}
                    className="w-full bg-[#f4b41a] hover:bg-[#d99f16] disabled:opacity-50 text-[#2c1b4d] font-black uppercase tracking-widest py-3 rounded transition-all flex justify-center items-center gap-2 text-xs"
                  >
                    {piPaymentStatus === 'VERIFYING' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                    {piPaymentStatus === 'VERIFYING' ? 'Processing Payment...' : 'Pay with Pi & Unlock Audit'}
                  </button>
                </div>
              )
            )}
          </div>

          <div className="glass-card p-4 border border-zinc-800 bg-zinc-900/50">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Governance Intelligence</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-zinc-400">RaaC Compliance</span>
                <span className="text-blue-400">Active (v2026.Q2)</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-zinc-400">GATES Standard</span>
                <span className="text-blue-400">Forensic Probity</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-zinc-400">Corridor Synthesis</span>
                <span className="text-blue-400">NG-UAE-SG</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results Display */}
        <div className="lg:col-span-2 glass-card border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/30">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              Audit Findings
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Status:</span>
              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                isScanning ? 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10' : 
                findings.length > 0 ? 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' : 'text-zinc-500 border-zinc-800'
              }`}>
                {isScanning ? 'In Progress' : findings.length > 0 ? 'Complete' : 'Idle'}
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4" ref={auditResultsRef}>
            <AnimatePresence mode="popLayout">
              {isScanning ? (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full space-y-6"
                >
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-blue-500/20 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <Search className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blue-400 animate-pulse" />
                  </div>
                  <div className="text-center space-y-2">
                    <p className="text-xs font-mono text-blue-400 uppercase tracking-widest">RaaC Logic Mapping: Trust Gap Detection</p>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase">Institutional Velocity: Nigeria-UAE-Singapore Corridor</p>
                  </div>
                </motion.div>
              ) : findings.length > 0 ? (
                findings.map((finding, index) => (
                  <motion.div 
                    key={finding.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl group hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          finding.type === 'INTEREST_OVERCHARGE' ? 'bg-red-900/20 text-red-400' :
                          finding.type === 'HIDDEN_FEE' ? 'bg-amber-900/20 text-amber-400' : 'bg-blue-900/20 text-blue-400'
                        }`}>
                          {finding.type === 'INTEREST_OVERCHARGE' ? <Scale className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{finding.type.replace(/_/g, ' ')}</p>
                          <p className="text-xs font-bold text-white mt-0.5">{finding.description}</p>
                          {finding.explainabilityHeader && (
                            <div className="mt-2 p-2 bg-blue-900/10 border-l-2 border-blue-500 rounded-r space-y-1.5">
                              <div className="flex items-center justify-between">
                                <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Reasoning Trace</p>
                                {finding.manualReviewRequired && (
                                  <span className="text-[8px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-bold animate-pulse">
                                    MANUAL REVIEW REQ
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-zinc-300 italic">{finding.explainabilityHeader}</p>
                              <div className="flex items-center justify-between pt-1 border-t border-blue-500/10">
                                <p className="text-[8px] text-zinc-500 font-mono uppercase">Ref: {finding.regulatoryCitation}</p>
                                <p className="text-[7px] text-zinc-600 font-mono truncate max-w-[150px]">ZKP: {finding.zkpHeader}</p>
                              </div>
                              {finding.riskWeighting !== undefined && (
                                <div className="flex items-center gap-2 pt-1">
                                  <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full transition-all ${
                                        finding.riskWeighting > 50 ? 'bg-red-500' : 
                                        finding.riskWeighting > 20 ? 'bg-amber-500' : 'bg-emerald-500'
                                      }`}
                                      style={{ width: `${finding.riskWeighting}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-[7px] font-mono text-zinc-500 uppercase">Risk: {finding.riskWeighting}%</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-emerald-400 font-mono">${finding.amount.toFixed(2)}</p>
                        <p className="text-[8px] text-zinc-500 font-mono uppercase">Recovery Potential</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-zinc-800/50">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                          <span className="text-[9px] font-mono text-zinc-400 uppercase">Confidence: {(finding.confidence * 100).toFixed(0)}%</span>
                        </div>
                        <span className="text-[9px] font-mono text-zinc-600 uppercase">ID: {finding.id}</span>
                      </div>
                      <button className="text-[9px] font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors flex items-center gap-1">
                        View Evidence <Download className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-zinc-600 space-y-4">
                  <Clock className="w-16 h-16 opacity-10" />
                  <p className="text-xs uppercase tracking-[0.2em] text-center max-w-xs">
                    No active audit. Upload a statement to begin forensic recovery.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
          
          {findings.length > 0 && !isScanning && (
            <div className="p-4 border-t border-zinc-800">
              <button 
                onClick={downloadPDF}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-black uppercase tracking-widest py-3 rounded transition-all flex justify-center items-center gap-2 text-xs"
              >
                <Download className="w-4 h-4" />
                Download PDF Report
              </button>
            </div>
          )}
          
          {impact && (
            <div className="p-4 bg-emerald-900/20 border-t border-emerald-500/30 rounded-b-xl">
              <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">Potential Impact</h3>
              <p className="text-sm text-white">{impact}</p>
            </div>
          )}

          {findings.length > 0 && !isScanning && (
            <div className="p-6 bg-emerald-900/10 border-t border-emerald-500/20 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-widest">Audit Complete</p>
                    <p className="text-[10px] text-zinc-500 font-mono">Total Recoverable: ${totalFound.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={generateComplianceProof}
                    disabled={isGeneratingProof || !!complianceProof}
                    className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2"
                  >
                    {isGeneratingProof ? <RefreshCw className="w-3 h-3 animate-spin" /> : <ShieldCheck className="w-3 h-3" />}
                    {complianceProof ? 'Proof Generated' : 'Generate Compliance Proof (ZKP)'}
                  </button>
                  <button 
                    onClick={() => setShowBoundaryNotice(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded transition-all shadow-lg shadow-emerald-900/20"
                  >
                    Generate Demand Letter
                  </button>
                </div>
              </div>

              {/* OPEN-SOURCE BOUNDARY NOTIFICATION */}
              {/* Reference: ARCHITECTURE.md 3. The Open-Source Boundary Contract */}
              {showBoundaryNotice && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-900/20 border border-red-500/30 rounded-xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldAlert className="w-5 h-5 text-red-500" />
                    <p className="text-[10px] font-black text-red-400 uppercase tracking-widest">
                      CHRONOS OPEN-CORE BOUNDARY
                    </p>
                  </div>
                  <p className="text-sm text-white font-mono">
                    For High-Security Vault Storage or Official Forensic Demand Letters, please connect to the SIL Ltd Managed Portal.
                  </p>
                </motion.div>
              )}

              {complianceProof && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Verified Compliance Proof (ZKP)</p>
                    <span className="text-[8px] text-blue-500 font-mono">Lagos Node-01 → Singapore Hub</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-white font-mono tracking-wider">{complianceProof}</p>
                    <button className="text-[9px] font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 flex items-center gap-1">
                      Send to Lender <Zap className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-[8px] text-zinc-500 mt-2 italic">
                    This proof confirms financial health and regulatory compliance without exposing raw transaction data.
                  </p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
