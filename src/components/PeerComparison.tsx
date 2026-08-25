"use client";

import React from "react";
import { PeerCompany } from "@/types/company";

interface PeerComparisonProps {
  peers: PeerCompany[];
}

export const PeerComparison: React.FC<PeerComparisonProps> = ({ peers }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
        <h2 className="text-lg font-bold text-slate-900">
          Peer Comparison
        </h2>
        <span className="text-xs text-slate-400 font-medium">Sector Peers</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100/70 text-slate-600 border-b border-slate-200 uppercase text-[11px] tracking-wider">
              <th className="py-3 px-3.5 font-bold">Company</th>
              <th className="py-3 px-3.5 font-bold text-right">Price (₹)</th>
              <th className="py-3 px-3.5 font-bold text-right">Market Cap (Cr)</th>
              <th className="py-3 px-3.5 font-bold text-right">P/E</th>
              <th className="py-3 px-3.5 font-bold text-right">ROCE (%)</th>
              <th className="py-3 px-3.5 font-bold text-right">ROE (%)</th>
              <th className="py-3 px-3.5 font-bold text-right">Qtr Sales (Cr)</th>
              <th className="py-3 px-3.5 font-bold text-right">Qtr Profit (Cr)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {peers.map((peer) => {
              return (
                <tr
                  key={peer.ticker}
                  className={`hover:bg-blue-50/40 transition-colors ${
                    peer.ticker === "RELIANCE" ? "bg-blue-50/60 font-semibold border-l-4 border-l-blue-600" : ""
                  }`}
                >
                  <td className="py-3.5 px-3.5 text-slate-900 font-medium">
                    {peer.name}
                    {peer.ticker === "RELIANCE" && (
                      <span className="ml-2 text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        Current
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                    ₹{peer.price.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                    ₹{peer.marketCap.toLocaleString("en-IN")}
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums font-semibold">
                    {peer.pe.toFixed(1)}
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                    {peer.roce.toFixed(2)}%
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                    {peer.roe.toFixed(2)}%
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                    ₹{peer.qtrSales.toLocaleString("en-IN")}
                  </td>
                  <td className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                    ₹{peer.qtrProfit.toLocaleString("en-IN")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
