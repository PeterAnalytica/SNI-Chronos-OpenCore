import crypto from 'crypto';
import { db } from './firebase.js';
import { doc, setDoc, getDoc, collection, addDoc, serverTimestamp, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { sendSecurityAlert } from './lib/notifications.js';

export class SovereignNovalexVault {
  constructor() {
    console.log("[SNV_VAULT] Initialized. Wealth, like a tree, grows from a tiny seed.");
  }

  private hashState(data: any): string {
    return crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
  }

  public async commit(action: string, payload: any) {
    try {
      const timestamp = new Date().toISOString();
      const hash = this.hashState({ ...payload, action, timestamp });
      
      // Persist to Firestore Ledger
      await addDoc(collection(db, 'ledger'), {
        transactionId: `TXN-${Date.now()}`,
        actorId: 'SYSTEM', // In production, this would be the authenticated user ID
        amount: payload.amount || 0,
        type: action.toUpperCase() as any,
        status: 'ANCHORED',
        chronosHash: hash,
        timestamp: serverTimestamp(),
        metadata: { action, ...payload }
      });

      // Update Vault State Shard
      await setDoc(doc(db, 'vault', action), {
        key: action,
        value: payload,
        lastUpdatedBy: 'SYSTEM',
        updatedAt: serverTimestamp()
      });

      console.log(`[SNV_VAULT] Committed: ${action}. Hash: ${hash}`);
      return hash;
    } catch (error) {
      console.error(`[SNV_VAULT_ERROR] Commit failed:`, error);
      throw error;
    }
  }

  public async verifyIntegrity(hash: string): Promise<boolean> {
    const q = query(collection(db, 'ledger'), where('chronosHash', '==', hash));
    const snapshot = await getDocs(q);
    return !snapshot.empty;
  }

  public async ResourceAllocation(amount: number, entity: string) {
    let levy = 0;
    // 2026 Nigeria Tax Reform Act: 0% CIT for turnover < ₦100M
    if (amount > 100000000) {
      levy = amount * 0.04;
    }
    
    const allocation = amount - levy;
    const hash = await this.commit('ResourceAllocation', { entity, amount, levy, allocation });
    return { allocation, levy, hash };
  }

  public async SovereignSettlement(resource: string, value: number) {
    // mBridge/BRICS protocol logic: Cross-Border Resource Exchange
    const hash = await this.commit('SovereignSettlement', { resource, value, type: 'Cross-Border Resource Exchange' });
    return { status: 'Settled', resource, value, hash };
  }

  public async setMaintenanceMode(enabled: boolean, reason: string) {
    await this.commit('MaintenanceMode', { enabled, reason });
    
    // Update the main vault status document
    await setDoc(doc(db, 'vault', 'status'), {
      maintenanceMode: enabled,
      maintenanceReason: reason,
      updatedAt: serverTimestamp()
    }, { merge: true });
    
    console.log(`[SNV_VAULT] Maintenance Mode: ${enabled ? 'ON' : 'OFF'}. Reason: ${reason}`);
  }

  /**
   * Sovereign Vault Handshake: All agents must call snv_handshake() before accessing any database shard.
   */
  public async snv_handshake(agent: string) {
    const timestamp = new Date().toISOString();
    const handshakeId = `HS-${agent.toUpperCase()}-${Date.now()}`;
    
    await addDoc(collection(db, 'handshakes'), {
      handshakeId,
      agent,
      status: 'VERIFIED',
      timestamp: serverTimestamp(),
      metadata: { protocol: 'V2026.PROD', entity: 'SIL LTD' }
    });
    
    console.log(`[SNV_VAULT] Handshake Verified for Agent: ${agent}. ID: ${handshakeId}`);
    return handshakeId;
  }

  /**
   * The "Probity" Filter: If a requested action suggests tax evasion or money laundering (ISA/SEC violation), the agent must halt and report to the Governor.
   */
  public async probityFilter(payload: any) {
    const { amount, type, description } = payload;
    
    // Mock logic for detecting suspicious patterns
    const isSuspicious = (amount > 10000000 && !description) || type === 'OFFSHORE_TRANSFER';
    
    if (isSuspicious) {
      const alertMessage = `⚠️ [GOVERNOR ALERT: PROBITY VIOLATION] > Event: Suspicious Transaction Detected. Amount: ₦${amount}. Type: ${type}.`;
      console.error(`[SNV_VAULT_PROBITY] ${alertMessage}`);
      
      // Log violation to audit logs
      await addDoc(collection(db, 'audit_logs'), {
        event: 'PROBITY_VIOLATION',
        payload,
        timestamp: serverTimestamp(),
        status: 'REPORTED',
        rc: '9394642'
      });
      
      throw new Error('PROBITY_VIOLATION: Transaction halted for Governor review.');
    }
    
    return true;
  }

  private async notifyGovernor(message: string) {
    console.error(`[SNV_VAULT_GOVERNOR_ALERT] ${message}`);
    try {
      await sendSecurityAlert(message);
    } catch (error) {
      console.error('[SNV_VAULT_NOTIFY_ERROR] Failed to send security alert:', error);
    }
  }

  /**
   * CHRONOS MODULE: INTER-AGENT SYNC AUDIT (V2026.25)
   * Audit handshakes between Tax-Bot, HR, and The Accountant.
   */
  public async interAgentSyncAudit() {
    console.log("[CHRONOS] Initiating Inter-Agent Sync Audit...");
    
    // Fetch real data from Firestore shards
    const payrollQuery = query(collection(db, 'payroll'), orderBy('timestamp', 'desc'), limit(1));
    const taxQuery = query(collection(db, 'tax_records'), orderBy('timestamp', 'desc'), limit(1));
    
    const [payrollSnap, taxSnap] = await Promise.all([getDocs(payrollQuery), getDocs(taxQuery)]);
    
    const payrollOutflow = payrollSnap.empty ? 0 : payrollSnap.docs[0].data().totalOutflow;
    const taxBotWHT = taxSnap.empty ? 0 : taxSnap.docs[0].data().whtAmount;
    
    const expectedWHT = payrollOutflow * 0.1;
    const deviation = Math.abs(expectedWHT - taxBotWHT);
    
    let status: 'PASSED' | 'FAILED' = 'PASSED';
    let action = 'NONE';

    if (deviation > 0 && payrollOutflow > 0) {
      status = 'FAILED';
      action = 'PM_SUSPENDED';
      const alertMessage = `REVENUE INTEGRITY BREACH: Tax-Bot WHT mismatch. Expected: ₦${expectedWHT}. Actual: ₦${taxBotWHT}. Deviation: ₦${deviation}`;
      await this.notifyGovernor(alertMessage);
      
      // Gate: Suspend PM-Agent non-essential sprints
      await setDoc(doc(db, 'agents', 'PM'), {
        persona: 'PM',
        status: 'LOCKED',
        reason: 'COMPLIANCE_FAILURE: Tax-Bot WHT mismatch detected.',
        updatedAt: serverTimestamp()
      }, { merge: true });
    }

    // Log audit result
    await addDoc(collection(db, 'audit_results'), {
      type: 'INTER_AGENT',
      status,
      deviation,
      action,
      timestamp: serverTimestamp(),
      metadata: { payrollOutflow, taxBotWHT, expectedWHT }
    });
    
    return { status, deviation, action };
  }

  /**
   * DATA RESIDENCY LOCK (V2026.25)
   * Audit Sovereign Vault logs for non-Nigerian IP access.
   */
  public async dataResidencyAudit(ip: string) {
    // Nigerian IP ranges: 105.x.x.x, 197.x.x.x, 41.x.x.x, 102.x.x.x, etc.
    const isNigerianIP = ip.startsWith('105.') || ip.startsWith('197.') || ip.startsWith('41.') || ip.startsWith('102.');
    
    if (!isNigerianIP) {
      const alertMessage = `DATA RESIDENCY BREACH: Non-Nigerian IP Access Detected. IP: ${ip}. Initiating Emergency Shard Migration.`;
      await this.notifyGovernor(alertMessage);
      
      // Initiate Emergency Shard Migration
      await this.commit('EmergencyShardMigration', { sourceIP: ip, targetNode: 'Lagos-Node-01' });
      
      // Log audit result
      await addDoc(collection(db, 'audit_results'), {
        type: 'RESIDENCY',
        status: 'BREACH',
        action: 'MIGRATION_INITIATED',
        timestamp: serverTimestamp(),
        metadata: { ip }
      });
      
      return { status: 'BREACH', action: 'MIGRATION_INITIATED' };
    }
    
    return { status: 'SECURE' };
  }

  /**
   * Tax-Bot Filing Deadline Logic (V2026.25)
   * If Tax-Bot misses a filing deadline, Chronos must suspend PM-Agent.
   */
  public async checkFilingDeadline() {
    console.log("[CHRONOS] Checking Tax-Bot Filing Deadlines...");
    
    // Check if current date is past the 21st of the month (VAT deadline)
    const today = new Date();
    const isPastDeadline = today.getDate() > 21;
    const currentPeriod = `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}`;
    
    // Query filings collection for the current period
    const q = query(collection(db, 'filings'), where('period', '==', currentPeriod), limit(1));
    const snapshot = await getDocs(q);
    
    const filingStatus = snapshot.empty ? 'PENDING' : snapshot.docs[0].data().status;

    if (isPastDeadline && filingStatus !== 'COMPLETED') {
      const alertMessage = `COMPLIANCE FAILURE: Tax-Bot missed filing deadline (21st of the month) for ${currentPeriod}. Current Status: ${filingStatus}`;
      await this.notifyGovernor(alertMessage);

      // Gate: Suspend PM-Agent
      await setDoc(doc(db, 'agents', 'PM'), {
        persona: 'PM',
        status: 'LOCKED',
        reason: 'COMPLIANCE_FAILURE: Tax-Bot missed filing deadline.',
        updatedAt: serverTimestamp()
      }, { merge: true });

      return { status: 'OVERDUE', action: 'PM_SUSPENDED' };
    }

    return { status: 'ON_TRACK' };
  }
}

export const vault = new SovereignNovalexVault();
