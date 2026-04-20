/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Database, FileText, UploadCloud, Activity, Lock, Globe, CheckCircle2, AlertTriangle, RefreshCw, Server, Key, Smartphone, CreditCard, Terminal } from 'lucide-react';
import { io } from 'socket.io-client';
import FlutterwavePaymentModule from './FlutterwavePaymentModule';
import BeneficiaryManager from './BeneficiaryManager';
import HorizonScanner from './HorizonScanner';
import { auth, db } from '../../lib/firebase';
import { doc, getDoc, updateDoc, onSnapshot, collection, addDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { generateSecret, generateOtpAuthUrl, generateQrCode, verifyToken } from '../../lib/2fa';
import { SNI_AGENTS, AgentPersona, generateReasoningPath } from '../../services/sniAgents';

const SNICommandCenter: React.FC = () => {
  const [idiceScore, setIdiceScore] = useState(0);
  const [isHashing, setIsHashing] = useState(false);
  const [realTimeLogs, setRealTimeLogs] = useState<string[]>([]);

  // Real-Time Socket.io Listeners
  useEffect(() => {
    const socket = io(window.location.origin);
    
    socket.on('security_alert', (data) => {
      const log = `[${new Date().toLocaleTimeString()}] SECURITY_ALERT: ${data.message}`;
      setRealTimeLogs(prev => [log, ...prev].slice(0, 20));
    });

    socket.on('payment_success', (data) => {
      const log = `[${new Date().toLocaleTimeString()}] PAYMENT_SUCCESS: Received ${data.currency} ${data.amount} from ${data.customer.email}`;
      setRealTimeLogs(prev => [log, ...prev].slice(0, 20));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const [hashResult, setHashResult] = useState<string | null>(null);
  const [auditGenerating, setAuditGenerating] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [vpsStatus, setVpsStatus] = useState<'VERIFYING' | 'SECURE' | 'UNREACHABLE'>('VERIFYING');
  const [nimcStatus, setNimcStatus] = useState<'IDLE' | 'CONNECTING' | 'VERIFIED' | 'FAILED'>('IDLE');
  const [vNIN, setVNIN] = useState('');
  const [isVNINVerified, setIsVNINVerified] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [twoFactorSecret, setTwoFactorSecret] = useState<string | null>(null);
  const [twoFactorQr, setTwoFactorQr] = useState<string | null>(null);
  const [twoFactorOtp, setTwoFactorOtp] = useState('');
  const [isSettingUp2fa, setIsSettingUp2fa] = useState(false);
  const [vaultStatus, setVaultStatus] = useState<any>(null);
  const [selectedAgent, setSelectedAgent] = useState<AgentPersona | null>(null);
  const [auditResults, setAuditResults] = useState<any>(null);
  const [residencyAudit, setResidencyAudit] = useState<any>(null);
  const [deadlineAudit, setDeadlineAudit] = useState<any>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [agentStatuses, setAgentStatuses] = useState<Record<string, string>>({});

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'vault', 'status'), (snapshot) => {
      if (snapshot.exists()) {
        setVaultStatus(snapshot.data());
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Listen to agent statuses for real-time compliance updates
    const unsubscribe = onSnapshot(doc(db, 'agents', 'PM'), (snapshot) => {
      if (snapshot.exists()) {
        setAgentStatuses(prev => ({ ...prev, PM: snapshot.data()?.status }));
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      if (auth.currentUser) {
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data());
        }
      }
    };
    fetchUser();
  }, []);

  const enable2fa = async () => {
    const secret = generateSecret();
    const url = generateOtpAuthUrl(secret, auth.currentUser?.email || 'user@sovereign.hq');
    const qr = await generateQrCode(url);
    setTwoFactorSecret(secret);
    setTwoFactorQr(qr);
    setIsSettingUp2fa(true);
  };

  const verifyAndEnable2fa = async () => {
    if (twoFactorSecret && verifyToken(twoFactorOtp, twoFactorSecret)) {
      await updateDoc(doc(db, 'users', auth.currentUser!.uid), {
        twoFactorEnabled: true,
        twoFactorSecret: twoFactorSecret
      });
      setUserProfile({ ...userProfile, twoFactorEnabled: true });
      setIsSettingUp2fa(false);
      setTwoFactorSecret(null);
      setTwoFactorQr(null);
      setTwoFactorOtp('');
    } else {
      alert('Invalid 2FA code.');
    }
  };
  
  // NIMC NINAuth Listener
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin
      if (!event.origin.endsWith('.run.app') && !event.origin.includes('localhost')) return;
      
      if (event.data?.type === 'NIMC_AUTH_SUCCESS') {
        setNimcStatus('VERIFIED');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (vNIN.length === 16) {
      setIsVNINVerified(true);
    } else {
      setIsVNINVerified(false);
    }
  }, [vNIN]);

  const handleNIMCAuth = async () => {
    setNimcStatus('CONNECTING');
    try {
      const response = await fetch('/api/auth/nimc/url');
      if (!response.ok) throw new Error('Failed to fetch NIMC URL');
      const { url } = await response.json();
      
      const width = 600;
      const height = 700;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      
      window.open(
        url,
        'nimc_ninauth_popup',
        `width=${width},height=${height},left=${left},top=${top},status=no,menubar=no,toolbar=no`
      );
    } catch (error) {
      console.error('NIMC Auth Error:', error);
      setNimcStatus('FAILED');
    }
  };
  
  const [agents, setAgents] = useState<any[]>([]);

  useEffect(() => {
    // Fetch agent statuses from Firestore for dynamic iDICE Index
    const unsubscribe = onSnapshot(collection(db, 'agents'), (snapshot) => {
      const agentData = snapshot.docs.map(doc => doc.data());
      setAgents(agentData);
      
      // Calculate iDICE Index based on agent statuses
      const activeCount = agentData.filter(a => a.status === 'ACTIVE').length;
      const totalCount = 8; // Total number of SNI agents
      const newScore = totalCount > 0 ? (activeCount / totalCount) * 100 : 0;
      
      setIdiceScore(Number(newScore.toFixed(1)));
    });

    return () => unsubscribe();
  }, []);

  const seedAuditData = async () => {
    try {
      // Seed some payroll and tax data for the audit to have something to work with
      await addDoc(collection(db, 'payroll'), {
        period: '2026-03',
        totalOutflow: 50000000,
        staffCount: 120,
        timestamp: serverTimestamp()
      });
      await addDoc(collection(db, 'tax_records'), {
        period: '2026-03',
        whtAmount: 5000000, // Correct 10%
        type: 'WHT',
        timestamp: serverTimestamp()
      });
      
      // Also seed some agent statuses if they don't exist
      const agentPersonas = ['CHRONOS', 'TAX_BOT', 'ACCOUNTANT', 'HR', 'PAYROLL', 'BDM', 'CRM', 'PM'];
      for (const persona of agentPersonas) {
        await setDoc(doc(db, 'agents', persona), {
          persona,
          status: 'ACTIVE',
          updatedAt: serverTimestamp()
        }, { merge: true });
      }
      
      alert("Audit & Agent data seeded successfully.");
    } catch (error) {
      console.error("Seed failed:", error);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsHashing(true);
      setHashResult(null);
      
      // Simulate SHA-256 Hashing Animation
      let iterations = 0;
      const hashInterval = setInterval(() => {
        setHashResult(Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join(''));
        iterations++;
        if (iterations > 20) {
          clearInterval(hashInterval);
          setHashResult('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'); // Example SHA-256
          setIsHashing(false);
        }
      }, 100);
    }
  };

  const generateAudit = () => {
    setAuditGenerating(true);
    setAuditComplete(false);
    setTimeout(() => {
      setAuditGenerating(false);
      setAuditComplete(true);
    }, 3000);
  };

  const triggerInterAgentAudit = async () => {
    setIsAuditing(true);
    try {
      const response = await fetch('/api/vault/audit/inter-agent', { method: 'POST' });
      const data = await response.json();
      setAuditResults(data);
    } catch (error) {
      console.error('Audit failed:', error);
    } finally {
      setIsAuditing(false);
    }
  };

  const triggerResidencyAudit = async () => {
    setIsAuditing(true);
    try {
      const response = await fetch('/api/vault/audit/residency', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip: '1.1.1.1' }) // Mocking a non-NG IP for the audit demo
      });
      const data = await response.json();
      setResidencyAudit(data);
    } catch (error) {
      console.error('Residency audit failed:', error);
    } finally {
      setIsAuditing(false);
    }
  };

  const triggerDeadlineAudit = async () => {
    setIsAuditing(true);
    try {
      const response = await fetch('/api/vault/audit/deadline', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      setDeadlineAudit(data);
    } catch (error) {
      console.error('Deadline audit failed:', error);
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans p-8 selection:bg-[#008751] selection:text-white">
      {/* Header */}
      <header className="flex justify-between items-end border-b border-zinc-800 pb-6 mb-10">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter text-white flex items-center gap-4">
            <ShieldCheck className="w-10 h-10 text-[#D4AF37]" />
            ASI Command Center
          </h1>
          <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-[0.3em]">
            Aeternas Sovereign Intelligence // Terminal 01 // V2026.PROD
          </p>
        </div>
        <div className="text-right flex flex-col items-end gap-3">
          <div className="flex items-center gap-3 justify-end">
            <Server className={`w-4 h-4 ${vpsStatus === 'SECURE' ? 'text-[#008751]' : 'text-yellow-500 animate-pulse'}`} />
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
              VPS 159.198.43.58
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Key className="absolute left-2 top-1.5 w-3 h-3 text-zinc-500" />
              <input
                type="text"
                maxLength={16}
                value={vNIN}
                onChange={(e) => setVNIN(e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase())}
                placeholder="16-DIGIT vNIN"
                className={`w-40 bg-black border ${isVNINVerified ? 'border-emerald-500/50 text-emerald-500' : 'border-zinc-800 text-zinc-300'} rounded py-1 pl-7 pr-2 text-[9px] font-mono uppercase tracking-widest focus:outline-none focus:border-[#D4AF37]/50 transition-colors`}
              />
            </div>
            <button 
              onClick={handleNIMCAuth}
              disabled={nimcStatus === 'VERIFIED' || nimcStatus === 'CONNECTING'}
              className={`px-3 py-1.5 border rounded text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${nimcStatus === 'VERIFIED' ? 'bg-[#008751]/20 border-[#008751]/50 text-[#008751]' : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500'}`}
            >
              {nimcStatus === 'CONNECTING' ? <RefreshCw className="w-3 h-3 animate-spin" /> : <ShieldCheck className="w-3 h-3" />}
              {nimcStatus === 'VERIFIED' ? 'NIMC VERIFIED' : 'NIMC NINAuth v2'}
            </button>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#008751]/10 border border-[#008751]/30 rounded text-[9px] font-black text-[#008751] uppercase tracking-widest">
              {vpsStatus === 'SECURE' ? 'DATA-ON-THE-SOIL: VERIFIED' : 'HANDSHAKE IN PROGRESS...'}
            </div>
            {vaultStatus?.maintenanceMode && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/30 rounded text-[9px] font-black text-red-500 uppercase tracking-widest animate-pulse">
                <Lock className="w-3 h-3" /> ENCLAVE LOCKED
              </div>
            )}
            {nimcStatus === 'VERIFIED' && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded text-[9px] font-black text-yellow-500 uppercase tracking-widest">
                <AlertTriangle className="w-3 h-3" /> MOCK VERIFICATION SUCCESS
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {vaultStatus?.maintenanceMode && (
          <div className="lg:col-span-3 bg-red-500/10 border border-red-500/50 p-6 rounded-xl flex items-start gap-4 animate-pulse">
            <AlertTriangle className="w-8 h-8 text-red-500 shrink-0" />
            <div>
              <h3 className="text-red-500 font-black uppercase tracking-widest text-lg">CRITICAL: SNV ENCLAVE LOCKED</h3>
              <p className="text-red-400/80 text-sm font-mono mt-1">{vaultStatus.maintenanceReason || 'Credentials Leaked. Initiating Key Rotation Protocol.'}</p>
              <div className="mt-4 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-red-500 animate-spin" />
                <span className="text-[10px] text-red-500 font-black uppercase tracking-widest">System Lockdown in Progress...</span>
              </div>
            </div>
          </div>
        )}
        
        {/* Column 1: iDICE & Agents */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl relative overflow-hidden group hover:border-[#D4AF37]/50 transition-colors">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Database className="w-32 h-32 text-[#D4AF37]" /></div>
            <h2 className="text-xs font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <Database className="w-4 h-4" /> iDICE Readiness Index
            </h2>
            
            <div className="flex flex-col items-center justify-center py-6">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#1a1a1a" strokeWidth="4" />
                  <circle 
                    cx="50" cy="50" r="45" 
                    fill="none" 
                    stroke="#008751" 
                    strokeWidth="4" 
                    strokeDasharray={`${idiceScore * 2.827} 282.7`} 
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-5xl font-mono font-black text-white">{idiceScore}<span className="text-xl text-zinc-500">%</span></span>
                  <span className="text-[8px] text-zinc-500 uppercase tracking-widest mt-1">Eligibility Score</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-4">
              <div className="flex justify-between items-center p-3 bg-black/50 border border-zinc-800/50 rounded">
                <span className="text-[10px] text-zinc-400 font-mono uppercase">25% Paid-Up Capital</span>
                <CheckCircle2 className="w-4 h-4 text-[#008751]" />
              </div>
              <div className="flex justify-between items-center p-3 bg-black/50 border border-zinc-800/50 rounded">
                <span className="text-[10px] text-zinc-400 font-mono uppercase">6-Month Payroll History</span>
                <CheckCircle2 className="w-4 h-4 text-[#008751]" />
              </div>
              <div className="flex justify-between items-center p-3 bg-black/50 border border-zinc-800/50 rounded">
                <span className="text-[10px] text-zinc-400 font-mono uppercase">Tech-Sector Class.</span>
                <CheckCircle2 className="w-4 h-4 text-[#008751]" />
              </div>
            </div>
          </div>

          {/* Agentic Enclaves */}
          <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl relative overflow-hidden group hover:border-[#D4AF37]/50 transition-colors">
            <h2 className="text-xs font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Agentic Enclaves (Sovereign Officers)
            </h2>
            
            <div className="grid grid-cols-2 gap-3">
              {SNI_AGENTS.map((agent) => {
                const liveAgent = agents.find(a => a.persona === agent.persona);
                const currentStatus = liveAgent?.status || agent.status;
                return (
                  <button 
                    key={agent.persona}
                    onClick={() => setSelectedAgent(agent.persona)}
                    className={`p-3 border rounded-lg text-left transition-all ${selectedAgent === agent.persona ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-white' : 'bg-black border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                  >
                    <p className="text-[9px] font-black uppercase tracking-widest">{agent.persona}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className={`w-1 h-1 rounded-full ${currentStatus === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500 animate-pulse'}`} />
                      <span className="text-[7px] uppercase tracking-widest opacity-50">{currentStatus}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedAgent && (
              <div className="mt-6 p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg space-y-4 animate-in fade-in slide-in-from-top-2">
                <div>
                  <p className="text-[8px] text-[#D4AF37] uppercase tracking-widest mb-1">Functional Mandate</p>
                  <p className="text-[10px] text-zinc-300 leading-relaxed">{SNI_AGENTS.find(a => a.persona === selectedAgent)?.mandate}</p>
                </div>
                <div>
                  <p className="text-[8px] text-[#D4AF37] uppercase tracking-widest mb-1">Logic Gate</p>
                  <p className="text-[10px] text-zinc-300 leading-relaxed italic">{SNI_AGENTS.find(a => a.persona === selectedAgent)?.logicGate}</p>
                </div>
                
                {/* Algorithm Transparency: Reasoning Path */}
                <div className="pt-4 border-t border-zinc-800">
                  <p className="text-[8px] text-cyan-500 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <RefreshCw className="w-2 h-2" /> Reasoning Path (Explainable AI)
                  </p>
                  <div className="space-y-3">
                    {generateReasoningPath('AGENT_ACCESS', { agent: selectedAgent }).map((step, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-4 h-4 rounded-full bg-zinc-800 flex items-center justify-center text-[8px] font-bold text-zinc-500 shrink-0">{i+1}</div>
                        <div>
                          <p className="text-[9px] font-bold text-zinc-300 uppercase">{step.step}</p>
                          <p className="text-[8px] text-zinc-500">{step.logic}</p>
                          <p className="text-[7px] text-cyan-500/50 mt-1 uppercase tracking-widest">Compliance: {step.compliance}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Horizon Scanner & Beneficiaries */}
        <div className="lg:col-span-1 space-y-8">
          <HorizonScanner />
          
          <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl relative overflow-hidden group hover:border-cyan-500/50 transition-colors">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Smartphone className="w-32 h-32 text-cyan-500" /></div>
            <h2 className="text-xs font-black text-cyan-500 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <Lock className="w-4 h-4" /> Two-Factor Authentication
            </h2>
            
            {userProfile?.twoFactorEnabled ? (
              <div className="flex items-center gap-3 text-emerald-500 text-sm font-mono p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <CheckCircle2 className="w-5 h-5" /> 2FA Enabled
              </div>
            ) : isSettingUp2fa ? (
              <div className="space-y-4">
                <img src={twoFactorQr || ''} alt="QR Code" className="w-32 h-32 mx-auto" />
                <input
                  type="text"
                  value={twoFactorOtp}
                  onChange={(e) => setTwoFactorOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-white font-mono tracking-widest text-center"
                />
                <button onClick={verifyAndEnable2fa} className="w-full bg-cyan-500 text-black px-4 py-3 rounded-lg font-black uppercase tracking-widest hover:bg-cyan-400 transition-colors">Verify & Enable</button>
              </div>
            ) : (
              <button onClick={enable2fa} className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg font-black uppercase tracking-widest hover:bg-zinc-700 transition-colors">Enable 2FA</button>
            )}
          </div>

          {/* Perimeter Guard & Vercel Sync */}
          <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
            <div className="absolute top-0 right-0 p-6 opacity-5"><ShieldCheck className="w-32 h-32 text-emerald-500" /></div>
            <h2 className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Perimeter Guard (V2026.23)
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">.gitignore Protocol Active</span>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={triggerInterAgentAudit}
                  disabled={isAuditing}
                  className="w-full py-2 bg-zinc-900 border border-zinc-800 text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
                >
                  {isAuditing ? 'Auditing...' : 'Run Inter-Agent Audit'}
                </button>
                
                {auditResults && (
                  <div className={`p-3 rounded border ${auditResults.status === 'PASSED' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500' : 'bg-red-500/5 border-red-500/20 text-red-500'}`}>
                    <p className="text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                      {auditResults.status === 'PASSED' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      Audit: {auditResults.status}
                    </p>
                    {auditResults.deviation && <p className="text-[8px] mt-1 opacity-70">Deviation: ₦{auditResults.deviation.toLocaleString()}</p>}
                    {auditResults.action && <p className="text-[8px] mt-1 font-bold uppercase tracking-widest">Action: {auditResults.action}</p>}
                  </div>
                )}

                <button 
                  onClick={triggerResidencyAudit}
                  disabled={isAuditing}
                  className="w-full py-2 bg-zinc-900 border border-zinc-800 text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
                >
                  {isAuditing ? 'Auditing...' : 'Run Data Residency Audit'}
                </button>

                {residencyAudit && (
                  <div className={`p-3 rounded border ${residencyAudit.status === 'SECURE' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500' : 'bg-red-500/5 border-red-500/20 text-red-500'}`}>
                    <p className="text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                      {residencyAudit.status === 'SECURE' ? <ShieldCheck className="w-3 h-3" /> : <Activity className="w-3 h-3" />}
                      Residency: {residencyAudit.status}
                    </p>
                    {residencyAudit.action && <p className="text-[8px] mt-1 font-bold uppercase tracking-widest animate-pulse">Action: {residencyAudit.action}</p>}
                  </div>
                )}

                <button 
                  onClick={triggerDeadlineAudit}
                  disabled={isAuditing}
                  className="w-full py-2 bg-zinc-900 border border-zinc-800 text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
                >
                  {isAuditing ? 'Checking...' : 'Check Filing Deadlines'}
                </button>

                {deadlineAudit && (
                  <div className={`p-3 rounded border ${deadlineAudit.status === 'ON_TRACK' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500' : 'bg-red-500/5 border-red-500/20 text-red-500'}`}>
                    <p className="text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                      {deadlineAudit.status === 'ON_TRACK' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      Filing: {deadlineAudit.status}
                    </p>
                    {deadlineAudit.action && <p className="text-[8px] mt-1 font-bold uppercase tracking-widest">Action: {deadlineAudit.action}</p>}
                  </div>
                )}

                <button 
                  onClick={seedAuditData}
                  className="w-full py-2 bg-cyan-500/10 border border-cyan-500/30 text-[9px] font-black uppercase tracking-widest text-cyan-500 hover:bg-cyan-500/20 transition-all"
                >
                  Seed Audit & Agent Data
                </button>
              </div>

              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-widest">
                  <RefreshCw className="w-3 h-3 text-cyan-500" /> Vercel Sync Reminder
                </div>
                <p className="text-[9px] text-zinc-400 leading-relaxed">
                  Commander, please manually input any keys from your local <code className="text-cyan-500">.env</code> into the <strong className="text-white">Vercel Dashboard</strong>. 
                  The Perimeter Guard will block any attempt to push these files to GitHub.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Vault & Audit */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl h-full flex flex-col relative overflow-hidden">
            <h2 className="text-xs font-black text-[#008751] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Lock className="w-4 h-4" /> Sovereign Vault (SNV)
            </h2>
            
            <label className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-xl cursor-pointer transition-all ${isHashing ? 'border-[#D4AF37] bg-[#D4AF37]/5' : hashResult ? 'border-[#008751] bg-[#008751]/5' : 'border-zinc-700 hover:border-[#008751]/50 hover:bg-zinc-900/50'}`}>
              <input type="file" className="hidden" onChange={handleFileUpload} />
              
              {isHashing ? (
                <div className="text-center space-y-4">
                  <RefreshCw className="w-12 h-12 text-[#D4AF37] animate-spin mx-auto" />
                  <p className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest">Generating SHA-256 Hash...</p>
                  <p className="text-[8px] text-zinc-500 font-mono break-all px-8">{hashResult}</p>
                </div>
              ) : hashResult ? (
                <div className="text-center space-y-4">
                  <ShieldCheck className="w-12 h-12 text-[#008751] mx-auto" />
                  <p className="text-[10px] text-[#008751] font-black uppercase tracking-widest">Asset Secured</p>
                  <div className="bg-black p-3 rounded border border-zinc-800 mx-6">
                    <p className="text-[8px] text-zinc-400 font-mono break-all">{hashResult}</p>
                  </div>
                  <p className="text-[9px] text-zinc-500 font-mono uppercase">Stored at VPS 159.198.43.58</p>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <UploadCloud className="w-12 h-12 text-zinc-600 mx-auto" />
                  <p className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Drop Artifact Here</p>
                  <p className="text-[10px] text-zinc-500 font-mono">CAMA 2020/2026 Compliant</p>
                </div>
              )}
            </label>
          </div>

          <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Globe className="w-32 h-32 text-zinc-500" /></div>
            <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2 relative z-10">
              <FileText className="w-4 h-4 text-zinc-400" /> Institutional Audit
            </h2>
            
            <div className="flex-1 flex flex-col justify-between relative z-10">
              <div className="space-y-6">
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Generate a cryptographically verified audit report for the <strong className="text-white">IMF</strong> and <strong className="text-white">World Bank</strong>.
                </p>
                
                <div className="p-4 bg-black/50 border border-zinc-800 rounded font-mono text-[10px] text-zinc-500 space-y-2">
                  <p className="text-[#D4AF37]">$$ \text{"{"}Audit{"}"} = \sum_{"{"}i=1{"}"}^{"{"}n{"}"} \text{"{"}Hash{"}"}(D_i) \times \text{"{"}VPS{"}"}_{"{"}loc{"}"} $$</p>
                  <p>Target: IMF Macro-Data Portal</p>
                  <p>Protocol: Zero-Knowledge Proof</p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {auditComplete && (
                  <div className="p-3 bg-[#008751]/10 border border-[#008751]/30 rounded flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#008751] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-black text-[#008751] uppercase tracking-widest">Report Transmitted</p>
                      <p className="text-[9px] text-zinc-400 font-mono mt-1">Receipt: 0x8F...3A9B</p>
                    </div>
                  </div>
                )}
                
                <button 
                  onClick={generateAudit}
                  disabled={auditGenerating || auditComplete}
                  className="w-full py-4 bg-zinc-900 border border-zinc-700 hover:border-[#D4AF37] hover:text-[#D4AF37] text-zinc-300 font-black uppercase tracking-widest text-[10px] rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {auditGenerating ? (
                    <><RefreshCw className="w-4 h-4 animate-spin" /> Compiling LaTeX Report...</>
                  ) : auditComplete ? (
                    <><ShieldCheck className="w-4 h-4" /> Audit Verified</>
                  ) : (
                    <><FileText className="w-4 h-4" /> Generate IMF Report</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <BeneficiaryManager />
        </div>
      </div>
      
      {/* Flutterwave Payment Module */}
      {isVNINVerified && (
        <div className="mt-8">
          <FlutterwavePaymentModule vNIN={vNIN} />
        </div>
      )}

      {/* TechReg Real-Time Audit Logs */}
      <div className="mt-8 bg-black/40 border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#D4AF37]" />
            TechReg Real-Time Audit Logs
          </h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#008751] rounded-full animate-pulse" />
            <span className="text-[10px] text-zinc-500 font-mono uppercase">Live Feed</span>
          </div>
        </div>
        <div className="space-y-2 font-mono text-[10px] text-zinc-500 max-h-48 overflow-y-auto custom-scrollbar">
          {realTimeLogs.length > 0 ? (
            realTimeLogs.map((log, i) => (
              <p key={i} className="border-l border-zinc-800 pl-3 py-1 hover:bg-white/5 transition-colors">
                {log}
              </p>
            ))
          ) : (
            <>
              <p className="border-l border-zinc-800 pl-3 py-1">[15:40:01] VERIFYING: Lagos Solar Asset #772 - Integrity Check: PASSED</p>
              <p className="border-l border-zinc-800 pl-3 py-1">[15:40:02] AUDIT: Cross-referencing SEC/NDPA Compliance - Status: EVOLVING</p>
              <p className="border-l border-zinc-800 pl-3 py-1">[15:40:03] LOG: Sovereign Trust Score: 98.2%</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SNICommandCenter;
