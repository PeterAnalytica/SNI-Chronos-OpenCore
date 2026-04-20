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
import { Settings, Moon, Sun, Monitor, Globe, Shield, Bell, Database, X, Check } from 'lucide-react';
import { subscribeToPush } from '../../services/pushService';
import { toast } from 'sonner';

export type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: string;
  setLang: (lang: any) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, currentLang, setLang }) => {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [biometrics, setBiometrics] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);
  const [notifications, setNotifications] = useState(false);

  // Handle theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  // Check initial notification permission
  useEffect(() => {
    if ('Notification' in window) {
      setNotifications(Notification.permission === 'granted');
    }
  }, [isOpen]);

  const handleNotificationToggle = async () => {
    if (!notifications) {
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          // You need to replace this with your actual VAPID public key
          const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY || 'BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuB-5MEKK7Spc3_sM-k_uX_z0Y';
          await subscribeToPush(VAPID_PUBLIC_KEY);
          setNotifications(true);
          toast.success('Push notifications enabled successfully.');
        } else {
          toast.error('Push notification permission denied.');
        }
      } catch (error) {
        console.error('Error enabling push notifications:', error);
        toast.error('Failed to enable push notifications.');
      }
    } else {
      // Note: We can't actually revoke permission programmatically, 
      // but we can update the UI state to reflect the user's preference.
      setNotifications(false);
      toast.info('Push notifications disabled in app settings. You may also need to disable them in your browser settings.');
    }
  };

  if (!isOpen) return null;

  const languages = [
    { id: 'EN', name: 'English (Global)' },
    { id: 'NG-PIDGIN', name: 'Nigerian Pidgin' },
    { id: 'NG-YORUBA', name: 'Yorùbá' },
    { id: 'NG-IGBO', name: 'Igbo' },
    { id: 'NG-HAUSA', name: 'Hausa' },
    { id: 'FR', name: 'Français (AfCFTA)' },
    { id: 'ZH', name: '中文 (FDI)' },
  ];

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0A192F] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center">
              <Settings className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white uppercase tracking-tight italic">System Settings</h2>
              <p className="text-[10px] text-zinc-400 font-mono mt-0.5 uppercase tracking-widest">Aeternas Sovereign OS Configuration</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white transition-colors bg-black/50 rounded-lg border border-white/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
          
          {/* Theme Settings */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest flex items-center gap-2">
              <Monitor className="w-4 h-4" /> Display & Theme
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <button 
                onClick={() => setTheme('light')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${theme === 'light' ? 'bg-white text-black border-white' : 'bg-black/40 border-white/10 text-zinc-400 hover:border-white/30'}`}
              >
                <Sun className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Light Mode</span>
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${theme === 'dark' ? 'bg-emerald-950/50 border-emerald-500 text-emerald-400' : 'bg-black/40 border-white/10 text-zinc-400 hover:border-white/30'}`}
              >
                <Moon className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Dark Mode</span>
              </button>
              <button 
                onClick={() => setTheme('system')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${theme === 'system' ? 'bg-blue-950/50 border-blue-500 text-blue-400' : 'bg-black/40 border-white/10 text-zinc-400 hover:border-white/30'}`}
              >
                <Monitor className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">System Default</span>
              </button>
            </div>
            <p className="text-[9px] text-zinc-500 font-mono italic">* Note: Full light mode requires a complete UI restart to apply all Sovereign Noir overrides.</p>
          </div>

          {/* Language Settings */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest flex items-center gap-2">
              <Globe className="w-4 h-4" /> Language & Localization
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setLang(lang.id)}
                  className={`p-3 rounded-lg border flex items-center justify-between transition-all ${currentLang === lang.id ? 'bg-[#D4AF37]/10 border-[#D4AF37]/50 text-[#D4AF37]' : 'bg-black/40 border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'}`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider">{lang.name}</span>
                  {currentLang === lang.id && <Check className="w-3 h-3" />}
                </button>
              ))}
            </div>
          </div>

          {/* Security & Privacy */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest flex items-center gap-2">
              <Shield className="w-4 h-4" /> Security & Privacy
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-black/40 border border-white/10 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-white">Biometric Authentication</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Require FaceID / TouchID for Sovereign Vault access</p>
                </div>
                <button 
                  onClick={() => setBiometrics(!biometrics)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${biometrics ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${biometrics ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-black/40 border border-white/10 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-white">Sovereign Data Saver</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Compress Chronos payloads for low-bandwidth regions</p>
                </div>
                <button 
                  onClick={() => setDataSaver(!dataSaver)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${dataSaver ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${dataSaver ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-black/40 border border-white/10 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-white">System Notifications</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Receive real-time alerts for TechReg audits and PAPSS settlements</p>
                </div>
                <button 
                  onClick={handleNotificationToggle}
                  className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${notifications ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-black/60 shrink-0 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
            <Database className="w-3 h-3" /> Config synced to Lagos Vault
          </div>
          <button onClick={onClose} className="px-6 py-2 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-black rounded-lg text-xs uppercase tracking-widest transition-colors">
            Save & Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
