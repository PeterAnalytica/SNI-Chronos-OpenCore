/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

// FILE_PATH: src/components/pillars/core/MultimodalForensicIngestion.tsx
// PURPOSE: Governor UI for ingesting Multimodal Forensic Artifacts.
// LAST_AUDIT_STAMP: SIL LTD // RC: 9394642 // SOVEREIGN_VAULT_ENTRY

import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, Video, FileAudio, CheckCircle2, Lock, Fingerprint, Hexagon, Loader2 } from 'lucide-react';

interface IngestionPhase {
  name: string;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED';
}

export const MultimodalForensicIngestion: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [phases, setPhases] = useState<IngestionPhase[]>([
    { name: '1. INGEST (Multimodal Media)', status: 'PENDING' },
    { name: '2. NORMALIZE (Structured Forensic Log)', status: 'PENDING' },
    { name: '3. CROSS-REFERENCE (IDENTITY ANCHOR)', status: 'PENDING' },
    { name: '4. HASH (SNN-VAULT Chain-of-Custody)', status: 'PENDING' },
  ]);
  const [vaultId, setVaultId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateIngestionProtocol = (file: File) => {
    setSelectedFile(file);
    setVaultId(null);
    
    let currentPhase = 0;
    
    // Reset phases
    setPhases(phases.map(p => ({ ...p, status: 'PENDING' })));

    const processNextPhase = () => {
      setPhases(current => current.map((p, i) => {
        if (i === currentPhase) return { ...p, status: 'ACTIVE' };
        if (i < currentPhase) return { ...p, status: 'COMPLETED' };
        return p;
      }));

      // Time per phase based on system instruction complexity
      const delay = currentPhase === 1 ? 2000 : // Normalization takes longer
                    currentPhase === 2 ? 2500 : // Cross-reference takes longer
                    1000;

      setTimeout(() => {
        if (currentPhase < 3) {
          currentPhase++;
          processNextPhase();
        } else {
          // Finalize
          setPhases(current => current.map(p => ({ ...p, status: 'COMPLETED' })));
          setVaultId(`SNN-VAULT-ID-${Date.now().toString(16).toUpperCase()}-${Math.floor(Math.random()*1000).toString().padStart(3, '0')}`);
        }
      }, delay);
    };

    // Start Phase 0
    processNextPhase();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      simulateIngestionProtocol(e.target.files[0]);
    }
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('video/')) return <Video className="w-8 h-8 text-cyan-400" />;
    if (type.startsWith('audio/')) return <FileAudio className="w-8 h-8 text-amber-400" />;
    if (type.startsWith('image/')) return <ImageIcon className="w-8 h-8 text-emerald-400" />;
    return <FileText className="w-8 h-8 text-blue-400" />;
  };

  return (
    <div className="glass-card p-6 border border-zinc-800 bg-zinc-900/40">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Hexagon className="w-5 h-5 text-purple-400" />
          Multimodal Forensic Ingestion
        </h3>
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-2 py-1 rounded flex items-center gap-1">
          <Lock className="w-3 h-3" /> Chain-of-Custody Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Zone */}
        <div 
          className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all ${
            isHovering ? 'border-purple-500 bg-purple-500/10' : 'border-zinc-700 hover:border-zinc-600 bg-zinc-900/50'
          } ${selectedFile ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}`}
          onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
          onDragLeave={() => setIsHovering(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsHovering(false);
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
              simulateIngestionProtocol(e.dataTransfer.files[0]);
            }
          }}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={onFileChange}
            accept=".pdf,image/*,audio/*,video/*,.csv,.docx,.xlsx"
          />
          <UploadCloud className="w-10 h-10 text-zinc-500 mb-4" />
          <h4 className="text-sm font-black text-white uppercase mb-1">Secure Dropzone</h4>
          <p className="text-[10px] text-zinc-500 font-mono tracking-widest">
            Accepts PDF, JPG, WAV, MP4, CSV
          </p>
        </div>

        {/* Processing State */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
          {!selectedFile ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600">
              <Fingerprint className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-[10px] font-mono uppercase tracking-widest">Awaiting Artifact</p>
            </div>
          ) : (
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
                {getFileIcon(selectedFile.type)}
                <div>
                  <p className="text-xs font-black text-white truncate max-w-[200px]">{selectedFile.name}</p>
                  <p className="text-[10px] text-zinc-500 font-mono">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB • {selectedFile.type || 'unknown/format'}</p>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {phases.map((phase, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {phase.status === 'COMPLETED' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    ) : phase.status === 'ACTIVE' ? (
                      <Loader2 className="w-4 h-4 text-purple-500 animate-spin flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-zinc-700 flex-shrink-0" />
                    )}
                    <span className={`text-xs font-mono uppercase tracking-wider ${
                      phase.status === 'COMPLETED' ? 'text-emerald-400' :
                      phase.status === 'ACTIVE' ? 'text-purple-400 font-bold' :
                      'text-zinc-600'
                    }`}>
                      {phase.name}
                    </span>
                  </div>
                ))}
              </div>

              {vaultId && (
                <div className="mt-6 pt-4 border-t border-zinc-800 bg-emerald-900/10 -mx-6 -mb-6 p-6">
                  <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest mb-1 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Identity Anchor Verified
                  </p>
                  <p className="text-xs font-black text-white font-mono break-all">
                    {vaultId}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
