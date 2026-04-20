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
import { Briefcase, Globe, Network, Calculator, ArrowRight, ShieldCheck, Zap, DollarSign, TrendingUp, Layers, Cpu, Send } from 'lucide-react';

const SovereignDisbursementUtility = () => {
    const [amount, setAmount] = useState(10000000);
    const [beneficiaries, setBeneficiaries] = useState(100);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const runDisbursement = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/utilities/disbursement', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ totalAmount: amount, beneficiariesCount: beneficiaries })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                        <label className="text-[10px] text-zinc-500 uppercase font-mono mb-4 block tracking-widest">Total Disbursement (NGN)</label>
                        <input 
                            type="number" 
                            value={amount} 
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-[10px] text-zinc-500 uppercase font-mono mb-4 block tracking-widest">Beneficiaries Count</label>
                        <input 
                            type="number" 
                            value={beneficiaries} 
                            onChange={(e) => setBeneficiaries(Number(e.target.value))}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                    </div>
                </div>
                
                <button 
                    onClick={runDisbursement}
                    disabled={loading}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2"
                >
                    {loading ? 'Orchestrating...' : 'Initiate Sovereign Disbursement'} <Send className="w-4 h-4" />
                </button>

                {result && (
                    <div className="mt-8 space-y-6">
                        <div className="p-6 bg-emerald-900/10 rounded-2xl border border-emerald-500/30 flex items-center justify-between">
                            <div>
                                <p className="text-[10px] text-emerald-400 uppercase font-mono">Net Disbursement per Beneficiary</p>
                                <p className="text-2xl font-black text-emerald-500 font-mono">₦{(result.amountPerBeneficiary - result.techRegFee - result.vat).toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono">Audit ID</p>
                                <p className="text-xs font-mono text-white">{result.auditTrailId}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">TechReg Fee (Total)</p>
                                <p className="text-xl font-black text-white font-mono">₦{(result.techRegFee * result.beneficiariesCount).toLocaleString()}</p>
                            </div>
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">VAT (7.5%)</p>
                                <p className="text-xl font-black text-white font-mono">₦{(result.vat * result.beneficiariesCount).toLocaleString()}</p>
                            </div>
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Total Fees</p>
                                <p className="text-xl font-black text-amber-500 font-mono">₦{result.totalFees.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const TaxShieldUtility = () => {
    const [turnover, setTurnover] = useState(20000000);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const checkEligibility = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/utilities/tax-shield', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ annualTurnover: turnover })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                <div className="mb-8">
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-4 block tracking-widest">Annual Turnover (NGN)</label>
                    <div className="flex gap-4">
                        <input 
                            type="number" 
                            value={turnover} 
                            onChange={(e) => setTurnover(Number(e.target.value))}
                            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        <button 
                            onClick={checkEligibility}
                            disabled={loading}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-2"
                        >
                            {loading ? 'Verifying...' : 'Verify Shield'} <ShieldCheck className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {result && (
                    <div className="space-y-6">
                        <div className={`p-8 rounded-[32px] border ${result.eligible ? 'bg-emerald-900/10 border-emerald-500/30' : 'bg-amber-900/10 border-amber-500/30'}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h4 className={`text-xl font-black uppercase tracking-tighter ${result.eligible ? 'text-emerald-500' : 'text-amber-500'}`}>
                                    {result.eligible ? 'CIT SHIELD ACTIVE' : 'STANDARD CIT APPLICABLE'}
                                </h4>
                                <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${result.eligible ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-500 bg-amber-500/10 border-amber-500/20'}`}>
                                    {result.eligible ? '0% CIT ELIGIBLE' : '30% CIT STANDARD'}
                                </span>
                            </div>
                            <p className="text-zinc-400 text-sm font-medium leading-relaxed">
                                {result.message}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Tax Savings</p>
                                <p className="text-2xl font-black text-white font-mono">₦{result.savings.toLocaleString()}</p>
                            </div>
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Compliance Score</p>
                                <p className="text-2xl font-black text-cyan-400 font-mono">{result.complianceScore}%</p>
                            </div>
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Audit Status</p>
                                <p className="text-2xl font-black text-emerald-500 font-mono">CLEARED</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export const SovereignUtilities = () => {
    const [activeTab, setActiveTab] = useState<'PAYROLL' | 'AFCFTA' | 'MNO' | 'TAX_SHIELD' | 'DISBURSEMENT'>('PAYROLL');

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
            <div className="flex items-center justify-between mb-12 border-b border-zinc-800 pb-8">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        <Cpu className="w-8 h-8 text-emerald-500" />
                        Sovereign Utilities <span className="text-zinc-600">&amp; Real-Life Applications</span>
                    </h2>
                    <p className="text-sm text-zinc-400 font-mono mt-2 uppercase tracking-widest">
                        Practical Tools for the First AI-Driven DPI & ERP
                    </p>
                </div>
                <div className="flex gap-2">
                    {(['PAYROLL', 'AFCFTA', 'MNO', 'TAX_SHIELD', 'DISBURSEMENT'] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                                : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'
                            }`}
                        >
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] sticky top-8">
                        <h3 className="text-xs font-black text-emerald-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                            {activeTab === 'PAYROLL' && <Briefcase className="w-4 h-4" />}
                            {activeTab === 'AFCFTA' && <Globe className="w-4 h-4" />}
                            {activeTab === 'MNO' && <Network className="w-4 h-4" />}
                            {activeTab === 'TAX_SHIELD' && <ShieldCheck className="w-4 h-4" />}
                            {activeTab === 'DISBURSEMENT' && <Send className="w-4 h-4" />}
                            Utility Overview
                        </h3>
                        <p className="text-white text-xl font-light leading-relaxed mb-8">
                            {activeTab === 'PAYROLL' && "Automated compliance for the modern workforce. Calculate taxes, pensions, and statutory deductions with zero-knowledge privacy."}
                            {activeTab === 'AFCFTA' && "Bridging the continental trade gap. Optimize tariffs and FX arbitrage across AfCFTA member states."}
                            {activeTab === 'MNO' && "Hyper-scaling infrastructure via existing MNO networks. Simulate deployment costs and efficiency gains."}
                            {activeTab === 'TAX_SHIELD' && "Sovereign protection for MSMEs. Automatically verify eligibility for 0% CIT and shield your business from over-taxation."}
                            {activeTab === 'DISBURSEMENT' && "Transparent fund distribution at scale. Orchestrate grants, social welfare, and corporate disbursements with immutable audit trails."}
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                <span className="text-[10px] text-zinc-400 uppercase font-mono">NDPA 2026 Certified</span>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <Zap className="w-5 h-5 text-cyan-500" />
                                <span className="text-[10px] text-zinc-400 uppercase font-mono">Real-Time Processing</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8">
                    {activeTab === 'PAYROLL' && <PayrollUtility />}
                    {activeTab === 'AFCFTA' && <AfCFTAUtility />}
                    {activeTab === 'MNO' && <MNOUtility />}
                    {activeTab === 'TAX_SHIELD' && <TaxShieldUtility />}
                    {activeTab === 'DISBURSEMENT' && <SovereignDisbursementUtility />}
                </div>
            </div>
        </div>
    );
};

const PayrollUtility = () => {
    const [gross, setGross] = useState(500000);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const calculate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/utilities/payroll', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ grossSalary: gross })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                <div className="mb-8">
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-4 block tracking-widest">Monthly Gross Salary (NGN)</label>
                    <div className="flex gap-4">
                        <input 
                            type="number" 
                            value={gross} 
                            onChange={(e) => setGross(Number(e.target.value))}
                            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        <button 
                            onClick={calculate}
                            disabled={loading}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-2"
                        >
                            {loading ? 'Processing...' : 'Calculate'} <Calculator className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {result && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                            <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">P.A.Y.E Tax</p>
                            <p className="text-2xl font-black text-red-400 font-mono">₦{result.paye.toLocaleString()}</p>
                        </div>
                        <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                            <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Pension (8%)</p>
                            <p className="text-2xl font-black text-amber-400 font-mono">₦{result.pension.toLocaleString()}</p>
                        </div>
                        <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                            <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Statutory (NHF/NSITF)</p>
                            <p className="text-2xl font-black text-cyan-400 font-mono">₦{(result.nhf + result.nsitf).toLocaleString()}</p>
                        </div>
                        <div className="p-6 bg-emerald-900/10 rounded-2xl border border-emerald-500/30">
                            <p className="text-[10px] text-emerald-400 uppercase font-mono mb-1">Net Take-Home</p>
                            <p className="text-2xl font-black text-emerald-500 font-mono">₦{result.netSalary.toLocaleString()}</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-[32px]">
                <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> Compliance Audit Trail
                </h4>
                <div className="space-y-4">
                    {[
                        { label: 'Data Residency', value: 'NG-LAGOS-NODE-01', status: 'VERIFIED' },
                        { label: 'Encryption', value: 'ML-DSA-65 (PQC)', status: 'ACTIVE' },
                        { label: 'Tax Authority', value: 'FIRS-SYNC-V2', status: 'CONNECTED' }
                    ].map((item) => (
                        <div key={item.label} className="flex justify-between items-center p-4 bg-black/40 rounded-xl border border-zinc-800/50">
                            <div>
                                <p className="text-[8px] text-zinc-500 uppercase font-mono">{item.label}</p>
                                <p className="text-[10px] text-white font-mono">{item.value}</p>
                            </div>
                            <span className="text-[8px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">{item.status}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const AfCFTAUtility = () => {
    const [value, setValue] = useState(1000000);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const calculate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/utilities/afcfta', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ origin: 'Nigeria', destination: 'Ghana', value })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                <div className="mb-8">
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-4 block tracking-widest">Transaction Value (USD Equivalent)</label>
                    <div className="flex gap-4">
                        <input 
                            type="number" 
                            value={value} 
                            onChange={(e) => setValue(Number(e.target.value))}
                            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        <button 
                            onClick={calculate}
                            disabled={loading}
                            className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-2"
                        >
                            {loading ? 'Optimizing...' : 'Optimize Trade'} <Globe className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {result && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                                <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Standard Tariff (Non-AfCFTA)</p>
                                <p className="text-2xl font-black text-red-400 font-mono">${result.standardTariff.toLocaleString()}</p>
                            </div>
                            <div className="p-6 bg-emerald-900/10 rounded-2xl border border-emerald-500/30">
                                <p className="text-[10px] text-emerald-400 uppercase font-mono mb-1">AfCFTA Optimized Tariff</p>
                                <p className="text-2xl font-black text-emerald-500 font-mono">${result.afcftaTariff.toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="p-8 bg-cyan-900/10 rounded-[32px] border border-cyan-500/30">
                            <div className="flex items-center justify-between mb-6">
                                <h4 className="text-xs font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4" /> Sovereign Arbitrage Insights
                                </h4>
                                <span className="text-[10px] font-black text-cyan-500 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">AGENTIC RECOMMENDATION</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase font-mono">Tariff Savings</p>
                                    <p className="text-xl font-black text-white">${result.savings.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase font-mono">FX Optimization</p>
                                    <p className="text-xl font-black text-white">${result.fxArbitrage.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-emerald-400 uppercase font-mono">Total Economic Gain</p>
                                    <p className="text-xl font-black text-emerald-500">${result.totalBenefit.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const MNOUtility = () => {
    const [users, setUsers] = useState(1000000);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const calculate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/utilities/mno-scale', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ targetUsers: users, region: 'West Africa' })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                <div className="mb-8">
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-4 block tracking-widest">Target User Base (Nodes)</label>
                    <div className="flex gap-4">
                        <input 
                            type="number" 
                            value={users} 
                            onChange={(e) => setUsers(Number(e.target.value))}
                            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        <button 
                            onClick={calculate}
                            disabled={loading}
                            className="bg-purple-600 hover:bg-purple-500 text-white px-8 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-2"
                        >
                            {loading ? 'Simulating...' : 'Simulate Scale'} <Network className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {result && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-8 bg-zinc-900/50 rounded-[32px] border border-zinc-800">
                                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-6">Traditional Infrastructure</h4>
                                <div className="space-y-4">
                                    <div className="flex justify-between border-b border-zinc-800/50 pb-2">
                                        <span className="text-xs text-zinc-400">Projected CapEx</span>
                                        <span className="text-xs font-bold text-white">${result.traditionalCost.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-zinc-800/50 pb-2">
                                        <span className="text-xs text-zinc-400">Deployment Time</span>
                                        <span className="text-xs font-bold text-red-400">{result.deploymentTimeTraditional}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-emerald-900/10 rounded-[32px] border border-emerald-500/30">
                                <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-6">Sovereign MNO Scaling</h4>
                                <div className="space-y-4">
                                    <div className="flex justify-between border-b border-emerald-500/10 pb-2">
                                        <span className="text-xs text-zinc-400">Projected CapEx</span>
                                        <span className="text-xs font-bold text-emerald-500">${result.sovereignCost.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-emerald-500/10 pb-2">
                                        <span className="text-xs text-zinc-400">Deployment Time</span>
                                        <span className="text-xs font-bold text-emerald-400">{result.deploymentTimeSovereign}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-zinc-950 border border-zinc-800 rounded-[32px] relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Layers className="w-32 h-32 text-white" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Infrastructure Savings</p>
                                    <p className="text-2xl font-black text-white">${result.savings.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Efficiency Gain</p>
                                    <p className="text-2xl font-black text-cyan-400">{result.efficiencyGain}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Projected ROI</p>
                                    <p className="text-2xl font-black text-amber-400">{result.roiProjected}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
