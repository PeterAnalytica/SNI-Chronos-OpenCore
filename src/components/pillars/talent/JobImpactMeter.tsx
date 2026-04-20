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
import { ImpactReport } from '../../../types';
import { generateSovereignImpactReport } from '../../../services/impactService';

const JobImpactMeter: React.FC = () => {
  const [report, setReport] = useState<ImpactReport | null>(null);

  useEffect(() => {
    const fetchReport = async () => {
      const data = await generateSovereignImpactReport('2026-03');
      setReport(data);
    };
    fetchReport();
  }, []);

  if (!report) return <div>Loading Impact Meter...</div>;

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-black/5">
      <h2 className="text-xl font-semibold mb-4">Sovereign Impact Report</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-500">Total Actions</p>
          <p className="text-2xl font-bold">{report.totalActions}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Total Impact</p>
          <p className="text-2xl font-bold">{report.totalImpact}</p>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-500">Progress to 6M Jobs Goal</p>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
          <div 
            className="bg-emerald-600 h-2.5 rounded-full" 
            style={{ width: `${Math.min(report.progressToGoal, 100)}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-400 mt-1">{report.progressToGoal.toFixed(2)}%</p>
      </div>
    </div>
  );
};

export default JobImpactMeter;
