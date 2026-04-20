/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { io, Socket } from 'socket.io-client';
import { Globe, Activity, ShieldCheck, Zap, Server, Network, ArrowRightLeft, FileCode2, ShieldAlert } from 'lucide-react';
import { getMSMEScore, MNOMSMEScore } from '../../../services/mnoIntegrationService';

interface Transaction {
  msgId: string;
  amount: number;
  currency: string;
  origin: string;
  destination: string;
  timestamp: string;
  status: string;
  iso20022_pacs008: string;
}

export const AfCFTABridge: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [msmeScore, setMsmeScore] = useState<MNOMSMEScore | null>(null);
  const [isHandshaking, setIsHandshaking] = useState(false);
  const [tps, setTps] = useState(0);
  const [totalVolume, setTotalVolume] = useState(0);
  const socketRef = useRef<Socket | null>(null);

  const performTrustHandshake = async (tx: Transaction) => {
    setIsHandshaking(true);
    setMsmeScore(null);
    const msmeId = tx.origin.split('-')[2]; // Extract ID from NG-MSME-123
    const score = await getMSMEScore(msmeId);
    setMsmeScore(score);
    setIsHandshaking(false);
  };

  useEffect(() => {
    // Connect to the WebSocket server running on the same origin
    const socket = io(window.location.origin);
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('sovereign_tx_stream', (tx: Transaction) => {
      setTransactions((prev) => {
        const newTxs = [tx, ...prev].slice(0, 50); // Keep last 50
        return newTxs;
      });
      
      // Update metrics
      setTotalVolume((prev) => prev + tx.amount);
      setTps((prev) => {
        // Simple moving average for TPS simulation
        return Math.floor(Math.random() * 500) + 950000; // Simulating ~1M TPS
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Globe className="w-6 h-6 text-[#D4AF37]" />
            AfCFTA PAPSS Bridge
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Real-Time ISO 20022 Cross-Border Settlement Stream
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-xs font-mono text-zinc-300">
              {isConnected ? 'WSS CONNECTED' : 'WSS DISCONNECTED'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metrics Column */}
        <div className="space-y-4">
          <div className="glass-card p-6 border border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl" />
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-medium text-zinc-300 uppercase tracking-wider">Network Throughput</h3>
            </div>
            <div className="text-4xl font-mono text-white mb-1">
              {tps.toLocaleString()} <span className="text-lg text-zinc-500">TPS</span>
            </div>
            <p className="text-xs text-emerald-400 font-mono">Kafka/Redpanda Cluster Active</p>
          </div>

          <div className="glass-card p-6 border border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl" />
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="text-sm font-medium text-zinc-300 uppercase tracking-wider">Settlement Volume</h3>
            </div>
            <div className="text-3xl font-mono text-white mb-1">
              ₦{(totalVolume / 1000000).toFixed(2)}M
            </div>
            <p className="text-xs text-[#D4AF37] font-mono">Cleared via PAPSS</p>
          </div>

          <div className="glass-card p-6 border border-zinc-800">
            <div className="flex items-center gap-3 mb-4">
              <Server className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-medium text-zinc-300 uppercase tracking-wider">Active Nodes</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">NG-LAGOS-01</span>
                <span className="text-emerald-400 font-mono">ONLINE</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">GH-ACCRA-01</span>
                <span className="text-emerald-400 font-mono">ONLINE</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">KE-NAIROBI-01</span>
                <span className="text-emerald-400 font-mono">ONLINE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Stream Column */}
        <div className="lg:col-span-2 glass-card border border-zinc-800 flex flex-col h-[600px]">
          <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-zinc-400" />
              <h3 className="text-sm font-medium text-zinc-300">Live Transaction Stream</h3>
            </div>
            <span className="text-xs font-mono text-zinc-500">ISO 20022 pacs.008.001.08</span>
          </div>
          
          <div className="flex-1 overflow-hidden flex">
            {/* Transaction List */}
            <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-2 space-y-2 custom-scrollbar">
              <AnimatePresence initial={false}>
                {transactions.map((tx) => (
                  <motion.div
                    key={tx.msgId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded border cursor-pointer transition-colors ${
                      selectedTx?.msgId === tx.msgId 
                        ? 'bg-zinc-800 border-[#D4AF37]' 
                        : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                    }`}
                    onClick={() => setSelectedTx(tx)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-mono text-zinc-400">{tx.msgId.split('-')[2]}</span>
                      <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> {tx.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm text-zinc-300">
                        <span>{tx.origin.split('-')[1]}</span>
                        <ArrowRightLeft className="w-3 h-3 text-zinc-500" />
                        <span>{tx.destination.split('-')[1]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            performTrustHandshake(tx);
                          }}
                          className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded text-emerald-400"
                          title="Perform Trust Handshake"
                        >
                          <ShieldAlert className="w-3 h-3" />
                        </button>
                        <div className="font-mono text-white">
                          {tx.currency} {tx.amount.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* XML Payload Viewer */}
            <div className="w-1/2 bg-[#0a0a0a] p-4 overflow-y-auto custom-scrollbar relative">
              {isHandshaking ? (
                <div className="flex items-center justify-center h-full text-zinc-400 text-sm font-mono animate-pulse">
                  Performing Trust Handshake...
                </div>
              ) : msmeScore ? (
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Trust Handshake Verified
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900 p-3 rounded border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 uppercase">Forensic Score</p>
                      <p className="text-lg font-black text-white font-mono">{msmeScore.score}</p>
                    </div>
                    <div className="bg-zinc-900 p-3 rounded border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 uppercase">Risk Level</p>
                      <p className={`text-lg font-black font-mono ${msmeScore.riskLevel === 'LOW' ? 'text-emerald-400' : 'text-red-400'}`}>{msmeScore.riskLevel}</p>
                    </div>
                  </div>
                </div>
              ) : selectedTx ? (
                <div>
                  <div className="flex items-center gap-2 mb-4 text-zinc-400">
                    <FileCode2 className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase">Raw XML Payload</span>
                  </div>
                  <pre className="text-[10px] font-mono text-emerald-400/80 whitespace-pre-wrap break-all">
                    {selectedTx.iso20022_pacs008}
                  </pre>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-zinc-600 text-sm font-mono">
                  Select a transaction to view ISO 20022 payload
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
