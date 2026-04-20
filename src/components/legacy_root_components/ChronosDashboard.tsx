/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useEffect, useState } from 'react';
import { checkVercelBuildStatus, performHealthCheck, getPendingLeads, approveLead } from '../../lib/asi/chronos';

export const ChronosDashboard = () => {
  const [status, setStatus] = useState<string>('Initializing...');
  const [health, setHealth] = useState<string>('Checking...');
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const runChecks = async () => {
      const build = await checkVercelBuildStatus();
      setStatus(build.success ? 'Vercel Build: SUCCESS' : 'Vercel Build: FAILED');

      const healthCheck = await performHealthCheck(window.location.origin);
      setHealth(healthCheck.success ? 'DNS/Server: HEALTHY' : 'DNS/Server: FAILED');
      
      const pendingLeads = await getPendingLeads();
      setLeads(pendingLeads);
      setLoading(false);
    };

    runChecks();
    const interval = setInterval(runChecks, 3600000); // Hourly
    return () => clearInterval(interval);
  }, []);

  const handleApprove = async (lead: any) => {
    const result = await approveLead(lead);
    if (result.success) {
      setLeads(leads.filter(l => l.id !== lead.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-black border border-green-900 p-6 rounded-none font-mono text-green-500">
        <h2 className="text-xl mb-4 uppercase tracking-tighter">[ CHRONOS: DEPLOYMENT OPS ]</h2>
        <div className="space-y-2">
          <p className="text-sm">{status}</p>
          <p className="text-sm">{health}</p>
        </div>
      </div>

      <div className="bg-black border border-green-900 p-6 rounded-none font-mono text-green-500">
        <h2 className="text-xl mb-4 uppercase tracking-tighter">[ COMMANDER REVIEW: PENDING LEADS ]</h2>
        
        {loading ? (
          <p className="text-sm animate-pulse">Scanning for new pilot applications...</p>
        ) : leads.length === 0 ? (
          <p className="text-sm text-green-700">No pending leads at this time.</p>
        ) : (
          <div className="space-y-4">
            {leads.map((lead) => (
              <div key={lead.id} className="border border-green-900/50 p-4 bg-green-900/10">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-green-400">{lead.name}</h3>
                    <p className="text-xs text-green-600">{lead.email}</p>
                  </div>
                  <span className="text-xs bg-green-900 text-black px-2 py-1 font-bold">
                    {lead.status}
                  </span>
                </div>
                
                <div className="mb-4">
                  <p className="text-xs text-green-700 mb-1">INTENT:</p>
                  <p className="text-sm border-l-2 border-green-900 pl-2">{lead.intent}</p>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-green-700 mb-1">DRAFTED WELCOME EMAIL:</p>
                  <p className="text-xs italic text-green-400 bg-black p-2 border border-green-900/30">
                    {lead.draftedWelcomeEmail}
                  </p>
                </div>

                <button 
                  onClick={() => handleApprove(lead)}
                  className="w-full bg-green-900 text-black font-bold py-2 hover:bg-green-400 transition-colors text-sm uppercase"
                >
                  Approve & Dispatch Welcome Email
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
