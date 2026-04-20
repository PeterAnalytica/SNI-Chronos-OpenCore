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

export const VNINValidator = () => {
  const [vnin, setVnin] = useState('');
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const handleValidation = (value: string) => {
    // 2026 vNIN Standard: 16 alphanumeric characters
    const vninRegex = /^[A-Z0-9]{16}$/;
    setVnin(value.toUpperCase());
    setIsValid(vninRegex.test(value.toUpperCase()));
  };

  return (
    <div className="p-6 bg-slate-900 border border-blue-500 rounded-xl">
      <label className="block text-blue-300 text-sm font-bold mb-2">
        ENTER VIRTUAL NIN (16 CHARACTERS)
      </label>
      <input
        type="text"
        maxLength={16}
        value={vnin}
        onChange={(e) => handleValidation(e.target.value)}
        className="w-full bg-black border border-blue-800 text-blue-100 p-3 rounded font-mono uppercase focus:outline-none focus:border-blue-400"
        placeholder="ABC123XYZ789DEFG"
      />
      {isValid === false && <p className="text-red-500 text-xs mt-2">Format Invalid: Must be 16 characters.</p>}
      {isValid === true && <p className="text-green-500 text-xs mt-2">DPI Ready: vNIN Format Verified.</p>}
    </div>
  );
};
