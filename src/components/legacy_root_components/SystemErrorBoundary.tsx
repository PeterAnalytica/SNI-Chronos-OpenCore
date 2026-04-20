/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { Component, ErrorInfo, ReactNode } from "react";
import { RefreshCw, ShieldAlert, Terminal } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * SystemErrorBoundary catches unhandled exceptions in the React tree.
 */
class SystemErrorBoundary extends Component<Props, State> {
  public props: Props;
  public state: State = {
    hasError: false,
    error: null,
  };

  constructor(props: Props) {
    super(props);
    this.props = props;
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ASI_INTELLIGENCE_FAILURE:", error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-center p-8 font-mono">
          <div className="max-w-xl w-full border border-red-900/50 bg-red-950/10 rounded-xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-red-900/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <ShieldAlert className="w-10 h-10 text-red-500" />
                </div>
                
                <h1 className="text-2xl font-bold text-red-500 mb-2 tracking-widest uppercase">Intelligence Fracture</h1>
                <p className="text-zinc-400 text-sm mb-6">
                    The ASI Kernel encountered an unrecoverable logic error. The Genesis Grid link has been suspended to protect sovereign data integrity.
                </p>

                <div className="w-full bg-black/50 p-4 rounded border border-red-900/30 text-left mb-8 overflow-auto max-h-32">
                    <p className="text-[10px] text-red-400 font-mono">
                        <Terminal className="w-3 h-3 inline mr-2" />
                        ERROR_CODE: {this.state.error?.message || "UNKNOWN_EXCEPTION"}
                    </p>
                </div>

                <button 
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] text-xs uppercase tracking-widest"
                >
                    <RefreshCw className="w-4 h-4" /> Reboot ASI
                </button>
            </div>
          </div>
          <div className="mt-8 text-[10px] text-zinc-600">
              AETERNAS SOVEREIGN INTELLIGENCE (ASI) v9.0 | SAFE MODE
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default SystemErrorBoundary;
