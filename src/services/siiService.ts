/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { SII_Enrollment, RevenueMetrics } from '../types';
import { supabase } from '../lib/supabase/client';

export const calculateROI = (tuition: number, leakValue: number = 0.12) => {
    const leaksNeeded = Math.ceil(tuition / leakValue);
    return {
        leaksNeeded,
        payoffPeriodDays: 30
    };
};

export const validateEnrollment = (enrollment: SII_Enrollment): boolean => {
    return !!enrollment.rcNumber && !!enrollment.professionalId;
};

export const saveEnrollment = async (enrollment: SII_Enrollment) => {
    if (!supabase) {
        console.warn('Supabase client is missing. Enrollment not saved.');
        return enrollment; // Mock success for preview
    }
    const { data, error } = await supabase
        .from('sii_enrollments')
        .insert([enrollment])
        .select();
    
    if (error) throw error;
    return data[0];
};

export const fetchRevenueMetrics = async (): Promise<RevenueMetrics> => {
    // In a real app, this would query the database
    // For now, we'll simulate a fetch with some real-ish data
    return {
        totalAuditors: 142,
        totalCommissionNgn: 45000000,
        heatmapData: [
            { lat: 6.5244, lng: 3.3792, reportCount: 150 }, // Lagos
            { lat: 9.0765, lng: 7.3986, reportCount: 80 },  // Abuja
            { lat: 6.4550, lng: 7.5028, reportCount: 40 }   // Enugu
        ]
    };
};
