/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useRef, useState } from 'react';
import { Database, Zap, ShieldAlert } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (content: string) => void;
  onRunAlphaAudit?: () => void; // New Prop
  disabled?: boolean;
}

// Updated with High-Fidelity Data for Heatmaps & CGT Orchestration
const SAMPLE_DATA = `DATE | TIME | TXN ID | BRANCH | DESCRIPTION | AMOUNT | BALANCE
01/02/2026 | 09:00 | OPEN-001 | HQ_MAIN | Opening Balance | | 5,000,000
02/02/2026 | 14:30 | HNWI-001 | LEKKI_PH1 | CONTRACT PAYMENT A1 | Credit: 12,500,000 | Balance: 17,500,000
02/02/2026 | 02:15 | SYS-001 | HQ_SERVER | VAS MAINTENANCE | Debit: 200 | Balance: 17,499,800
03/02/2026 | 02:15 | SYS-002 | HQ_SERVER | VAS MAINTENANCE | Debit: 200 | Balance: 17,499,600
04/02/2026 | 02:15 | SYS-003 | HQ_SERVER | VAS MAINTENANCE | Debit: 200 | Balance: 17,499,400
05/02/2026 | 02:15 | SYS-004 | HQ_SERVER | VAS MAINTENANCE | Debit: 200 | Balance: 17,499,200
06/02/2026 | 10:45 | REF-101 | IKEJA_GRA | SMS ALERT CHARGE | Debit: 50.00 | Balance: 17,499,150
10/02/2026 | 16:20 | TXN-100 | DIGITAL_NODE | USDT SELL GAIN (BINANCE) | Credit: 2,500,000 | Balance: 19,999,150
10/02/2026 | 16:21 | TAX-100 | DIGITAL_NODE | WHT DEDUCTION (PARTIAL) | Debit: 25,000 | Balance: 19,974,150
11/02/2026 | 11:00 | COMP-001 | VI_CORP | LEGACY AUDIT CORP TAX DEBIT | Debit: 10,000 | Balance: 19,964,150
15/02/2026 | 09:15 | TXN-102 | SURULERE | CASH WITHDRAWAL | Debit: 1,000,000 | Balance: 18,964,150`;

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, onRunAlphaAudit, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [textInput, setTextInput] = useState('');

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      onFileSelect(content);
    };
    reader.readAsText(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (disabled) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        onFileSelect(content);
      };
      reader.readAsText(file);
    }
  };

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      onFileSelect(textInput);
    }
  };

  return (
    <div className="space-y-6">
      {/* Drag & Drop Zone - Glassmorphism */}
      <div
        className={`border border-dashed rounded-xl p-8 text-center transition-all duration-300 backdrop-blur-md ${
          disabled
            ? 'border-gray-700 bg-gray-900/20 cursor-not-allowed opacity-50'
            : 'border-emerald-500/30 bg-gray-900/40 hover:border-emerald-500/60 hover:bg-emerald-900/10 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.05)]'
        }`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".csv,.txt,.xml"
        />
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className={`p-4 rounded-full ${disabled ? 'bg-gray-800' : 'bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.2)]'}`}>
            <svg
              className={`w-8 h-8 ${disabled ? 'text-gray-500' : 'text-emerald-500'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <div>
            <p className="text-lg font-medium text-gray-200 tracking-tight">
              Ingest Ledger Artifacts
            </p>
            <p className="text-sm text-gray-500 mt-1 font-mono">
              CSV, TXT, PDF (OCR), or ISO 20022 XML
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-4">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent flex-1"></div>
        <span className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">Autonomous Execution</span>
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent flex-1"></div>
      </div>

      {/* Action Zone */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
            <button
            onClick={onRunAlphaAudit}
            disabled={disabled}
            className={`py-3.5 rounded-lg font-medium transition-all duration-300 flex flex-col items-center justify-center gap-1 border ${
                disabled
                ? 'bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed'
                : 'bg-red-900/20 text-red-400 border-red-500/50 hover:bg-red-900/40 hover:border-red-500 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]'
            }`}
            >
                <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    <span className="text-xs font-bold tracking-wider">EXECUTE FORENSIC STRIKE</span>
                </div>
                <span className="text-[9px] opacity-70 font-mono">LOCAL DATASET (INDEPENDENT)</span>
            </button>

            <button
            onClick={handleTextSubmit}
            disabled={disabled || !textInput.trim()}
            className={`py-3.5 rounded-lg font-medium transition-all duration-300 flex flex-col items-center justify-center gap-1 border ${
                disabled
                ? 'bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed'
                : 'bg-emerald-600/10 text-emerald-400 border-emerald-500/50 hover:bg-emerald-600/20 hover:border-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]'
            }`}
            >
                <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span className="text-xs font-bold tracking-wider">INITIATE LIVE SCAN</span>
                </div>
                <span className="text-[9px] opacity-70 font-mono">DIRECT INGESTION MODE</span>
            </button>
        </div>

        <div className="relative group mt-2">
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="[OPTIONAL] PASTE RAW TRANSACTION STREAM FOR IMMEDIATE EXECUTION..."
            className="w-full bg-black/40 border border-gray-700/50 rounded-lg p-3 text-xs font-mono text-emerald-100/80 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 h-20 resize-none custom-scrollbar backdrop-blur-sm transition-all"
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
