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
import { X, Landmark, ShieldCheck, Lock, ExternalLink, Globe, Landmark as BankIcon, Check, ArrowRight, Activity, ShieldAlert, RefreshCw } from 'lucide-react';

interface BankLinkModalProps {
    onClose: () => void;
    onConnect: (bankId: string) => void;
}

const NIGERIAN_BANKS = [
    { id: 'GTB', name: 'GTBank (Open Banking Ready)', icon: 'GT' },
    { id: 'ZNB', name: 'Zenith Bank', icon: 'ZN' },
    { id: 'FBN', name: 'FirstBank', icon: 'FB' },
    { id: 'UBA', name: 'United Bank for Africa', icon: 'UB' },
    { id: 'ACC', name: 'Access Bank', icon: 'AC' },
    { id: 'NIBSS', name: 'NIBSS Gateway (National Bridge)', icon: 'NB' },
];

const BankLinkModal: React.FC<BankLinkModalProps> = ({ onClose, onConnect }) => {
    const [selectedBank, setSelectedBank] = useState<string | null>(null);
    const [consent, setConsent] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);

    const handleAction = () => {
        if (!selectedBank || !consent) return;
        setIsConnecting(true);
        // Integrity Check: ASI acts as a Data Consumer (TPRA) under Open Banking 2026 guidelines. No fund-movement permissions are requested.
        setTimeout(() => {
            onConnect(selectedBank);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6 animate-fade-in">
            <div className="bg-zinc-950 border border-zinc-800 rounded-[56px] w-full max-w-2xl overflow-hidden shadow-[0_0_150px_rgba(0,0,0,1)] relative flex flex-col max-h-[90vh]">
                
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
                
                {/* Header */}
                <div className="p-12 pb-6 border-b border-zinc-900 flex justify-between items-start">
                    <div>
                        <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">Connect Institution</h3>
                        <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em] mt-2">DPI Open Banking Protocol // v3.1</p>
                    </div>
                    <button onClick={onClose} className="p-3 hover:bg-zinc-900 rounded-full transition-colors text-zinc-500 hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-12 space-y-10">
                    
                    <div className="space-y-4">
                        <p className="text-zinc-400 text-xs font-black uppercase tracking-widest">Select Access Node</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {NIGERIAN_BANKS.map((bank) => (
                                <button
                                    key={bank.id}
                                    onClick={() => setSelectedBank(bank.id)}
                                    className={`p-5 rounded-3xl border transition-all text-left flex items-center gap-4 group ${
                                        selectedBank === bank.id ? 'bg-emerald-600 border-emerald-400 text-black shadow-lg' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                                    }`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs border ${
                                        selectedBank === bank.id ? 'bg-black/20 border-black/30 text-black' : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                                    }`}>
                                        {bank.icon}
                                    </div>
                                    <span className="text-xs font-bold uppercase tracking-tight">{bank.name}</span>
                                    {selectedBank === bank.id && <Check className="w-4 h-4 ml-auto" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* STATUTORY CONSENT BOX */}
                    <div 
                        className={`p-8 rounded-[32px] border transition-all cursor-pointer ${
                            consent ? 'bg-emerald-950/20 border-emerald-500/50' : 'bg-zinc-900/50 border-zinc-800'
                        }`}
                        onClick={() => setConsent(!consent)}
                    >
                        <div className="flex gap-6">
                            <div className={`mt-1 w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                                consent ? 'bg-emerald-500 border-emerald-500' : 'border-zinc-700'
                            }`}>
                                {consent && <Check className="w-4 h-4 text-black font-black" />}
                            </div>
                            <div className="flex-1 space-y-3">
                                <h4 className={`text-sm font-black uppercase tracking-widest ${consent ? 'text-white' : 'text-zinc-500'}`}>Statutory Consent (NDPA Sec 26)</h4>
                                <p className="text-zinc-500 text-[11px] leading-relaxed font-light">
                                    I hereby authorize **Aeternas Sovereign Intelligence** to maintain a read-only biometric-signed connection to my institution's ledger for forensic auditing and capital restoration. I acknowledge that ASI will **not** move funds or alter balances.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="p-12 pt-0">
                    <button
                        onClick={handleAction}
                        disabled={!selectedBank || !consent || isConnecting}
                        className={`w-full py-6 rounded-[24px] font-black uppercase tracking-[0.4em] text-sm transition-all flex items-center justify-center gap-4 ${
                            selectedBank && consent && !isConnecting
                            ? 'bg-white text-black hover:bg-emerald-500 shadow-2xl scale-100 hover:scale-[1.02]' 
                            : 'bg-zinc-900 text-zinc-700 border border-zinc-800 cursor-not-allowed'
                        }`}
                    >
                        {isConnecting ? (
                            <>
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                HANDSHAKING_OAUTH2...
                            </>
                        ) : (
                            <>
                                [RATIFY INSTITUTIONAL LINK]
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                    <div className="mt-6 text-center">
                        <p className="text-[9px] text-zinc-700 font-mono uppercase tracking-[0.3em]">
                            <Lock className="w-3 h-3 inline mr-1" /> SECURED VIA MAUSIGN ECDSA P-256
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BankLinkModal;
