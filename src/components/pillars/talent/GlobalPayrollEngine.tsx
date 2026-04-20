/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PayrollRecord, Jurisdiction } from '../../../types';

export const GlobalPayrollEngine = () => {
  const [payrollRecords, setPayrollRecords] = useState<PayrollRecord[]>([
    { 
      id: 'PAY-001', 
      employeeId: 'EMP-001', 
      jurisdiction: 'UK', 
      currency: 'GBP', 
      baseSalary: 5500, 
      deductions: { tax: 1100, statutory: 450, other: 0 }, 
      netPay: 3950, 
      streamingEnabled: true, 
      lastDisbursement: '2026-03-30T10:00:00Z' 
    },
    { 
      id: 'PAY-002', 
      employeeId: 'EMP-002', 
      jurisdiction: 'SINGAPORE', 
      currency: 'SGD', 
      baseSalary: 8500, 
      deductions: { tax: 680, statutory: 1700, other: 0 }, 
      netPay: 6120, 
      streamingEnabled: false, 
      lastDisbursement: '2026-03-25T09:00:00Z' 
    },
    { 
      id: 'PAY-003', 
      employeeId: 'EMP-003', 
      jurisdiction: 'NIGERIA', 
      currency: 'NGN', 
      baseSalary: 1200000, 
      deductions: { tax: 240000, statutory: 120000, other: 0 }, 
      netPay: 840000, 
      streamingEnabled: true, 
      lastDisbursement: '2026-03-30T14:00:00Z' 
    },
  ]);

  const [selectedRecord, setSelectedRecord] = useState<PayrollRecord | null>(null);

  const getTaxAuthority = (jurisdiction: Jurisdiction) => {
    switch (jurisdiction) {
      case 'UK': return 'HMRC (PAYE)';
      case 'SINGAPORE': return 'IRAS (CPF/Tax)';
      case 'NIGERIA': return 'FIRS (PAYE/NHF)';
      case 'USA': return 'IRS (Federal/State)';
      case 'CANADA': return 'CRA (Income Tax)';
      case 'INDIA': return 'EPFO / Income Tax';
      default: return 'Local Tax Authority';
    }
  };

  return (
    <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
          GLOBAL PAYROLL ENGINE
        </h2>
        <div className="flex gap-2">
          <span className="bg-slate-800 text-slate-400 px-3 py-1 rounded-full text-[10px] font-bold border border-slate-700 uppercase">
            Multi-Currency Active
          </span>
          <span className="bg-green-900/30 text-green-400 px-3 py-1 rounded-full text-[10px] font-bold border border-green-500/30 uppercase">
            Streaming Pay: Sablier Protocol
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 💳 PAYROLL LIST */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-4 px-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
            <span>Employee</span>
            <span>Jurisdiction</span>
            <span>Net Pay</span>
            <span>Status</span>
          </div>
          {payrollRecords.map((record) => (
            <motion.div
              key={record.id}
              whileHover={{ x: 5 }}
              onClick={() => setSelectedRecord(record)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                selectedRecord?.id === record.id 
                  ? 'bg-green-900/20 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)]' 
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-4 w-1/4">
                <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-lg font-black text-green-500">
                  {record.employeeId.charAt(record.employeeId.length - 1)}
                </div>
                <p className="text-sm font-bold text-white">{record.employeeId}</p>
              </div>
              <div className="w-1/4">
                <p className="text-xs text-slate-400 font-mono">{record.jurisdiction}</p>
              </div>
              <div className="w-1/4">
                <p className="text-sm font-black text-white">{record.currency} {record.netPay.toLocaleString()}</p>
              </div>
              <div className="w-1/4">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  record.streamingEnabled ? 'bg-green-900 text-green-400' : 'bg-slate-800 text-slate-500'
                }`}>
                  {record.streamingEnabled ? 'Streaming' : 'Batch'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 🧾 PAYSLIP & DEDUCTION LOGIC */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {selectedRecord ? (
              <motion.div
                key={selectedRecord.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-slate-900 p-6 rounded-3xl border border-slate-800 h-full"
              >
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-widest">Sovereign Payslip</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Base Salary</span>
                      <span className="text-white font-mono">{selectedRecord.currency} {selectedRecord.baseSalary.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-red-400">Tax ({getTaxAuthority(selectedRecord.jurisdiction)})</span>
                      <span className="text-red-400 font-mono">-{selectedRecord.currency} {selectedRecord.deductions.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-red-400">Statutory Deductions</span>
                      <span className="text-red-400 font-mono">-{selectedRecord.currency} {selectedRecord.deductions.statutory.toLocaleString()}</span>
                    </div>
                    <div className="pt-3 border-t border-slate-800 flex justify-between text-sm font-black">
                      <span className="text-white">Net Disbursement</span>
                      <span className="text-green-400 font-mono">{selectedRecord.currency} {selectedRecord.netPay.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-widest">Streaming Pay Status</h3>
                  <div className="p-4 bg-black/40 rounded-2xl border border-slate-800">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Sablier Stream: Active</p>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-2">
                      <div className="bg-green-500 h-full w-3/4" />
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono text-center">
                      {selectedRecord.currency} 0.00045 / sec
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800">
                  <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-sm font-black transition-colors uppercase tracking-widest">
                    Manual Disbursement
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800 border-dashed h-full flex flex-col items-center justify-center text-center">
                <p className="text-slate-500 text-sm font-mono">Select a payroll record to view detailed payslip and streaming status</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
