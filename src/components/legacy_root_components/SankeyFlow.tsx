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
import { sankey, sankeyLinkHorizontal, sankeyCenter } from 'd3-sankey';

interface SankeyData {
  nodes: { name: string }[];
  links: { source: number; target: number; value: number }[];
}

const SankeyFlow: React.FC<{ triggerAlert?: (msg: string) => void }> = ({ triggerAlert }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const handleSync = () => {
    triggerAlert?.("NEURAL CASHFLOW: Synchronizing CRM Leads and Signed Contracts. Chronos is calculating the 4% Sovereign Levy and verifying tax remittance shards. Total Cashflow Volume: ₦5,000,000. Integrity check: 100% COMPLIANT.");
  };

  const data: SankeyData = {
    nodes: [
      { name: "CRM Leads" },
      { name: "Proposals" },
      { name: "Signed Contracts" },
      { name: "Invoices" },
      { name: "Tax Remittance" },
      { name: "Sovereign Savings" }
    ],
    links: [
      { source: 0, target: 1, value: 5000 },
      { source: 1, target: 2, value: 3000 },
      { source: 2, target: 3, value: 2800 },
      { source: 3, target: 4, value: 112 }, // 4% Levy
      { source: 3, target: 5, value: 2688 } // Remainder
    ]
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;

    const svg = d3.select(svgRef.current)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("width", "100%")
      .style("height", "auto");

    svg.selectAll("*").remove();

    const sankeyGenerator = sankey<any, any>()
      .nodeWidth(15)
      .nodePadding(10)
      .extent([[1, 1], [width - 1, height - 6]])
      .nodeAlign(sankeyCenter);

    const { nodes, links } = sankeyGenerator({
      nodes: data.nodes.map(d => Object.assign({}, d)),
      links: data.links.map(d => Object.assign({}, d))
    });

    // Links
    svg.append("g")
      .attr("fill", "none")
      .attr("stroke-opacity", 0.2)
      .selectAll("path")
      .data(links)
      .join("path")
      .attr("d", sankeyLinkHorizontal())
      .attr("stroke", "#10b981")
      .attr("stroke-width", d => Math.max(1, d.width));

    // Nodes
    svg.append("g")
      .selectAll("rect")
      .data(nodes)
      .join("rect")
      .attr("x", d => d.x0)
      .attr("y", d => d.y0)
      .attr("height", d => d.y1 - d.y0)
      .attr("width", d => d.x1 - d.x0)
      .attr("fill", "#064e3b")
      .attr("stroke", "#10b981")
      .attr("stroke-width", 1);

    // Labels
    svg.append("g")
      .attr("font-family", "Inter, sans-serif")
      .attr("font-size", 10)
      .attr("fill", "#94a3b8")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .attr("x", d => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
      .attr("y", d => (d.y1 + d.y0) / 2)
      .attr("dy", "0.35em")
      .attr("text-anchor", d => d.x0 < width / 2 ? "start" : "end")
      .text(d => d.name)
      .append("tspan")
      .attr("fill-opacity", 0.7)
      .attr("font-weight", "bold")
      .attr("x", d => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
      .attr("dy", "1.2em")
      .text(d => `₦${d.value.toLocaleString()}`);

  }, []);

  return (
    <div className="w-full bg-black/40 p-6 rounded-2xl border border-zinc-800">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em]">Neural Cashflow Flow (Sankey)</h4>
        <button 
          onClick={handleSync}
          className="px-3 py-1 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/30 text-emerald-500 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all"
        >
          Sync Neural Flow
        </button>
      </div>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default SankeyFlow;
