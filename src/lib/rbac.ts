/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { Role } from '../types';

export const PERMISSIONS: Record<Role, string[]> = {
    'ADMIN': ['*'],
    'ARCHITECT': ['read:docs', 'write:docs', 'read:api', 'write:api', 'read:logs'],
    'DEVELOPER': ['read:docs', 'write:docs', 'read:api'],
    'VIEWER': ['read:docs']
};

export const hasPermission = (role: Role, permission: string): boolean => {
    const roles = PERMISSIONS[role];
    if (roles.includes('*')) return true;
    return roles.includes(permission);
};
