/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

/**
 * FILE_PATH: components/HorizonScanner.tsx
 * PURPOSE: Dynamic update module for scanning official gazettes and global AI governance news.
 * LAST_AUDIT_STAMP: RC: 9394642
 */

import React, { useState, useEffect } from 'react';
import { Globe, AlertTriangle, TrendingUp, ShieldCheck } from 'lucide-react';

interface ScanResult {
  event: string;
  logicChange: string;
  strategicMove: string;
  type: 'RISK' | 'OPPORTUNITY';
  timestamp: string;
}

const HorizonScanner: React.FC = () => {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const triggerScan = async () => {
    setIsScanning(true);
    try {
      const response = await fetch('/api/horizon/scan', { method: 'POST' });
      const data = await response.json();
      if (Array.isArray(data)) {
        setScans(prev => [...data, ...prev].slice(0, 5));
      }
    } catch (error) {
      console.error("Scan failed:", error);
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    // Initial scan
    triggerScan();
  }, []);

  return (
    <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl relative overflow-hidden group hover:border-cyan-500/50 transition-colors">
      <div className="absolute top-0 right-0 p-6 opacity-5"><Globe className="w-32 h-32 text-cyan-500" /></div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xs font-black text-cyan-500 uppercase tracking-[0.2em] flex items-center gap-2">
          <Globe className="w-4 h-4" /> Horizon Scanner (V2026.PROD)
        </h2>
        <button 
          onClick={triggerScan}
          disabled={isScanning}
          className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-[9px] font-black text-cyan-500 uppercase tracking-widest hover:bg-cyan-500/20 transition-all disabled:opacity-50"
        >
          {isScanning ? 'Scanning...' : 'Trigger Scan'}
        </button>
      </div>

      <div className="space-y-4">
        {scans.map((scan, index) => (
          <div key={index} className={`p-4 rounded-lg border ${scan.type === 'RISK' ? 'bg-red-500/5 border-red-500/20' : 'bg-emerald-500/5 border-emerald-500/20'} space-y-3`}>
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                {scan.type === 'RISK' ? <AlertTriangle className="w-3 h-3 text-red-500" /> : <TrendingUp className="w-3 h-3 text-emerald-500" />}
                <span className={`text-[10px] font-black uppercase tracking-widest ${scan.type === 'RISK' ? 'text-red-500' : 'text-emerald-500'}`}>
                  {scan.type === 'RISK' ? 'Sovereign Risk' : 'Sovereign Opportunity'}
                </span>
              </div>
              <span className="text-[8px] text-zinc-500 font-mono">{new Date(scan.timestamp).toLocaleTimeString()}</span>
            </div>
            
            <div className="space-y-2">
              <p className="text-[11px] font-bold text-white uppercase tracking-tight">Event: {scan.event}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[8px] text-zinc-500 uppercase tracking-widest mb-1">Logic Change</p>
                  <p className="text-[9px] text-zinc-400 leading-tight">{scan.logicChange}</p>
                </div>
                <div>
                  <p className="text-[8px] text-zinc-500 uppercase tracking-widest mb-1">Strategic Move</p>
                  <p className="text-[9px] text-zinc-400 leading-tight">{scan.strategicMove}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizonScanner;
