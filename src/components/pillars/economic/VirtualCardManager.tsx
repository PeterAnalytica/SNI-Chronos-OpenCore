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
  CreditCard, 
  ShieldCheck, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRightLeft, 
  Plus, 
  Lock, 
  Unlock,
  History,
  Info,
  DollarSign
} from 'lucide-react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  serverTimestamp, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
interface VirtualCard {
  id: string;
  uid: string;
  vNIN: string;
  tier: 'TIER_1' | 'TIER_3';
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  balance: number;
  dailyLimit: number;
  spentToday: number;
  createdAt: any;
  activatedAt: any;
}

interface CardTransaction {
  id: string;
  cardId: string;
  uid: string;
  amount: number;
  merchant: string;
  category: string;
  status: 'COMPLETED' | 'PENDING' | 'BLOCKED';
  fee: number;
  vat: number;
  totalCost: number;
  isCrossBorder: boolean;
  timestamp: any;
}

// --- Constants ---
const ISSUANCE_BASE = 1000;
const VAT_RATE = 0.075;
const CROSS_BORDER_SURCHARGE = 0.025;
const TIER_LIMITS = {
  TIER_1: 50000,
  TIER_3: 5000000
};
const COOL_DOWN_CAP = 20000;

export const VirtualCardManager: React.FC = () => {
  const [cards, setCards] = useState<VirtualCard[]>([]);
  const [transactions, setTransactions] = useState<CardTransaction[]>([]);
  const [isIssuing, setIsIssuing] = useState(false);
  const [vNIN, setVNIN] = useState('');
  const [tier, setTier] = useState<'TIER_1' | 'TIER_3'>('TIER_1');
  const [livenessChecked, setLivenessChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [simulatingTx, setSimulatingTx] = useState(false);
  const [txAmount, setTxAmount] = useState('');
  const [txMerchant, setTxMerchant] = useState('Amazon.com');
  const [txIsCrossBorder, setTxIsCrossBorder] = useState(false);

  useEffect(() => {
    if (!auth.currentUser) return;

    const cardsQuery = query(
      collection(db, 'virtual_cards'),
      where('uid', '==', auth.currentUser.uid)
    );

    const unsubscribeCards = onSnapshot(cardsQuery, (snapshot) => {
      const cardData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VirtualCard));
      setCards(cardData);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'virtual_cards'));

    return () => unsubscribeCards();
  }, []);

  useEffect(() => {
    if (!auth.currentUser || cards.length === 0) return;

    const txQuery = query(
      collection(db, 'card_transactions'),
      where('uid', '==', auth.currentUser.uid),
      orderBy('timestamp', 'desc'),
      limit(10)
    );

    const unsubscribeTx = onSnapshot(txQuery, (snapshot) => {
      const txData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CardTransaction));
      setTransactions(txData);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'card_transactions'));

    return () => unsubscribeTx();
  }, [cards]);

  const calculateIssuanceFee = () => {
    const vat = ISSUANCE_BASE * VAT_RATE;
    return {
      base: ISSUANCE_BASE,
      vat,
      total: ISSUANCE_BASE + vat
    };
  };

  const handleIssueCard = async () => {
    if (!auth.currentUser) return;
    if (vNIN.length !== 16) {
      setError('Invalid vNIN. Must be 16 digits.');
      return;
    }
    if (!livenessChecked) {
      setError('Liveness Check required.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fee = calculateIssuanceFee();
      const newCard: Omit<VirtualCard, 'id'> = {
        uid: auth.currentUser.uid,
        vNIN,
        tier,
        status: 'ACTIVE',
        balance: 100000, // Initial demo balance
        dailyLimit: TIER_LIMITS[tier],
        spentToday: 0,
        createdAt: serverTimestamp(),
        activatedAt: serverTimestamp()
      };

      await addDoc(collection(db, 'virtual_cards'), newCard);
      setIsIssuing(false);
      setVNIN('');
      setLivenessChecked(false);
    } catch (err) {
      setError('Failed to issue card. Check security rules.');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateTransaction = async () => {
    if (!auth.currentUser || cards.length === 0) return;
    const card = cards[0];
    const amount = parseFloat(txAmount);

    if (isNaN(amount) || amount <= 0) {
      setError('Invalid amount.');
      return;
    }

    setSimulatingTx(true);
    setError(null);

    try {
      // --- Guardrails ---
      
      // 1. Merchant Risk Check
      const highRiskMerchants = ['Bet9ja', '1xBet', 'NairaBet'];
      if (highRiskMerchants.some(m => txMerchant.toLowerCase().includes(m.toLowerCase()))) {
        setError('TRANSACTION_BLOCKED: High-risk merchant detected. Governor Approval required.');
        setSimulatingTx(false);
        return;
      }

      // 2. 24-Hour Cool-Down Check
      const now = new Date();
      const activatedAt = card.activatedAt?.toDate() || new Date();
      const hoursSinceActivation = (now.getTime() - activatedAt.getTime()) / (1000 * 60 * 60);
      
      if (hoursSinceActivation < 24 && (card.spentToday + amount) > COOL_DOWN_CAP) {
        setError(`COOL_DOWN_ACTIVE: ₦${COOL_DOWN_CAP.toLocaleString()} cap applies for the first 24 hours post-activation.`);
        setSimulatingTx(false);
        return;
      }

      // 3. Daily Limit Check
      if ((card.spentToday + amount) > card.dailyLimit) {
        setError(`LIMIT_EXCEEDED: Daily limit for ${card.tier} is ₦${card.dailyLimit.toLocaleString()}.`);
        setSimulatingTx(false);
        return;
      }

      // 4. Balance Check
      const fee = txIsCrossBorder ? amount * CROSS_BORDER_SURCHARGE : 0;
      const vat = fee * VAT_RATE;
      const totalCost = amount + fee + vat;

      if (totalCost > card.balance) {
        setError('INSUFFICIENT_FUNDS: ASV Enclave reports insufficient liquidity for this shard.');
        setSimulatingTx(false);
        return;
      }

      // --- Execute Transaction ---
      const tx: Omit<CardTransaction, 'id'> = {
        cardId: card.id,
        uid: auth.currentUser.uid,
        amount,
        merchant: txMerchant,
        category: 'General',
        status: 'COMPLETED',
        fee,
        vat,
        totalCost,
        isCrossBorder: txIsCrossBorder,
        timestamp: serverTimestamp()
      };

      await addDoc(collection(db, 'card_transactions'), tx);
      await updateDoc(doc(db, 'virtual_cards', card.id), {
        balance: card.balance - totalCost,
        spentToday: card.spentToday + amount
      });

      setTxAmount('');
      setError(null);
    } catch (err) {
      setError('Transaction failed.');
    } finally {
      setSimulatingTx(false);
    }
  };

  return (
    <div className="p-6 bg-[#E4E3E0] min-h-screen font-sans text-[#141414]">
      {/* Header */}
      <div className="flex justify-between items-end mb-12 border-b border-[#141414] pb-4">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter italic">Virtual Card Enclave</h1>
          <p className="font-mono text-[10px] opacity-50 uppercase tracking-widest mt-1">
            ASI Financial Officer // V2026.CARD // Sovereign Infrastructure
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] opacity-50 uppercase tracking-widest">System Status</p>
          <div className="flex items-center gap-2 text-emerald-600 font-black uppercase text-xs">
            <Activity className="w-3 h-3 animate-pulse" />
            Sovereign Node Lagos-01 Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Card Display & Issuance */}
        <div className="lg:col-span-2 space-y-8">
          {cards.length === 0 ? (
            <div className="bg-white border border-[#141414] p-12 text-center space-y-6">
              <div className="w-20 h-20 bg-[#141414] text-white rounded-full flex items-center justify-center mx-auto">
                <CreditCard className="w-10 h-10" />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase italic">No Active Sovereign Card</h2>
                <p className="text-xs opacity-60 max-w-md mx-auto mt-2">
                  Your identity shard is not yet linked to a virtual payment instrument. 
                  Issue a card to enable cross-border settlements and local procurement.
                </p>
              </div>
              <button 
                onClick={() => setIsIssuing(true)}
                className="px-8 py-3 bg-[#141414] text-white font-black uppercase tracking-widest text-xs hover:bg-emerald-600 transition-colors"
              >
                Initiate Issuance Protocol
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Card Visualization */}
              <div className="relative h-64 bg-[#141414] rounded-2xl p-8 text-white overflow-hidden shadow-2xl group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl -mr-32 -mt-32 rounded-full" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 blur-3xl -ml-24 -mb-24 rounded-full" />
                
                <div className="relative h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="italic font-black text-xl tracking-tighter">SIL LTD // SOVEREIGN</div>
                    <div className="bg-white/10 p-2 rounded-lg backdrop-blur-md border border-white/20">
                      <ShieldCheck className="w-6 h-6 text-emerald-400" />
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] opacity-50 uppercase tracking-[0.3em] mb-2">Virtual Card Number</p>
                    <p className="text-2xl font-mono tracking-[0.2em]">4532 •••• •••• 9821</p>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-mono text-[10px] opacity-50 uppercase tracking-widest mb-1">Card Holder</p>
                      <p className="font-black uppercase tracking-widest text-sm">{auth.currentUser?.displayName || 'Sovereign Pilot'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[10px] opacity-50 uppercase tracking-widest mb-1">KYC Tier</p>
                      <p className="font-black uppercase tracking-widest text-sm text-emerald-400">{cards[0].tier}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white border border-[#141414] p-4">
                  <p className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 italic">Available Balance</p>
                  <p className="text-2xl font-black tracking-tighter">₦{cards[0].balance.toLocaleString()}</p>
                </div>
                <div className="bg-white border border-[#141414] p-4">
                  <p className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 italic">Spent Today</p>
                  <p className="text-2xl font-black tracking-tighter">₦{cards[0].spentToday.toLocaleString()}</p>
                </div>
                <div className="bg-white border border-[#141414] p-4">
                  <p className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 italic">Daily Limit</p>
                  <p className="text-2xl font-black tracking-tighter">₦{cards[0].dailyLimit.toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}

          {/* Transaction History */}
          <div className="bg-white border border-[#141414]">
            <div className="p-4 border-b border-[#141414] flex justify-between items-center bg-[#f5f5f5]">
              <h3 className="font-black uppercase tracking-widest text-xs flex items-center gap-2 italic">
                <History className="w-4 h-4" /> Sovereign Ledger History
              </h3>
              <p className="font-mono text-[9px] opacity-50 uppercase">Real-time Sync Active</p>
            </div>
            <div className="divide-y divide-[#141414]">
              {transactions.length === 0 ? (
                <div className="p-12 text-center text-xs opacity-40 italic">No transactions anchored to this instrument.</div>
              ) : (
                transactions.map((tx) => (
                  <div key={tx.id} className="p-4 flex justify-between items-center hover:bg-zinc-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                      }`}>
                        <ArrowRightLeft className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-black uppercase tracking-widest text-xs">{tx.merchant}</p>
                        <p className="font-mono text-[9px] opacity-50 uppercase">{new Date(tx.timestamp?.toDate()).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-sm tracking-tighter">-₦{tx.totalCost.toLocaleString()}</p>
                      <p className="font-mono text-[9px] opacity-50 uppercase">Fee: ₦{tx.fee.toLocaleString()} (VAT Inc.)</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Controls & Simulation */}
        <div className="space-y-8">
          {/* Issuance Modal Simulation */}
          <AnimatePresence>
            {isIssuing && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="bg-white border-2 border-[#141414] p-6 shadow-[8px_8px_0px_0px_rgba(20,20,20,1)] space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-black uppercase italic tracking-widest">Issuance Protocol</h3>
                  <button onClick={() => setIsIssuing(false)} className="text-xs font-black uppercase opacity-50 hover:opacity-100">Cancel</button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 block">Virtual NIN (16 Digits)</label>
                    <input 
                      type="text" 
                      maxLength={16}
                      value={vNIN}
                      onChange={(e) => setVNIN(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-[#f5f5f5] border border-[#141414] p-3 font-mono text-sm tracking-[0.2em] focus:outline-none focus:ring-2 ring-emerald-500"
                      placeholder="•••• •••• •••• ••••"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 block">KYC Tier Selection</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setTier('TIER_1')}
                        className={`p-3 border font-black uppercase text-[10px] tracking-widest transition-all ${tier === 'TIER_1' ? 'bg-[#141414] text-white border-[#141414]' : 'bg-white text-[#141414] border-[#141414] opacity-50'}`}
                      >
                        Tier 1 (₦50k)
                      </button>
                      <button 
                        onClick={() => setTier('TIER_3')}
                        className={`p-3 border font-black uppercase text-[10px] tracking-widest transition-all ${tier === 'TIER_3' ? 'bg-[#141414] text-white border-[#141414]' : 'bg-white text-[#141414] border-[#141414] opacity-50'}`}
                      >
                        Tier 3 (₦5M)
                      </button>
                    </div>
                  </div>

                  <button 
                    onClick={() => setLivenessChecked(true)}
                    className={`w-full p-4 border-2 border-dashed flex items-center justify-center gap-3 font-black uppercase text-[10px] tracking-widest transition-all ${livenessChecked ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-zinc-50 border-zinc-300 text-zinc-400 hover:border-zinc-400'}`}
                  >
                    {livenessChecked ? <CheckCircle2 className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                    {livenessChecked ? 'Liveness Verified' : 'Trigger Liveness Check'}
                  </button>

                  <div className="bg-zinc-50 p-4 border border-[#141414] space-y-2">
                    <p className="font-mono text-[9px] opacity-50 uppercase tracking-widest border-b border-zinc-200 pb-1">Sovereign Transparency Formula</p>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span>Issuance Base</span>
                      <span>₦{ISSUANCE_BASE.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span>VAT (7.5%)</span>
                      <span>₦{(ISSUANCE_BASE * VAT_RATE).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-black uppercase pt-1 border-t border-zinc-200">
                      <span>Total Cost</span>
                      <span className="text-emerald-600">₦{calculateIssuanceFee().total.toLocaleString()}</span>
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> {error}
                    </div>
                  )}

                  <button 
                    onClick={handleIssueCard}
                    disabled={loading}
                    className="w-full py-4 bg-emerald-600 text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-emerald-700 transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Processing Shard...' : 'Authorize Issuance'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Transaction Simulator */}
          {cards.length > 0 && (
            <div className="bg-white border border-[#141414] p-6 space-y-6">
              <h3 className="font-black uppercase italic tracking-widest flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4" /> Transaction Simulator
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 block">Merchant Name</label>
                  <select 
                    value={txMerchant}
                    onChange={(e) => setTxMerchant(e.target.value)}
                    className="w-full bg-[#f5f5f5] border border-[#141414] p-3 font-black uppercase text-xs focus:outline-none"
                  >
                    <option value="Amazon.com">Amazon.com (Cross-Border)</option>
                    <option value="Jumia Nigeria">Jumia Nigeria (Local)</option>
                    <option value="Bet9ja">Bet9ja (HIGH RISK)</option>
                    <option value="Netflix">Netflix (Subscription)</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-[9px] opacity-50 uppercase tracking-widest mb-1 block">Amount (₦)</label>
                  <input 
                    type="number" 
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    className="w-full bg-[#f5f5f5] border border-[#141414] p-3 font-black text-lg focus:outline-none"
                    placeholder="0.00"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="crossborder"
                    checked={txIsCrossBorder}
                    onChange={(e) => setTxIsCrossBorder(e.target.checked)}
                    className="w-4 h-4 border-[#141414]"
                  />
                  <label htmlFor="crossborder" className="font-black uppercase text-[10px] tracking-widest cursor-pointer">
                    Cross-Border Transaction (2.5% Surcharge)
                  </label>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> {error}
                  </div>
                )}

                <button 
                  onClick={handleSimulateTransaction}
                  disabled={simulatingTx}
                  className="w-full py-4 bg-[#141414] text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-zinc-800 transition-colors disabled:opacity-50"
                >
                  {simulatingTx ? 'Verifying Guardrails...' : 'Execute Transaction'}
                </button>
              </div>
            </div>
          )}

          {/* Guardrail Info */}
          <div className="bg-zinc-900 text-white p-6 space-y-4">
            <h4 className="font-black uppercase italic tracking-widest text-xs flex items-center gap-2 text-emerald-400">
              <Lock className="w-4 h-4" /> Active Guardrails
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-1 h-1 bg-emerald-400 rounded-full mt-1.5" />
                <p className="text-[10px] font-mono opacity-80">
                  <span className="text-emerald-400 font-black">24H COOL-DOWN:</span> ₦20,000 cap enforced for first 24 hours post-activation.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1 h-1 bg-emerald-400 rounded-full mt-1.5" />
                <p className="text-[10px] font-mono opacity-80">
                  <span className="text-emerald-400 font-black">RISK FILTER:</span> Automated blocking of unverified betting and high-risk shards.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1 h-1 bg-emerald-400 rounded-full mt-1.5" />
                <p className="text-[10px] font-mono opacity-80">
                  <span className="text-emerald-400 font-black">MAINTENANCE:</span> ₦0 monthly fee as per Jan 2026 Sovereign Mandate.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
