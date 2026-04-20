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
    Target, Award, TrendingUp, Users, Zap, RefreshCw, 
    FileCode, Copy, ShieldCheck, Star, BrainCircuit,
    LayoutGrid, ChevronRight, CheckCircle, Flame
} from 'lucide-react';
import { PMArtifact, OKR } from '../../types';
import { analyzePMPerformance } from '../../services/geminiService';

const MOCK_PM: PMArtifact = {
    timestamp: Date.now(),
    bsc: {
        financial: ['EBITDA Margin: 28% (Stable)', 'Wealth Round-Up Yield: ₦42M', 'Audit ROI: 14.2x'],
        customer: ['Resident CSAT: 98%', 'DPI Portal Uptime: 100%', 'Dispute Success: 92%'],
        internalProcess: ['Forensic Latency: 14ms', '0-Second Settlement Adherence: 100%', 'UGA-Sync Status: Real-time'],
        learningGrowth: ['Object #6 Training Completion: 85%', 'AI Agent Efficiency: +24%', 'Architecture Consensus: 99%']
    },
    okrs: [
        { 
            objective: 'Scale to 1,000,000 Sovereign Residents', 
            status: 'ON_TRACK', 
            keyResults: [
                { label: 'Lagos Corridor Expansion', current: 242000, target: 1000000, unit: 'USERS' },
                { label: 'Forensic Logic Coverage', current: 85, target: 100, unit: 'PCT' }
            ] 
        },
        { 
            objective: 'Neutralize Regional Capital Leakage', 
            status: 'BEHIND', 
            keyResults: [
                { label: 'NIBSS Integration Sharding', current: 40, target: 100, unit: 'PCT' },
                { label: 'Reclamation Strike Rate', current: 124000, target: 500000, unit: 'NGN' }
            ] 
        }
    ],
    rewardLogic: { equityVestedPct: 15.4, successionReadinessScore: 92 }
};

const PMModule: React.FC = () => {
    const [data, setData] = useState<PMArtifact>(MOCK_PM);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showMarkdown, setShowMarkdown] = useState(false);

    const handleRunAudit = async () => {
        setIsAnalyzing(true);
        try {
            const res = await analyzePMPerformance("PERFORM_MONTH_END_BSC_AUDIT");
            setData(res);
        } catch (e) {
            console.error("PM Error.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: PM Performance Scorecard
## Balanced Scorecard (BSC) Matrix
| Perspective | Metric / Goal |
|---|---|
| Financial | ${data.bsc.financial.join(', ')} |
| Customer | ${data.bsc.customer.join(', ')} |
| Internal | ${data.bsc.internalProcess.join(', ')} |
| Growth | ${data.bsc.learningGrowth.join(', ')} |

## OKR Tracking
${data.okrs.map(o => `### ${o.objective} (${o.status})\n${o.keyResults.map(kr => `- ${kr.label}: ${kr.current}/${kr.target} ${kr.unit}`).join('\n')}`).join('\n\n')}

## Reward & Succession
- Equity Vested: ${data.rewardLogic.equityVestedPct}%
- Succession Readiness: ${data.rewardLogic.successionReadinessScore}%

REPORT COMPLETE. READY FOR COPY/EXPORT TO PDF/XLSX.`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-600/10 rounded-lg flex items-center justify-center border border-emerald-500/30 text-emerald-500">
                        <Target className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic leading-none">
                            Performance (PM)
                        </h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.4em]">Balanced Scorecard // OKR Automation // CHRONOS v41.0</p>
                    </div>
                </div>
                <button 
                    onClick={handleRunAudit}
                    disabled={isAnalyzing}
                    className="px-6 py-2 bg-white text-black font-black text-[10px] rounded-lg uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2"
                >
                    {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Flame className="w-4 h-4" />}
                    CALIBRATE OUTPUT
                </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10">
                
                {/* BALANCED SCORECARD GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { title: 'Financial (Asset Yield)', data: data.bsc.financial, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                        { title: 'Resident (Customer)', data: data.bsc.customer, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                        { title: 'Internal Process', data: data.bsc.internalProcess, icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
                        { title: 'Learning & Growth', data: data.bsc.learningGrowth, icon: BrainCircuit, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                    ].map((p, idx) => (
                        <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 relative overflow-hidden group hover:border-zinc-700 transition-all">
                             <div className={`absolute top-0 right-0 p-8 opacity-5 ${p.color}`}><p.icon className="w-32 h-32" /></div>
                             <h4 className={`${p.color} font-black text-[10px] uppercase tracking-[0.4em] mb-6 italic flex items-center gap-2`}>
                                 <p.icon className="w-4 h-4" /> {p.title}
                             </h4>
                             <ul className="space-y-4 relative z-10">
                                 {p.data.map((metric, i) => (
                                     <li key={i} className="text-zinc-400 text-sm font-light flex items-center gap-3">
                                         <ChevronRight className={`w-3 h-3 ${p.color}`} /> {metric}
                                     </li>
                                 ))}
                             </ul>
                        </div>
                    ))}
                </div>

                {/* OKR PROGRESSION */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                    <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Strategic OKR Pipeline</h3>
                    <div className="space-y-10">
                        {data.okrs.map((okr, i) => (
                            <div key={i} className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-white font-bold text-lg uppercase tracking-tight italic">{okr.objective}</h4>
                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${okr.status === 'ON_TRACK' ? 'bg-emerald-950 text-emerald-500 border-emerald-900' : 'bg-red-950 text-red-500 border-red-900'}`}>
                                        {okr.status}
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {okr.keyResults.map((kr, idx) => (
                                        <div key={idx} className="space-y-3">
                                            <div className="flex justify-between text-[10px] font-mono font-bold text-zinc-500 uppercase">
                                                <span>{kr.label}</span>
                                                <span className="text-white">{kr.current.toLocaleString()} / {kr.target.toLocaleString()} {kr.unit}</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                                                <div className="bg-emerald-500 h-full shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-1000" style={{ width: `${(kr.current / kr.target) * 100}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SUCCESSION BRIDGE */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-br from-indigo-900/20 to-black border border-indigo-500/20 rounded-[40px] p-10 flex items-center justify-between shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Star className="w-48 h-48 text-indigo-500" /></div>
                        <div className="relative z-10">
                            <h3 className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.4em] mb-4 italic">Succession Bridge (Object #6)</h3>
                            <div className="flex items-baseline gap-4">
                                <span className="text-6xl font-black text-white font-mono tracking-tighter">{data.rewardLogic.successionReadinessScore}%</span>
                                <span className="text-zinc-500 text-xs font-mono uppercase">Readiness</span>
                            </div>
                            <p className="text-zinc-400 text-xs mt-6 max-w-xs font-light leading-relaxed">
                                Performance data autonomously updates the intergenerational trust shards in the Legacy node.
                            </p>
                        </div>
                        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl text-center min-w-[140px]">
                            <p className="text-zinc-600 text-[9px] uppercase font-black mb-1">Vested Equity</p>
                            <p className="text-3xl font-black text-emerald-400 font-mono">{data.rewardLogic.equityVestedPct}%</p>
                        </div>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 flex flex-col justify-center">
                        <p className="text-[10px] text-zinc-500 italic leading-relaxed font-light">
                            "The PM module ensures zero performance silos. Technical output from Node-Ikeja is directly correlated with Financial BSC Perspectives, lifting the burden of subjective appraisal."
                        </p>
                        <div className="mt-8 flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                            <span className="text-[10px] text-zinc-300 font-mono font-black uppercase tracking-widest">Logic Certified // Merit Shield Active</span>
                        </div>
                    </div>
                </div>

                {/* EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> PM LOGIC VERIFIED // HASH: 0xPERF_SHARD_2026
                    </div>
                    <button 
                        onClick={() => setShowMarkdown(!showMarkdown)}
                        className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2"
                    >
                        <FileCode className="w-4 h-4" /> {showMarkdown ? 'Hide REDUNDANCY' : 'EXPORT_INTEGRITY_LOGIC'}
                    </button>
                </div>

                {showMarkdown && (
                    <div className="bg-black/80 border border-emerald-500/30 rounded-2xl p-10 animate-fade-in shadow-2xl relative">
                        <div className="flex justify-between items-center mb-8">
                            <h5 className="text-emerald-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                <FileCode className="w-4 h-4" /> REDUNDANCY EXPORT: PM Markdown Shard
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

export default PMModule;
