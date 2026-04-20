/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { useEffect, useCallback } from 'react';

export const useSystemHooks = () => {
    const triggerAuditMode = useCallback(() => {
        window.dispatchEvent(new CustomEvent('SYSTEM_STATE_CHANGE', { detail: 'AUDIT_MODE' }));
    }, []);

    return { triggerAuditMode };
};

export const useSystemStateListener = (onStateChange: (state: string) => void) => {
    useEffect(() => {
        const handleStateChange = (event: Event) => {
            const customEvent = event as CustomEvent<string>;
            onStateChange(customEvent.detail);
        };

        window.addEventListener('SYSTEM_STATE_CHANGE', handleStateChange);
        return () => window.removeEventListener('SYSTEM_STATE_CHANGE', handleStateChange);
    }, [onStateChange]);
};
