/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import * as otplib from 'otplib';
const { authenticator } = (otplib as any);
import qrcode from 'qrcode';

export const generateSecret = () => {
  return authenticator.generateSecret();
};

export const generateOtpAuthUrl = (secret: string, email: string) => {
  return authenticator.keyuri(email, 'ASI Sovereign Gateway', secret);
};

export const verifyToken = (token: string, secret: string) => {
  return authenticator.verify({ token, secret });
};

export const generateQrCode = async (otpAuthUrl: string) => {
  return await qrcode.toDataURL(otpAuthUrl);
};
