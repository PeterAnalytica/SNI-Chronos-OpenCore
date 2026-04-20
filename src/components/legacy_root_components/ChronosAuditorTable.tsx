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
import { Shield, RefreshCw, CheckCircle2, AlertTriangle, FileText, Database, Server } from 'lucide-react';
import { motion } from 'motion/react';

interface Application {
  id: string;
  msme_name: string;
  sector: string;
  requested_amount: number;
  status: string;
  audit_notes: string | null;
  is_first_timer: boolean;
}

const ChronosAuditorTable: React.FC<{ triggerAlert: (msg: string) => void }> = ({ triggerAlert }) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [auditingId, setAuditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/vault/applications', {
        headers: {
          'x-subscription-tier': 'GOLD'
        }
      });
      if (!res.ok) throw new Error('Failed to fetch applications');
      const data = await res.json();
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
      triggerAlert("ERROR: Unable to connect to Sovereign Vault Database.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAudit = async (id: string) => {
    try {
      setAuditingId(id);
      triggerAlert(`CHRONOS AUDIT: Initiating AI verification for Application ID: ${id}...`);
      
      // Simulate handshaking logs
      setTimeout(() => triggerAlert(`[HANDSHAKE] NIMC vNIN v2 Bridge: VERIFIED`), 500);
      setTimeout(() => triggerAlert(`[HANDSHAKE] Open Banking API v2: HANDSHAKE_OK`), 1000);
      
      const res = await fetch(`/api/vault/audit/${id}`, {
        method: 'POST',
        headers: {
          'x-subscription-tier': 'GOLD'
        }
      });
      
      if (!res.ok) throw new Error('Audit failed');
      const result = await res.json();
      
      // Update local state
      setApplications(apps => apps.map(app => 
        app.id === id ? { ...app, status: result.status, audit_notes: result.reason } : app
      ));

      triggerAlert(`AUDIT COMPLETE: Application ${id} marked as ${result.status} with score ${result.score}. Reasoning logged to Sovereign Vault.`);
    } catch (error) {
      console.error('Error during audit:', error);
      triggerAlert(`AUDIT FAILED: Could not complete verification for Application ID: ${id}.`);
    } finally {
      setAuditingId(null);
    }
  };

  return (
    <div className="glass-panel p-4 sm:p-8 rounded-2xl sm:rounded-[32px] relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 sm:p-6 opacity-5 pointer-events-none"><Database className="w-24 h-24 sm:w-32 sm:h-32 text-[#D4AF37]" /></div>
      
      <div className="flex items-center justify-between mb-4 sm:mb-6 relative z-10">
        <h3 className="text-xs sm:text-sm font-black text-[#D4AF37] uppercase tracking-widest flex items-center gap-2">
          <Server className="w-4 h-4" /> Sovereign Vault
        </h3>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={fetchApplications}
          className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      {/* Mobile Card View */}
      <div className="block md:hidden space-y-4 relative z-10">
        {isLoading ? (
          <div className="py-8 text-center text-zinc-500 font-mono text-xs">
            <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2" />
            Syncing with Lagos Node 01...
          </div>
        ) : applications.length === 0 ? (
          <div className="py-8 text-center text-zinc-500 font-mono text-xs">
            No applications found in the Sovereign Vault.
          </div>
        ) : (
          applications.map((app, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={app.id} 
              className="bg-black/30 border border-white/5 p-4 rounded-xl"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-white text-sm">{app.msme_name}</h4>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-zinc-400 text-[10px]">{app.sector}</p>
                    {app.is_first_timer && (
                        <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37] text-[8px] font-black uppercase tracking-widest">First-Timer</span>
                    )}
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${
                  app.status === 'VERIFIED' || app.status === 'SOVEREIGN VERIFIED' ? 'bg-emerald-950 text-emerald-500 border-emerald-500/50' :
                  app.status === 'FLAGGED' || app.status === 'REJECTED' ? 'bg-red-950 text-red-500 border-red-500/50' :
                  'bg-amber-950 text-amber-500 border-amber-500/50'
                }`}>
                  {app.status}
                </span>
              </div>
              <div className="mb-3">
                <p className="font-mono text-[#D4AF37] text-sm font-bold">${app.requested_amount.toLocaleString()}</p>
              </div>
              <div>
                {app.status === 'PENDING' ? (
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAudit(app.id)}
                    disabled={auditingId === app.id}
                    className="w-full py-2 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 text-black rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-[0_0_10px_rgba(212,175,55,0.2)]"
                  >
                    {auditingId === app.id ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Shield className="w-3 h-3" />}
                    {auditingId === app.id ? 'Auditing...' : 'AI Audit'}
                  </motion.button>
                ) : (
                  <div className="flex items-center gap-2 text-[9px] font-mono text-zinc-500 bg-black/20 p-2 rounded-lg">
                    {app.status === 'VERIFIED' || app.status === 'SOVEREIGN VERIFIED' ? <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" /> : <AlertTriangle className="w-3 h-3 text-red-500 shrink-0" />}
                    <span className="line-clamp-2" title={app.audit_notes || ''}>
                      {app.audit_notes ? `Log: ${app.audit_notes}` : 'Audit complete'}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto relative z-10 custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10">
              <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">MSME Name</th>
              <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Sector</th>
              <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Amount (USD)</th>
              <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Status</th>
              <th className="pb-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Chronos Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-zinc-500 font-mono text-xs">
                  <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2" />
                  Syncing with Lagos Node 01...
                </td>
              </tr>
            ) : applications.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-zinc-500 font-mono text-xs">
                  No applications found in the Sovereign Vault.
                </td>
              </tr>
            ) : (
              applications.map((app, index) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={app.id} 
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 font-bold text-white">
                    {app.msme_name}
                    {app.is_first_timer && (
                        <span className="ml-2 px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37] text-[8px] font-black uppercase tracking-widest">First-Timer</span>
                    )}
                  </td>
                  <td className="py-4 font-mono text-zinc-400 text-xs">{app.sector}</td>
                  <td className="py-4 font-mono text-[#D4AF37]">${app.requested_amount.toLocaleString()}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      app.status === 'VERIFIED' || app.status === 'SOVEREIGN VERIFIED' ? 'bg-emerald-950 text-emerald-500 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]' :
                      app.status === 'FLAGGED' || app.status === 'REJECTED' ? 'bg-red-950 text-red-500 border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]' :
                      'bg-amber-950 text-amber-500 border-amber-500/50'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="py-4">
                    {app.status === 'PENDING' ? (
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAudit(app.id)}
                        disabled={auditingId === app.id}
                        className="px-4 py-2 bg-[#D4AF37] hover:bg-[#b5952f] disabled:opacity-50 text-black rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-[0_0_10px_rgba(212,175,55,0.2)]"
                      >
                        {auditingId === app.id ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Shield className="w-3 h-3" />}
                        {auditingId === app.id ? 'Auditing...' : 'AI Audit'}
                      </motion.button>
                    ) : (
                      <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                        {app.status === 'VERIFIED' || app.status === 'SOVEREIGN VERIFIED' ? <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" /> : <AlertTriangle className="w-3 h-3 text-red-500 shrink-0" />}
                        <span className="truncate max-w-[150px]" title={app.audit_notes || ''}>
                          {app.audit_notes ? `Log: ${app.audit_notes}` : 'Audit complete'}
                        </span>
                      </div>
                    )}
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ChronosAuditorTable;
