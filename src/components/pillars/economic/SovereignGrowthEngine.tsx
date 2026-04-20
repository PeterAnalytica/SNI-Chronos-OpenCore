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
import { motion } from 'framer-motion';
import { TrendingUp, Users, ShieldCheck, DollarSign, Activity, BarChart3, Target, Zap, Globe } from 'lucide-react';
import { PapssTradeModule } from './PapssTradeModule';

export const SovereignGrowthEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ROI' | 'MONETIZATION' | 'CRM' | 'PAPSS_TRADE'>('ROI');
  
  // ROI State
  const [roiData, setRoiData] = useState({ revenue: 5000000, expenses: 3200000, assets: 12000000, liabilities: 4500000, marketingSpend: 500000, newCustomers: 120 });
  const [roiResult, setRoiResult] = useState<any>(null);
  const [isCalculatingRoi, setIsCalculatingRoi] = useState(false);

  // Monetization State
  const [monetizationData, setMonetizationData] = useState({ clientId: 'SIL-CLIENT-001', serviceTier: 'GOLD', transactionVolume: 500000000 });
  const [monetizationResult, setMonetizationResult] = useState<any>(null);

  // CRM State
  const [crmData, setCrmData] = useState({ clientId: 'SIL-CLIENT-001', engagementScore: 35, supportTickets: 2, lastActiveDays: 45 });
  const [crmResult, setCrmResult] = useState<any>(null);

  const calculateROI = () => {
    setIsCalculatingRoi(true);
    setTimeout(() => {
      const netProfit = roiData.revenue - roiData.expenses;
      const profitMargin = roiData.revenue > 0 ? ((netProfit / roiData.revenue) * 100).toFixed(2) + '%' : '0%';
      const currentRatio = roiData.liabilities > 0 ? (roiData.assets / roiData.liabilities).toFixed(2) : 'N/A';
      const liquidityStatus = parseFloat(currentRatio) >= 1.5 ? 'HEALTHY' : parseFloat(currentRatio) >= 1.0 ? 'STABLE' : 'CRITICAL';
      const customerAcquisitionCost = roiData.newCustomers > 0 ? (roiData.marketingSpend / roiData.newCustomers).toFixed(2) : '0';
      const marketingROI = roiData.marketingSpend > 0 ? (((roiData.newCustomers * 50000) - roiData.marketingSpend) / roiData.marketingSpend * 100).toFixed(2) + '%' : '0%'; // Assuming LTV of 50k per customer for demo

      let insights = "";
      if (liquidityStatus === 'CRITICAL') {
        insights = "Immediate intervention required. Working capital is constrained. Recommend activating Sovereign Invoice Factoring to unlock trapped liquidity.";
      } else if (netProfit < 0) {
        insights = "Operating at a loss. Deploy SNI Forensic Auditor to identify and plug operational leakages immediately.";
      } else {
        insights = "Financial health is robust. Ready for aggressive market expansion. Consider upgrading to Sovereign Tier for automated cross-border trade.";
      }

      setRoiResult({
        metrics: {
          netProfit,
          profitMargin,
          currentRatio,
          liquidityStatus,
          customerAcquisitionCost,
          marketingROI
        },
        insights
      });
      setIsCalculatingRoi(false);
    }, 1500);
  };

  const calculateMonetization = () => {
    let base_fee_ngn = 0;
    let success_fee_rate = 0;

    switch (monetizationData.serviceTier) {
      case 'BRONZE':
        base_fee_ngn = 50000;
        success_fee_rate = 0.01; // 1%
        break;
      case 'SILVER':
        base_fee_ngn = 250000;
        success_fee_rate = 0.02; // 2%
        break;
      case 'GOLD':
        base_fee_ngn = 1000000;
        success_fee_rate = 0.03; // 3%
        break;
      case 'SOVEREIGN':
        base_fee_ngn = 5000000;
        success_fee_rate = 0.04; // 4%
        break;
    }

    const projected_success_fee_ngn = monetizationData.transactionVolume * success_fee_rate;
    const total_projected_ltv_ngn = base_fee_ngn + projected_success_fee_ngn;

    setMonetizationResult({
      tier: monetizationData.serviceTier,
      billing: {
        base_fee_ngn,
        projected_success_fee_ngn,
        total_projected_ltv_ngn
      },
      message: `Billing strategy generated for ${monetizationData.clientId}.`
    });
  };

  const analyzeCRM = () => {
    let churn_risk = 'LOW';
    let retention_strategy = '';
    let marketing_automation = '';

    if (crmData.lastActiveDays > 30 || crmData.engagementScore < 40) {
      churn_risk = 'HIGH';
      retention_strategy = 'Immediate Executive Outreach & Value Re-demonstration.';
      marketing_automation = 'Triggering "Win-Back" sequence. Dispatching personalized ROI report via email & SMS.';
    } else if (crmData.lastActiveDays > 14 || crmData.supportTickets > 3) {
      churn_risk = 'MEDIUM';
      retention_strategy = 'Proactive Support Check-in & Feature Education.';
      marketing_automation = 'Scheduling automated Customer Success call. Sending targeted tutorial on underutilized features.';
    } else {
      churn_risk = 'LOW';
      retention_strategy = 'Nurture for Upsell & Referrals.';
      marketing_automation = 'Adding to "Sovereign Champions" segment. Sending exclusive beta access invitation.';
    }

    setCrmResult({
      churn_risk,
      retention_strategy,
      marketing_automation
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
            <h1 className="text-3xl font-black uppercase tracking-widest text-white">Sovereign Growth Engine</h1>
          </div>
          <p className="text-zinc-400 text-sm tracking-wide">
            Enterprise Liquidity, Monetization, and CRM Command Center. Powered by Chronos Agentic AI.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 custom-scrollbar">
          {[
            { id: 'ROI', label: 'Financial Health & ROI', icon: TrendingUp },
            { id: 'MONETIZATION', label: 'Monetization & Sales', icon: DollarSign },
            { id: 'CRM', label: 'CRM & Retention', icon: Users },
            { id: 'PAPSS_TRADE', label: 'AfCFTA Trade & RWA', icon: Globe }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab.id 
                    ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Input Panel */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              {activeTab === 'PAPSS_TRADE' ? <Globe className="w-5 h-5 text-[#D4AF37]" /> : <Activity className="w-5 h-5 text-[#D4AF37]" />}
              {activeTab === 'ROI' ? 'Financial Parameters' : activeTab === 'MONETIZATION' ? 'Sales & Billing Configuration' : activeTab === 'CRM' ? 'Client Engagement Metrics' : 'Pan-African Settlement Gateway'}
            </h2>

            {activeTab === 'ROI' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Revenue (₦)</label>
                    <input type="number" value={roiData.revenue} onChange={e => setRoiData({...roiData, revenue: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Expenses (₦)</label>
                    <input type="number" value={roiData.expenses} onChange={e => setRoiData({...roiData, expenses: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Assets (₦)</label>
                    <input type="number" value={roiData.assets} onChange={e => setRoiData({...roiData, assets: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Liabilities (₦)</label>
                    <input type="number" value={roiData.liabilities} onChange={e => setRoiData({...roiData, liabilities: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Marketing Spend (₦)</label>
                    <input type="number" value={roiData.marketingSpend} onChange={e => setRoiData({...roiData, marketingSpend: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">New Customers</label>
                    <input type="number" value={roiData.newCustomers} onChange={e => setRoiData({...roiData, newCustomers: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                </div>
                <button onClick={calculateROI} disabled={isCalculatingRoi} className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2">
                  {isCalculatingRoi ? <Zap className="w-4 h-4 animate-pulse" /> : <BarChart3 className="w-4 h-4" />}
                  {isCalculatingRoi ? 'Chronos Analyzing...' : 'Calculate Sovereign ROI'}
                </button>
              </div>
            )}

            {activeTab === 'MONETIZATION' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Client ID</label>
                  <input type="text" value={monetizationData.clientId} onChange={e => setMonetizationData({...monetizationData, clientId: e.target.value})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Service Tier</label>
                  <select value={monetizationData.serviceTier} onChange={e => setMonetizationData({...monetizationData, serviceTier: e.target.value})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none">
                    <option value="BRONZE">BRONZE (Startup)</option>
                    <option value="SILVER">SILVER (Growth)</option>
                    <option value="GOLD">GOLD (Enterprise)</option>
                    <option value="SOVEREIGN">SOVEREIGN (Government/MNO)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Annual Transaction Volume (₦)</label>
                  <input type="number" value={monetizationData.transactionVolume} onChange={e => setMonetizationData({...monetizationData, transactionVolume: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                </div>
                <button onClick={calculateMonetization} className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2">
                  <Target className="w-4 h-4" />
                  Generate Billing Strategy
                </button>
              </div>
            )}

            {activeTab === 'CRM' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Client ID</label>
                  <input type="text" value={crmData.clientId} onChange={e => setCrmData({...crmData, clientId: e.target.value})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Engagement Score (0-100)</label>
                    <input type="number" value={crmData.engagementScore} onChange={e => setCrmData({...crmData, engagementScore: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Support Tickets</label>
                    <input type="number" value={crmData.supportTickets} onChange={e => setCrmData({...crmData, supportTickets: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Days Since Last Login</label>
                    <input type="number" value={crmData.lastActiveDays} onChange={e => setCrmData({...crmData, lastActiveDays: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm focus:border-[#D4AF37] outline-none" />
                  </div>
                </div>
                <button onClick={analyzeCRM} className="w-full mt-6 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold uppercase tracking-widest py-3 rounded transition-colors flex justify-center items-center gap-2">
                  <Users className="w-4 h-4" />
                  Analyze Retention Risk
                </button>
              </div>
            )}

            {activeTab === 'PAPSS_TRADE' && (
              <PapssTradeModule />
            )}
          </div>

          {/* Output Panel */}
          <div className="bg-black border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
            
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#D4AF37]" />
              Sovereign Intelligence Output
            </h2>

            {activeTab === 'ROI' && roiResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Net Profit</div>
                    <div className="text-2xl font-mono text-emerald-400">₦{roiResult.metrics.netProfit.toLocaleString()}</div>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Profit Margin</div>
                    <div className="text-2xl font-mono text-white">{roiResult.metrics.profitMargin}</div>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Liquidity Ratio</div>
                    <div className={`text-2xl font-mono ${roiResult.metrics.liquidityStatus === 'CRITICAL' ? 'text-red-400' : 'text-emerald-400'}`}>
                      {roiResult.metrics.currentRatio} ({roiResult.metrics.liquidityStatus})
                    </div>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Marketing ROI</div>
                    <div className="text-2xl font-mono text-[#D4AF37]">{roiResult.metrics.marketingROI}</div>
                  </div>
                </div>
                <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                  <div className="text-xs text-[#D4AF37] uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" /> Chronos Strategic Insight
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed italic">
                    "{roiResult.insights}"
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'MONETIZATION' && monetizationResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-zinc-900 p-6 rounded border border-zinc-800 text-center">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Selected Tier</div>
                  <div className="text-3xl font-black text-[#D4AF37] tracking-widest">{monetizationResult.tier}</div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-zinc-900 p-4 rounded border border-zinc-800 flex justify-between items-center">
                    <span className="text-sm text-zinc-400 uppercase tracking-wider">Base Retainer (NGN)</span>
                    <span className="text-xl font-mono text-white">₦{monetizationResult.billing.base_fee_ngn.toLocaleString()}</span>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-zinc-800 flex justify-between items-center">
                    <span className="text-sm text-zinc-400 uppercase tracking-wider">Projected Success Fee (NGN)</span>
                    <span className="text-xl font-mono text-emerald-400">₦{monetizationResult.billing.projected_success_fee_ngn.toLocaleString()}</span>
                  </div>
                  <div className="bg-[#D4AF37]/10 p-4 rounded border border-[#D4AF37]/30 flex justify-between items-center">
                    <span className="text-sm text-[#D4AF37] font-bold uppercase tracking-wider">Total Projected LTV (Annual)</span>
                    <span className="text-2xl font-mono text-[#D4AF37] font-bold">₦{monetizationResult.billing.total_projected_ltv_ngn.toLocaleString()}</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-500 text-center uppercase tracking-widest mt-4">
                  {monetizationResult.message}
                </p>
              </motion.div>
            )}

            {activeTab === 'CRM' && crmResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className={`p-6 rounded border text-center ${crmResult.churn_risk === 'HIGH' ? 'bg-red-900/20 border-red-500/30' : crmResult.churn_risk === 'MEDIUM' ? 'bg-yellow-900/20 border-yellow-500/30' : 'bg-emerald-900/20 border-emerald-500/30'}`}>
                  <div className="text-xs text-zinc-400 uppercase tracking-wider mb-2">Churn Risk Assessment</div>
                  <div className={`text-3xl font-black tracking-widest ${crmResult.churn_risk === 'HIGH' ? 'text-red-500' : crmResult.churn_risk === 'MEDIUM' ? 'text-yellow-500' : 'text-emerald-500'}`}>
                    {crmResult.churn_risk}
                  </div>
                </div>
                
                <div className="bg-zinc-900 p-5 rounded border border-zinc-800">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Recommended Retention Strategy</div>
                  <div className="text-lg text-white font-medium">{crmResult.retention_strategy}</div>
                </div>

                <div className="bg-zinc-900 p-5 rounded border border-zinc-800">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Automated Marketing Action</div>
                  <div className="text-sm font-mono text-[#D4AF37] bg-black p-3 rounded border border-zinc-800">
                    &gt; {crmResult.marketing_automation}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'PAPSS_TRADE' && (
              <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4 py-12">
                <Globe className="w-12 h-12 opacity-20" />
                <p className="text-sm uppercase tracking-widest text-center max-w-sm">
                  Awaiting Settlement Parameters. Output will be displayed here.
                </p>
              </div>
            )}

            {!roiResult && !monetizationResult && !crmResult && activeTab !== 'PAPSS_TRADE' && (
              <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4 py-12">
                <Target className="w-12 h-12 opacity-20" />
                <p className="text-sm uppercase tracking-widest">Awaiting Input Parameters</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
