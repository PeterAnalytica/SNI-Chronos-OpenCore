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
import { Jurisdiction, UserTier } from '../../types';
import { 
    Shield, Globe, Building2, Store, ArrowRight, CheckCircle, 
    Server, Landmark, Gavel, ScrollText, Users, Briefcase, 
    Network, ShieldCheck, PenTool, Fingerprint, Loader2, Check
} from 'lucide-react';
import SovereignCharter from './SovereignCharter';

interface OnboardingWizardProps {
  onComplete: (tier: UserTier, jurisdiction: Jurisdiction, corridors: Jurisdiction[], autoStrike: boolean) => void;
  metadata?: {
      orgName: string;
      repName: string;
  };
}

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete, metadata }) => {
  const [step, setStep] = useState(1);
  const [tier, setTier] = useState<UserTier | null>(null);
  const [hq, setHq] = useState<Jurisdiction>('NG');
  const [rcNumber, setRcNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<'SUCCESS' | 'FAILURE' | null>(null);
  const [corridors, setCorridors] = useState<Jurisdiction[]>([]);
  const [provisioningProgress, setProvisioningProgress] = useState(0);

  const verifyRcNumber = async () => {
    setIsVerifying(true);
    setVerificationResult(null);
    // Simulate API call to CAMA/RC database
    await new Promise(resolve => setTimeout(resolve, 2000));
    if (rcNumber.startsWith('RC-')) {
        setVerificationResult('SUCCESS');
    } else {
        setVerificationResult('FAILURE');
    }
    setIsVerifying(false);
  };
  
  const JURISDICTIONS: {id: Jurisdiction, label: string}[] = [
    { id: 'NG', label: 'Nigeria (Lagos Node)' },
    { id: 'UK', label: 'UK (London Node)' },
    { id: 'USA', label: 'US (Ashburn Node)' },
    { id: 'UAE', label: 'UAE (Dubai Node)' },
    { id: 'CHINA', label: 'China (Shanghai Node)' },
    { id: 'INDIA', label: 'India (Mumbai Node)' },
    { id: 'SOUTH_AFRICA', label: 'South Africa (JHB Node)' },
    { id: 'CANADA', label: 'Canada (Toronto Node)' },
  ];

  const handleCorridorToggle = (id: Jurisdiction) => {
    if (corridors.includes(id)) {
      setCorridors(corridors.filter(c => c !== id));
    } else {
      setCorridors([...corridors, id]);
    }
  };

  useEffect(() => {
    if (step === 4) {
      const interval = setInterval(() => {
        setProvisioningProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep(5), 800); 
            return 100;
          }
          return prev + 2; 
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleRatificationComplete = (residencyData: any) => {
    onComplete(tier!, hq, corridors, false); // autoStrike set to false to go straight to main Terminal modules
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 font-sans select-none overflow-y-auto custom-scrollbar">
      <div className={`max-w-5xl w-full bg-zinc-950 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden shadow-2xl transition-all duration-700 ${step === 5 ? 'min-h-[90vh] flex flex-col' : ''} my-8`}>
        
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

        {/* Progress Header */}
        <div className="flex justify-between items-center mb-10 border-b border-zinc-800 pb-6 shrink-0">
           <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              <span className="text-white font-bold tracking-widest text-sm uppercase">Sovereign Treaty Protocol v3.1</span>
           </div>
           <div className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.3em]">RESIDENCY_STATUS: NEGOTIATING</div>
        </div>

        {/* STEP 1: ENTITY CLASSIFICATION */}
        {step === 1 && (
          <div className="animate-fade-in-up space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-4xl text-white font-bold tracking-tight">Alliance Node Classification</h2>
                <p className="text-zinc-400">Select your operational tier within the Sovereign 10,000 Alliance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {[
                   { id: 'GOVERNMENT', label: 'Sovereign Node', icon: Landmark, desc: 'Governments, Ministries & Parastatals' },
                   { id: 'CONGLOMERATE', label: 'Institutional Node', icon: Building2, desc: 'Conglomerates & Multinational Groups' },
                   { id: 'MNO', label: 'MNO Node', icon: Network, desc: 'Telecoms & Micro-transaction Rails' },
                   { id: 'MSME', label: 'Independent Node', icon: Store, desc: 'Growth MSMEs & Professional Firms' }
               ].map((item) => (
                 <button 
                   key={item.id}
                   onClick={() => setTier(item.id as UserTier)}
                   className={`p-6 rounded-2xl border-2 text-left transition-all group flex flex-col h-full ${tier === item.id ? 'border-emerald-500 bg-emerald-950/20' : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-600'}`}
                 >
                    <item.icon className={`w-8 h-8 mb-4 ${tier === item.id ? 'text-emerald-400' : 'text-zinc-500'}`} />
                    <h3 className="text-white font-bold text-lg">{item.label}</h3>
                    <p className="text-zinc-500 text-xs mt-2 font-light flex-1">{item.desc}</p>
                    {tier === item.id && <CheckCircle className="w-5 h-5 text-emerald-500 mt-4 self-end" />}
                 </button>
               ))}
            </div>

            <div className="flex justify-end pt-4">
               <button 
                 disabled={!tier}
                 onClick={() => setStep(2)}
                 className={`px-10 py-4 rounded-xl font-bold flex items-center gap-2 transition-all uppercase tracking-widest text-xs ${tier ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.4)]' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
               >
                 Uplink to Grid <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        )}

        {/* STEP 2: JURISDICTION */}
        {step === 2 && (
          <div className="animate-fade-in-up space-y-6">
            <div className="text-center space-y-2">
                <h2 className="text-3xl text-white font-bold">Data Residency Anchor</h2>
                <p className="text-zinc-400">All logic will execute on a hardware node within this jurisdiction.</p>
            </div>
            
            {hq === 'NG' && (
              <div className="max-w-md mx-auto w-full space-y-2 animate-fade-in-up">
                <label className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest">CAMA RC Number (Nigeria Only)</label>
                <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="RC-1234567" 
                      value={rcNumber}
                      onChange={(e) => { setRcNumber(e.target.value); setVerificationResult(null); }}
                      className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 transition-colors font-mono"
                    />
                    <button 
                        onClick={verifyRcNumber}
                        disabled={isVerifying || !rcNumber}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest"
                    >
                        {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Verify'}
                    </button>
                </div>
                {verificationResult === 'SUCCESS' && <p className="text-emerald-500 text-xs font-mono flex items-center gap-1"><Check className="w-3 h-3"/> Verified</p>}
                {verificationResult === 'FAILURE' && <p className="text-red-500 text-xs font-mono">Invalid RC Number format. Must start with "RC-"</p>}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar p-2">
               {JURISDICTIONS.map((j) => (
                 <button
                   key={j.id}
                   onClick={() => setHq(j.id)}
                   className={`px-6 py-5 rounded-xl border text-left flex justify-between items-center transition-all ${hq === j.id ? 'border-emerald-500 bg-emerald-950/20 text-white' : 'border-zinc-800 text-zinc-400 hover:bg-zinc-900'}`}
                 >
                   <div className="flex items-center gap-3">
                       <Globe className={`w-5 h-5 ${hq === j.id ? 'text-emerald-400' : 'text-zinc-600'}`} />
                       <span className="font-bold tracking-wide">{j.label}</span>
                   </div>
                   {hq === j.id && <CheckCircle className="w-5 h-5 text-emerald-500" />}
                 </button>
               ))}
            </div>

            <div className="flex justify-between pt-10 border-t border-zinc-900">
               <button onClick={() => setStep(1)} className="text-zinc-500 hover:text-white font-mono text-[10px] uppercase tracking-[0.3em] transition-colors">Abort Sequence</button>
               <button 
                 disabled={hq === 'NG' && verificationResult !== 'SUCCESS'}
                 onClick={() => setStep(3)}
                 className={`px-10 py-4 rounded-xl font-bold flex items-center gap-2 transition-all uppercase tracking-widest text-xs ${hq === 'NG' && verificationResult !== 'SUCCESS' ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.3)]'}`}
               >
                 Define Corridors <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        )}

        {/* STEP 3: CORRIDORS */}
        {step === 3 && (
          <div className="animate-fade-in-up space-y-6">
            <div className="text-center space-y-2">
                <h2 className="text-3xl text-white font-bold">Active Trade Corridors</h2>
                <p className="text-zinc-400">Select corridors for real-time cross-border audit monitoring.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {JURISDICTIONS.filter(j => j.id !== hq).map((j) => (
                 <button
                   key={j.id}
                   onClick={() => handleCorridorToggle(j.id)}
                   className={`px-4 py-4 rounded-xl border text-[10px] font-bold text-left transition-all flex flex-col gap-3 ${corridors.includes(j.id) ? 'border-blue-500 bg-blue-950/20 text-white' : 'border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
                 >
                   <Network className={`w-5 h-5 ${corridors.includes(j.id) ? 'text-blue-400' : 'text-zinc-700'}`} />
                   <span className="flex-1 truncate uppercase tracking-widest">{j.label.split(' (')[0]}</span>
                   {corridors.includes(j.id) && <div className="self-end p-1 bg-blue-500 rounded-full"><Check className="w-2 h-2 text-white" /></div>}
                 </button>
               ))}
            </div>

            <div className="flex justify-between pt-10 border-t border-zinc-900">
               <button onClick={() => setStep(2)} className="text-zinc-500 hover:text-white font-mono text-[10px] uppercase tracking-[0.3em]">Revise Anchor</button>
               <button 
                 onClick={() => setStep(4)}
                 className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all uppercase tracking-widest text-xs"
               >
                 Provision Grid <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        )}

        {/* STEP 4: PROVISIONING */}
        {step === 4 && (
          <div className="animate-fade-in-up flex flex-col items-center justify-center py-20 space-y-12">
             <div className="relative">
                <div className="w-40 h-40 rounded-full border-4 border-emerald-500/10 flex items-center justify-center">
                    {provisioningProgress < 100 ? <Server className="w-16 h-16 text-emerald-500 animate-pulse" /> : <CheckCircle className="w-16 h-16 text-emerald-500" />}
                </div>
                {provisioningProgress < 100 && <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>}
             </div>
             
             <div className="text-center space-y-6">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-white uppercase tracking-[0.2em]">
                        {provisioningProgress < 100 ? 'Allocating ASV Shards' : 'Grid Provisioned'}
                    </h2>
                    <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
                        {provisioningProgress < 100 ? 'Shard Partitioning: ASV-Lagos-001' : 'Sovereign Grid Active'}
                    </p>
                </div>
                <div className="w-80 bg-zinc-900 h-2 rounded-full overflow-hidden mx-auto shadow-inner">
                    <div className="bg-emerald-500 h-full transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,1)]" style={{ width: `${provisioningProgress}%` }}></div>
                </div>
                
                {provisioningProgress === 100 && (
                    <button 
                        onClick={() => onComplete(tier!, hq, corridors, false)}
                        className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all uppercase tracking-widest text-xs"
                    >
                        Enter Sovereign Grid <ArrowRight className="w-4 h-4" />
                    </button>
                )}
             </div>
          </div>
        )}

        {/* STEP 5: CHARTER RATIFICATION */}
        {step === 5 && (
            <div className="flex-1 overflow-hidden">
                <SovereignCharter 
                    onRatify={handleRatificationComplete} 
                    metadata={{
                        orgName: metadata?.orgName || 'Autonomous Entity',
                        repName: metadata?.repName || 'Authorized Signatory',
                        tier: tier || 'CONGLOMERATE',
                        jurisdiction: hq
                    }}
                />
            </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingWizard;