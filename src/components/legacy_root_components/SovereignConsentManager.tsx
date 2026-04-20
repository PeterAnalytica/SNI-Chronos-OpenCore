/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useCallback } from 'react';
import { ShieldCheck, Lock, Fingerprint, Activity, Globe, ArrowRight, Loader2, Shield } from 'lucide-react';
import { useSovereignHandshake } from '../../hooks/useSovereignHandshake';
import { ASI_Consent_Ledger, ASI_Threat_Level } from '../../types';

/**
 * CHRONOS AUDIT: NDPA 2023 Section 26 // ASI_Consent_Protocol
 * 
 * MANDATE: ASI enforces predictive risk assessment on consent shards. 
 * This component generates the ASI_Consent_Ledger artifact, 
 * anchored to the Aeternas Sovereign Vault (ASV).
 */

interface SovereignConsentManagerProps {
    userId: string;
    onComplete: (seal: string) => void;
}

export const SovereignConsentManager: React.FC<SovereignConsentManagerProps> = ({ userId, onComplete }) => {
    const [consents, setConsents] = useState({
        mauSignIdentity: false,
        forensicAuditData: false,
        crossBorderPortability: false,
    });
    const [isSealing, setIsSealing] = useState(false);
    const { initiateHandshake } = useSovereignHandshake();

    const generateASI_ConsentSeal = async (id: string, options: any): Promise<string> => {
        const timestamp = Date.now();
        const dataToHash = `ASI-${id}-${timestamp}-${JSON.stringify(options)}`;
        const msgUint8 = new TextEncoder().encode(dataToHash);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return `ASI-SEAL-${hashHex.toUpperCase()}`;
    };

    const handleRatify = async () => {
        if (!consents.mauSignIdentity && !consents.forensicAuditData && !consents.crossBorderPortability) {
            alert("NDPA MANDATE: Affirmative consent for at least one shard is required.");
            return;
        }

        setIsSealing(true);
        try {
            const seal = await generateASI_ConsentSeal(userId, consents);
            
            // Commit to ASV as an ASI_Threat_Level CRITICAL Shard
            const ledgerEntry: ASI_Consent_Ledger = {
                userId,
                seal,
                timestamp: Date.now(),
                consents,
                threatLevel: 'CRITICAL' as ASI_Threat_Level
            };

            await initiateHandshake({
                threatLevel: 'CRITICAL' as ASI_Threat_Level,
                origin: 'IKEJA_CORE_01',
                data: ledgerEntry
            });

            onComplete(seal);
        } catch (error) {
            console.error("ASI Consent Failure:", error);
            alert("Intelligence Fracture: Failed to commit consent shard.");
        } finally {
            setIsSealing(false);
        }
    };

    const Toggle = ({ label, description, icon: Icon, checked, onChange }: any) => (
        <div 
            className={`p-6 rounded-3xl border transition-all cursor-pointer group ${checked ? 'bg-emerald-950/20 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.1)]' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'}`}
            onClick={() => onChange(!checked)}
        >
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl border transition-colors ${checked ? 'bg-emerald-600 border-emerald-400 text-black' : 'bg-zinc-800 border-zinc-700 text-zinc-500 group-hover:text-zinc-300'}`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className={`text-sm font-black uppercase tracking-widest ${checked ? 'text-white' : 'text-zinc-400'}`}>{label}</h4>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-wider">{description}</p>
                    </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${checked ? 'border-emerald-500 bg-emerald-500' : 'border-zinc-700 bg-transparent'}`}>
                    {checked && <ShieldCheck className="w-4 h-4 text-black" />}
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-12 max-w-2xl w-full shadow-2xl relative overflow-hidden font-sans">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-transparent to-emerald-500 animate-pulse opacity-50"></div>
            
            <div className="text-center mb-10 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto border border-emerald-500/30">
                    <Shield className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">ASI Consent Portal</h3>
                <p className="text-zinc-500 text-sm font-light leading-relaxed">
                    Under **NDPA 2023 Section 26**, we require specific authorization for Aeternas Sovereign Intelligence to process your fiscal shards.
                </p>
            </div>

            <div className="space-y-4 mb-10">
                <Toggle 
                    label="MauSign Identification" 
                    description="Allow ASI to generate non-repudiable cryptographic seals."
                    icon={Fingerprint}
                    checked={consents.mauSignIdentity}
                    onChange={(v: boolean) => setConsents({...consents, mauSignIdentity: v})}
                />
                <Toggle 
                    label="Forensic Observation" 
                    description="Allow ASI to scan and identify systemic overcharge leakages."
                    icon={Activity}
                    checked={consents.forensicAuditData}
                    onChange={(v: boolean) => setConsents({...consents, forensicAuditData: v})}
                />
                <Toggle 
                    label="Intelligence Portability" 
                    description="Authorize the migration of logic shards between secure nodes."
                    icon={Globe}
                    checked={consents.crossBorderPortability}
                    onChange={(v: boolean) => setConsents({...consents, crossBorderPortability: v})}
                />
            </div>

            <button 
                onClick={handleRatify}
                disabled={isSealing}
                className="w-full py-6 bg-white text-black font-black rounded-3xl transition-all shadow-[0_0_60px_rgba(255,255,255,0.1)] uppercase tracking-[0.4em] text-xs flex items-center justify-center gap-4 group"
            >
                {isSealing ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating ASI Ledger Shard...
                    </>
                ) : (
                    <>
                        [RATIFY & COMMIT TO ASI]
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </>
                )}
            </button>

            <div className="mt-8 flex justify-between items-center px-2">
                <div className="flex items-center gap-2 text-[9px] text-zinc-600 font-mono uppercase tracking-widest">
                    <Lock className="w-3 h-3" /> ASI_THREAT_LEVEL_3 PROTECTED
                </div>
                <div className="text-[9px] text-zinc-700 font-mono uppercase tracking-widest italic">
                    REF: {userId.substring(0, 12)}
                </div>
            </div>
        </div>
    );
};
