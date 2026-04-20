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
    HeartPulse, Scroll, Shield, Activity, Phone, 
    UserCheck, FileCheck 
} from 'lucide-react';
import { PensionAsset } from '../../types';

const MOCK_PENSION: PensionAsset = {
    id: 'P-001',
    name: 'Retirement Savings Account',
    value: 14500000,
    provider: 'Stanbic IBTC Pension',
    rsaPin: 'PEN100299882',
    balance: 14500000,
    lastContribution: '2025-12-15',
    status: 'PENDING_BIO'
};

const HeritageModule: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
            {/* Header - High Contrast, Larger Text for Accessibility */}
            <div className="p-8 border-b border-zinc-700 bg-zinc-900 flex justify-between items-center z-10">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Scroll className="w-6 h-6 text-emerald-400" />
                        Heritage Legacy
                    </h2>
                    <p className="text-sm text-zinc-400 mt-2">PENSION • HEALTH • ESTATE</p>
                </div>
                <div className="flex items-center gap-2 bg-emerald-900/30 px-4 py-2 rounded-lg border border-emerald-500/50">
                    <Shield className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">SECURE MODE</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
                
                {/* Pension Hero - Large Card */}
                <div className="bg-zinc-800 border-2 border-zinc-600 rounded-2xl p-8 mb-8 shadow-xl">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <p className="text-zinc-400 text-sm uppercase font-bold tracking-widest mb-2">Total Pension Balance</p>
                            <h3 className="text-5xl font-bold text-white mb-2">₦{MOCK_PENSION.balance.toLocaleString()}</h3>
                            <p className="text-emerald-400 text-lg flex items-center gap-2">
                                <FileCheck className="w-5 h-5" /> {MOCK_PENSION.provider}
                            </p>
                        </div>
                        
                        {/* Bio-Verification Action */}
                        <div className="bg-black/40 p-6 rounded-xl border border-yellow-500/50 max-w-sm w-full">
                            <div className="flex items-start gap-4">
                                <div className="bg-yellow-500/20 p-3 rounded-full">
                                    <UserCheck className="w-8 h-8 text-yellow-500" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg">Verification Required</h4>
                                    <p className="text-zinc-400 text-sm mb-4">Please verify you are alive to receive next month's payment.</p>
                                    <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-lg transition-colors">
                                        START FACE SCAN
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Health & Safety Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-zinc-800 border border-zinc-700 p-6 rounded-xl hover:border-blue-500 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-blue-900/50 p-3 rounded-full group-hover:bg-blue-600 transition-colors">
                                <HeartPulse className="w-8 h-8 text-blue-400 group-hover:text-white" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-xl">Health Insurance</h4>
                                <p className="text-zinc-400">AXA Mansard - Platinum</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center bg-black/20 p-3 rounded">
                            <span className="text-zinc-400">Status</span>
                            <span className="text-emerald-400 font-bold">ACTIVE</span>
                        </div>
                    </div>

                    <div className="bg-zinc-800 border border-zinc-700 p-6 rounded-xl hover:border-red-500 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-red-900/50 p-3 rounded-full group-hover:bg-red-600 transition-colors">
                                <Phone className="w-8 h-8 text-red-400 group-hover:text-white" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-xl">Emergency Contact</h4>
                                <p className="text-zinc-400">Son: +234 809 999 9999</p>
                            </div>
                        </div>
                        <button className="w-full py-2 bg-red-900/30 text-red-400 font-bold rounded border border-red-900/50 hover:bg-red-900 hover:text-white">
                            SEND S.O.S ALERT
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HeritageModule;
