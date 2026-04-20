/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import { jsPDF } from 'jspdf';
import { CSACertificate } from '../types';
import { CERTIFICATE_TEMPLATE_METADATA } from '../constants';

/**
 * @module CertificateService
 * MANDATE: Generate PQC-signed (FIPS 204) Certificates for Sovereign Auditors.
 */

export const generateCSACertificate = async (certificate: CSACertificate): Promise<string> => {
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });

    // Background
    doc.setFillColor(5, 5, 5);
    doc.rect(0, 0, 297, 210, 'F');

    // Border
    doc.setDrawColor(212, 175, 55); // NIGERIAN_GOLD
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);

    // Header
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(30);
    doc.text('CERTIFICATE OF SOVEREIGN AUDIT', 148.5, 40, { align: 'center' });

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.text('This is to certify that', 148.5, 60, { align: 'center' });

    doc.setFontSize(24);
    doc.text(certificate.auditorName || 'Unknown Auditor', 148.5, 80, { align: 'center' });

    doc.setFontSize(14);
    doc.text('has successfully completed the', 148.5, 95, { align: 'center' });

    doc.setFontSize(18);
    doc.text(CERTIFICATE_TEMPLATE_METADATA.title, 148.5, 110, { align: 'center' });

    doc.setFontSize(12);
    doc.setTextColor(150, 150, 150);
    doc.text(`Issued on: ${new Date(certificate.issueDate).toLocaleDateString()}`, 148.5, 130, { align: 'center' });
    doc.text(`Certificate ID: ${certificate.id}`, 148.5, 140, { align: 'center' });

    // PQC Signature & Ledger Hash
    doc.setFontSize(8);
    doc.setTextColor(80, 80, 80);
    doc.text(`PQC SIGNATURE (FIPS 204): ${certificate.pqcSignature}`, 148.5, 160, { align: 'center' });
    doc.text(`LEDGER HASH (CHRONOS): ${certificate.ledgerHash}`, 148.5, 170, { align: 'center' });

    // Footer
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(10);
    doc.text(CERTIFICATE_TEMPLATE_METADATA.issuer, 148.5, 190, { align: 'center' });

    return doc.output('datauristring');
};
