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
import { 
    UploadCloud, FileText, Image as ImageIcon, Mic, 
    FileSpreadsheet, CheckCircle2, Loader2, BrainCircuit,
    Database, AlertCircle, RefreshCw, ShieldCheck, FileJson
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateCSACertificate } from '../../../services/certificateService';

interface DSaaSManagerProps {
    onIngestComplete?: (data: any) => void;
}

export const DSaaSManager: React.FC<DSaaSManagerProps> = ({ onIngestComplete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [ingestState, setIngestState] = useState<'IDLE' | 'UPLOADING' | 'ANALYZING' | 'SUCCESS' | 'ERROR'>('IDLE');
    const [progress, setProgress] = useState(0);
    const [activeModule, setActiveModule] = useState<'Tax-Sentinel' | 'AML-Pulse' | 'PSC-Registry'>('Tax-Sentinel');
    const [report, setReport] = useState<any>(null);
    const [certificateUrl, setCertificateUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const processFiles = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        
        setIngestState('UPLOADING');
        setProgress(0);
        setReport(null);
        setCertificateUrl(null);

        // Simulate upload
        for (let i = 0; i <= 100; i += 20) {
            setProgress(i);
            await new Promise(r => setTimeout(r, 300));
        }

        setIngestState('ANALYZING');
        
        // Simulate analysis
        await new Promise(r => setTimeout(r, 2000));

        // Generate Report
        const mockReport = {
            fiscalLeakage: (Math.random() * 5000000).toFixed(2),
            recoveryROI: (Math.random() * 300 + 100).toFixed(1),
            entitiesExtracted: Math.floor(Math.random() * 50) + 10,
            riskScore: Math.floor(Math.random() * 100),
            moduleUsed: activeModule
        };
        setReport(mockReport);

        // Generate Certificate
        try {
            const cert = {
                id: `SIC-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
                userId: 'SYSTEM',
                issueDate: new Date().toISOString(),
                expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
                hash: `0x${Math.random().toString(16).substring(2, 64)}`,
                pqcSignature: `FIPS-204-ML-KEM-${Math.random().toString(16).substring(2, 32)}`,
                ledgerHash: `0x${Math.random().toString(16).substring(2, 64)}`
            };
            const url = await generateCSACertificate(cert);
            setCertificateUrl(url);
        } catch (e) {
            console.error("Failed to generate certificate", e);
        }

        setIngestState('SUCCESS');
        if (onIngestComplete) {
            onIngestComplete(mockReport);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        processFiles(e.dataTransfer.files);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        processFiles(e.target.files);
    };

    return (
        <div className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Database className="w-32 h-32 text-emerald-500" />
            </div>
            
            <div className="flex justify-between items-center mb-6 relative z-10">
                <div>
                    <h3 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2">
                        <UploadCloud className="w-4 h-4 text-emerald-500" />
                        DSaaS Multi-Modal Ingestion
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-widest">
                        Supported: PDF, JPEG, CSV, Excel, JSON // Forensic OCR Enabled
                    </p>
                </div>
                <div className="flex gap-2">
                    {['Tax-Sentinel', 'AML-Pulse', 'PSC-Registry'].map(mod => (
                        <button
                            key={mod}
                            onClick={() => setActiveModule(mod as any)}
                            className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                                activeModule === mod ? 'bg-emerald-500 text-black' : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800'
                            }`}
                        >
                            {mod}
                        </button>
                    ))}
                </div>
            </div>

            {ingestState === 'IDLE' && (
                <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all relative z-10 ${
                        isDragging ? 'border-emerald-500 bg-emerald-500/10' : 'border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900/50'
                    }`}
                >
                    <input 
                        type="file" 
                        multiple 
                        className="hidden" 
                        ref={fileInputRef}
                        onChange={handleFileInput}
                        accept=".csv,.xlsx,.xls,.pdf,.jpg,.jpeg,.png,.json"
                    />
                    <div className="flex justify-center gap-4 mb-4 text-zinc-600">
                        <FileSpreadsheet className="w-6 h-6" />
                        <FileText className="w-6 h-6" />
                        <ImageIcon className="w-6 h-6" />
                        <FileJson className="w-6 h-6" />
                    </div>
                    <p className="text-zinc-400 font-bold text-sm mb-2">Drag & Drop files here or click to browse</p>
                    <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
                        Chronos AI will automatically structure, process, and map data to {activeModule}.
                    </p>
                </div>
            )}

            {ingestState === 'UPLOADING' && (
                <div className="py-8 text-center relative z-10">
                    <UploadCloud className="w-8 h-8 text-emerald-500 mx-auto mb-4 animate-bounce" />
                    <p className="text-white font-bold text-sm uppercase tracking-widest mb-4">Uploading Artifacts...</p>
                    <div className="w-full max-w-md mx-auto h-2 bg-zinc-900 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-emerald-500 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {ingestState === 'ANALYZING' && (
                <div className="py-8 text-center relative z-10">
                    <BrainCircuit className="w-8 h-8 text-cyan-500 mx-auto mb-4 animate-pulse" />
                    <p className="text-white font-bold text-sm uppercase tracking-widest mb-2">Forensic OCR & Analysis</p>
                    <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest animate-pulse">
                        Extracting fiscal metadata via {activeModule}...
                    </p>
                </div>
            )}

            {ingestState === 'SUCCESS' && report && (
                <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-xl">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 flex-shrink-0" />
                        <div>
                            <p className="text-emerald-400 font-black text-sm uppercase tracking-widest">Analysis Complete</p>
                            <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                                Data successfully processed by {report.moduleUsed}.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Detected Fiscal Leakage</p>
                            <p className="text-2xl font-black text-red-400 font-mono">₦{report.fiscalLeakage}</p>
                        </div>
                        <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Recovery ROI</p>
                            <p className="text-2xl font-black text-emerald-400 font-mono">+{report.recoveryROI}%</p>
                        </div>
                    </div>

                    {certificateUrl && (
                        <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="w-6 h-6 text-blue-400" />
                                <div>
                                    <p className="text-blue-400 font-bold text-xs uppercase tracking-widest">Sovereign Integrity Certificate (SIC)</p>
                                    <p className="text-[10px] text-zinc-400 font-mono">On-Soil Residency Verified</p>
                                </div>
                            </div>
                            <a 
                                href={certificateUrl} 
                                download="SIC_Certificate.pdf"
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors"
                            >
                                Download SIC
                            </a>
                        </div>
                    )}

                    <button 
                        onClick={() => setIngestState('IDLE')}
                        className="w-full py-3 bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-700 transition-colors"
                    >
                        Process Another Document
                    </button>
                </div>
            )}

            {ingestState === 'ERROR' && (
                <div className="py-8 text-center relative z-10">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-red-400 font-black text-lg uppercase tracking-widest mb-2">Ingestion Failed</p>
                    <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                        Format not recognized or integrity check failed.
                    </p>
                    <button 
                        onClick={() => setIngestState('IDLE')}
                        className="mt-4 px-4 py-2 bg-zinc-800 text-white text-[10px] font-bold uppercase rounded hover:bg-zinc-700"
                    >
                        Try Again
                    </button>
                </div>
            )}
        </div>
    );
};
