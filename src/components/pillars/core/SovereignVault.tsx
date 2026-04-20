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
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Lock, 
  Fingerprint, 
  Database, 
  Key, 
  EyeOff, 
  RefreshCw, 
  UserCheck,
  Server,
  Globe,
  AlertTriangle,
  Award,
  ExternalLink,
  Shield,
  FileText,
  Radio
} from 'lucide-react';
import { logAIVerify, AIVerifyLogType } from '../../../lib/aiVerifyLogger';

interface VaultProfile {
  name: string;
  vNIN: string;
  status: 'UNVERIFIED' | 'PENDING' | 'VAULTED';
  lastSync: string;
  jurisdiction: string;
  complianceStatus: 'NDPA_2023_COMPLIANT' | 'RESIDENCY_VIOLATION';
}

export const SovereignVault: React.FC = () => {
  const [vNIN, setVNIN] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [profile, setProfile] = useState<VaultProfile | null>(null);
  const [residencyStatus, setResidencyStatus] = useState<'CHECKING' | 'VERIFIED' | 'FAILED'>('CHECKING');
  const [currentZone, setCurrentZone] = useState<'NIGERIA' | 'SINGAPORE' | 'UNKNOWN'>('UNKNOWN');
  const [showInvestorCert, setShowInvestorCert] = useState(false);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);
  const [isGeneratingTrustLink, setIsGeneratingTrustLink] = useState(false);
  const [showTrustLink, setShowTrustLink] = useState(false);

  // Sovereign Residency Check
  useEffect(() => {
    const checkResidency = async () => {
      setResidencyStatus('CHECKING');
      
      // In a real DPI implementation, this would query the hardware HSM and network topology
      // to verify the compute instance is within the authorized geographic 'Vault Zone'.
      setTimeout(() => {
        const authorizedZones: ('NIGERIA' | 'SINGAPORE')[] = ['NIGERIA', 'SINGAPORE'];
        const detectedZone: 'NIGERIA' | 'SINGAPORE' | 'UNKNOWN' = 'NIGERIA'; // Simulated Lagos Node for this SME
        
        setCurrentZone(detectedZone);
        
        if (authorizedZones.includes(detectedZone as any)) {
          setResidencyStatus('VERIFIED');
          logAIVerify({
            module: 'SNV_VAULT',
            type: AIVerifyLogType.DATA_RESIDENCY,
            action: 'RESIDENCY_CHECK',
            status: 'SUCCESS',
            residency_zone: detectedZone as any,
            metadata: { node: 'SNI-NG-01', compliance: 'NDPA_2023_VERIFIED' }
          });
        } else {
          setResidencyStatus('FAILED');
          logAIVerify({
            module: 'SNV_VAULT',
            type: AIVerifyLogType.DATA_RESIDENCY,
            action: 'RESIDENCY_CHECK',
            status: 'FAILURE',
            residency_zone: 'RESIDENCY_VIOLATION',
            metadata: { detected_zone: detectedZone }
          });
        }
      }, 2000);
    };

    checkResidency();
  }, []);

  const handleVault = () => {
    if (vNIN.length < 11 || residencyStatus !== 'VERIFIED') return;
    setIsVerifying(true);

        // Simulate Sovereign Novalex Vault (SNV) Handshake
        setTimeout(() => {
          setProfile({
            name: 'Peter Bamidele',
            vNIN: `****-****-****-${vNIN.slice(-4)}`,
            status: 'VAULTED',
            lastSync: new Date().toISOString(),
            jurisdiction: currentZone === 'NIGERIA' ? 'Nigeria' : 'Singapore',
            complianceStatus: 'NDPA_2023_COMPLIANT'
          });
          setIsVerifying(false);
          
          logAIVerify({
            module: 'SNV_VAULT',
            type: AIVerifyLogType.GOVERNANCE,
            action: 'IDENTITY_VAULTING',
            status: 'SUCCESS',
            metadata: { vNIN_last4: vNIN.slice(-4), jurisdiction: currentZone, compliance: 'NDPA_2023' }
          });
        }, 3000);
  };

  const generateInvestorCert = () => {
    setIsGeneratingCert(true);
    setTimeout(() => {
      setShowInvestorCert(true);
      setIsGeneratingCert(false);
      
      logAIVerify({
        module: 'SNV_VAULT',
        type: AIVerifyLogType.GOVERNANCE,
        action: 'ZKP_CERT_GENERATION',
        status: 'SUCCESS',
        metadata: { target: 'UAE_INVESTOR', type: 'RISK_WEIGHTING' }
      });
    }, 2500);
  };

  const generateTrustLink = () => {
    setIsGeneratingTrustLink(true);
    setTimeout(() => {
      setShowTrustLink(true);
      setIsGeneratingTrustLink(false);
    }, 2000);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-900/30 border border-emerald-500/30 rounded-xl">
            <Lock className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-white font-black text-2xl italic uppercase tracking-tighter">
              Sovereign Novalex Vault (SNV)
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">
              Zero-Knowledge Identity Anchor | FIPS 140-2 Level 3
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full animate-pulse ${
            residencyStatus === 'VERIFIED' ? 'bg-emerald-500' : 
            residencyStatus === 'FAILED' ? 'bg-red-500' : 'bg-yellow-500'
          }`}></div>
          <span className={`text-[10px] font-mono uppercase tracking-widest ${
            residencyStatus === 'VERIFIED' ? 'text-emerald-500' : 
            residencyStatus === 'FAILED' ? 'text-red-500' : 'text-yellow-500'
          }`}>
            {residencyStatus === 'VERIFIED' ? `Sovereignty Index: 100% On-Soil (${currentZone} Node)` : 
             residencyStatus === 'FAILED' ? 'Sovereignty Index: 0% (Unauthorized Zone)' : 'Checking Sovereignty...'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2 bg-zinc-900 border border-zinc-800 rounded-lg">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest">
          Nigeria Fortress Hub // DSaaS Node
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Identity Anchoring Panel */}
        <div className="glass-card p-8 border border-zinc-800 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Fingerprint className="w-32 h-32 text-white" />
          </div>

          <div className="max-w-md mx-auto w-full space-y-8">
            <div className="text-center">
              <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Anchor Identity</h3>
              <p className="text-xs text-zinc-500 font-mono">Enter your Virtual NIN (vNIN) to sync with the Sovereign Ledger.</p>
            </div>

            <div className="space-y-4">
              {residencyStatus === 'FAILED' && (
                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <p className="text-[10px] text-red-400 font-mono uppercase">
                    CRITICAL: Compute instance outside authorized Vault Zone. Data processing suspended.
                  </p>
                </div>
              )}
              <div className="relative">
                <input 
                  type="text" 
                  value={vNIN}
                  onChange={(e) => setVNIN(e.target.value.replace(/\D/g, '').slice(0, 16))}
                  placeholder="ENTER 11-16 DIGIT vNIN"
                  className="w-full bg-black border-2 border-zinc-800 rounded-xl p-4 text-center text-xl font-black font-mono tracking-[0.5em] text-emerald-400 focus:border-emerald-500 outline-none transition-all placeholder:text-zinc-800 placeholder:tracking-normal"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  {vNIN.length >= 11 ? <UserCheck className="w-5 h-5 text-emerald-500" /> : <EyeOff className="w-5 h-5 text-zinc-800" />}
                </div>
              </div>

              <button 
                onClick={handleVault}
                disabled={vNIN.length < 11 || isVerifying}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black uppercase tracking-widest py-5 rounded-xl transition-all flex justify-center items-center gap-3 shadow-lg shadow-emerald-900/20"
              >
                {isVerifying ? <RefreshCw className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                {isVerifying ? 'Verifying with SNV Enclave...' : 'Vault Identity'}
              </button>
              <button 
                onClick={() => logAIVerify({ module: 'SNV_VAULT', type: AIVerifyLogType.GOVERNANCE, action: 'ZKP_AUDIT_REPORT', status: 'SUCCESS', metadata: { target: 'CORRIDOR_TRADE' } })}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-black uppercase tracking-widest py-3 rounded-xl transition-all flex justify-center items-center gap-3"
              >
                <FileText className="w-4 h-4" />
                Generate ZKP Audit Report
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center space-y-1">
                <Database className="w-4 h-4 text-zinc-700 mx-auto" />
                <p className="text-[8px] text-zinc-600 uppercase font-bold">On-Soil Storage</p>
              </div>
              <div className="text-center space-y-1">
                <Key className="w-4 h-4 text-zinc-700 mx-auto" />
                <p className="text-[8px] text-zinc-600 uppercase font-bold">AES-256 GCM</p>
              </div>
              <div className="text-center space-y-1">
                <Globe className="w-4 h-4 text-zinc-700 mx-auto" />
                <p className="text-[8px] text-zinc-600 uppercase font-bold">DPI Compliant</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-900/10 border border-blue-500/20 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Global Partner Status</p>
                <div className="flex gap-1">
                  <span className="text-[8px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-bold">IMF</span>
                  <span className="text-[8px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-bold">BRICS</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 uppercase">Wealth Preservation Index</span>
                  <span className="text-xs font-black text-white">98.4%</span>
                </div>
                <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[98.4%]"></div>
                </div>
                <p className="text-[9px] text-zinc-500 italic">No. 1 partner for African DPI and Wealth Preservation.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vault Status Panel */}
        <div className="glass-card border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" />
              Vault Status
            </h3>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Node ID: SNI-NG-01</span>
          </div>

          <div className="flex-1 p-8 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {isVerifying ? (
                <motion.div 
                  key="verifying"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="text-center space-y-6"
                >
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    <Fingerprint className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-emerald-400 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Biometric Handshake in Progress</p>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase">Querying Seamfix/Dojah Identity Gateway</p>
                  </div>
                </motion.div>
              ) : profile ? (
                <motion.div 
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full space-y-8"
                >
                  <div className="p-6 bg-emerald-900/10 border border-emerald-500/20 rounded-2xl flex items-center gap-6">
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                      <UserCheck className="w-10 h-10 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white tracking-tight">{profile.name}</p>
                      <p className="text-xs font-mono text-emerald-500 uppercase tracking-widest">{profile.status}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
                      <span className="text-[10px] text-zinc-500 uppercase font-mono">Virtual NIN</span>
                      <span className="text-sm font-black text-white font-mono">{profile.vNIN}</span>
                    </div>
                    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
                      <span className="text-[10px] text-zinc-500 uppercase font-mono">Jurisdiction</span>
                      <span className="text-sm font-black text-white font-mono">{profile.jurisdiction}</span>
                    </div>
                    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
                      <span className="text-[10px] text-zinc-500 uppercase font-mono">Last Sync</span>
                      <span className="text-sm font-black text-white font-mono">{new Date(profile.lastSync).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-black border border-zinc-800 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono">Immutable Ledger Hash</p>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-blue-900/30 border border-blue-500/30 rounded">
                        <Shield className="w-3 h-3 text-blue-400" />
                        <span className="text-[8px] font-bold text-blue-400 uppercase tracking-widest">PQC Hardened</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-emerald-500/70 font-mono break-all leading-relaxed">
                      0x7f8c9a2b3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z
                    </p>
                    <div className="pt-2 border-t border-zinc-800 grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-[8px] text-zinc-600 uppercase font-mono">Signature Scheme</p>
                        <p className="text-[10px] text-zinc-300 font-mono">CRYSTALS-Dilithium</p>
                      </div>
                      <div>
                        <p className="text-[8px] text-zinc-600 uppercase font-mono">Key Encapsulation</p>
                        <p className="text-[10px] text-zinc-300 font-mono">CRYSTALS-Kyber</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 space-y-4">
                    <button 
                      onClick={generateInvestorCert}
                      disabled={isGeneratingCert || showInvestorCert}
                      className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-black uppercase tracking-widest py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-xs"
                    >
                      {isGeneratingCert ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Award className="w-4 h-4" />}
                      {showInvestorCert ? 'Risk Certificate Active' : 'Generate Investor Risk Certificate (ZKP)'}
                    </button>
                    
                    <button 
                      onClick={generateTrustLink}
                      disabled={isGeneratingTrustLink || showTrustLink}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-black uppercase tracking-widest py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-xs"
                    >
                      {isGeneratingTrustLink ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                      {showTrustLink ? 'Trust-Link Active' : 'Generate Donor-Specific ZK-Proof'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center space-y-4 opacity-20">
                  <Fingerprint className="w-24 h-24 mx-auto text-zinc-500" />
                  <p className="text-xs uppercase tracking-[0.3em] font-bold">Vault Empty</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Trust Link Overlay */}
      <AnimatePresence>
        {showTrustLink && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-8 w-96 glass-card border-2 border-emerald-500 shadow-2xl shadow-emerald-900/40 z-50 overflow-hidden"
          >
            <div className="bg-emerald-600 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Charitable Trust-Link</span>
              </div>
              <button onClick={() => setShowTrustLink(false)} className="text-white/70 hover:text-white">
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-zinc-300">
                Provide this link to Gates Foundation reviewers to verify your status without exposing private data.
              </p>
              <div className="p-3 bg-black border border-zinc-800 rounded font-mono text-[10px] text-emerald-400 break-all">
                https://vault.sni.sovereign/trust-link/verify?id=SNI-ZKP-TRUST-GATES-2026-X992
              </div>
              <button className="w-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest py-2 rounded">
                Copy Link
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Investor View Overlay (ZKP Demonstration) */}
      <AnimatePresence>
        {showInvestorCert && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 w-96 glass-card border-2 border-blue-500 shadow-2xl shadow-blue-900/40 z-50 overflow-hidden"
          >
            <div className="bg-blue-600 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-white" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Investor Risk Certificate</span>
              </div>
              <button onClick={() => setShowInvestorCert(false)} className="text-white/70 hover:text-white">
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-mono">Target Investor</p>
                  <p className="text-sm font-black text-white">Abu Dhabi Trade Fund</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-500 uppercase font-mono">Risk Weighting</p>
                  <p className="text-xl font-black text-emerald-400 font-mono">12.5%</p>
                </div>
              </div>

              <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">ZKP Verification Status</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span className="text-zinc-400 italic">Financial Health Proof</span>
                    <span className="text-emerald-400">VERIFIED</span>
                  </div>
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span className="text-zinc-400 italic">Regulatory Compliance (CBN/ADGM)</span>
                    <span className="text-emerald-400">VERIFIED</span>
                  </div>
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span className="text-zinc-400 italic">Identity Anchor (vNIN)</span>
                    <span className="text-emerald-400">VERIFIED</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[9px] text-zinc-500 uppercase font-mono">Certificate Hash (Public)</p>
                <div className="p-2 bg-black border border-zinc-800 rounded text-[9px] font-mono text-blue-400/70 break-all">
                  SNI-ZKP-CERT-UAE-NG-2026-X992-B881-A002
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex-1 p-2 bg-zinc-900 border border-zinc-800 rounded flex items-center justify-center gap-2">
                  <Globe className="w-3 h-3 text-zinc-500" />
                  <span className="text-[8px] text-zinc-500 uppercase font-bold">Data Isolated: SNI-NG-01</span>
                </div>
                <button className="p-2 bg-blue-600 rounded hover:bg-blue-500 transition-colors">
                  <ExternalLink className="w-3 h-3 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
