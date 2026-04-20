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
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, ShieldCheck, Zap, Globe, ArrowRight, CheckCircle2, Building2, Landmark, Coins, Database, Lock } from 'lucide-react';
import { useSovereignData } from '../../hooks/useSovereignData';

interface Field {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  options?: string[];
  value?: string;
  disabled?: boolean;
}

const STEPS: { id: string; title: string; icon: any; desc: string; fields: Field[] }[] = [
  {
    id: 'IDENTITY',
    title: 'Identity Anchoring',
    icon: ShieldCheck,
    desc: 'Verify your vNIN and anchor your digital identity to the Sovereign Vault.',
    fields: [
      { name: 'vNIN', label: 'Virtual NIN (16 Digits)', type: 'text', placeholder: '0000-0000-0000-0000' },
      { name: 'organization', label: 'Organization Name', type: 'text', placeholder: 'e.g., Alpha MSME Ltd' }
    ]
  },
  {
    id: 'COMPLIANCE',
    title: 'Regulatory Handshake',
    icon: Landmark,
    desc: 'Sync with FIRS and NITDA for automated tax and data privacy compliance.',
    fields: [
      { name: 'tin', label: 'Tax Identification Number (TIN)', type: 'text', placeholder: '12345678-0001' },
      { name: 'sector', label: 'Business Sector', type: 'select', options: ['Technology', 'Agriculture', 'Finance', 'Manufacturing', 'Retail'] }
    ]
  },
  {
    id: 'INFRASTRUCTURE',
    title: 'DPI Provisioning',
    icon: Database,
    desc: 'Provision your dedicated shard on the Lagos-01 Sovereign Node.',
    fields: [
      { name: 'storage', label: 'Initial Vault Storage', type: 'select', options: ['10GB (Standard)', '50GB (Professional)', '100GB (Enterprise)'] },
      { name: 'region', label: 'Primary Data Residency', type: 'text', value: 'NG-LAGOS-NODE-01', disabled: true }
    ]
  },
  {
    id: 'FINANCIAL',
    title: 'Settlement Gateway',
    icon: Coins,
    desc: 'Configure your Pi Network and Flutterwave settlement channels.',
    fields: [
      { name: 'piWallet', label: 'Pi Wallet Address', type: 'text', placeholder: 'GB... (Optional)' },
      { name: 'bankAccount', label: 'Settlement Bank Account', type: 'text', placeholder: 'Account Number' }
    ]
  }
];

export const OnboardingModule = ({ onComplete }: { onComplete: () => void }) => {
  const { addData: saveOnboarding } = useSovereignData('onboarding');
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [isProvisioning, setIsProvisioning] = useState(false);

  const step = STEPS[currentStep];

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      startProvisioning();
    }
  };

  const startProvisioning = async () => {
    setIsProvisioning(true);
    // Save to Firestore
    await saveOnboarding({
      ...formData,
      completedAt: new Date().toISOString(),
      status: 'PROVISIONED'
    });
    // Simulate complex provisioning
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsProvisioning(false);
    onComplete();
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 font-sans">
      <AnimatePresence mode="wait">
        {!isProvisioning ? (
          <motion.div
            key="onboarding-steps"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-12 shadow-2xl"
          >
            {/* Progress Bar */}
            <div className="flex gap-2 mb-12">
              {STEPS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    i <= currentStep ? 'bg-emerald-500' : 'bg-zinc-800'
                  }`} 
                />
              ))}
            </div>

            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/3">
                <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                  <step.icon className="w-10 h-10 text-emerald-500" />
                </div>
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">{step.title}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
              </div>

              <div className="md:w-2/3 space-y-6">
                {step.fields.map((field) => (
                  <div key={field.name}>
                    <label className="text-[10px] text-zinc-500 uppercase font-mono mb-2 block tracking-widest">{field.label}</label>
                    {field.type === 'select' ? (
                      <select 
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500 appearance-none"
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      >
                        {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input 
                        type={field.type}
                        placeholder={field.placeholder}
                        disabled={field.disabled}
                        value={field.value}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      />
                    )}
                  </div>
                ))}

                <div className="pt-8 flex justify-between items-center">
                  <button 
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    className="text-zinc-500 hover:text-white text-xs font-black uppercase tracking-widest disabled:opacity-0 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleNext}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                  >
                    {currentStep === STEPS.length - 1 ? 'Complete Setup' : 'Continue'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="provisioning"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24"
          >
            <div className="relative w-32 h-32 mx-auto mb-12">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Database className="w-12 h-12 text-emerald-500 animate-pulse" />
              </div>
            </div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Provisioning Sovereign Shard</h2>
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">Deploying to Lagos-01 Alpha Node...</p>
            
            <div className="mt-12 max-w-xs mx-auto space-y-3">
              {[
                'Initializing Secure Enclave...',
                'Anchoring vNIN Identity...',
                'Syncing Regulatory Modules...',
                'Activating Fiscal Command...'
              ].map((log, i) => (
                <motion.div 
                  key={log}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.5 }}
                  className="flex items-center gap-3 text-[10px] text-zinc-400 font-mono"
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  {log}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
