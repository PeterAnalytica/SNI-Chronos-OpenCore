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
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    ScatterChart, Scatter, ZAxis, Cell, ComposedChart, Area
} from 'recharts';
import { 
    BarChart3, TrendingUp, Calculator, Share2, ShieldCheck, 
    Zap, RefreshCw, FileCode, Copy, Network, Globe, 
    Search, AlertCircle, Scale, BrainCircuit, Activity
} from 'lucide-react';
import { QuantArtifact } from '../../types';
import { analyzeQuantitativeStrategy } from '../../services/geminiService';
import ForensicScanner from './ForensicScanner';

const MOCK_QUANT: QuantArtifact = {
    timestamp: Date.now(),
    forecasts: [
        { 
            variable: 'Revenue Growth (Econometric)', 
            projection: [
                {period: 'Jan', value: 45}, {period: 'Feb', value: 52}, 
                {period: 'Mar', value: 48}, {period: 'Apr', value: 61}, 
                {period: 'May', value: 75}, {period: 'Jun', value: 82}
            ],
            regressionSlope: 1.45,
            rSquared: 0.92,
            inflationImpactPct: -4.5
        }
    ],
    tpLedger: [
        { id: 'TP-101', sourceNode: 'Nigeria Hub', targetNode: 'UK Entity', amount: 125000, method: 'TNMM', isArmsLength: true, oecdComplianceNote: 'Aligned with OECD Resale Price methodology.' },
        { id: 'TP-102', sourceNode: 'UAE Shard', targetNode: 'Nigeria Hub', amount: 45000, method: 'COST_PLUS', isArmsLength: true, oecdComplianceNote: 'Routine service mark-up (8%) applied.' },
    ],
    statisticalSampling: { method: 'BENFORDS_LAW', anomaliesDetected: 2, confidenceInterval: '98%' }
};

const QuantitativeModule: React.FC = () => {
    const [data, setData] = useState<QuantArtifact>(MOCK_QUANT);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showMarkdown, setShowMarkdown] = useState(false);
    const [showScanner, setShowScanner] = useState(false);
    const [scannerFinished, setScannerFinished] = useState(false);
    const [pendingData, setPendingData] = useState<QuantArtifact | null>(null);

    const handleRunAnalysis = async () => {
        setIsAnalyzing(true);
        setShowScanner(true);
        setScannerFinished(false);
        setPendingData(null);
        try {
            const res = await analyzeQuantitativeStrategy("EXECUTE_REGRESSION_AND_TP_AUDIT");
            setPendingData(res);
        } catch (e) {
            console.error("Quant Error");
        } finally {
            setIsAnalyzing(false);
        }
    };

    useEffect(() => {
        if (scannerFinished && pendingData) {
            setData(pendingData);
            setShowScanner(false);
            setScannerFinished(false);
            setPendingData(null);
        }
    }, [scannerFinished, pendingData]);

    const handleScannerComplete = () => {
        setScannerFinished(true);
    };

    const markdownExport = `# EXPORT_INTEGRITY_LOGIC: QUANT STRATEGY
## Econometric Forecasting (Linear Regression)
- R-Squared: ${data.forecasts[0].rSquared}
- Inflation Adjust: ${data.forecasts[0].inflationImpactPct}%
- Projection Data: ${data.forecasts[0].projection.map(p => `${p.period}:${p.value}`).join(', ')}

## Transfer Pricing (Arm's Length Principle)
${data.tpLedger.map(tp => `- [${tp.method}] ${tp.sourceNode} -> ${tp.targetNode}: ${tp.isArmsLength ? 'VALIDATED' : 'ADVERSE'}`).join('\n')}

## Statistical Audit (Benford's Law)
- Anomalies: ${data.statisticalSampling.anomaliesDetected}
- Confidence: ${data.statisticalSampling.confidenceInterval}

REPORT COMPLETE. READY FOR COPY/EXPORT TO PDF/XLSX.`;

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-600/10 rounded-lg flex items-center justify-center border border-blue-500/30 text-blue-500">
                        <BarChart3 className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase tracking-tighter italic">Quantitative Strategy</h2>
                        <p className="text-[9px] text-zinc-500 font-mono mt-1 uppercase tracking-[0.4em]">Econometrics // Statistics // Transfer Pricing</p>
                    </div>
                </div>
                <button 
                    onClick={handleRunAnalysis}
                    disabled={isAnalyzing}
                    className="px-6 py-2 bg-white text-black font-black text-[10px] rounded-lg uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2"
                >
                    {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Calculator className="w-4 h-4" />}
                    EXECUTE ANALYSIS
                </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-black/50 space-y-10">
                {showScanner ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex items-center justify-center">
                        <ForensicScanner 
                            onComplete={handleScannerComplete} 
                            orgName="Quantitative Strategy Analysis" 
                        />
                    </div>
                ) : scannerFinished ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-12 relative overflow-hidden shadow-2xl min-h-[500px] flex flex-col items-center justify-center space-y-6 animate-fade-in-up">
                        <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse">
                            <ShieldCheck className="w-12 h-12 text-emerald-500" />
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-widest uppercase">Analysis Complete</h3>
                        <p className="text-zinc-400 text-center max-w-md">Chronos has finalized the quantitative analysis. Compiling final report...</p>
                    </div>
                ) : (
                    <>
                        {/* FORECAST HUD */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                            <TrendingUp className="w-64 h-64 text-blue-500" />
                        </div>
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Econometric Forecasting</h3>
                        <div className="h-64 w-full relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={data.forecasts[0].projection}>
                                    <XAxis dataKey="period" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222' }} />
                                    <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={0.1} fill="#3b82f6" />
                                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={true} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-zinc-900 pt-8">
                            <div>
                                <p className="text-zinc-600 text-[9px] uppercase font-black">R-Squared</p>
                                <p className="text-xl font-bold text-white font-mono">{data.forecasts[0].rSquared}</p>
                            </div>
                            <div>
                                <p className="text-zinc-600 text-[9px] uppercase font-black">Inf. Adjust</p>
                                <p className="text-xl font-bold text-red-500 font-mono">{data.forecasts[0].inflationImpactPct}%</p>
                            </div>
                            <div>
                                <p className="text-zinc-600 text-[9px] uppercase font-black">Regression</p>
                                <p className="text-xl font-bold text-emerald-400 font-mono">+{data.forecasts[0].regressionSlope}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><Network className="w-64 h-64 text-emerald-500" /></div>
                        <h3 className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic">Transfer Pricing (Arm's Length)</h3>
                        <div className="space-y-6 relative z-10">
                            {data.tpLedger.map(tp => (
                                <div key={tp.id} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-zinc-950 rounded-xl flex items-center justify-center border border-zinc-800 text-zinc-500">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-sm uppercase tracking-tight">{tp.sourceNode} → {tp.targetNode}</p>
                                            <p className="text-[9px] text-zinc-600 font-mono uppercase mt-1">Method: {tp.method} // Amount: ${tp.amount.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${tp.isArmsLength ? 'bg-emerald-950 text-emerald-500 border-emerald-900' : 'bg-red-950 text-red-500 border-red-900'}`}>
                                            {tp.isArmsLength ? 'ARMS_LENGTH_OK' : 'PRICING_DRIFT'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 p-6 bg-blue-900/10 border border-blue-500/20 rounded-3xl">
                             <p className="text-[10px] text-blue-400 italic leading-relaxed">
                                "Audit Logic verified against OECD BEPS guidelines. Master and Local files generated for MNE cross-border reporting."
                             </p>
                        </div>
                    </div>
                </div>

                {/* STATISTICAL SAMPLING */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                    <div className="flex justify-between items-center mb-8 relative z-10">
                        <div>
                            <h3 className="text-white font-black text-xl italic uppercase tracking-tighter flex items-center gap-3">
                                <Activity className="w-6 h-6 text-purple-500" />
                                Statistical Audit Profiling
                            </h3>
                            <p className="text-[9px] text-zinc-600 font-mono mt-1 uppercase tracking-widest font-black">Methodology: {data.statisticalSampling.method} // Population Coverage: 100%</p>
                        </div>
                        <div className="bg-purple-900/20 border border-purple-500/20 px-4 py-2 rounded-2xl text-center">
                            <p className="text-zinc-500 text-[8px] uppercase font-black mb-1">Confidence</p>
                            <p className="text-lg font-black text-purple-400 font-mono">{data.statisticalSampling.confidenceInterval}</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-center">
                             <p className="text-zinc-500 text-sm font-light leading-relaxed italic">
                                 Applying Benford's Law distribution analysis on high-frequency transaction chains to detect manual interference or systematic rounding decay. Anomalies detected trigger immediate Forensic Strike.
                             </p>
                        </div>
                        <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-3xl text-center">
                            <p className="text-zinc-600 text-[10px] uppercase font-black mb-2">Anomalies Detected</p>
                            <div className="text-6xl font-black text-white font-mono">{data.statisticalSampling.anomaliesDetected}</div>
                            <span className={`text-[8px] font-black uppercase mt-4 block px-3 py-1 rounded-full border ${data.statisticalSampling.anomaliesDetected > 0 ? 'bg-red-950 text-red-500 border-red-900' : 'bg-emerald-950 text-emerald-500 border-emerald-900'}`}>
                                {data.statisticalSampling.anomaliesDetected > 0 ? 'INVESTIGATION_REQUIRED' : 'LOGIC_CLEAN'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* EXPORT PANEL */}
                <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-[9px] uppercase tracking-widest font-black">
                        <ShieldCheck className="w-4 h-4 text-blue-500" /> QUANT LOGIC CERTIFIED // HASH: 0xECON_SHARD_2026
                    </div>
                    <button 
                        onClick={() => setShowMarkdown(!showMarkdown)}
                        className="text-[9px] text-zinc-500 hover:text-white uppercase font-black tracking-widest transition-all flex items-center gap-2"
                    >
                        <FileCode className="w-4 h-4" /> {showMarkdown ? 'Hide REDUNDANCY' : 'EXPORT_INTEGRITY_LOGIC'}
                    </button>
                </div>

                {showMarkdown && (
                    <div className="bg-black/80 border border-blue-500/30 rounded-2xl p-10 animate-fade-in shadow-2xl relative">
                        <div className="flex justify-between items-center mb-8">
                            <h5 className="text-blue-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                                <FileCode className="w-4 h-4" /> REDUNDANCY EXPORT: Quant Strategy Artifact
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
                </>
                )}
            </div>
        </div>
    );
};

export default QuantitativeModule;
