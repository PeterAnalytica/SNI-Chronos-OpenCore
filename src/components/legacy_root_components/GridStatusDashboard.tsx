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
import { Activity, Server, Wifi, RefreshCw } from 'lucide-react';
import { checkPulse, GridStatus } from '../../services/asvPulse';

const GridStatusDashboard = () => {
  const [status, setStatus] = useState<GridStatus | null>(null);
  const [loading, setLoading] = useState(true);

  const runDiagnostics = async () => {
    setLoading(true);
    try {
      const result = await checkPulse();
      setStatus(result);
    } catch (e) {
      console.error("Grid Connection Failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runDiagnostics();
    const interval = setInterval(runDiagnostics, 30000); // 30s Pulse
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 bg-slate-900/90 backdrop-blur-xl border border-[#d4af37]/50 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.5)] max-w-sm relative overflow-hidden group">
      {/* Scanning Line Effect */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-20 animate-[scan_4s_ease-in-out_infinite]"></div>
      
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase flex items-center gap-2">
            <Server className="w-3 h-3 text-[#d4af37]" />
            Infrastructure: <span className="text-white">ACA Sovereign</span>
        </h3>
        <button onClick={runDiagnostics} className={`text-zinc-500 hover:text-white transition-colors ${loading ? 'animate-spin' : ''}`}>
            <RefreshCw className="w-3 h-3" />
        </button>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
             <div className={`w-3 h-3 rounded-full ${status?.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'} animate-ping absolute opacity-75`}></div>
             <div className={`w-3 h-3 rounded-full ${status?.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'} relative`}></div>
          </div>
          <span className={`text-sm font-mono font-bold tracking-tight ${status?.status === 'ACTIVE' ? 'text-emerald-400' : 'text-red-400'}`}>
            {loading ? 'HANDSHAKING...' : status?.status === 'ACTIVE' ? 'SOVEREIGN GRID ACTIVE' : 'CONNECTION FRICTION'}
          </span>
        </div>
        <div className="text-right">
          <p className="text-[9px] text-gray-500 uppercase">Latency</p>
          <p className="text-xs font-mono text-emerald-400">{status?.latency || 0}ms</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-gray-800 pt-3">
        <div>
          <p className="text-[9px] text-gray-500 uppercase mb-1">Primary Node</p>
          <p className="text-[10px] text-white font-mono flex items-center gap-1">
             <Wifi className="w-3 h-3 text-zinc-500" /> {status?.node || 'CONNECTING...'}
          </p>
        </div>
        <div>
          <p className="text-[9px] text-gray-500 uppercase mb-1">Protocol</p>
          <p className="text-[10px] text-white font-mono flex items-center gap-1">
             <Activity className="w-3 h-3 text-zinc-500" /> {status?.protocol || 'V3.0'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default GridStatusDashboard;
