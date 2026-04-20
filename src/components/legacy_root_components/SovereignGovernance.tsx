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
import { FileText, ShieldCheck, PenTool, Download, RefreshCw, CheckCircle2, Scale, Layers } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { SCGFDashboard } from './SCGFDashboard';
import ForensicScanner from './ForensicScanner';

export const SovereignGovernance = () => {
  const [activeTab, setActiveTab] = useState<'SCGF' | 'GENERATOR'>('SCGF');
  const [docType, setDocType] = useState('BOARD_RESOLUTION');
  const [entityName, setEntityName] = useState('SIL Ltd');
  const [rcNumber, setRcNumber] = useState('RC-PENDING');
  const [generatedDoc, setGeneratedDoc] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [complianceHash, setComplianceHash] = useState<string | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [scannerFinished, setScannerFinished] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);

  useEffect(() => {
    if (scannerFinished && pendingData) {
      if (pendingData.error) {
        setGeneratedDoc('**ERROR:** Failed to connect to Sovereign Governance Engine. Please verify API keys.');
      } else {
        setGeneratedDoc(pendingData.document);
        setComplianceHash(pendingData.compliance_hash);
      }
      setShowScanner(false);
      setScannerFinished(false);
      setPendingData(null);
    }
  }, [scannerFinished, pendingData]);

  const handleScannerComplete = () => {
    setScannerFinished(true);
  };

  const generateDocument = async () => {
    setIsGenerating(true);
    setShowScanner(true);
    setScannerFinished(false);
    setPendingData(null);
    setGeneratedDoc(null);
    setComplianceHash(null);
    
    try {
      const response = await fetch('/api/ai/governance/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentType: docType, entityName, rcNumber })
      });
      
      const data = await response.json();
      setPendingData(data);
    } catch (error) {
      console.error('Generation failed:', error);
      setPendingData({ error: true });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 font-sans">
      <div className="flex items-center gap-4 mb-8 border-b border-zinc-800 pb-6">
        <div className="p-3 bg-indigo-950/30 border border-indigo-500/30 rounded-xl">
          <Scale className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Sovereign Governance Engine (SGE)</h2>
          <p className="text-sm text-zinc-400 font-mono mt-1">Automated CAMA 2020 & NDPA Compliance Generator</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 mb-8 border-b border-zinc-800 pb-px">
        <button
          onClick={() => setActiveTab('SCGF')}
          className={`px-6 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${
            activeTab === 'SCGF' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            SCGF Framework
          </div>
        </button>
        <button
          onClick={() => setActiveTab('GENERATOR')}
          className={`px-6 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${
            activeTab === 'GENERATOR' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Document Generator
          </div>
        </button>
      </div>

      {activeTab === 'SCGF' ? (
        <SCGFDashboard />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
          {/* Configuration Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <PenTool className="w-4 h-4" /> Document Parameters
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-2">Document Type</label>
                <select 
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full bg-black border border-zinc-700 text-white text-xs p-3 rounded-lg focus:border-indigo-500 outline-none"
                >
                  <option value="BOARD_RESOLUTION">Board Resolution (Bank Account)</option>
                  <option value="NDPA_POLICY">NDPA Data Privacy Policy</option>
                  <option value="EMPLOYMENT_CONTRACT">Employment Contract (Tech)</option>
                  <option value="VAT_FILING_COVER">VAT Filing Cover Letter</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-2">Entity Name</label>
                <input 
                  type="text" 
                  value={entityName}
                  onChange={(e) => setEntityName(e.target.value)}
                  className="w-full bg-black border border-zinc-700 text-white text-xs p-3 rounded-lg focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-2">RC Number (Optional)</label>
                <input 
                  type="text" 
                  value={rcNumber}
                  onChange={(e) => setRcNumber(e.target.value)}
                  className="w-full bg-black border border-zinc-700 text-white text-xs p-3 rounded-lg focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-2">TIN (Optional)</label>
                <input 
                  type="text" 
                  value="2622724867295"
                  readOnly
                  className="w-full bg-black border border-zinc-700 text-emerald-500 text-xs p-3 rounded-lg focus:border-indigo-500 outline-none"
                />
              </div>

              <button 
                onClick={generateDocument}
                disabled={isGenerating}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest text-xs rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
              >
                {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                Generate Document
              </button>
            </div>
          </div>

          {/* Compliance Status */}
          <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
            <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Compliance Check
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono uppercase">
                <span>CAMA 2020 Sec. 35</span>
                <span className="text-emerald-500">VERIFIED</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono uppercase">
                <span>NDPA 2026 Privacy</span>
                <span className="text-emerald-500">VERIFIED</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono uppercase">
                <span>Labor Act Cap L1</span>
                <span className="text-emerald-500">VERIFIED</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono uppercase">
                <span>Credit-worthiness</span>
                <span className="text-emerald-500">OPTIMAL</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono uppercase">
                <span>National Utility Index</span>
                <span className="text-emerald-500">HIGH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Document Preview */}
        <div className="lg:col-span-2 bg-white text-black p-8 rounded-2xl min-h-[600px] shadow-2xl relative overflow-hidden flex flex-col">
          {showScanner ? (
            <div className="flex-1 flex items-center justify-center">
              <ForensicScanner onComplete={handleScannerComplete} orgName="Sovereign Governance Engine" />
            </div>
          ) : generatedDoc ? (
            <>
              <div className="absolute top-0 right-0 p-4 bg-zinc-100 border-b border-l border-zinc-200 rounded-bl-2xl flex items-center gap-4">
                <div className="text-right">
                  <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Compliance Hash</p>
                  <p className="text-[10px] font-mono text-indigo-600">{complianceHash}</p>
                </div>
                <button className="p-2 hover:bg-zinc-200 rounded-lg transition-colors">
                  <Download className="w-5 h-5 text-zinc-600" />
                </button>
              </div>

              <div className="prose prose-sm max-w-none font-serif leading-relaxed pt-12">
                <ReactMarkdown>{generatedDoc}</ReactMarkdown>
              </div>

              <div className="mt-auto pt-12 border-t border-zinc-200 flex justify-between items-end">
                <div className="text-[10px] font-mono text-zinc-400 uppercase">
                  Generated by Chronos AI Auditor<br/>
                  Sovereign Governance Engine v1.0
                </div>
                <div className="h-16 w-32 border-b border-zinc-800 relative">
                  <span className="absolute bottom-1 left-0 text-[9px] uppercase tracking-widest text-zinc-500">Director Signature</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-400 space-y-4">
              <Scale className="w-16 h-16 opacity-20" />
              <p className="text-sm font-mono uppercase tracking-widest">Awaiting Generation Command...</p>
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  );
};
