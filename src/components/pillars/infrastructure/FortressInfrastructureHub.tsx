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
import { Server, Cpu, HardDrive, Network, Shield, Activity, Terminal, CheckCircle2, AlertTriangle, Play, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const FortressInfrastructureHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'deployment' | 'logs'>('overview');
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'provisioning' | 'configuring' | 'active'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  const startDeployment = () => {
    setDeploymentStatus('provisioning');
    setLogs(['[SYSTEM] Initiating Bare-Metal Provisioning Sequence...']);
    
    setTimeout(() => {
      setLogs(prev => [...prev, '[MNO-LINK] Establishing Secure BGP Peering with MainOne/MTN...']);
    }, 1500);

    setTimeout(() => {
      setDeploymentStatus('configuring');
      setLogs(prev => [...prev, '[HARDWARE] Allocating 64-Core EPYC Nodes...']);
      setLogs(prev => [...prev, '[STORAGE] Mounting NVMe Arrays (PQC Encrypted)...']);
    }, 3500);

    setTimeout(() => {
      setLogs(prev => [...prev, '[NETWORK] Configuring Zero-Trust SDN...']);
      setLogs(prev => [...prev, '[SECURITY] Initializing CRYSTALS-Kyber Key Exchange...']);
    }, 5500);

    setTimeout(() => {
      setDeploymentStatus('active');
      setLogs(prev => [...prev, '[SUCCESS] Nigeria Fortress Hub (Lagos Node) is ONLINE.']);
    }, 8000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Server className="w-8 h-8 text-[#d4af37]" />
            Fortress Infrastructure Hub
          </h2>
          <p className="text-sm text-[#8892b0] mt-1">MNO Co-location & Bare-Metal Deployment (Nigeria Node)</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#112240] rounded-full border border-[#d4af37]/20">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">MainOne Data Center Link Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Navigation & Actions */}
        <div className="space-y-4">
          <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-4 flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'overview' ? 'bg-[#d4af37] text-[#0a192f]' : 'hover:bg-[#0a192f] text-[#8892b0]'}`}
            >
              <Network className="w-4 h-4" /> Hardware Topology
            </button>
            <button 
              onClick={() => setActiveTab('deployment')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'deployment' ? 'bg-[#d4af37] text-[#0a192f]' : 'hover:bg-[#0a192f] text-[#8892b0]'}`}
            >
              <Cpu className="w-4 h-4" /> Bare-Metal Deployment
            </button>
            <button 
              onClick={() => setActiveTab('logs')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center gap-3 ${activeTab === 'logs' ? 'bg-[#d4af37] text-[#0a192f]' : 'hover:bg-[#0a192f] text-[#8892b0]'}`}
            >
              <Terminal className="w-4 h-4" /> Deployment Logs
            </button>
          </div>

          <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-6">
            <h3 className="text-xs font-bold text-[#d4af37] uppercase tracking-widest mb-4">Node Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-white">Lagos Core 01</span>
                {deploymentStatus === 'active' ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertTriangle className="w-4 h-4 text-amber-500" />}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white">Abuja Failover</span>
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white">MNO Peering (MTN)</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="lg:col-span-2">
          {activeTab === 'overview' && (
            <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-8 h-full">
              <h3 className="text-lg font-bold text-white mb-6">Hardware Topology (Tier IV Co-location)</h3>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                  <Cpu className="w-8 h-8 text-blue-400 mb-4" />
                  <h4 className="text-white font-bold mb-1">Compute Nodes</h4>
                  <p className="text-xs text-[#8892b0] mb-2">4x AMD EPYC 9654 (96-Core)</p>
                  <div className="w-full bg-zinc-800 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1 text-right">15% Utilized</p>
                </div>
                
                <div className="bg-[#0a192f] p-6 rounded-xl border border-[#d4af37]/10">
                  <HardDrive className="w-8 h-8 text-purple-400 mb-4" />
                  <h4 className="text-white font-bold mb-1">PQC Storage Array</h4>
                  <p className="text-xs text-[#8892b0] mb-2">120TB NVMe PCIe Gen5</p>
                  <div className="w-full bg-zinc-800 rounded-full h-1.5">
                    <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '8%' }}></div>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1 text-right">8% Utilized</p>
                </div>
              </div>

              <div className="bg-[#0a192f] p-6 rounded-xl border border-emerald-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <Shield className="w-16 h-16 text-emerald-500/10" />
                </div>
                <h4 className="text-emerald-400 font-bold mb-2 uppercase tracking-widest text-xs">Sovereign Boundary</h4>
                <p className="text-sm text-white mb-4">All data is physically restricted to Nigerian soil. Direct fiber cross-connects to local MNOs bypass public internet routing.</p>
                <ul className="text-xs text-[#8892b0] space-y-2">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> NDPA 2023 Compliant</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Zero-Trust Network Access (ZTNA)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Post-Quantum Cryptography (PQC) Enabled</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'deployment' && (
            <div className="bg-[#112240] border border-[#d4af37]/20 rounded-xl p-8 h-full flex flex-col">
              <h3 className="text-lg font-bold text-white mb-2">Bare-Metal Deployment Orchestrator</h3>
              <p className="text-sm text-[#8892b0] mb-8">Execute Infrastructure-as-Code (IaC) to provision the Lagos Fortress Hub.</p>

              <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-[#d4af37]/20 rounded-xl p-8 bg-[#0a192f]">
                {deploymentStatus === 'idle' && (
                  <>
                    <Server className="w-16 h-16 text-[#8892b0] mb-6" />
                    <button 
                      onClick={startDeployment}
                      className="bg-[#d4af37] hover:bg-[#b8962f] text-[#0a192f] font-black uppercase tracking-widest py-4 px-8 rounded-xl transition-all flex items-center gap-3"
                    >
                      <Play className="w-5 h-5" /> Execute Deployment Script
                    </button>
                  </>
                )}

                {(deploymentStatus === 'provisioning' || deploymentStatus === 'configuring') && (
                  <div className="text-center">
                    <RefreshCw className="w-16 h-16 text-[#d4af37] animate-spin mx-auto mb-6" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      {deploymentStatus === 'provisioning' ? 'Provisioning Hardware...' : 'Configuring Network & Security...'}
                    </h4>
                    <p className="text-sm text-[#8892b0]">Please wait while the infrastructure is initialized.</p>
                  </div>
                )}

                {deploymentStatus === 'active' && (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Deployment Successful</h4>
                    <p className="text-sm text-[#8892b0]">Lagos Fortress Hub is fully operational and accepting connections.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="bg-[#0a192f] border border-[#d4af37]/20 rounded-xl p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#d4af37]" /> System Logs
                </h3>
                {deploymentStatus === 'active' && (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-500 px-2 py-1 rounded uppercase font-bold">Live</span>
                )}
              </div>
              
              <div className="flex-1 bg-black rounded-lg p-4 font-mono text-xs overflow-y-auto border border-zinc-800">
                {logs.length === 0 ? (
                  <p className="text-zinc-600">Awaiting deployment execution...</p>
                ) : (
                  <div className="space-y-2">
                    {logs.map((log, index) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={index}
                        className={`${log.includes('SUCCESS') ? 'text-emerald-400' : log.includes('ERROR') ? 'text-red-400' : 'text-zinc-400'}`}
                      >
                        <span className="text-zinc-600 mr-2">[{new Date().toISOString().split('T')[1].split('.')[0]}]</span>
                        {log}
                      </motion.div>
                    ))}
                    {(deploymentStatus === 'provisioning' || deploymentStatus === 'configuring') && (
                      <div className="text-zinc-500 animate-pulse">_</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
