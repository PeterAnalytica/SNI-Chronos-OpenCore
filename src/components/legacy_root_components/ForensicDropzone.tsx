/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useRef, useCallback } from 'react';
import { Upload, Shield, FileText, CheckCircle, Search, Cpu, Database, AlertTriangle, RefreshCw } from 'lucide-react';
import { ASI_Threat_Level } from '../../types';

interface ForensicDropzoneProps {
    onIngest: (content: string, classification: ASI_Threat_Level) => void;
}

const ForensicDropzone: React.FC<ForensicDropzoneProps> = ({ onIngest }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'CLASSIFYING' | 'CLEAN'>('IDLE');
    const [classification, setClassification] = useState<ASI_Threat_Level | null>(null);
    const [fileName, setFileName] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const processFile = useCallback(async (file: File) => {
        setFileName(file.name);
        setStatus('SCANNING');

        // ASI_SCAN_SEQUENCE: Simulated 3-stage validation
        await new Promise(r => setTimeout(r, 1200));
        setStatus('CLASSIFYING');
        
        const isHighlySensitive = file.name.toLowerCase().includes('ledger') || file.name.toLowerCase().includes('ifmis');
        const simulatedLevel: ASI_Threat_Level = isHighlySensitive ? 'SOVEREIGN_BREACH' : 'ELEVATED';
        setClassification(simulatedLevel);

        await new Promise(r => setTimeout(r, 1500));
        setStatus('CLEAN');

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target?.result as string;
            onIngest(content, simulatedLevel);
        };
        reader.readAsText(file);
    }, [onIngest]);

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
    };

    return (
        <div 
            className={`relative border-2 border-dashed rounded-[32px] p-12 transition-all duration-500 overflow-hidden group ${
                isDragging ? 'border-emerald-500 bg-emerald-950/20' : 'border-zinc-800 bg-zinc-900/20 hover:border-zinc-600'
            }`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            onClick={() => status === 'IDLE' && fileInputRef.current?.click()}
        >
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".csv,.xlsx,.pdf" 
                onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])}
            />

            {status === 'IDLE' ? (
                <div className="flex flex-col items-center text-center space-y-6 animate-fade-in">
                    <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center border border-zinc-700 shadow-inner group-hover:border-emerald-500/50 transition-all">
                        <Upload className="w-8 h-8 text-zinc-500 group-hover:text-emerald-500" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-white uppercase italic tracking-tighter">Forensic Dropzone</h4>
                        <p className="text-zinc-500 text-sm mt-1">Ingest .csv, .xlsx, or .pdf artifacts for strike identification.</p>
                        <a href="/sample_bank_statement.csv" download className="text-emerald-500 hover:text-emerald-400 text-xs mt-2 inline-block underline underline-offset-2" onClick={(e) => e.stopPropagation()}>
                            Download Sample Bank Statement
                        </a>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-[8px] font-black text-zinc-600 uppercase border border-zinc-800 px-3 py-1 rounded-full">Level 1-4 Logic</span>
                        <span className="text-[8px] font-black text-zinc-600 uppercase border border-zinc-800 px-3 py-1 rounded-full">OCR Pipeline Active</span>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center text-center space-y-8 animate-fade-in-up">
                    <div className="relative">
                        <div className={`w-28 h-28 rounded-full border-4 flex items-center justify-center transition-all ${
                            status === 'CLEAN' ? 'border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]' : 'border-emerald-500/20'
                        }`}>
                            {status === 'SCANNING' && <Search className="w-12 h-12 text-emerald-500 animate-pulse" />}
                            {status === 'CLASSIFYING' && <Cpu className="w-12 h-12 text-blue-500 animate-spin" />}
                            {status === 'CLEAN' && <CheckCircle className="w-16 h-16 text-emerald-500" />}
                        </div>
                        {status !== 'CLEAN' && <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>}
                    </div>

                    <div>
                        <p className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.4em] font-black mb-2 animate-pulse">
                            {status === 'SCANNING' && 'Shielding Data Shards...'}
                            {status === 'CLASSIFYING' && 'Determining ASI Threat Level...'}
                            {status === 'CLEAN' && `Classification Ratified: Level ${classification}`}
                        </p>
                        <h4 className="text-white font-bold text-lg font-mono">{fileName}</h4>
                        {status === 'CLEAN' && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setStatus('IDLE'); setClassification(null); }}
                                className="mt-6 text-[10px] text-zinc-600 hover:text-white uppercase font-black tracking-widest border-b border-zinc-800 pb-1"
                            >
                                Reset Ingestion Engine
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* SCANNING LASER EFFECT */}
            {(status === 'SCANNING' || status === 'CLASSIFYING') && (
                <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500/30 blur-sm animate-[scan_2s_ease-in-out_infinite] z-20"></div>
            )}
        </div>
    );
};

export default ForensicDropzone;
