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
import { Plus, Trash2, User, Building, Tag, CreditCard } from 'lucide-react';
import { auth, db } from '../../lib/firebase';
import { collection, addDoc, query, where, onSnapshot, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

interface Beneficiary {
  id: string;
  uid: string;
  name: string;
  accountNumber: string;
  bankName: string;
  category: string;
  createdAt: any;
}

const BeneficiaryManager: React.FC = () => {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [name, setName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [bankName, setBankName] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, 'beneficiaries'), where('uid', '==', auth.currentUser.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Beneficiary));
      setBeneficiaries(data);
    });
    return () => unsubscribe();
  }, []);

  const addBeneficiary = async () => {
    if (!auth.currentUser || !name || !accountNumber || !bankName) return;
    await addDoc(collection(db, 'beneficiaries'), {
      uid: auth.currentUser.uid,
      name,
      accountNumber,
      bankName,
      category,
      createdAt: serverTimestamp()
    });
    setName('');
    setAccountNumber('');
    setBankName('');
    setCategory('');
  };

  const deleteBeneficiary = async (id: string) => {
    await deleteDoc(doc(db, 'beneficiaries', id));
  };

  return (
    <div className="bg-[#0a0a0a] border border-zinc-800 p-8 rounded-xl space-y-6">
      <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
        <CreditCard className="w-4 h-4 text-[#D4AF37]" /> Beneficiary Management
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-xs font-mono" />
        <input placeholder="Account Number" value={accountNumber} onChange={e => setAccountNumber(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-xs font-mono" />
        <input placeholder="Bank Name" value={bankName} onChange={e => setBankName(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-xs font-mono" />
        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-xs font-mono" />
        <button onClick={addBeneficiary} className="bg-[#008751] text-white font-black uppercase tracking-widest text-[10px] rounded p-2 flex items-center justify-center gap-2">
          <Plus className="w-3 h-3" /> Add Beneficiary
        </button>
      </div>

      <div className="space-y-2">
        {beneficiaries.map(b => (
          <div key={b.id} className="flex items-center justify-between p-4 bg-black border border-zinc-800 rounded">
            <div className="flex items-center gap-4">
              <User className="w-4 h-4 text-zinc-500" />
              <div>
                <p className="text-sm text-white font-bold">{b.name}</p>
                <p className="text-[10px] text-zinc-500 font-mono">{b.accountNumber} • {b.bankName} • {b.category}</p>
              </div>
            </div>
            <button onClick={() => deleteBeneficiary(b.id)} className="text-zinc-600 hover:text-red-500">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BeneficiaryManager;
