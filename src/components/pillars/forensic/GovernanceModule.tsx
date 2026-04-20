/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState } from 'react';
import { Gavel, FileText, Loader2, Download, CheckCircle } from 'lucide-react';
import Markdown from 'react-markdown';

const DOC_TYPES = [
    { id: 'BOARD_RESOLUTION', label: 'Board Resolution (CAMA 2020)' },
    { id: 'NDPA_POLICY', label: 'NDPA Privacy Policy (2026)' },
    { id: 'EMPLOYMENT_CONTRACT', label: 'Employment Contract (Labor Law)' },
    { id: 'VAT_FILING_COVER', label: 'FIRS VAT Filing Cover' }
];

export const GovernanceModule: React.FC = () => {
    const [entityName, setEntityName] = useState('');
    const [rcNumber, setRcNumber] = useState('');
    const [docType, setDocType] = useState(DOC_TYPES[0].id);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedDoc, setGeneratedDoc] = useState<string | null>(null);
    const [complianceHash, setComplianceHash] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!entityName || !rcNumber) {
            alert('Please provide Entity Name and RC Number.');
            return;
        }

        setIsGenerating(true);
        setGeneratedDoc(null);
        try {
            const response = await fetch('/api/ai/governance/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    documentType: docType,
                    entityName,
                    rcNumber,
                    context: 'Standard sovereign compliance generation.'
                })
            });

            if (!response.ok) throw new Error('Generation failed');

            const data = await response.json();
            setGeneratedDoc(data.document);
            setComplianceHash(data.compliance_hash);
        } catch (error) {
            console.error('Governance error:', error);
            alert('Failed to generate document. Ensure the Sovereign Governance Engine is online.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-white">
            <div className="flex items-center gap-3 mb-6">
                <Gavel className="w-8 h-8 text-#D4AF37" />
                <h2 className="text-2xl font-bold">Sovereign Governance Engine (SGE)</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-zinc-500 mb-2">Entity Name</label>
                        <input 
                            type="text" 
                            placeholder="e.g. SIL Ltd" 
                            className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:border-#D4AF37 outline-none transition-colors"
                            value={entityName}
                            onChange={e => setEntityName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-zinc-500 mb-2">RC Number</label>
                        <input 
                            type="text" 
                            placeholder="e.g. 9394642" 
                            className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:border-#D4AF37 outline-none transition-colors"
                            value={rcNumber}
                            onChange={e => setRcNumber(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-zinc-500 mb-2">Document Type</label>
                        <select 
                            className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:border-#D4AF37 outline-none transition-colors"
                            value={docType}
                            onChange={e => setDocType(e.target.value)}
                        >
                            {DOC_TYPES.map(t => (
                                <option key={t.id} value={t.id}>{t.label}</option>
                            ))}
                        </select>
                    </div>
                    <button 
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="w-full p-4 bg-#D4AF37 text-black font-black uppercase tracking-widest rounded-lg hover:bg-amber-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Sovereign Document'}
                    </button>
                </div>

                <div className="p-6 bg-zinc-800/50 border border-zinc-700 rounded-xl">
                    <h3 className="text-sm font-black uppercase tracking-widest text-#D4AF37 mb-4">Compliance Mandate</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                        The SGE utilizes agentic reasoning to draft statutory documents compliant with CAMA 2020, NDPA 2026, and the Nigerian Labor Act. Every document is anchored to the Sovereign Vault with a unique compliance hash.
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-emerald-400">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">FIRS/CAC Ready</span>
                    </div>
                </div>
            </div>

            {generatedDoc && (
                <div className="animate-fade-in-up">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <FileText className="w-5 h-5 text-cyan-400" />
                            Generated Document
                        </h3>
                        <div className="flex items-center gap-4">
                            {complianceHash && (
                                <div className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded text-[10px] font-mono text-cyan-500">
                                    HASH: {complianceHash}
                                </div>
                            )}
                            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-xs font-bold hover:bg-zinc-700 transition-colors">
                                <Download className="w-4 h-4" />
                                Export PDF
                            </button>
                        </div>
                    </div>
                    <div className="p-8 bg-white text-black rounded-xl shadow-2xl max-h-[600px] overflow-y-auto prose prose-sm max-w-none">
                        <Markdown>{generatedDoc}</Markdown>
                    </div>
                </div>
            )}
        </div>
    );
};
