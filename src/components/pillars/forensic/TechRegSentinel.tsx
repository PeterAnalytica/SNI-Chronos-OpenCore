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
import { motion } from 'framer-motion';
import { Jurisdiction } from '../../../types';
import { EInvoiceReconciliation } from './EInvoiceReconciliation';

interface Mandate {
  jurisdiction: Jurisdiction;
  title: string;
  description: string;
  status: 'ACTIVE' | 'PENDING' | 'DRAFT';
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
}

const GLOBAL_MANDATES: Mandate[] = [
  { jurisdiction: 'NIGERIA', title: 'BOI/ADB MSME De-risking', description: 'Automated forensic oversight for MSME loans. Reducing NPLs via real-time cashflow transparency.', status: 'ACTIVE', impact: 'HIGH' },
  { jurisdiction: 'NIGERIA', title: 'DAWN/SWDC Fiscal Autonomy', description: 'Bank-charge clawbacks and revenue optimization. Securing regional budgets through forensic recovery.', status: 'ACTIVE', impact: 'HIGH' },
  { jurisdiction: 'NIGERIA', title: 'Multinational ETR 15% Precision', description: 'NTA 2025 compliance. Automated CFC profit-shifting audits to avoid international penalties.', status: 'ACTIVE', impact: 'HIGH' },
  { jurisdiction: 'NIGERIA', title: 'MSME Zero-Tax Logic (Finance Act 2026)', description: '0% CIT for firms <₦50M turnover. Automated 100% VAT Input Credit recovery.', status: 'ACTIVE', impact: 'HIGH' },
  { jurisdiction: 'NIGERIA', title: 'NDDC Forensic Audit & Recovery', description: 'Recovering legacy budget leakages. Automated project verification via satellite and on-soil data.', status: 'ACTIVE', impact: 'HIGH' },
  { jurisdiction: 'UNIVERSAL', title: 'Sovereign AI (IMF/BRICS)', description: 'No. 1 partner for African DPI. Wealth preservation and data sovereignty as a service.', status: 'ACTIVE', impact: 'HIGH' },
];

export const TechRegSentinel = () => {
  return (
    <div className="space-y-6">
      <EInvoiceReconciliation />
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">TechReg Sentinel (Autonomous Compliance)</h3>
            <div className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-800 rounded-lg">
              <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Sovereignty Status: 100% On-Soil</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-[10px] text-blue-400 font-mono">Last Sync: 2026-04-02 10:13 UTC</span>
            <div className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-800 rounded-lg">
              <span className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">Nigeria Fortress Hub // DSaaS Node</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {GLOBAL_MANDATES.map((mandate) => (
            <motion.div 
              key={mandate.jurisdiction}
              whileHover={{ x: 5 }}
              className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getFlag(mandate.jurisdiction)}</span>
                  <p className="font-bold text-white text-sm">{mandate.title}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getStatusColor(mandate.status)}`}>
                    {mandate.status}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getImpactColor(mandate.impact)}`}>
                    {mandate.impact} IMPACT
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{mandate.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const getFlag = (jurisdiction: Jurisdiction) => {
  switch (jurisdiction) {
    case 'UK': return '🇬🇧';
    case 'EU': return '🇪🇺';
    case 'CANADA': return '🇨🇦';
    case 'SINGAPORE': return '🇸🇬';
    case 'USA': return '🇺🇸';
    case 'INDIA': return '🇮🇳';
    case 'CHINA': return '🇨🇳';
    case 'NIGERIA': return '🇳🇬';
    case 'UAE': return '🇦🇪';
    default: return '🌐';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'ACTIVE': return 'bg-green-900/50 text-green-400';
    case 'PENDING': return 'bg-yellow-900/50 text-yellow-400';
    default: return 'bg-slate-800 text-slate-400';
  }
};

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'HIGH': return 'bg-red-900/50 text-red-400';
    case 'MEDIUM': return 'bg-blue-900/50 text-blue-400';
    default: return 'bg-slate-800 text-slate-400';
  }
};
