import React, { useState } from 'react';
import { Fingerprint, ShieldCheck, RefreshCw, UserCheck, Building2, User, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConnectIdentityProps {
  onSuccess: (isNewUser: boolean) => void;
}

export const ConnectIdentity: React.FC<ConnectIdentityProps> = ({ onSuccess }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [entityType, setEntityType] = useState<'individual' | 'organization'>('individual');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [isProcessing, setIsProcessing] = useState(false);
  const [otp, setOtp] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    idNumber: '' // vNIN or RC Number
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call for Auth
    setTimeout(() => {
      setIsProcessing(false);
      setStep('otp');
    }, 1500);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setIsProcessing(true);

    // Simulate OTP Verification
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(mode === 'signup'); // Pass true if it's a new user so we can trigger the tour
    }, 1500);
  };

  const handlePiLogin = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(false); // Logged in via Pi
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4 w-full max-w-md mx-auto">
      <div className="w-full bg-[#112240] p-8 rounded-2xl border border-[#d4af37]/30 shadow-[0_0_40px_rgba(212,175,55,0.1)] relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#d4af37]/10 blur-[80px] pointer-events-none"></div>

        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="p-4 bg-[#0a192f] rounded-full border border-[#d4af37]/30 mb-4 shadow-lg shadow-[#d4af37]/20">
            <ShieldCheck className="w-8 h-8 text-[#d4af37]" />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-widest text-center">
            Sovereign Identity
          </h2>
          <p className="text-xs text-[#8892b0] mt-2 font-mono uppercase tracking-widest text-center">
            {step === 'form' ? 'Secure Authentication Gateway' : 'Identity Verification'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 'form' ? (
            <motion.div 
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="relative z-10"
            >
              {/* Mode Toggle */}
              <div className="flex p-1 bg-[#0a192f] rounded-lg border border-zinc-800 mb-6">
                <button 
                  onClick={() => setMode('signin')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${mode === 'signin' ? 'bg-[#d4af37] text-[#0a192f]' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setMode('signup')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${mode === 'signup' ? 'bg-[#d4af37] text-[#0a192f]' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  Sign Up
                </button>
              </div>

              {/* Pi Wallet Login */}
              <div className="mb-6 space-y-4">
                <button 
                  type="button"
                  onClick={handlePiLogin}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-[#f4b41a] to-[#d99f16] hover:from-[#d99f16] hover:to-[#bf8a12] disabled:opacity-50 text-[#2c1b4d] font-black uppercase tracking-widest py-3.5 rounded-lg transition-all flex justify-center items-center gap-2 shadow-lg shadow-[#f4b41a]/20"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 14h-2v-5.5H10V16H8V8h7.5c1.38 0 2.5 1.12 2.5 2.5S16.88 13 15.5 13H13.5v3zM13.5 11.5h2c.55 0 1-.45 1-1s-.45-1-1-1h-2v2z"/></svg>
                  )}
                  {isProcessing ? 'Connecting...' : 'Connect Pi Wallet'}
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-zinc-800"></div>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Or use Sovereign ID</span>
                  <div className="flex-1 h-px bg-zinc-800"></div>
                </div>
              </div>

              {/* Entity Type Toggle (Only for Sign Up) */}
              {mode === 'signup' && (
                <div className="flex gap-4 mb-6">
                  <button 
                    onClick={() => setEntityType('individual')}
                    className={`flex-1 p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${entityType === 'individual' ? 'bg-blue-900/20 border-blue-500/50 text-blue-400' : 'bg-[#0a192f] border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
                  >
                    <User className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Individual</span>
                  </button>
                  <button 
                    onClick={() => setEntityType('organization')}
                    className={`flex-1 p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${entityType === 'organization' ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-400' : 'bg-[#0a192f] border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
                  >
                    <Building2 className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Organization</span>
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold ml-1 mb-1 block">
                      {entityType === 'individual' ? 'Full Legal Name' : 'Registered Company Name'}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text" name="name" required
                        value={formData.name} onChange={handleInputChange}
                        className="w-full bg-[#0a192f] border border-zinc-800 rounded-lg py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#d4af37]/50 transition-colors"
                        placeholder={entityType === 'individual' ? 'e.g. John Doe' : 'e.g. SIL Ltd'}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold ml-1 mb-1 block">Email or Phone Number</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input 
                      type="text" name="email" required
                      value={formData.email} onChange={handleInputChange}
                      className="w-full bg-[#0a192f] border border-zinc-800 rounded-lg py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#d4af37]/50 transition-colors"
                      placeholder="name@company.com or +234..."
                    />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold ml-1 mb-1 block">
                      {entityType === 'individual' ? 'vNIN (National ID)' : 'RC Number (CAC)'}
                    </label>
                    <div className="relative">
                      <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text" name="idNumber" required
                        value={formData.idNumber} onChange={handleInputChange}
                        className="w-full bg-[#0a192f] border border-zinc-800 rounded-lg py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#d4af37]/50 transition-colors font-mono"
                        placeholder={entityType === 'individual' ? '11-digit vNIN' : 'RC-123456'}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold ml-1 mb-1 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input 
                      type="password" name="password" required
                      value={formData.password} onChange={handleInputChange}
                      className="w-full bg-[#0a192f] border border-zinc-800 rounded-lg py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#d4af37]/50 transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8962f] hover:from-[#b8962f] hover:to-[#9a7b20] disabled:opacity-50 text-[#0a192f] font-black uppercase tracking-widest py-3.5 rounded-lg transition-all flex justify-center items-center gap-2 mt-4 shadow-lg shadow-[#d4af37]/20"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : (mode === 'signin' ? <ArrowRight className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />)}
                  {isProcessing ? 'Processing...' : (mode === 'signin' ? 'Access Dashboard' : 'Create Sovereign Identity')}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="relative z-10 text-center space-y-6"
            >
              <div className="bg-[#0a192f] p-6 rounded-xl border border-zinc-800">
                <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                <h3 className="text-white font-bold mb-2">Verify Your Identity</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  We've sent a 6-digit cryptographic confirmation code to <br/>
                  <strong className="text-white">{formData.email || 'your contact'}</strong>
                </p>
              </div>

              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-[#0a192f] border border-[#d4af37]/50 rounded-lg p-4 text-center text-2xl font-mono tracking-[1em] text-[#d4af37] focus:border-[#d4af37] outline-none transition-all"
                    placeholder="------"
                    autoFocus
                  />
                </div>

                <button 
                  type="submit"
                  disabled={otp.length < 6 || isProcessing}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-black uppercase tracking-widest py-3.5 rounded-lg transition-all flex justify-center items-center gap-2 shadow-lg shadow-emerald-900/20"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                  {isProcessing ? 'Verifying...' : 'Confirm & Enter'}
                </button>

                <button 
                  type="button"
                  onClick={() => setStep('form')}
                  className="text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest font-bold transition-colors"
                >
                  Back to {mode === 'signin' ? 'Sign In' : 'Sign Up'}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Developer Bypass */}
        <div className="pt-6 mt-6 border-t border-zinc-800/50 relative z-10">
          <button 
            onClick={() => onSuccess(false)}
            className="w-full bg-transparent hover:bg-[#d4af37]/10 text-[#d4af37] text-[10px] font-black uppercase tracking-[0.2em] py-2 rounded transition-all flex justify-center items-center gap-2 border border-[#d4af37]/20"
          >
            <UserCheck className="w-3 h-3" />
            [DEV] Bypass Authentication
          </button>
        </div>
      </div>
    </div>
  );
};
