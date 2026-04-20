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
import { 
    Landmark, Building, Scale, Eye, Link, 
    AlertTriangle, CheckCircle, TrendingUp, Lock 
} from 'lucide-react';
import { RwaAsset } from '../../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const MOCK_RWAS: RwaAsset[] = [
    { id: '1', name: 'BlackRock USD Institutional Digital Liquidity', ticker: 'BUIDL', type: 'TREASURY_BILL', issuer: 'BLACKROCK', tokenBalance: 500000, tokenPrice: 1.00, realWorldValuation: 1.00, oracleStatus: 'SYNCED', yieldApy: 5.2, jurisdiction: 'USA', taxEvent: 'INCOME_TAX', contractAddress: '0x77...11' },
    { id: '2', name: 'Ondo US Dollar Yield', ticker: 'USDY', type: 'TREASURY_BILL', issuer: 'ONDO', tokenBalance: 125000, tokenPrice: 1.05, realWorldValuation: 1.05, oracleStatus: 'SYNCED', yieldApy: 5.1, jurisdiction: 'USA', taxEvent: 'UNREALIZED_GAIN', contractAddress: '0x88...22' },
    { id: '3', name: 'Paxos Gold', ticker: 'PAXG', type: 'COMMODITY_GOLD', issuer: 'PAXOS', tokenBalance: 12.5, tokenPrice: 2050.00, realWorldValuation: 2048.00, oracleStatus: 'DEPEGGED', yieldApy: 0, jurisdiction: 'UK', taxEvent: 'UNREALIZED_GAIN', contractAddress: '0x99...33' },
    { id: '4', name: 'RealT - 15634 Steel St', ticker: 'REALT-1', type: 'REAL_ESTATE', issuer: 'CENTRIFUGE', tokenBalance: 50, tokenPrice: 54.20, realWorldValuation: 54.20, oracleStatus: 'SYNCED', yieldApy: 9.5, jurisdiction: 'USA', taxEvent: 'INCOME_TAX', contractAddress: '0xAA...BB' },
];

const RWAConsole: React.FC = () => {
    
    const chartData = MOCK_RWAS.map(a => ({
        name: a.ticker,
        value: a.tokenBalance * a.tokenPrice,
        type: a.type
    }));

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Landmark className="w-5 h-5 text-blue-500" />
                        RWA Watchtower
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">REAL WORLD ASSET ACCOUNTING • PROOF OF RESERVE</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase">Total TVL Audited:</span>
                    <span className="text-sm text-emerald-400 font-bold">$657,360.00</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* Oracle Health & Composition */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Building className="w-24 h-24 text-blue-500" />
                        </div>
                        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Portfolio Composition (On-Chain)</h3>
                        <div className="h-48 w-full relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} layout="vertical" margin={{ left: 40 }}>
                                    <XAxis type="number" hide />
                                    <YAxis type="category" dataKey="name" tick={{ fill: '#a1a1aa', fontSize: 10, fontFamily: 'monospace' }} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }}
                                        itemStyle={{ color: '#fff' }}
                                        formatter={(val: number) => `$${val.toLocaleString()}`}
                                    />
                                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.type === 'TREASURY_BILL' ? '#3b82f6' : entry.type === 'COMMODITY_GOLD' ? '#eab308' : '#10b981'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
                        <div>
                            <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Eye className="w-4 h-4 text-emerald-500" /> Oracle Health
                            </h3>
                            <div className="space-y-3">
                                {MOCK_RWAS.map(asset => (
                                    <div key={asset.id} className="flex justify-between items-center text-xs">
                                        <span className="text-zinc-300 font-mono">{asset.ticker}</span>
                                        {asset.oracleStatus === 'SYNCED' ? (
                                            <span className="flex items-center gap-1 text-emerald-500 font-bold bg-emerald-900/20 px-2 py-0.5 rounded border border-emerald-900/30">
                                                <CheckCircle className="w-3 h-3" /> PEGGED
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-yellow-500 font-bold bg-yellow-900/20 px-2 py-0.5 rounded border border-yellow-900/30">
                                                <AlertTriangle className="w-3 h-3" /> {asset.oracleStatus}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-zinc-800 text-[10px] text-zinc-500">
                            Powered by Chainlink PoR & Pyth Network
                        </div>
                    </div>
                </div>

                {/* The Ledger */}
                <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-emerald-500" /> Digital Twin Ledger
                </h3>
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-black/50 text-zinc-500 uppercase tracking-wider font-mono">
                            <tr>
                                <th className="px-6 py-4 font-medium border-b border-zinc-800">Asset Class</th>
                                <th className="px-6 py-4 font-medium border-b border-zinc-800">Issuer / Contract</th>
                                <th className="px-6 py-4 font-medium border-b border-zinc-800">Valuation Gap</th>
                                <th className="px-6 py-4 font-medium border-b border-zinc-800">Yield (APY)</th>
                                <th className="px-6 py-4 font-medium border-b border-zinc-800 text-right">Tax Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/50 font-mono">
                            {MOCK_RWAS.map((asset) => (
                                <tr key={asset.id} className="hover:bg-zinc-800/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded flex items-center justify-center font-bold text-[10px] ${
                                                asset.type === 'TREASURY_BILL' ? 'bg-blue-900/20 text-blue-400 border border-blue-500/30' :
                                                asset.type === 'COMMODITY_GOLD' ? 'bg-yellow-900/20 text-yellow-400 border border-yellow-500/30' :
                                                'bg-emerald-900/20 text-emerald-400 border border-emerald-500/30'
                                            }`}>
                                                {asset.ticker}
                                            </div>
                                            <div>
                                                <p className="text-white font-bold">{asset.name}</p>
                                                <p className="text-[10px] text-zinc-500">{asset.type.replace('_', ' ')}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-zinc-300">{asset.issuer}</p>
                                        <div className="flex items-center gap-1 text-[10px] text-zinc-600 mt-1">
                                            <Link className="w-3 h-3" />
                                            {asset.contractAddress}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div>
                                                <p className="text-zinc-400 text-[10px]">REAL: ${asset.realWorldValuation}</p>
                                                <p className="text-zinc-400 text-[10px]">TOKEN: ${asset.tokenPrice}</p>
                                            </div>
                                            {Math.abs(asset.realWorldValuation - asset.tokenPrice) > 0.05 && (
                                                <AlertTriangle className="w-4 h-4 text-yellow-500 animate-pulse" />
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                                            <TrendingUp className="w-3 h-3" /> {asset.yieldApy}%
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                                            asset.taxEvent === 'INCOME_TAX' ? 'bg-red-900/20 text-red-400 border-red-500/30' :
                                            asset.taxEvent === 'UNREALIZED_GAIN' ? 'bg-blue-900/20 text-blue-400 border-blue-500/30' :
                                            'bg-zinc-800 text-zinc-500 border-zinc-700'
                                        }`}>
                                            {asset.taxEvent.replace('_', ' ')}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 bg-blue-900/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
                    <Lock className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                        <h4 className="text-blue-400 font-bold text-sm">Regulatory Notice</h4>
                        <p className="text-zinc-400 text-xs mt-1">
                            Aeternas provides audit-only visualization for Real World Assets. We do not provide custody or brokerage services. 
                            Values are derived from public Oracles. Tax implications are estimates based on your selected Jurisdiction ({MOCK_RWAS[0].jurisdiction}).
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RWAConsole;
