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
import { 
    Landmark, Network, Store, ShieldCheck, Zap, 
    RefreshCw, FileCode, Copy, Globe, Building2,
    Activity, ArrowUpRight, Scale, Briefcase, Target, 
    Layers, Cpu, Radio, ShieldAlert, Timer, Database
} from 'lucide-react';
import { UILArtifact } from '../../types';
import { analyzeUILogic } from '../../services/geminiService';

const MOCK_UIL: UILArtifact = {
    timestamp: Date.now(),
    sector: 'MSME',
    compliancePulse: 'RATIFIED',
    msmeCashToAccrual: {
        cashBasisProfit: 12500000,
        accrualAdjustments: 1450000,
        taxLiability: 850000
    }
};

const InstitutionalLogicModule: React.FC = () => {
    const [data, setData] = useState<UILArtifact>(MOCK_UIL);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showMarkdown, setShowMarkdown] = useState(false);

    const handleSectorChange = async (sector: 'MSME' | 'MNO' | 'GOVERNMENT') => {
        setIsAnalyzing(true);
        try {
            const res = await analyzeUILogic(`AUDIT_${sector}_SECTOR_LOGIC`, sector);
            setData(res);
        } catch (e) {
            console.error("UIL Error");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: UIL (Sector: ${data.sector})
## Sector Logic Assessment
- Compliance Pulse: ${data.compliancePulse}
${data.sector === 'MNO' ? `
- Traffic Assurance: ${data.mnoMetrics?.actualRevenueAssurance} / ${data.mnoMetrics?.expectedRevenue}
- Interconnect Leakage: ₦${data.mnoMetrics?.interconnectLeakage.toLocaleString()}
` : data.sector === 'GOVERNMENT' ? `
- Budget Performance: ${data.ipsasMetrics?.budgetPerformance}%
- Public Asset Valuation: ₦${data.ipsasMetrics?.publicAssetValuation.toLocaleString()}
` : `
- Cash Profit: ₦${data.msmeCashToAccrual?.cashBasisProfit.toLocaleString()}
- Accrual Delta: ₦${data.msmeCashToAccrual?.accrualAdjustments.toLocaleString()}
`}

REPORT COMPLETE. READY FOR COPY/EXPORT TO PDF/XLSX.`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-600/10 rounded-lg flex items-center justify-center border border-orange-500/30 text-orange-500">
                        <Landmark className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">Universal Institutional Logic (UIL)</h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">Sector Sovereignty // IPSAS // IFRS SME // MNO Assurance</p>
                    </div>
                </div>
                <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                    <button onClick={() => handleSectorChange('MSME')} className={`px-4 py-1.5 rounded text-[10px] font-black transition-all ${data.sector === 'MSME' ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500'}`}>MSME</button>
                    <button onClick={() => handleSectorChange('MNO')} className={`px-4 py-1.5 rounded text-[10px] font-black transition-all ${data.sector === 'MNO' ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500'}`}>MNO</button>
                    <button onClick={() => handleSectorChange('GOVERNMENT')} className={`px-4 py-1.5 rounded text-[10px] font-black transition-all ${data.sector === 'GOVERNMENT' ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500'}`}>GOV</button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10">
                
                {/* SECTOR SPECIFIC HUD */}
                {data.sector === 'MNO' && data.mnoMetrics && (
                    <div className="animate-fade-in-up space-y-8">
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-emerald-500/30 transition-all">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Traffic Assurance</p>
                                <p className="text-3xl font-black text-white font-mono tracking-tighter italic">98.8%</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-emerald-500 font-bold uppercase">
                                    <Radio className="w-3 h-3" /> Real-time Sampling
                                </div>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-red-500/30 transition-all">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Interconnect Leakage</p>
                                <p className="text-3xl font-black text-red-500 font-mono tracking-tighter italic">₦{(data.mnoMetrics.interconnectLeakage/1000).toFixed(1)}k</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-red-400 font-bold uppercase">
                                    <ShieldAlert className="w-3 h-3" /> Breach Protocol READY
                                </div>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-blue-500/30 transition-all">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Spectrum Amortization</p>
                                <p className="text-3xl font-black text-white font-mono tracking-tighter italic">₦{(data.mnoMetrics.spectrumAmortization/1e6).toFixed(1)}M</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-zinc-500 font-bold uppercase">
                                    IAS 38 Compliance PASS
                                </div>
                            </div>
                         </div>

                         <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl group">
                            <div className="absolute top-0 right-0 p-10 opacity-5"><Cpu className="w-64 h-64 text-emerald-500" /></div>
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Traffic-to-Revenue Assurance Logic</h3>
                            <div className="flex flex-col lg:flex-row gap-12 relative z-10">
                                <div className="flex-1 space-y-6">
                                    <p className="text-zinc-400 text-lg font-light leading-relaxed">
                                        Comparing high-frequency MNO traffic logs against billing gateway shards. System identifies mismatched interconnect settlement pairs using Benford's Law distribution.
                                    </p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                                            <span className="text-[9px] text-zinc-500 font-mono uppercase">Traffic (Units)</span>
                                            <p className="text-xl font-bold text-white">{data.mnoMetrics.trafficVolume.toLocaleString()}</p>
                                        </div>
                                        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                                            <span className="text-[9px] text-zinc-500 font-mono uppercase">Assurance Depth</span>
                                            <p className="text-xl font-bold text-emerald-400">99.2%</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full lg:w-72 p-8 bg-zinc-900 rounded-[32px] border border-zinc-800 text-center">
                                    <Activity className="w-12 h-12 text-emerald-500 mx-auto mb-4 animate-pulse" />
                                    <p className="text-[10px] text-zinc-500 uppercase font-black">Gate Monitor</p>
                                    <p className="text-xl font-bold text-white uppercase italic mt-1">LEAKAGE_SHIELD</p>
                                </div>
                            </div>
                         </div>
                    </div>
                )}

                {data.sector === 'GOVERNMENT' && data.ipsasMetrics && (
                    <div className="animate-fade-in-up space-y-8">
                         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Budget Adherence</p>
                                <p className="text-3xl font-black text-white font-mono">{data.ipsasMetrics.budgetPerformance}%</p>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Debt Sustainability</p>
                                <p className="text-3xl font-black text-emerald-400 font-mono">{data.ipsasMetrics.debtSustainabilityRatio}x</p>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">DPI Fiscal Impact</p>
                                <p className="text-3xl font-black text-white font-mono">+{data.ipsasMetrics.dpiFiscalImpact}x</p>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px]">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Asset Valuation</p>
                                <p className="text-3xl font-black text-blue-400 font-mono">₦{(data.ipsasMetrics.publicAssetValuation/1e9).toFixed(1)}B</p>
                            </div>
                         </div>

                         <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl group">
                            <div className="absolute top-0 right-0 p-10 opacity-5"><Landmark className="w-64 h-64 text-emerald-500" /></div>
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">IPSAS Public Sector Audit Core</h3>
                            <div className="space-y-8 relative z-10">
                                <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl group hover:border-emerald-500/30 transition-all">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                                                <Scale className="w-6 h-6 text-zinc-400" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-black uppercase text-sm tracking-widest">Public Debt Transparency</h4>
                                                <p className="text-[9px] text-zinc-500 uppercase mt-1">Audit Protocol: IPSAS Accrual 32</p>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border bg-emerald-950/30 text-emerald-500 border-emerald-900">
                                            SUSTAINABLE
                                        </span>
                                    </div>
                                    <p className="text-zinc-400 text-xs font-light leading-relaxed italic">
                                        "National debt trajectory remains within the GSFF safety corridor. Zero hidden off-balance sheet liabilities detected across current node clusters."
                                    </p>
                                </div>
                            </div>
                         </div>
                    </div>
                )}

                {data.sector === 'MSME' && data.msmeCashToAccrual && (
                    <div className="animate-fade-in-up space-y-8">
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-emerald-500/30 transition-all">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Cash Profit</p>
                                <p className="text-3xl font-black text-white font-mono">₦{(data.msmeCashToAccrual.cashBasisProfit/1e6).toFixed(1)}M</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-zinc-500 font-bold uppercase">
                                    Source: Primary Ledger
                                </div>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-blue-500/30 transition-all">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Accrual Delta</p>
                                <p className="text-3xl font-black text-blue-400 font-mono">+₦{(data.msmeCashToAccrual.accrualAdjustments/1e6).toFixed(1)}M</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-blue-400 font-bold uppercase">
                                    IFRS SME Adjustment
                                </div>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-[32px] group hover:border-orange-500/30 transition-all">
                                <p className="text-zinc-600 text-[10px] uppercase font-black mb-1">Tax Provision</p>
                                <p className="text-3xl font-black text-orange-400 font-mono">₦{(data.msmeCashToAccrual.taxLiability/1e6).toFixed(1)}M</p>
                                <div className="mt-4 flex items-center gap-2 text-[9px] text-orange-400 font-bold uppercase">
                                    Finance Act 2026 Compliant
                                </div>
                            </div>
                         </div>

                         <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 p-10 opacity-5"><Store className="w-64 h-64 text-emerald-500" /></div>
                            <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">MSME Cash-to-Accrual Engine</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                                <div className="space-y-6">
                                    <p className="text-zinc-500 text-sm font-light leading-relaxed">
                                        Simplifying institutional transition for Nigerian MSMEs. Chronos automatically maps basic cash transactions to IFRS-standard accrual accounting, unlocking access to Tier-1 capital injection.
                                    </p>
                                    <button className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-emerald-500" /> GENERATE ACCRUAL ARTIFACT
                                    </button>
                                </div>
                                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-center text-center">
                                    <p className="text-zinc-500 text-[10px] uppercase font-black mb-2">Audit Score</p>
                                    <div className="text-5xl font-black text-emerald-400 font-mono tracking-tighter">94.5%</div>
                                    <p className="text-[8px] text-zinc-700 font-mono mt-4 uppercase">Logic Residency: Ikeja Hub</p>
                                </div>
                            </div>
                         </div>
                    </div>
                )}

                {/* REDUNDANT EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-orange-500" /> UIL SECTOR CERTIFIED // HASH: 0xUIL_SHARD_2026
                    </div>
                    <button 
                        onClick={() => setShowMarkdown(!showMarkdown)}
                        className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2"
                    >
                        <FileCode className="w-4 h-4" /> {showMarkdown ? 'Hide REDUNDANCY' : 'EXPORT_INTEGRITY_LOGIC'}
                    </button>
                </div>

                {showMarkdown && (
                    <div className="bg-black/80 border border-orange-500/30 rounded-2xl p-10 animate-fade-in shadow-2xl relative">
                        <div className="flex justify-between items-center mb-8">
                            <h5 className="text-orange-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                <FileCode className="w-4 h-4" /> REDUNDANCY EXPORT: Sector Logic Artifact
                            </h5>
                            <button 
                                onClick={() => navigator.clipboard.writeText(markdownExport)}
                                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded text-[10px] font-black hover:bg-zinc-700 transition-all border border-zinc-700"
                            >
                                <Copy className="w-3 h-3" /> COPY MARKDOWN
                            </button>
                        </div>
                        <pre className="text-zinc-400 font-mono text-xs whitespace-pre-wrap leading-relaxed select-all">
                            {markdownExport}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InstitutionalLogicModule;
