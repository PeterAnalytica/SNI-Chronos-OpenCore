/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { AuditLog, Role } from '../types';
import { db } from '../../server/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

export const logAuditEvent = async (userId: string, role: Role, action: string, target: string, details: string) => {
  const auditEntry: Omit<AuditLog, 'id'> = {
    userId,
    role,
    action,
    target,
    timestamp: Timestamp.now().toMillis(),
    details
  };
  
  try {
    console.log(`[AUDIT_LOGGED] ${role} ${userId} performed ${action} on ${target}: ${details}`);
    await addDoc(collection(db, 'auditLogs'), auditEntry);
  } catch (error) {
    console.error('[AUDIT_FAILURE] Failed to write to auditLogs:', error);
  }
};
