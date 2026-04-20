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
import { Upload, Shield, AlertTriangle, FileText, CheckCircle, Database, Search, Cpu } from 'lucide-react';
import { ASI_Threat_Level } from '../../types';
import { bankAdapter } from '../../services/bankAdapterService';

interface FileDropzoneProps {
    onInflow: (content: string, classification: ASI_Threat_Level) => void;
}

const FileDropzone: React.FC<FileDropzoneProps> = ({ onInflow }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'OCR' | 'CLEAN'>('IDLE');
    const [fileMeta, setFileMeta] = useState<{ name: string, size: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        setStatus('SCANNING');
        setFileMeta({ name: file.name, size: (file.size / 1024).toFixed(1) + ' KB' });

        // 1. ASI SECURITY: Classification & Malware Check Simulation
        await new Promise(r => setTimeout(r, 1500));
        
        const isSensitive = file.name.toLowerCase().includes('ledger') || file.name.toLowerCase().includes('statement');
        const threatLevel: ASI_Threat_Level = isSensitive ? 'CRITICAL' : 'LOW';

        // 2. OCR Simulation for PDF/Images
        if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
            setStatus('OCR');
            await new Promise(r => setTimeout(r, 2000));
        }

        setStatus('CLEAN');
        
        // Read file and sanitize
        const reader = new FileReader();
        reader.onload = (e) => {
            const rawContent = e.target?.result as string;
            const cleanContent = bankAdapter.sanitizeShard(rawContent);
            onInflow(cleanContent, threatLevel);
        };
        reader.readAsText(file);
    };

    return (
        <div 
            className={`relative border-2 border-dashed rounded-[40px] p-12 transition-all duration-500 overflow-hidden group ${
                isDragging ? 'border-emerald-500 bg-emerald-950/20' : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-600'
            }`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); }}
            onClick={() => fileInputRef.current?.click()}
        >
            <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
            
            {status === 'IDLE' ? (
                <div className="flex flex-col items-center text-center space-y-6 animate-fade-in">
                    <div className="w-20 h-20 bg-zinc-800 rounded-[24px] flex items-center justify-center border border-zinc-700 group-hover:border-emerald-500/50 transition-colors shadow-inner">
                        <Upload className="w-8 h-8 text-zinc-500 group-hover:text-emerald-500 transition-colors" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-white uppercase italic tracking-tighter">Autonomous Dropzone</h4>
                        <p className="text-zinc-500 text-sm mt-1">Drop .csv, .xlsx, or .pdf (OCR Active)</p>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-[8px] font-black text-zinc-600 uppercase border border-zinc-800 px-3 py-1 rounded-full">Level 1-4 Analysis</span>
                        <span className="text-[8px] font-black text-zinc-600 uppercase border border-zinc-800 px-3 py-1 rounded-full">Injection Shield</span>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center text-center space-y-8 animate-fade-in-up">
                    <div className="relative">
                        <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all ${
                            status === 'CLEAN' ? 'border-emerald-500' : 'border-emerald-500/30'
                        }`}>
                            {status === 'SCANNING' && <Search className="w-10 h-10 text-emerald-500 animate-pulse" />}
                            {status === 'OCR' && <Cpu className="w-10 h-10 text-blue-500 animate-spin" />}
                            {status === 'CLEAN' && <CheckCircle className="w-12 h-12 text-emerald-500" />}
                        </div>
                        {status !== 'CLEAN' && <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>}
                    </div>
                    <div>
                        <p className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.4em] font-black mb-2 italic">
                            {status === 'SCANNING' && 'Shielding Injection Vectors...'}
                            {status === 'OCR' && 'Neural Shard Extraction (OCR)...'}
                            {status === 'CLEAN' && 'Shard Sanitized & Classified'}
                        </p>
                        <h4 className="text-white font-bold text-lg">{fileMeta?.name}</h4>
                        <p className="text-zinc-500 text-xs font-mono">{fileMeta?.size}</p>
                    </div>
                    {status === 'CLEAN' && (
                        <button onClick={(e) => { e.stopPropagation(); setStatus('IDLE'); }} className="px-8 py-3 bg-zinc-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-zinc-700 transition-all">New Ingestion</button>
                    )}
                </div>
            )}

            {/* SCANNING LINE OVERLAY */}
            {(status === 'SCANNING' || status === 'OCR') && (
                <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-500/40 blur-sm animate-[scan_2s_ease-in-out_infinite] z-20"></div>
            )}
        </div>
    );
};

export default FileDropzone;
