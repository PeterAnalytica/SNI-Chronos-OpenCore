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
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { RevenueMetrics } from '../../../types';
import { fetchRevenueMetrics } from '../../../services/siiService';
import { Loader2 } from 'lucide-react';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export const SIIRevenueDashboard: React.FC = () => {
    const [metrics, setMetrics] = useState<RevenueMetrics | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadMetrics = async () => {
            try {
                const data = await fetchRevenueMetrics();
                setMetrics(data);
            } catch (error) {
                console.error('Failed to fetch revenue metrics:', error);
            } finally {
                setIsLoading(false);
            }
        };
        loadMetrics();
    }, []);

    if (isLoading) {
        return (
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-white flex items-center justify-center h-[400px]">
                <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            </div>
        );
    }

    if (!metrics) return null;

    if (!hasValidKey) {
        return (
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-white">
                <h2>Google Maps API Key Required for Heatmap</h2>
                <p>Please configure GOOGLE_MAPS_PLATFORM_KEY in Settings to Secrets.</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-white">
            <h2 className="text-2xl font-bold mb-6">SII Revenue Portal (Licensor View)</h2>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-zinc-800 rounded-lg">
                    <p className="text-sm text-zinc-400">Total Licensed Auditors</p>
                    <p className="text-3xl font-bold text-cyan-400">{metrics.totalAuditors}</p>
                </div>
                <div className="p-4 bg-zinc-800 rounded-lg">
                    <p className="text-sm text-zinc-400">Total Commission (NGN)</p>
                    <p className="text-3xl font-bold text-emerald-400">₦{((metrics.totalCommissionNgn || 0) / 1000000).toFixed(1)}M</p>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Commission Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[{ name: 'Commission', value: metrics.totalCommissionNgn || 0 }]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="name" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip contentStyle={{ backgroundColor: '#18181b', border: 'none' }} />
                        <Bar dataKey="value" fill="#10b981" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="h-[400px] w-full rounded-lg overflow-hidden">
                <APIProvider apiKey={API_KEY} version="weekly">
                    <Map
                        defaultCenter={{ lat: 9.0, lng: 8.0 }}
                        defaultZoom={6}
                        mapId="SII_HEATMAP"
                    >
                        {(metrics.heatmapData || []).map((d, i) => (
                            <AdvancedMarker key={i} position={{ lat: d.lat, lng: d.lng }}>
                                <Pin background="#ef4444" glyphColor="#fff" />
                            </AdvancedMarker>
                        ))}
                    </Map>
                </APIProvider>
            </div>
        </div>
    );
};
