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
    Grid, Truck, ShoppingCart, Heart, Search, 
    ArrowRight, Plug, Check, ExternalLink 
} from 'lucide-react';
import { IntegratedApp } from '../../types';

const MOCK_APPS: IntegratedApp[] = [
    { id: '1', name: 'GIG Logistics', category: 'LOGISTICS', status: 'AVAILABLE', description: 'Schedule pickups and track deliveries directly from Aeternas.', icon: 'GIG', permissionLevel: 'PAYMENT_INITIATION' },
    { id: '2', name: 'Reliance HMO', category: 'HEALTH', status: 'CONNECTED', description: 'Manage health benefits and telemedicine.', icon: 'REL', permissionLevel: 'READ_ONLY' },
    { id: '3', name: 'Jumia Prime', category: 'COMMERCE', status: 'AVAILABLE', description: 'Priority delivery and exclusive deals.', icon: 'JM', permissionLevel: 'PAYMENT_INITIATION' },
    { id: '4', name: 'Ikeja Electric', category: 'UTILITY', status: 'CONNECTED', description: 'Auto-top up prepaid meters.', icon: 'IE', permissionLevel: 'PAYMENT_INITIATION' },
    { id: '5', name: 'Cowrywise', category: 'COMMERCE', status: 'AVAILABLE', description: 'Sync investment portfolios.', icon: 'CW', permissionLevel: 'READ_ONLY' },
];

const NexusMarketplace: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredApps = MOCK_APPS.filter(app => 
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        app.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans">
             {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Grid className="w-5 h-5 text-cyan-500" />
                        Nexus Marketplace
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">INTEGRATION HUB • SUPER APP GATEWAY</p>
                </div>
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                    <input 
                        type="text" 
                        placeholder="Find Apps..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:border-cyan-500/50 w-64 transition-colors"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {/* Categories */}
                <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                     <button className="px-4 py-2 bg-zinc-800 rounded-full text-white text-xs font-bold hover:bg-cyan-900/50 transition-colors whitespace-nowrap">All Apps</button>
                     <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 text-xs hover:text-white transition-colors whitespace-nowrap">Logistics</button>
                     <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 text-xs hover:text-white transition-colors whitespace-nowrap">Healthcare</button>
                     <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 text-xs hover:text-white transition-colors whitespace-nowrap">Utilities</button>
                </div>

                {/* App Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredApps.map((app) => (
                        <div key={app.id} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 hover:border-cyan-500/30 transition-all group relative">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center font-bold text-white text-lg">
                                    {app.icon}
                                </div>
                                {app.status === 'CONNECTED' ? (
                                    <span className="flex items-center gap-1 text-[10px] text-emerald-500 font-mono bg-emerald-500/10 px-2 py-1 rounded">
                                        <Check className="w-3 h-3" /> LINKED
                                    </span>
                                ) : (
                                    <button className="p-2 bg-zinc-800 rounded-full hover:bg-cyan-600 hover:text-white transition-colors">
                                        <Plug className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                                    </button>
                                )}
                            </div>

                            <h4 className="text-white font-bold text-sm mb-1">{app.name}</h4>
                            <p className="text-xs text-zinc-500 h-10 mb-4">{app.description}</p>
                            
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-[10px] text-zinc-600 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                                    {app.category}
                                </span>
                                {app.permissionLevel === 'PAYMENT_INITIATION' && (
                                     <span className="text-[10px] text-yellow-600 bg-yellow-950/20 px-2 py-0.5 rounded border border-yellow-900/30">
                                        PAYMENTS
                                     </span>
                                )}
                            </div>

                            <button className="w-full py-2 border border-zinc-700 rounded text-xs text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors flex items-center justify-center gap-2">
                                Open App <ExternalLink className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Integration Promo */}
                <div className="mt-8 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl p-8 text-center">
                    <h3 className="text-white font-bold text-lg mb-2">Are you a Developer?</h3>
                    <p className="text-zinc-400 text-sm max-w-lg mx-auto mb-6">
                        Build on the Aeternas Sovereign OS. Access Payment Rails, Identity Verification, and Tax Logic via our secure API.
                    </p>
                    <button className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg text-sm transition-colors">
                        View API Documentation
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NexusMarketplace;
