/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


export const ALPHA_DATASET = [
  { date: "01/01/2026", desc: "Opening Balance", ref: "OB-2026", debit: 0, credit: 4500000, status: "Clear" },
  { date: "15/01/2026", desc: "FGN Stamp Duty (EMTL) - TRF ₦5,000", ref: "TXN-882", debit: 50, credit: 0, status: "LEAKAGE_DETECTED" },
  { date: "20/01/2026", desc: "SMS Alert Charge (Alert #1290)", ref: "FE-SMS-1", debit: 50, credit: 0, status: "LEAKAGE_DETECTED" },
  { date: "30/01/2026", desc: "Account Maintenance Fee", ref: "FE-001", debit: 1500, credit: 0, status: "Compliance_Pass" },
  { date: "14/03/2026", desc: "Vendor Pymt: Flourish Ltd", ref: "TXN-901", debit: 850000, credit: 0, status: "Clear" },
  { date: "28/03/2026", desc: "Illegal EMTL - Inward ₦2,500", ref: "FE-902", debit: 50, credit: 0, status: "LEAKAGE_DETECTED" },
  { date: "30/03/2026", desc: "Duplicate SMS Charge", ref: "FE-905", debit: 25, credit: 0, status: "LEAKAGE_DETECTED" },
  { date: "05/06/2026", desc: "FX TRF: Raw Materials (Excess Spread)", ref: "FX-8812", debit: 2100000, credit: 0, status: "SPREAD_AUDIT" },
  { date: "12/10/2026", desc: "POS Purchase: Abuja Hub (Failed Reversal)", ref: "POS-221", debit: 150000, credit: 0, status: "REVERSAL_FAILURE" },
  { date: "31/12/2026", desc: "VAT on Illegal Charges", ref: "VAT-12", debit: 142.50, credit: 0, status: "Audit_Complete" }
];
