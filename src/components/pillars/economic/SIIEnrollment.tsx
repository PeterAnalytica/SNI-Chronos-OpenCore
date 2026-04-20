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
import { SII_Enrollment, CSACertificate } from '../../../types';
import { calculateROI, validateEnrollment, saveEnrollment } from '../../../services/siiService';
import { generateCSACertificate } from '../../../services/certificateService';
import { SII_CURRICULUM, SOVEREIGN_AUDIT_LICENSE } from '../../../constants';
import { CheckCircle, Download, Loader2 } from 'lucide-react';

export const SIIEnrollment: React.FC = () => {
    const [enrollment, setEnrollment] = useState<SII_Enrollment>({
        userId: 'user-123',
        rcNumber: '',
        professionalId: '',
        paymentStatus: 'PENDING',
        enrolledAt: Date.now()
    });
    const [agreed, setAgreed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [certificateUrl, setCertificateUrl] = useState<string | null>(null);
    const roi = calculateROI(500000);

    const handleEnroll = async () => {
        if (!agreed) {
            alert('You must agree to the Sovereign Audit License Agreement.');
            return;
        }
        if (validateEnrollment(enrollment)) {
            setIsSubmitting(true);
            try {
                // 1. Save Enrollment (Simulated Supabase call)
                // await saveEnrollment(enrollment); 
                
                // 2. Generate Certificate
                const cert: CSACertificate = {
                    id: `CSA-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
                    userId: enrollment.userId,
                    auditorId: enrollment.userId,
                    auditorName: `Auditor ${enrollment.professionalId}`,
                    issueDate: new Date().toISOString(),
                    expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
                    hash: `0x${Math.random().toString(16).substring(2, 64)}`,
                    pqcSignature: `FIPS-204-ML-KEM-${Math.random().toString(16).substring(2, 32)}`,
                    ledgerHash: `0x${Math.random().toString(16).substring(2, 64)}`
                };
                
                const url = await generateCSACertificate(cert);
                setCertificateUrl(url);
                alert('Enrollment successful! Your Sovereign Audit Certificate has been generated.');
            } catch (error) {
                console.error('Enrollment error:', error);
                alert('Enrollment failed. Please check your connection to the Sovereign Vault.');
            } finally {
                setIsSubmitting(false);
            }
        } else {
            alert('Please provide valid RC Number and Professional ID.');
        }
    };

    return (
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-white">
            <h2 className="text-2xl font-bold mb-4">Certified Sovereign Auditor (CSA) Track</h2>
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Curriculum</h3>
                <div className="space-y-2">
                    {SII_CURRICULUM.map((m, i) => (
                        <div key={i} className="p-3 bg-zinc-800 rounded">
                            <p className="font-bold">Phase {m.phase}: {m.title}</p>
                            <p className="text-sm text-zinc-400">{m.skill}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mb-6 p-4 bg-zinc-800 rounded-lg">
                <h3 className="text-lg font-semibold">ROI Calculator</h3>
                <p>Tuition: ₦500,000</p>
                <p>Leaks needed to pay off in 30 days: <span className="font-bold text-cyan-400">{roi.leaksNeeded}</span></p>
            </div>
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Sovereign Audit License Agreement</h3>
                <pre className="p-4 bg-black rounded text-xs text-zinc-400 overflow-x-auto whitespace-pre-wrap mb-2">
                    {SOVEREIGN_AUDIT_LICENSE}
                </pre>
                <label className="flex items-center gap-2">
                    <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                    I agree to the Sovereign Audit License Agreement
                </label>
            </div>
            <div className="space-y-4">
                <input 
                    type="text" 
                    placeholder="RC Number" 
                    className="w-full p-2 bg-zinc-700 rounded"
                    value={enrollment.rcNumber}
                    onChange={e => setEnrollment({...enrollment, rcNumber: e.target.value})}
                />
                <input 
                    type="text" 
                    placeholder="Professional ID" 
                    className="w-full p-2 bg-zinc-700 rounded"
                    value={enrollment.professionalId}
                    onChange={e => setEnrollment({...enrollment, professionalId: e.target.value})}
                />
                <button 
                    onClick={handleEnroll}
                    disabled={isSubmitting}
                    className="w-full p-2 bg-cyan-600 rounded font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Enroll via Sovereign Vault'}
                </button>

                {certificateUrl && (
                    <div className="mt-4 p-4 bg-emerald-900/20 border border-emerald-500/50 rounded-lg flex flex-col items-center gap-4">
                        <div className="flex items-center gap-2 text-emerald-400 font-bold">
                            <CheckCircle className="w-5 h-5" />
                            Certificate Generated
                        </div>
                        <a 
                            href={certificateUrl} 
                            download="CSA_Certificate.pdf"
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 rounded-lg text-sm font-bold hover:bg-emerald-500 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            Download Certificate
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};
