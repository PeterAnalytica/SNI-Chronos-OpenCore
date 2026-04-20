/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React from 'react';

export const SovereignMetrics = () => {
  return (
    <div className="bg-black border-2 border-green-900 p-8 rounded-none font-mono h-full overflow-y-auto">
      <h2 className="text-xl text-green-400 mb-6 uppercase tracking-tighter">
        [ INSTITUTIONAL DATA: SIL LTD PHASE 1 ]
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="border border-green-900 p-4">
          <p className="text-xs text-green-700">REGULATORY STATUS</p>
          <p className="text-lg text-white">TECHREG / DPI COMPLIANT</p>
          <p className="text-[10px] text-green-800">ISA 2025 SEC-SHIELD ACTIVE</p>
        </div>
        <div className="border border-green-900 p-4">
          <p className="text-xs text-green-700">PILOT CAPACITY</p>
          <p className="text-lg text-white">100% (50/50 NODES)</p>
          <p className="text-[10px] text-green-800">WAITLIST: 1,240+ INTENTS</p>
        </div>
        <div className="border border-green-900 p-4">
          <p className="text-xs text-green-700">IDENTITY INTEGRITY</p>
          <p className="text-lg text-white">vNIN MANDATED</p>
          <p className="text-[10px] text-green-800">ZERO DATA LEAK ARCHITECTURE</p>
        </div>
      </div>

      <div className="bg-green-900/10 p-4 border-l-4 border-green-500 mb-6">
        <p className="text-sm text-green-300">
          "SIL Ltd is not a Fintech; it is the Digital Public Infrastructure (DPI) 
          layer for forensic auditing in the BRICS+ emerging markets."
        </p>
      </div>

      <button className="w-full border border-green-400 py-3 text-green-400 hover:bg-green-400 hover:text-black transition-all">
        DOWNLOAD INSTITUTIONAL WHITEPAPER (PDF)
      </button>
    </div>
  );
};
