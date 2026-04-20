/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


/**
 * PI NETWORK SERVICE (Sovereign Settlement Layer)
 * -----------------------------------------------
 * This service handles authentication and payments via the Pi Network SDK.
 * It integrates with the Sovereign Vault for cryptographic anchoring.
 */

declare global {
  interface Window {
    Pi: any;
  }
}

export interface PiUser {
  uid: string;
  username: string;
}

export interface PiPaymentResult {
  paymentId: string;
  txid: string;
  amount: number;
}

class PiService {
  private initialized = false;

  /**
   * Initialize the Pi SDK.
   * Must be called before any other Pi Network operations.
   */
  async init() {
    if (this.initialized) return;
    
    try {
      if (window.Pi) {
        await window.Pi.init({ version: "2.0", sandbox: true });
        this.initialized = true;
        console.log("[PI_SDK] Initialized successfully.");
      } else {
        console.warn("[PI_SDK] Pi SDK not found in window.");
      }
    } catch (error) {
      console.error("[PI_SDK] Initialization failed:", error);
    }
  }

  /**
   * Authenticate the user with Pi Network.
   */
  async authenticate(): Promise<PiUser | null> {
    if (!this.initialized) await this.init();
    
    try {
      const scopes = ['username', 'payments'];
      const onIncompletePaymentFound = (payment: any) => {
        console.log("[PI_SDK] Incomplete payment found:", payment);
        // In a real app, you'd handle this by notifying your server to verify the payment
      };

      const auth = await window.Pi.authenticate(scopes, onIncompletePaymentFound);
      console.log("[PI_SDK] Auth success:", auth.user);
      return auth.user;
    } catch (error) {
      console.error("[PI_SDK] Auth failed:", error);
      return null;
    }
  }

  /**
   * Create a Pi Network payment for the Sovereign TechReg Fee.
   * @param amount The amount in Pi.
   * @param memo The payment memo.
   */
  async createPayment(amount: number, memo: string): Promise<PiPaymentResult | null> {
    if (!this.initialized) await this.init();

    try {
      const paymentData = {
        amount: amount,
        memo: memo,
        metadata: { type: "SOVEREIGN_TECHREG_FEE" }
      };

      const callbacks = {
        onReadyForServerApproval: async (paymentId: string) => {
          console.log("[PI_SDK] Payment ready for server approval:", paymentId);
          // Notify our server to approve the payment
          await fetch('/api/vault/payment/pi/approve', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ paymentId })
          });
        },
        onReadyForServerCompletion: async (paymentId: string, txid: string) => {
          console.log("[PI_SDK] Payment ready for server completion:", paymentId, txid);
          // Notify our server to complete the payment and anchor it
          const response = await fetch('/api/vault/payment/pi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ paymentId, txid, amount })
          });
          const result = await response.json();
          console.log("[PI_SDK] Server completion response:", result);
        },
        onCancel: (paymentId: string) => {
          console.log("[PI_SDK] Payment cancelled:", paymentId);
        },
        onError: (error: Error, payment?: any) => {
          console.error("[PI_SDK] Payment error:", error, payment);
        }
      };

      const payment = await window.Pi.createPayment(paymentData, callbacks);
      return {
        paymentId: payment.identifier,
        txid: payment.transaction.txid,
        amount: payment.amount
      };
    } catch (error) {
      console.error("[PI_SDK] Payment creation failed:", error);
      return null;
    }
  }
}

export const piService = new PiService();
