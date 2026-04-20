/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
    UploadCloud, FileText, Image as ImageIcon, Mic, 
    FileSpreadsheet, CheckCircle2, Loader2, BrainCircuit,
    Database, AlertCircle, RefreshCw
} from 'lucide-react';
import ForensicScanner from './ForensicScanner';

interface OmniIngestWidgetProps {
    targetModule: string;
    onIngestComplete?: (data: any) => void;
}

const OmniIngestWidget: React.FC<OmniIngestWidgetProps> = ({ targetModule, onIngestComplete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [ingestState, setIngestState] = useState<'IDLE' | 'UPLOADING' | 'ANALYZING' | 'SUCCESS' | 'ERROR'>('IDLE');
    const [progress, setProgress] = useState(0);
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const processFiles = (files: FileList | null) => {
        if (!files || files.length === 0) return;
        
        setIngestState('UPLOADING');
        setProgress(0);

        // Simulate upload
        const uploadInterval = setInterval(() => {
            setProgress(p => {
                if (p >= 100) {
                    clearInterval(uploadInterval);
                    setIngestState('ANALYZING');
                    setShowScanner(true);
                    setScannerFinished(false);
                    return 100;
                }
                return p + 20;
            });
        }, 300);
    };

    useEffect(() => {
        if (scannerFinished && ingestState === 'ANALYZING') {
            setShowScanner(false);
            setIngestState('SUCCESS');
            if (onIngestComplete) {
                onIngestComplete({ status: 'success', module: targetModule, timestamp: new Date().toISOString() });
            }
            // Reset after 3 seconds
            setTimeout(() => {
                setIngestState('IDLE');
                setProgress(0);
                setScannerFinished(false);
            }, 3000);
        }
    }, [scannerFinished, ingestState, onIngestComplete, targetModule]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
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
                        Omni-Modal Data Ingestion
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-widest">
                        Target: {targetModule} // Supported: CSV, XLS, PDF, JPG, MP3, TXT
                    </p>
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
                        accept=".csv,.xlsx,.xls,.pdf,.jpg,.jpeg,.png,.mp3,.wav,.txt"
                    />
                    <div className="flex justify-center gap-4 mb-4 text-zinc-600">
                        <FileSpreadsheet className="w-6 h-6" />
                        <FileText className="w-6 h-6" />
                        <ImageIcon className="w-6 h-6" />
                        <Mic className="w-6 h-6" />
                    </div>
                    <p className="text-zinc-400 font-bold text-sm mb-2">Drag & Drop files here or click to browse</p>
                    <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
                        Chronos AI will automatically structure, process, and map data to {targetModule}.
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
                    {showScanner && (
                        <div className="fixed inset-0 z-[200] bg-black overflow-y-auto flex flex-col">
                            <ForensicScanner 
                                orgName={targetModule} 
                                onComplete={handleScannerComplete} 
                            />
                            {scannerFinished && (
                                <div className="absolute inset-0 z-[210] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center">
                                    <RefreshCw className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
                                    <p className="text-emerald-500 font-mono uppercase tracking-widest animate-pulse">
                                        Finalizing Sovereign Strike... Synthesizing AI Output...
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                    {!showScanner && (
                        <>
                            <BrainCircuit className="w-8 h-8 text-cyan-500 mx-auto mb-4 animate-pulse" />
                            <p className="text-white font-bold text-sm uppercase tracking-widest mb-2">Chronos AI Structuring</p>
                            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest animate-pulse">
                                Extracting entities, mapping schema, verifying integrity...
                            </p>
                        </>
                    )}
                </div>
            )}

            {ingestState === 'SUCCESS' && (
                <div className="py-8 text-center relative z-10">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                    <p className="text-emerald-400 font-black text-lg uppercase tracking-widest mb-2">Ingestion Complete</p>
                    <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                        Data successfully mapped to {targetModule} Ledger.
                    </p>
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

export default OmniIngestWidget;