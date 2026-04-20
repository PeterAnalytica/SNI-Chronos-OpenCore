/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, Network, Database, ShieldCheck, Activity, Zap, Factory, TrendingUp, Users, Map, Building2, Plus, Trash2, Coins } from "lucide-react";
import ForensicScanner from "./ForensicScanner";
import { useAuth } from "../../context/AuthContext";
import { useSovereignData } from "../../hooks/useSovereignData";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  createdAt?: any;
}

export const SovereignERP: React.FC = () => {
  const { profile } = useAuth();
  const { data: transactions, addData: addTransaction, removeData: removeTransaction, loading: txLoading } = useSovereignData<Transaction>('transactions');
  const [activeTab, setActiveTab] = useState<'DAWN' | 'ENTERPRISE' | 'VAULT' | 'TRANSACTIONS'>('DAWN');
  const [newTx, setNewTx] = useState<{ description: string; amount: number; type: 'INCOME' | 'EXPENSE'; category: string }>({ description: '', amount: 0, type: 'INCOME', category: 'General' });
  const [loading, setLoading] = useState(false);
  const [dawnResults, setDawnResults] = useState<any>(null);
  const [erpResults, setErpResults] = useState<any>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [scannerFinished, setScannerFinished] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);

  useEffect(() => {
    if (scannerFinished && pendingData) {
      if (activeTab === 'DAWN') {
        setDawnResults(pendingData);
      } else if (activeTab === 'ENTERPRISE') {
        setErpResults(pendingData);
      }
      setShowScanner(false);
      setScannerFinished(false);
      setPendingData(null);
    }
  }, [scannerFinished, pendingData, activeTab]);

  const handleScannerComplete = () => {
    setScannerFinished(true);
  };

  const handleDawnAnalysis = async () => {
    setLoading(true);
    setShowScanner(true);
    setScannerFinished(false);
    setPendingData(null);
    try {
      const response = await fetch('/api/erp/dawn/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stateData: {
            lagos: { gdp: 136, key_sectors: ['Tech', 'Finance', 'Ports'] },
            ogun: { gdp: 20, key_sectors: ['Manufacturing', 'Logistics'] },
            oyo: { gdp: 16, key_sectors: ['Agriculture', 'Education'] }
          }
        })
      });
      const data = await response.json();
      setPendingData(data);
    } catch (error) {
      console.error(error);
      setShowScanner(false);
    } finally {
      setLoading(false);
    }
  };

  const handleErpOptimization = async () => {
    setLoading(true);
    setShowScanner(true);
    setScannerFinished(false);
    setPendingData(null);
    try {
      const response = await fetch('/api/erp/enterprise/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityId: 'SIL-CORP-001',
          erpData: {
            hr: { headcount: 150, payroll_monthly: 45000000 },
            procurement: { active_vendors: 12, monthly_spend: 120000000 },
            crm: { active_clients: 45, projected_revenue: 850000000 }
          }
        })
      });
      const data = await response.json();
      setPendingData(data);
    } catch (error) {
      console.error(error);
      setShowScanner(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-white font-black text-3xl italic uppercase tracking-tighter flex items-center gap-3">
          <Brain className="w-8 h-8 text-emerald-500" />
          ASI Sovereign ERP
        </h2>
        <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.3em] mt-2">
          Agentic Strategy • ERP Orchestration • Regional Intelligence
        </p>
      </div>

      <div className="flex gap-2 p-1 bg-zinc-900 border border-zinc-800 rounded-xl w-fit">
        {[
          { id: 'DAWN', label: 'DAWN Regional Strategy', icon: Map },
          { id: 'ENTERPRISE', label: 'Agentic ERP', icon: Factory },
          { id: 'TRANSACTIONS', label: 'Sovereign Ledger', icon: Coins },
          { id: 'VAULT', label: 'Federated Architecture', icon: Database }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === tab.id 
                ? "bg-zinc-800 text-emerald-400 shadow-sm border border-emerald-500/30" 
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <tab.icon className="w-3 h-3" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="mt-8">
        
        {/* DAWN STRATEGY TAB */}
        {activeTab === 'DAWN' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl space-y-6">
            <div className="p-6 border border-zinc-800 rounded-xl bg-[#050505]">
              <h2 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-2">Competitive Communalism Engine</h2>
              <p className="text-xs text-zinc-500 font-mono">Analyze cross-state economic patterns across Western Nigeria to propose integrated infrastructure and supply chain strategies.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Network className="w-6 h-6 text-blue-400 mb-4" />
                <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">State Integration</h3>
                <p className="text-[10px] text-zinc-500 font-mono">Lagos • Ogun • Oyo • Osun • Ondo • Ekiti</p>
              </div>
              <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <TrendingUp className="w-6 h-6 text-emerald-400 mb-4" />
                <h3 className="text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">Economic Synergy</h3>
                <p className="text-[10px] text-zinc-500 font-mono">Cross-border supply chain optimization</p>
              </div>
              <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl flex items-center justify-center">
                <button 
                  onClick={handleDawnAnalysis}
                  disabled={loading}
                  className="w-full py-3 bg-emerald-600/20 border border-emerald-500/50 hover:bg-emerald-600/40 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Activity className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                  Execute DAWN Analysis
                </button>
              </div>
            </div>

            {showScanner ? (
              <div className="bg-[#050505] border border-emerald-900/50 rounded-xl p-6 min-h-[400px] flex items-center justify-center">
                <ForensicScanner onComplete={handleScannerComplete} orgName="DAWN Regional Strategy" />
              </div>
            ) : dawnResults && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#050505] border border-emerald-900/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
                  <h3 className="text-sm font-black uppercase tracking-widest text-emerald-400">Strategic Output Generated</h3>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    Chronos Hash: {dawnResults.chronos_audit_hash?.substring(0, 16)}...
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Strategic Initiatives</h4>
                    <div className="space-y-4">
                      {dawnResults.strategic_initiatives?.map((init: any, idx: number) => (
                        <div key={idx} className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/50">
                          <h5 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-1">{init.title}</h5>
                          <p className="text-xs text-zinc-400 mb-2 font-mono">{init.description}</p>
                          <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Impact: ${init.impact_gdp_usd?.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Supply Chain Optimization</h4>
                      <p className="text-xs text-zinc-300 font-mono leading-relaxed bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50">
                        {dawnResults.supply_chain_optimization}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Tax Harmonization</h4>
                      <p className="text-xs text-zinc-300 font-mono leading-relaxed bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50">
                        {dawnResults.tax_harmonization_proposal}
                      </p>
                    </div>
                    <div className="p-4 bg-emerald-950/30 border border-emerald-900/50 rounded-lg flex justify-between items-center">
                      <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Regional Synergy Score</span>
                      <span className="text-2xl font-black text-emerald-400 font-mono">{dawnResults.regional_synergy_score}/100</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ENTERPRISE ERP TAB */}
        {activeTab === 'ENTERPRISE' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl space-y-6">
            <div className="p-6 border border-zinc-800 rounded-xl bg-[#050505]">
              <h2 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-2">Agentic ERP Orchestration</h2>
              <p className="text-xs text-zinc-500 font-mono">Act as the "Brain" of the enterprise. Leverage ASI agents to interpret data stored in the ASV for supply chain optimization and tax forecasting.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Users className="w-5 h-5 text-purple-400 mb-2" />
                <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">HR / Payroll</h3>
                <p className="text-xl font-black text-white font-mono mt-1">150 Staff</p>
              </div>
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Factory className="w-5 h-5 text-orange-400 mb-2" />
                <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Procurement</h3>
                <p className="text-xl font-black text-white font-mono mt-1">12 Vendors</p>
              </div>
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <TrendingUp className="w-5 h-5 text-blue-400 mb-2" />
                <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">CRM Revenue</h3>
                <p className="text-xl font-black text-white font-mono mt-1">₦850M Proj.</p>
              </div>
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Zap className="w-5 h-5 text-emerald-400 mb-2" />
                <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Projected ROI</h3>
                <p className="text-xl font-black text-emerald-400 font-mono mt-1">24.8%</p>
              </div>
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl flex items-center justify-center">
                <button 
                  onClick={handleErpOptimization}
                  disabled={loading}
                  className="w-full py-2 bg-purple-600/20 border border-purple-500/50 hover:bg-purple-600/40 text-purple-400 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Activity className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
                  Optimize
                </button>
              </div>
            </div>

            {showScanner ? (
              <div className="bg-[#050505] border border-purple-900/50 rounded-xl p-6 min-h-[400px] flex items-center justify-center">
                <ForensicScanner onComplete={handleScannerComplete} orgName="Agentic ERP" />
              </div>
            ) : erpResults && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#050505] border border-purple-900/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
                  <h3 className="text-sm font-black uppercase tracking-widest text-purple-400">Agentic ERP Output</h3>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                    <ShieldCheck className="w-3 h-3 text-purple-500" />
                    Chronos Hash: {erpResults.chronos_audit_hash?.substring(0, 16)}...
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/50">
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Predictive Tax Liability</h4>
                      <p className="text-2xl font-black text-red-400 font-mono mb-2">₦{erpResults.predictive_tax_liability_ngn?.toLocaleString()}</p>
                      <p className="text-xs text-zinc-400 font-mono">{erpResults.tax_optimization_strategy}</p>
                    </div>
                    <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/50">
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Resource Allocation Efficiency</h4>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500" 
                            style={{ width: `${erpResults.resource_allocation_efficiency}%` }}
                          />
                        </div>
                        <span className="font-black text-purple-400 font-mono">{erpResults.resource_allocation_efficiency}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/50">
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Monetization & ROI Roadmap</h4>
                      <p className="text-2xl font-black text-emerald-400 font-mono mb-2">{erpResults.projected_roi_percentage}% ROI</p>
                      <p className="text-xs text-zinc-400 font-mono">{erpResults.monetization_roadmap}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Supply Chain Bottlenecks</h4>
                      <ul className="space-y-2">
                        {erpResults.supply_chain_bottlenecks?.map((item: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 font-mono">
                            <span className="text-orange-500 mt-0.5">•</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Procurement Recommendations</h4>
                      <ul className="space-y-2">
                        {erpResults.procurement_recommendations?.map((item: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 font-mono">
                            <span className="text-emerald-500 mt-0.5">•</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === 'TRANSACTIONS' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6">
                <div className="p-8 bg-zinc-950 border border-zinc-800 rounded-[48px]">
                  <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8">Record Transaction</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] text-zinc-500 uppercase font-mono mb-2 block">Description</label>
                      <input 
                        type="text" 
                        value={newTx.description}
                        onChange={(e) => setNewTx({...newTx, description: e.target.value})}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-sm text-white focus:border-emerald-500 outline-none transition-all"
                        placeholder="e.g. Consulting Fee"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-500 uppercase font-mono mb-2 block">Amount (₦)</label>
                      <input 
                        type="number" 
                        value={newTx.amount}
                        onChange={(e) => setNewTx({...newTx, amount: Number(e.target.value)})}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-sm text-white focus:border-emerald-500 outline-none transition-all"
                        placeholder="0.00"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setNewTx({...newTx, type: 'INCOME'})}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${newTx.type === 'INCOME' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}
                      >
                        Income
                      </button>
                      <button 
                        onClick={() => setNewTx({...newTx, type: 'EXPENSE'})}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${newTx.type === 'EXPENSE' ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}
                      >
                        Expense
                      </button>
                    </div>
                    <button 
                      onClick={() => {
                        addTransaction(newTx);
                        setNewTx({ description: '', amount: 0, type: 'INCOME', category: 'General' });
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 mt-4"
                    >
                      <Plus className="w-4 h-4" /> Commit to Ledger
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-[48px]">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Sovereign Ledger</h3>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                      <ShieldCheck className="w-3 h-3 text-emerald-500" />
                      Immutable History
                    </div>
                  </div>

                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {txLoading ? (
                      <div className="flex items-center justify-center py-20">
                        <Activity className="w-8 h-8 text-emerald-500 animate-spin" />
                      </div>
                    ) : transactions.length === 0 ? (
                      <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
                        <Database className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                        <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">No transactions recorded in this vault.</p>
                      </div>
                    ) : (
                      transactions.map((tx) => (
                        <div key={tx.id} className="flex items-center justify-between p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800 hover:border-zinc-700 transition-all group">
                          <div className="flex items-center gap-6">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.type === 'INCOME' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                              {tx.type === 'INCOME' ? <TrendingUp className="w-6 h-6" /> : <TrendingUp className="w-6 h-6 rotate-180" />}
                            </div>
                            <div>
                              <p className="text-lg font-black text-white uppercase tracking-tight">{tx.description}</p>
                              <p className="text-[10px] text-zinc-500 uppercase font-mono mt-1">{tx.category} • {new Date(tx.createdAt?.seconds * 1000).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <p className={`text-xl font-black font-mono ${tx.type === 'INCOME' ? 'text-emerald-400' : 'text-red-400'}`}>
                              {tx.type === 'INCOME' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                            </p>
                            <button 
                              onClick={() => removeTransaction(tx.id)}
                              className="w-10 h-10 rounded-xl bg-zinc-800 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VAULT TAB */}
        {activeTab === 'VAULT' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl space-y-6">
            <div className="p-6 border border-zinc-800 rounded-xl bg-[#050505]">
              <h2 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-2">Federated Architecture & Autonomy</h2>
              <p className="text-xs text-zinc-500 font-mono">Treat the ASV as the "Source of Truth". If a client requests only "Data Vaulting", gracefully degrade the interaction to focus solely on ASV functions.</p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-xl text-center">
              <Database className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
              <h3 className="text-sm font-black uppercase tracking-widest text-white mb-2">Sovereign-as-a-Service Baseline</h3>
              <p className="text-zinc-400 text-xs font-mono mb-6 max-w-md mx-auto">
                The ASI ERP Engine is authorized to query the ASV via secure, authenticated tokens. When ERP overhead is not required, the system defaults to pure cryptographic data vaulting.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-950/30 border border-emerald-900/50 rounded-full text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                ASV Connection: SECURE
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};
