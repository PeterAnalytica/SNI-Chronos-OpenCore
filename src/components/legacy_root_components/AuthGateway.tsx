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
import { Shield, ArrowRight, Mail, Lock, Smartphone, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { verifyToken } from '../../lib/2fa';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendPasswordResetEmail,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDocFromServer } from 'firebase/firestore';

declare global {
  interface Window {
    recaptchaVerifier: any;
  }
}

export default function AuthGateway({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP' | 'RECOVERY'>('LOGIN');
  const [method, setMethod] = useState<'EMAIL' | 'PHONE'>('EMAIL');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR' | 'OTP_SENT' | '2FA_REQUIRED'>('IDLE');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Fetch user profile to check 2FA status
        try {
          const userDoc = await getDocFromServer(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const profile = userDoc.data();
            setUserProfile(profile);
            if (profile.twoFactorEnabled) {
              setStatus('2FA_REQUIRED');
            } else {
              onAuthenticated();
            }
          } else {
            // If no profile, we might be in the middle of signup
            if (mode !== 'SIGNUP') {
              onAuthenticated();
            }
          }
        } catch (error) {
          onAuthenticated();
        }
      }
    });

    // Initialize reCAPTCHA on mount to ensure it's ready
    if (typeof window !== 'undefined' && !window.recaptchaVerifier) {
      try {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          'size': 'invisible',
          'callback': () => {
            console.log('reCAPTCHA initialized successfully');
          },
          'expired-callback': () => {
            console.warn('reCAPTCHA expired');
            if (window.recaptchaVerifier) {
              window.recaptchaVerifier.clear();
              window.recaptchaVerifier = null;
            }
          }
        });
      } catch (e) {
        console.error('Failed to initialize reCAPTCHA:', e);
      }
    }

    return () => {
      unsubscribe();
      if (window.recaptchaVerifier) {
        try {
          window.recaptchaVerifier.clear();
          window.recaptchaVerifier = null;
        } catch (e) {}
      }
    };
  }, [onAuthenticated, mode]);

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      try {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          'size': 'invisible',
          'callback': () => {}
        });
      } catch (e) {
        console.error('setupRecaptcha failed:', e);
      }
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('LOADING');
    setErrorMessage('');

    try {
      if (mode === 'SIGNUP') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // Create user profile in Firestore
        try {
          await setDoc(doc(db, 'users', userCredential.user.uid), {
            uid: userCredential.user.uid,
            email: userCredential.user.email,
            name: name || 'Sovereign User',
            role: 'client',
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            status: 'active'
          });
        } catch (firestoreError) {
          handleFirestoreError(firestoreError, OperationType.CREATE, `users/${userCredential.user.uid}`);
        }
        
        setStatus('SUCCESS');
        // Redirect after successful signup
        setTimeout(() => {
          onAuthenticated();
        }, 1500);
      } else if (mode === 'LOGIN') {
        await signInWithEmailAndPassword(auth, email, password);
        setStatus('SUCCESS');
      } else if (mode === 'RECOVERY') {
        await sendPasswordResetEmail(auth, email);
        setStatus('SUCCESS');
        setErrorMessage('Recovery email sent. Check your inbox.');
      }
    } catch (error: any) {
      setStatus('ERROR');
      setErrorMessage(error.message || 'Authentication failed.');
    }
  };

  const handlePhoneAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('LOADING');
    setErrorMessage('');

    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const formattedPhone = phone.startsWith('+') ? phone : `+${phone}`;
      
      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      setConfirmationResult(confirmation);
      setStatus('OTP_SENT');
    } catch (error: any) {
      setStatus('ERROR');
      setErrorMessage(error.message || 'Failed to send OTP.');
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationResult) return;
    
    setStatus('LOADING');
    setErrorMessage('');

    try {
      const result = await confirmationResult.confirm(otp);
      
      // If signup, create profile
      if (mode === 'SIGNUP') {
        try {
          await setDoc(doc(db, 'users', result.user.uid), {
            uid: result.user.uid,
            phone: result.user.phoneNumber,
            name: name || 'Sovereign User',
            role: 'client',
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            status: 'active'
          }, { merge: true });
        } catch (firestoreError) {
          handleFirestoreError(firestoreError, OperationType.CREATE, `users/${result.user.uid}`);
        }
      }
      
      setStatus('SUCCESS');
      setTimeout(() => {
        onAuthenticated();
      }, 1500);
    } catch (error: any) {
      setStatus('ERROR');
      setErrorMessage('Invalid OTP code.');
    }
  };

  const verify2fa = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('LOADING');
    setErrorMessage('');

    if (verifyToken(otp, userProfile.twoFactorSecret)) {
      setStatus('SUCCESS');
      onAuthenticated();
    } else {
      setStatus('ERROR');
      setErrorMessage('Invalid 2FA code.');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-#D4AF37/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 mb-6 shadow-[0_0_30px_rgba(212,175,55,0.1)]">
            <Shield className="w-8 h-8 text-#D4AF37" />
          </div>
          <h1 className="text-2xl font-black text-white uppercase tracking-widest mb-2">
            ASI Sovereign Gateway
          </h1>
          <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">
            Identity Verification Required
          </p>
        </div>

        <div className="glass-card p-8 border border-zinc-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-#D4AF37 to-transparent opacity-50" />
          
          {/* Mode Selector */}
          <div className="flex gap-2 mb-8 p-1 bg-zinc-900/50 rounded-lg border border-zinc-800">
            <button
              onClick={() => { setMode('LOGIN'); setStatus('IDLE'); setErrorMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${
                mode === 'LOGIN' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setMode('SIGNUP'); setStatus('IDLE'); setErrorMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${
                mode === 'SIGNUP' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Sign Up
            </button>
          </div>

          {mode !== 'RECOVERY' && status !== 'OTP_SENT' && (
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setMethod('EMAIL')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all ${
                  method === 'EMAIL' 
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400' 
                    : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:bg-zinc-800'
                }`}
              >
                <Mail className="w-4 h-4" /> Email
              </button>
              <button
                onClick={() => setMethod('PHONE')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all ${
                  method === 'PHONE' 
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400' 
                    : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:bg-zinc-800'
                }`}
              >
                <Smartphone className="w-4 h-4" /> SMS OTP
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${method}-${status}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {status === 'OTP_SENT' || status === '2FA_REQUIRED' ? (
                <form onSubmit={status === '2FA_REQUIRED' ? verify2fa : verifyOtp} className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">
                      {status === '2FA_REQUIRED' ? 'Enter 2FA Code' : 'Enter OTP Code'}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors font-mono tracking-widest"
                        placeholder="000000"
                        required
                      />
                    </div>
                  </div>
                    <button
                      type="submit"
                      disabled={false}
                      className="w-full bg-cyan-500 text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      Verify Identity
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  <button
                    type="button"
                    onClick={() => setStatus('IDLE')}
                    className="w-full text-center text-xs text-zinc-500 hover:text-white transition-colors mt-4 font-mono uppercase"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <form onSubmit={method === 'EMAIL' || mode === 'RECOVERY' ? handleEmailAuth : handlePhoneAuth} className="space-y-4">
                  {mode === 'SIGNUP' && (
                    <div>
                      <label className="block text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">
                        Full Legal Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                        placeholder="Enter full name"
                        required={mode === 'SIGNUP'}
                      />
                    </div>
                  )}

                  {(method === 'EMAIL' || mode === 'RECOVERY') ? (
                    <>
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">
                          Secure Email
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                            placeholder="user@sovereign.hq"
                            required
                          />
                        </div>
                      </div>
                      
                      {mode !== 'RECOVERY' && (
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="block text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                              Passphrase
                            </label>
                            {mode === 'LOGIN' && (
                              <button
                                type="button"
                                onClick={() => setMode('RECOVERY')}
                                className="text-[10px] text-cyan-500 hover:text-cyan-400 font-mono uppercase tracking-widest"
                              >
                                Forgot?
                              </button>
                            )}
                          </div>
                          <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                              placeholder="••••••••"
                              required
                            />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div>
                      <label className="block text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors font-mono"
                          placeholder="+234..."
                          required
                        />
                      </div>
                    </div>
                  )}

                  {errorMessage && (
                    <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-red-400">{errorMessage}</p>
                    </div>
                  )}

                  {mode === 'RECOVERY' && status === 'SUCCESS' && (
                    <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-green-400">{errorMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'LOADING'}
                    className="w-full bg-#D4AF37 text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-[#F5D061] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 mt-6"
                  >
                    {status === 'LOADING' ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        {mode === 'LOGIN' ? 'Authenticate' : mode === 'SIGNUP' ? 'Initialize Profile' : 'Send Recovery Link'}
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  {mode === 'RECOVERY' && (
                    <button
                      type="button"
                      onClick={() => setMode('LOGIN')}
                      className="w-full text-center text-xs text-zinc-500 hover:text-white transition-colors mt-4 font-mono uppercase"
                    >
                      Back to Login
                    </button>
                  )}
                </form>
              )}
            </motion.div>
          </AnimatePresence>
          
          <div id="recaptcha-container"></div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[9px] text-zinc-600 font-mono uppercase tracking-widest">
            Protected by ASI Sovereign Encryption<br/>
            NDPA 2026 Compliant
          </p>
        </div>
      </div>
    </div>
  );
}
