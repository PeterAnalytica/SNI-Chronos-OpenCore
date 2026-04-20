/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

export async function performForensicAudit(region: string, input: string) {
  try {
    const { text } = await generateText({
      model: google('gemini-2.0-flash-thinking-preview'),
      prompt: `Analyze this project/NGO for financial transparency, regulatory alignment (for ${region}), and impact potential: ${input}. Provide a Probity Score (0-100), a Forensic Summary, and a 2-line Impact Statement. Return as JSON.`,
    });

    return JSON.parse(text || '{}');
  } catch (error) {
    console.error('Forensic Audit Error:', error);
    throw new Error('Audit failed');
  }
}
