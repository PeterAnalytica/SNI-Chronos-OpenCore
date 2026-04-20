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
import { AuditResult, AuditItem, GlobalCurrency, UserTier, UGAArtifact } from '../../types';
import { 
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, 
  PieChart, Pie, BarChart, Bar
} from 'recharts';
import { jsPDF } from 'jspdf';
import { 
  AlertTriangle, CheckCircle, BrainCircuit, FileText, Send, 
  Download, Activity, ShieldAlert, Coins, Building2, ExternalLink, MessageCircle, FileBadge, 
  Archive, Server, Check, Landmark, Gavel, ShieldCheck, Lock, Hash, Compass, ShieldX,
  FileBarChart, Globe, ListChecks, FileDigit, Heart, Target, FastForward, PieChart as PieIcon,
  FileCheck, TrendingUp, Shield as ShieldIcon, Scale, Clock, UploadCloud
} from 'lucide-react';
import OmniIngestWidget from './OmniIngestWidget';

interface AuditDashboardProps {
  result: AuditResult;
  globalCurrency?: GlobalCurrency;
  userTier?: UserTier;
  onGenerateCertificate: (item: AuditItem) => void;
}

const convertCurrency = (amount: number, fromCurrency: string, targetCurrency: GlobalCurrency): { value: number, symbol: string, code: string } => {
    if (targetCurrency === 'LOCAL') return { value: amount, symbol: fromCurrency, code: fromCurrency };
    const rates: Record<string, number> = {
        'NGN': 0.00065, 'GBP': 1.25, 'EUR': 1.08, 'USD': 1, 'AED': 0.27
    };
    const fromRate = rates[fromCurrency] || 1;
    const amountInUSD = amount * fromRate;
    let finalAmount = amountInUSD;
    if (targetCurrency === 'GBP') finalAmount = amountInUSD * 0.8;
    if (targetCurrency === 'EUR') finalAmount = amountInUSD * 0.92;
    return { value: finalAmount, symbol: targetCurrency, code: targetCurrency };
};

const formatCurrency = (amount: number, currencyCode: string) => {
  let locale = currencyCode === 'NGN' ? 'en-NG' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2
  }).format(amount);
};

const KPICard = ({ title, value, subtext, icon: Icon, colorClass, borderClass }: any) => (
  <div className={`bg-zinc-950 border ${borderClass} rounded-sm p-6 relative overflow-hidden group transition-all`}>
    <div className="flex justify-between items-start z-10 relative">
        <div>
            <p className="text-zinc-600 text-[8px] font-black uppercase tracking-[0.3em] mb-2">{title}</p>
            <p className={`text-2xl font-bold font-mono ${colorClass} tracking-tighter`}>{value}</p>
        </div>
        <Icon className={`w-5 h-5 ${colorClass} opacity-20 group-hover:opacity-100 transition-opacity`} />
    </div>
    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-900">
       <p className="text-[9px] text-zinc-700 font-mono uppercase tracking-widest font-black">{subtext}</p>
    </div>
  </div>
);

const AuditDashboard: React.FC<AuditDashboardProps> = ({ result, globalCurrency = 'LOCAL' as GlobalCurrency, userTier = 'MSME', onGenerateCertificate }) => {
  const { summary, iso20022Xml, ugaReports, forecasts, masterBudget, varianceHub } = result;
  const [activeTab, setActiveTab] = useState<'dashboard' | 'uga' | 'iso' | 'ingestion'>('dashboard');
  const [selectedUga, setSelectedUga] = useState<UGAArtifact | null>(ugaReports?.[0] || null);

  const val = (amount: number) => {
      const c = convertCurrency(amount, summary.currency, globalCurrency);
      return formatCurrency(c.value, c.code);
  };

  return (
    <div className="space-y-10 animate-fade-in-up pb-32">
      
      <div className="flex justify-between items-center gap-6 border-b border-zinc-800 pb-8 bg-[#050505] sticky top-0 z-20 backdrop-blur-md pt-4">
         <div className="flex items-center gap-4">
             <div className="w-8 h-8 bg-emerald-950/30 rounded-sm border border-emerald-500/30 flex items-center justify-center">
                <FastForward className="w-4 h-4 text-emerald-500 animate-pulse" />
             </div>
             <span className="text-zinc-400 font-black text-xs tracking-[0.4em] uppercase italic">
                FISCAL_FORESIGHT // Artifact Stream
             </span>
         </div>
         
         <div className="flex gap-4">
             <div className="flex bg-zinc-950 p-1 rounded-sm border border-zinc-900">
                 <button onClick={() => setActiveTab('dashboard')} className={`px-5 py-2 rounded-sm text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'dashboard' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-300'}`}>Foresight</button>
                 <button onClick={() => setActiveTab('uga')} className={`px-5 py-2 rounded-sm text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'uga' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-300'}`}>Compliance Reports</button>
                 <button onClick={() => setActiveTab('iso')} className={`px-5 py-2 rounded-sm text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'iso' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-300'}`}>ISO Shards</button>
                 <button onClick={() => setActiveTab('ingestion')} className={`px-5 py-2 rounded-sm text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'ingestion' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-300'}`}>Ingestion</button>
             </div>
             <button className="px-6 py-2 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-sm shadow-xl hover:bg-zinc-200 transition-all">Forensic Export</button>
         </div>
      </div>

      {activeTab === 'ingestion' ? (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
              <OmniIngestWidget 
                  targetModule="AUDIT" 
                  onIngestComplete={(data) => console.log('Ingested:', data)} 
              />
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
                  <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4">Ingestion History</h4>
                  <div className="space-y-4">
                      {[
                          { file: 'Q3_Financial_Statements.pdf', status: 'PROCESSED', time: '10 mins ago', type: 'PDF' },
                          { file: 'Bank_Statements_Oct.csv', status: 'PROCESSED', time: '1 hour ago', type: 'CSV' },
                          { file: 'Audit_Notes_Voice_Memo.mp3', status: 'PROCESSED', time: '3 hours ago', type: 'AUDIO' },
                      ].map((log, i) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                              <div className="flex items-center gap-4">
                                  <div className="p-2 bg-zinc-800 rounded-lg">
                                      <FileText className="w-4 h-4 text-zinc-400" />
                                  </div>
                                  <div>
                                      <p className="text-sm font-bold text-white">{log.file}</p>
                                      <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{log.type} • {log.time}</p>
                                  </div>
                              </div>
                              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                                  {log.status}
                              </span>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      ) : activeTab === 'dashboard' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <KPICard title="Projected Net Yield" value={val(summary.totalRecoverable * 1.4)} subtext="Restored Capital Factor" icon={ShieldIcon} colorClass="text-emerald-500" borderClass="border-zinc-900" />
          <KPICard title="Grant Readiness" value={`${selectedUga?.forensicScan.integrityScore || 99.2}%`} subtext="AfDB/World Bank Score" icon={ShieldCheck} colorClass="text-blue-500" borderClass="border-zinc-900" />
          <KPICard title="Variance Risk" value={varianceHub?.some(v=>v.type==='ADVERSE' && v.variancePct >= 10) ? 'HIGH_ALERT' : 'NOMINAL'} subtext="10% Threshold Check" icon={AlertTriangle} colorClass={varianceHub?.some(v=>v.type==='ADVERSE' && v.variancePct >= 10) ? 'text-red-500' : 'text-zinc-500'} borderClass="border-zinc-900" />

          {/* FISCAL GATE VISUALIZER */}
          <div className="lg:col-span-3 bg-zinc-950 border border-zinc-900 rounded-3xl p-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5"><Target className="w-64 h-64 text-emerald-500" /></div>
             <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-10 italic">2026 Master Budget Adherence (FISCAL_FORESIGHT)</h3>
             <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                {selectedUga?.gates?.map((gate, i) => (
                    <div key={i} className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{gate.label}</span>
                            <span className={`text-[9px] font-bold ${gate.status === 'PASS' ? 'text-emerald-500' : gate.status === 'ADVERSE' ? 'text-red-500 animate-pulse' : 'text-zinc-500'}`}>{gate.status}</span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                            <div className={`h-full transition-all duration-1000 ${gate.status === 'PASS' ? 'bg-emerald-500' : gate.status === 'ADVERSE' ? 'bg-red-500' : 'bg-zinc-700'}`} style={{ width: gate.status === 'PASS' ? '100%' : gate.status === 'ADVERSE' ? '40%' : '10%' }}></div>
                        </div>
                        <p className="text-[9px] text-zinc-600 font-mono leading-tight">{gate.standard}</p>
                    </div>
                )) || <p className="text-zinc-600 text-[10px] font-mono italic">Foresight parameters synced with 2026 Master Template.</p>}
             </div>
          </div>

          <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-3xl p-10 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-5"><TrendingUp className="w-64 h-64 text-emerald-500" /></div>
             <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 italic">Fiscal Foresight (Actual vs Budgeted)</h3>
             <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={varianceHub}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                        <XAxis dataKey="category" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis hide />
                        <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a' }} />
                        <Bar dataKey="budgeted" name="Benchmark" fill="#27272a" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="actual" name="Actual Performance" radius={[4, 4, 0, 0]}>
                            {varianceHub?.map((v, i) => (
                                <Cell key={i} fill={v.type === 'ADVERSE' && v.variancePct >= 10 ? '#ef4444' : '#10b981'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-10 flex flex-col justify-between">
              <div>
                  <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-8 italic">Grant Adherence KPIs</h3>
                  <div className="space-y-6">
                      {[
                          { label: 'Liquidity Ratio', val: selectedUga?.kpis?.liquidityRatio || 1.8, color: 'bg-emerald-500', target: 2.0 },
                          { label: 'ESG Impact', val: (selectedUga?.kpis?.esgScore || 88) / 50, color: 'bg-blue-500', target: 2.0 },
                          { label: 'Burn Control', val: 2.0 - (selectedUga?.kpis?.burnRate || 12.4)/10, color: 'bg-purple-500', target: 2.0 }
                      ].map((item, i) => (
                          <div key={i}>
                              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                                  <span className="text-zinc-400">{item.label}</span>
                                  <span className="text-white font-mono">{item.val.toFixed(1)}</span>
                              </div>
                              <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                                  <div className={`${item.color} h-full`} style={{ width: `${(item.val / item.target) * 100}%` }}></div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
              <div className="mt-8 pt-8 border-t border-zinc-900">
                  <button className="w-full py-4 bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white transition-all text-[9px] font-black uppercase tracking-widest rounded-xl">Generate Global Grant Pack</button>
              </div>
          </div>
        </div>
      ) : activeTab === 'uga' ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 space-y-4">
                <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-6">Foresight Renditions</h3>
                {ugaReports?.map((report, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setSelectedUga(report)}
                        className={`w-full p-5 rounded-2xl border text-left transition-all ${selectedUga === report ? 'bg-emerald-600 border-emerald-400 text-white shadow-xl shadow-emerald-900/20' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600'}`}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <FileBarChart className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase tracking-widest">{report.type.replace(/_/g, ' ')}</span>
                        </div>
                        <p className="text-[8px] font-mono uppercase tracking-widest opacity-60">{report.standard} // {report.consolidated ? 'CONSOLIDATED' : 'SINGLE_NODE'}</p>
                    </button>
                ))}
            </div>
            <div className="lg:col-span-3 bg-zinc-950 border border-zinc-900 rounded-3xl flex flex-col h-[800px] shadow-2xl overflow-hidden">
                <div className="bg-zinc-900/50 px-10 py-6 flex justify-between items-center border-b border-zinc-900">
                    <div className="flex items-center gap-4">
                        <Globe className="w-4 h-4 text-emerald-400" />
                        <span className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em]">Grant-Ready Fiscal Artifact</span>
                    </div>
                    <div className="flex gap-4">
                        <button className="text-[9px] bg-white text-black px-8 py-2.5 rounded-full font-black hover:bg-zinc-200 transition-all uppercase tracking-[0.2em] shadow-xl">Export Institutional Shard</button>
                    </div>
                </div>
                <div className="flex-1 overflow-auto p-16 bg-black relative">
                    {selectedUga ? (
                        <div className="animate-fade-in space-y-12">
                            <div className="border-b border-zinc-900 pb-10 flex justify-between items-end">
                                <div>
                                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">{selectedUga.entityName}</h4>
                                    <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">FISCAL_ID: {selectedUga.standard}-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-zinc-600 text-[8px] font-black uppercase tracking-widest mb-1">Fiscal Integrity Score</p>
                                    <p className="text-2xl font-bold text-emerald-400 font-mono tracking-tighter">{selectedUga.forensicScan.integrityScore}/100</p>
                                </div>
                            </div>
                            <div className="prose prose-invert max-w-none text-zinc-400 font-mono leading-relaxed whitespace-pre-wrap text-sm">
                                {selectedUga.payload}
                            </div>
                            <div className="pt-12 border-t border-zinc-900">
                                <h5 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-6 italic">GSFF Adverse Logic Check (10% Variance Gate)</h5>
                                <div className="grid grid-cols-2 gap-4">
                                    {selectedUga.gates?.map((gate, i) => (
                                        <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${gate.status === 'PASS' ? 'bg-emerald-950/10 border-emerald-900/20' : gate.status === 'ADVERSE' ? 'bg-red-950/10 border-red-900/20' : 'bg-zinc-900/50 border-zinc-800'}`}>
                                            {gate.status === 'PASS' ? <ShieldCheck className="w-4 h-4 text-emerald-500" /> : gate.status === 'ADVERSE' ? <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" /> : <Clock className="w-4 h-4 text-zinc-500" />}
                                            <div>
                                                <span className="text-[10px] text-zinc-200 uppercase font-black tracking-widest block">{gate.label}</span>
                                                <span className={`text-[8px] uppercase font-mono ${gate.status === 'PASS' ? 'text-emerald-500' : 'text-red-500'}`}>{gate.status === 'PASS' ? 'Integrity Verified' : 'ADVERSE_LOGIC_TRIGGERED'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center opacity-10">
                            <ListChecks className="w-48 h-48" />
                        </div>
                    )}
                </div>
            </div>
        </div>
      ) : (
        <div className="bg-zinc-950 border border-zinc-900 rounded-3xl flex flex-col h-[700px] shadow-2xl">
            <div className="bg-zinc-900/50 px-10 py-6 flex justify-between items-center border-b border-zinc-900">
                <span className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-3">
                    <Send className="w-3 h-3 text-emerald-500" /> ISO 20022 Recovery Artifact
                </span>
                <button onClick={() => navigator.clipboard.writeText(iso20022Xml)} className="text-[9px] bg-white text-black px-8 py-2.5 rounded-full font-black hover:bg-zinc-200 transition-all uppercase tracking-[0.2em]">Copy Shard</button>
            </div>
            <div className="flex-1 overflow-auto p-16 bg-black relative">
                <pre className="font-mono text-[11px] text-zinc-600 whitespace-pre-wrap relative z-10 leading-relaxed">{iso20022Xml}</pre>
            </div>
        </div>
      )}
    </div>
  );
};

export default AuditDashboard;
