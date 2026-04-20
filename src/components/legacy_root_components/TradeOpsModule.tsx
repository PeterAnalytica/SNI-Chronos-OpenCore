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
    Container, Ship, FileCheck, Anchor, Map, 
    ArrowRightLeft, Package, Clock, ShieldCheck 
} from 'lucide-react';
import { Shipment, TradeFinanceInstrument } from '../../types';

const MOCK_SHIPMENTS: Shipment[] = [
    { id: 'SHP-CN-NG-001', origin: 'Shanghai, CN', destination: 'Apapa, NG', cargo: 'Solar Panels (40ft)', status: 'IN_TRANSIT', valueUsd: 120000, carrier: 'Maersk', eta: '2026-03-15', documents: { bol: true, co: true, invoice: true } },
    { id: 'SHP-IN-AE-002', origin: 'Mumbai, IN', destination: 'Jebel Ali, AE', cargo: 'Textiles', status: 'CUSTOMS_CLEARING', valueUsd: 45000, carrier: 'MSC', eta: '2026-02-20', documents: { bol: true, co: false, invoice: true } },
    { id: 'SHP-US-UK-003', origin: 'Savannah, USA', destination: 'Felixstowe, UK', cargo: 'Auto Parts', status: 'DELIVERED', valueUsd: 250000, carrier: 'Hapag-Lloyd', eta: '2026-02-10', documents: { bol: true, co: true, invoice: true } },
];

const MOCK_FINANCE: TradeFinanceInstrument[] = [
    { id: 'TF-LC-991', type: 'LETTER_OF_CREDIT', counterparty: 'Industrial Bank of China', amount: 120000, currency: 'USD', maturityDate: '2026-04-01', status: 'ACTIVE', smartContractAddress: '0x71...ab' },
    { id: 'TF-INV-221', type: 'INVENTORY_LOAN', counterparty: 'Aeternas Capital', amount: 50000, currency: 'USDT', maturityDate: '2026-03-01', status: 'ACTIVE', smartContractAddress: '0x82...cd' },
];

const TradeOpsModule: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Container className="w-5 h-5 text-blue-500" />
                        TradeOps Global
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">SUPPLY CHAIN • LOGISTICS • TRADE FINANCE</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold font-mono transition-all shadow-lg">
                        <FileCheck className="w-4 h-4" /> ISSUE SMART L/C
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* World Map Visualization Placeholder */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-8 relative overflow-hidden h-64 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover opacity-10 bg-center"></div>
                    <div className="relative z-10 text-center">
                        <div className="inline-flex items-center gap-2 bg-black/60 border border-zinc-700 px-4 py-2 rounded-full mb-4">
                            <Ship className="w-4 h-4 text-blue-400 animate-pulse" />
                            <span className="text-xs text-blue-200 font-mono">3 ACTIVE SHIPMENTS</span>
                        </div>
                        <div className="flex gap-8 text-xs text-zinc-400">
                            <div className="flex flex-col items-center">
                                <span className="text-white font-bold text-lg">14</span>
                                <span>Days to Arrival</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-white font-bold text-lg">$415k</span>
                                <span>Cargo Value</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-emerald-400 font-bold text-lg">100%</span>
                                <span>Doc Compliance</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Live Shipments */}
                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-white font-bold text-sm flex items-center gap-2">
                            <Anchor className="w-4 h-4 text-blue-500" /> Live Manifest
                        </h3>
                        {MOCK_SHIPMENTS.map((shp) => (
                            <div key={shp.id} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-blue-500/30 transition-all">
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className="p-3 bg-zinc-800 rounded-lg">
                                        <Package className="w-6 h-6 text-zinc-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-sm">{shp.cargo}</h4>
                                        <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono mt-1">
                                            <span>{shp.origin}</span>
                                            <ArrowRightLeft className="w-3 h-3" />
                                            <span>{shp.destination}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-right">
                                        <p className="text-[10px] text-zinc-500 uppercase">Value</p>
                                        <p className="text-white font-mono font-bold">${shp.valueUsd.toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-zinc-500 uppercase">Status</p>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                            shp.status === 'DELIVERED' ? 'bg-emerald-900/20 text-emerald-400 border-emerald-900' :
                                            shp.status === 'CUSTOMS_CLEARING' ? 'bg-yellow-900/20 text-yellow-400 border-yellow-900' :
                                            'bg-blue-900/20 text-blue-400 border-blue-900'
                                        }`}>
                                            {shp.status.replace('_', ' ')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Trade Finance & Smart Contracts */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold text-sm flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" /> Trade Finance (DeFi)
                        </h3>
                        {MOCK_FINANCE.map((fin) => (
                            <div key={fin.id} className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-bl-full -z-0"></div>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[9px] text-emerald-500 font-bold border border-emerald-900/50 bg-emerald-900/10 px-2 py-0.5 rounded">
                                            {fin.type.replace('_', ' ')}
                                        </span>
                                        <span className="text-[9px] text-zinc-500 font-mono">{fin.status}</span>
                                    </div>
                                    <h4 className="text-white font-bold text-lg mb-1">
                                        {fin.currency} {fin.amount.toLocaleString()}
                                    </h4>
                                    <p className="text-[10px] text-zinc-400 mb-4 truncate">
                                        Counterparty: {fin.counterparty}
                                    </p>
                                    
                                    {fin.smartContractAddress && (
                                        <div className="bg-black/40 p-2 rounded border border-zinc-800 flex justify-between items-center">
                                            <span className="text-[9px] text-zinc-600 font-mono">CONTRACT</span>
                                            <span className="text-[9px] text-blue-400 font-mono">{fin.smartContractAddress}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        
                        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-xl p-4 text-center">
                            <p className="text-xs text-zinc-300 mb-2">Need Liquidity for Inventory?</p>
                            <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded transition-colors">
                                Apply for Factor Financing
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TradeOpsModule;
