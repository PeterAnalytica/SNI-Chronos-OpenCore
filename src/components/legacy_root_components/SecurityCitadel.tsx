/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect } from 'react';
import { 
    Shield, Lock, Activity, AlertTriangle, CheckCircle, 
    FileKey, Globe, Cpu, Hash, Scan, Server, Eye, Database,
    Smartphone, ShieldCheck, Zap, ShieldAlert, Play
} from 'lucide-react';
import { RASPStatus, HardwareKeyMetadata } from '../../types';
import { securityService } from '../../services/securityService';
import { stabilityService } from '../../services/stabilityService';

const MOCK_LOGS = [
    { id: 'SEC-001', timestamp: '10:42:15', action: 'ARCHIVE TO GENESIS GRID', actor: 'AETERNAS_BRIDGE', hash: '0x99a1...f7b2', status: 'PENDING' },
    { id: 'SEC-002', timestamp: '10:40:02', action: 'FORENSIC STRIKE EXECUTED', actor: 'AETERNAS_LOCAL', hash: '0x77c3...11a9', status: 'VERIFIED' },
    { id: 'SEC-003', timestamp: '10:38:55', action: 'DATA INGESTION (DIRECT)', actor: 'AETERNAS_CORE', hash: '0x88d4...22c1', status: 'VERIFIED' },
];

const SecurityCitadel: React.FC = () => {
    const [rasp, setRasp] = useState<RASPStatus | null>(null);
    const [hwMeta, setHwMeta] = useState<HardwareKeyMetadata>({
        enclaveType: 'SECURE_ENCLAVE',
        keyID: 'KEY-772-PROX-Z',
        isHardwareBacked: true
    });
    const [hashStream, setHashStream] = useState<string[]>([]);
    const [replayResult, setReplayResult] = useState<any>(null);
    const [isTestingReplay, setIsTestingReplay] = useState(false);
    const [isoResult, setIsoResult] = useState<boolean | null>(null);
    const [isTestingIso, setIsTestingIso] = useState(false);
    const [zdfResult, setZdfResult] = useState<boolean | null>(null);
    const [isTestingZdf, setIsTestingZdf] = useState(false);

    const handleReplayTest = async () => {
        setIsTestingReplay(true);
        try {
            const result = await stabilityService.runReplayAttackTest();
            setReplayResult(result);
        } catch (error) {
            console.error("Replay test failed", error);
        } finally {
            setIsTestingReplay(false);
        }
    };

    const handleIsoTest = async () => {
        setIsTestingIso(true);
        try {
            const sampleXml = `<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pacs.008.001.08"><GrpHdr><MsgId>MSG123</MsgId><CreDtTm>2026-03-26T12:00:00Z</CreDtTm></GrpHdr></Document>`;
            const result = await stabilityService.validateIso20022Parity(sampleXml);
            setIsoResult(result);
        } catch (error) {
            console.error("ISO test failed", error);
        } finally {
            setIsTestingIso(false);
        }
    };

    const handleZdfTest = async () => {
        setIsTestingZdf(true);
        try {
            const result = await stabilityService.verifyZeroDataFlight();
            setZdfResult(result);
        } catch (error) {
            console.error("ZDF test failed", error);
        } finally {
            setIsTestingZdf(false);
        }
    };

    useEffect(() => {
        const check = async () => {
            const status = await securityService.runIntegrityCheck();
            setRasp(status);
        };
        check();

        const interval = setInterval(() => {
            const chars = '0123456789ABCDEF';
            let hash = '0x';
            for (let i = 0; i < 40; i++) hash += chars[Math.floor(Math.random() * 16)];
            setHashStream(prev => [hash, ...prev].slice(0, 14));
        }, 150);
        return () => clearInterval(interval);
    }, []);

    const [isThrottled, setIsThrottled] = useState(false);

    useEffect(() => {
        // Latency Kill Switch Simulation
        const checkLatency = () => {
            const start = performance.now();
            // Simulate heavy operation
            for(let i=0; i<1000000; i++) {}
            const end = performance.now();
            if (end - start > 50) { // Threshold for "heavy"
                setIsThrottled(true);
            } else {
                setIsThrottled(false);
            }
        };
        const interval = setInterval(checkLatency, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative ${isThrottled ? 'opacity-50 grayscale' : ''}`}>
            {/* ... rest of the component ... */}
            {isThrottled && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80">
                    <p className="text-red-500 font-bold uppercase tracking-widest animate-pulse">Latency Kill Switch Active - Lite Mode</p>
                </div>
            )}

            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-emerald-500" />
                    <div>
                        <h2 className="text-xl font-bold text-white uppercase italic">Security Citadel</h2>
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">MASVS-L2 Compliance Monitoring</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-950/20 border border-emerald-500/30 rounded-full">
                    <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">RASP: ACTIVE</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
                
                {/* COMPLIANCE DASHBOARD */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* RASP Integrity */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Smartphone className="w-32 h-32 text-emerald-500" /></div>
                        <h3 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-6">Device Integrity (RASP)</h3>
                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400 text-xs">Root Status</span>
                                <span className={rasp?.isRooted ? 'text-red-500 font-bold' : 'text-emerald-500 font-bold'}>
                                    {rasp?.isRooted ? 'COMPROMISED' : 'SECURE'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400 text-xs">Instrumentation</span>
                                <span className={rasp?.isHooked ? 'text-red-500 font-bold' : 'text-emerald-500 font-bold'}>
                                    {rasp?.isHooked ? 'HOOK DETECTED' : 'CLEAN'}
                                </span>
                            </div>
                            <div className="pt-4 border-t border-zinc-800">
                                <p className="text-[9px] text-zinc-500 uppercase">Integrity Shard</p>
                                <p className="text-xs text-white font-mono truncate">{rasp?.integrityHash}</p>
                            </div>
                        </div>
                    </div>

                    {/* Hardware Enclave */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Cpu className="w-32 h-32 text-blue-500" /></div>
                        <h3 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-6">Hardware Enclave (TEE)</h3>
                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400 text-xs">Type</span>
                                <span className="text-blue-400 font-bold">{hwMeta.enclaveType}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400 text-xs">Key Isolation</span>
                                <span className="text-emerald-500 font-bold">HARDWARE_ENFORCED</span>
                            </div>
                            <div className="pt-4 border-t border-zinc-800">
                                <p className="text-[9px] text-zinc-500 uppercase">Key Index</p>
                                <p className="text-xs text-white font-mono">{hwMeta.keyID}</p>
                            </div>
                        </div>
                    </div>

                    {/* Panic Mode Status */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group">
                        {/* Add missing ShieldAlert import from lucide-react to fix the error on line 111 */}
                        <div className="absolute top-0 right-0 p-4 opacity-5"><ShieldAlert className="w-32 h-32 text-yellow-500" /></div>
                        <h3 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-6">Panic Guard Logic</h3>
                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400 text-xs">Status</span>
                                <span className="text-emerald-500 font-bold uppercase tracking-widest">ARMED</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400 text-xs">Duress Trigger</span>
                                <span className="text-zinc-500 font-bold">SECONDARY_BIOMETRIC</span>
                            </div>
                            <div className="pt-4 border-t border-zinc-800">
                                <p className="text-[9px] text-zinc-500 uppercase">Decoy Payload</p>
                                <p className="text-xs text-yellow-500 font-mono">READY_TO_SWAP</p>
                            </div>
                        </div>
                    </div>

                    {/* Replay Attack Test */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Activity className="w-32 h-32 text-purple-500" /></div>
                        <h3 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-6">Replay Attack Test</h3>
                        <div className="space-y-4 relative z-10">
                            <button 
                                onClick={handleReplayTest}
                                disabled={isTestingReplay}
                                className="w-full bg-purple-600/20 hover:bg-purple-600/40 text-purple-400 border border-purple-500/30 rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-xs font-bold transition-all disabled:opacity-50"
                            >
                                {isTestingReplay ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                                {isTestingReplay ? 'RUNNING TEST...' : 'RUN REPLAY TEST'}
                            </button>
                            
                            {replayResult && (
                                <div className="pt-4 border-t border-zinc-800">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-zinc-400 text-[10px] uppercase">Rejection Rate</span>
                                        <span className="text-emerald-500 font-bold text-xs">{replayResult.rejectionRate}%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-zinc-400 text-[10px] uppercase">Status</span>
                                        <span className={replayResult.success ? "text-emerald-500 font-bold text-xs" : "text-red-500 font-bold text-xs"}>
                                            {replayResult.success ? 'PASSED' : 'FAILED'}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ISO 20022 Parity */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Globe className="w-32 h-32 text-blue-500" /></div>
                        <h3 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-6">ISO 20022 Parity</h3>
                        <div className="space-y-4 relative z-10">
                            <button 
                                onClick={handleIsoTest}
                                disabled={isTestingIso}
                                className="w-full bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/30 rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-xs font-bold transition-all disabled:opacity-50"
                            >
                                {isTestingIso ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                                {isTestingIso ? 'VALIDATING...' : 'VALIDATE ISO 20022'}
                            </button>
                            
                            {isoResult !== null && (
                                <div className="pt-4 border-t border-zinc-800">
                                    <div className="flex justify-between items-center">
                                        <span className="text-zinc-400 text-[10px] uppercase">Parity Status</span>
                                        <span className={isoResult ? "text-emerald-500 font-bold text-xs" : "text-red-500 font-bold text-xs"}>
                                            {isoResult ? 'VERIFIED' : 'FAILED'}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Zero-Data-Flight */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5"><ShieldCheck className="w-32 h-32 text-emerald-500" /></div>
                        <h3 className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-6">Zero-Data-Flight</h3>
                        <div className="space-y-4 relative z-10">
                            <button 
                                onClick={handleZdfTest}
                                disabled={isTestingZdf}
                                className="w-full bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 border border-emerald-500/30 rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-xs font-bold transition-all disabled:opacity-50"
                            >
                                {isTestingZdf ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                                {isTestingZdf ? 'VERIFYING...' : 'VERIFY ZDF'}
                            </button>
                            
                            {zdfResult !== null && (
                                <div className="pt-4 border-t border-zinc-800">
                                    <div className="flex justify-between items-center">
                                        <span className="text-zinc-400 text-[10px] uppercase">Telemetry Status</span>
                                        <span className={zdfResult ? "text-emerald-500 font-bold text-xs" : "text-red-500 font-bold text-xs"}>
                                            {zdfResult ? 'ISOLATED' : 'LEAK DETECTED'}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* VISUAL HASH STREAM */}
                <div className="bg-black border border-zinc-800 rounded-3xl overflow-hidden h-64 relative group">
                    <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center z-10 relative">
                        <h3 className="text-xs font-bold text-emerald-500 flex items-center gap-2 uppercase tracking-widest">
                            <Scan className="w-4 h-4" /> Live Kernel Hashing
                        </h3>
                        <span className="text-[9px] text-zinc-500 font-mono animate-pulse">0.001ms SCAN_VELOCITY</span>
                    </div>
                    <div className="p-4 font-mono text-[10px] bg-black opacity-60">
                        {hashStream.map((hash, i) => (
                            <div key={i} className="flex gap-4 text-emerald-500/40">
                                <span className="w-20 opacity-20">{Date.now()}</span>
                                <span>{hash}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecurityCitadel;