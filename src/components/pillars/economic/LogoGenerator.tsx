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
import { GoogleGenAI } from "@google/genai";
import { Download, Loader2, Shield, Star, Globe } from 'lucide-react';

export const LogoGenerator = () => {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateLogo = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `A minimalist, high-tech emblem for a company called SIL Ltd. The central icon is a four-pointed North Star (Compass Rose) rendered in a polished Novalex Blue (#0D47A1) and Silver. The Left Wing: A subtle green geometric pattern (representing the Nigerian foundation). The Right Wing: A clean red and white geometric accent (representing the Singapore hub). The Border: The star is encased in a thin, hexagonal "Data Shield" made of interconnected nodes, representing the SNV (Sovereign Novalex Vault). The Typography: Below the icon, the text "SIL Ltd" is written in a bold, modern Sans-Serif font, with the tagline "Sovereign Novalex Intelligence" in smaller, spaced-out caps underneath.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          },
        },
      });

      let foundImage = false;
      const candidates = response.candidates;
      if (candidates && candidates.length > 0 && candidates[0].content && candidates[0].content.parts) {
        for (const part of candidates[0].content.parts) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            setLogoUrl(`data:image/png;base64,${base64Data}`);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        throw new Error("No image data returned from model.");
      }
    } catch (err) {
      console.error("Logo Generation Error:", err);
      setError("Failed to generate logo. Please check your API key or try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadLogo = () => {
    if (!logoUrl) return;
    const link = document.createElement('a');
    link.href = logoUrl;
    link.download = 'SIL_Ltd_Master_Logo.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-8 bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-blue-600/20 rounded-xl">
          <Star className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">SIL Master Logo</h2>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em]">Sovereign Identity Asset v2026</p>
        </div>
      </div>

      <div className="aspect-square w-full bg-slate-900 rounded-2xl border border-slate-800 flex flex-col items-center justify-center overflow-hidden relative group">
        {logoUrl ? (
          <>
            <img 
              src={logoUrl} 
              alt="SIL Ltd Master Logo" 
              className="w-full h-full object-contain p-8"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={downloadLogo}
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest flex items-center gap-2 transition-all transform scale-90 group-hover:scale-100"
              >
                <Download className="w-5 h-5" />
                Download PNG
              </button>
            </div>
          </>
        ) : (
          <div className="text-center p-12 space-y-6">
            <div className="flex justify-center gap-4 opacity-20">
              <Shield className="w-12 h-12 text-blue-400" />
              <Globe className="w-12 h-12 text-emerald-400" />
            </div>
            <p className="text-sm text-slate-400 font-medium max-w-xs mx-auto">
              Ready to generate the NorthStar-inspired Sovereign Identity asset.
            </p>
            <button 
              onClick={generateLogo}
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 mx-auto transition-all shadow-lg shadow-blue-900/20"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Forging Asset...
                </>
              ) : (
                <>
                  <Star className="w-5 h-5" />
                  Generate Master Logo
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-xs font-mono">
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Primary Color</p>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#0D47A1]" />
            <span className="text-xs font-mono text-white">#0D47A1 (Novalex Blue)</span>
          </div>
        </div>
        <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Symbolism</p>
          <span className="text-[10px] text-slate-300 leading-tight block">Nigeria 🇳🇬 | Singapore 🇸🇬 | NorthStar 🧭</span>
        </div>
      </div>
    </div>
  );
};
