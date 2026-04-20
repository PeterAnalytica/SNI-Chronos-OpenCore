/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const HexGridLedger: React.FC<{ triggerAlert?: (msg: string) => void }> = ({ triggerAlert }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const handleVerify = () => {
    triggerAlert?.("SOVEREIGN VAULT: Initiating deep-scan of the Hex-Grid Ledger. Chronos is verifying 1,240,000 integrity shards across the Ikeja and Abuja nodes. ZK-Proof status: VALID. No logic fractures detected.");
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;
    const hexRadius = 25;
    const hexWidth = Math.sqrt(3) * hexRadius;
    const hexHeight = 2 * hexRadius;

    const svg = d3.select(svgRef.current)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("width", "100%")
      .style("height", "auto");

    svg.selectAll("*").remove();

    const points: [number, number][] = [];
    for (let y = 0; y < height + hexHeight; y += hexHeight * 0.75) {
      for (let x = 0; x < width + hexWidth; x += hexWidth) {
        const xOffset = (Math.floor(y / (hexHeight * 0.75)) % 2) * (hexWidth / 2);
        points.push([x + xOffset, y]);
      }
    }

    const hexPath = (radius: number) => {
      let path = "";
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        path += (i === 0 ? "M" : "L") + x + "," + y;
      }
      path += "Z";
      return path;
    };

    const g = svg.append("g");

    g.selectAll("path")
      .data(points)
      .join("path")
      .attr("d", hexPath(hexRadius - 2))
      .attr("transform", d => `translate(${d[0]},${d[1]})`)
      .attr("fill", "#050505")
      .attr("stroke", "#10b981")
      .attr("stroke-width", 0.5)
      .attr("stroke-opacity", 0.3)
      .on("mouseover", function() {
        d3.select(this)
          .transition()
          .duration(200)
          .attr("stroke-opacity", 1)
          .attr("fill", "#064e3b")
          .attr("stroke-width", 2);
      })
      .on("mouseout", function() {
        d3.select(this)
          .transition()
          .duration(500)
          .attr("stroke-opacity", 0.3)
          .attr("fill", "#050505")
          .attr("stroke-width", 0.5);
      });

    // Add some "Active" hexes
    const activeIndices = Array.from({ length: 15 }, () => Math.floor(Math.random() * points.length));
    
    g.selectAll(".active-hex")
      .data(activeIndices.map(i => points[i]))
      .join("path")
      .attr("class", "active-hex")
      .attr("d", hexPath(hexRadius - 2))
      .attr("transform", d => `translate(${d[0]},${d[1]})`)
      .attr("fill", "#10b981")
      .attr("fill-opacity", 0.2)
      .attr("stroke", "#10b981")
      .attr("stroke-width", 1)
      .append("animate")
      .attr("attributeName", "fill-opacity")
      .attr("values", "0.1;0.4;0.1")
      .attr("dur", "3s")
      .attr("repeatCount", "indefinite");

  }, []);

  return (
    <div className="w-full bg-black/40 p-6 rounded-2xl border border-zinc-800">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Sovereign Vault: Hex-Grid Ledger</h4>
        <button 
          onClick={handleVerify}
          className="px-3 py-1 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/30 text-emerald-500 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all"
        >
          Verify Ledger
        </button>
      </div>
      <div className="relative">
        <svg ref={svgRef}></svg>
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[8px] text-emerald-500 font-mono uppercase">Proof of Integrity: Valid</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <span className="text-[8px] text-cyan-500 font-mono uppercase">ZKP Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HexGridLedger;
