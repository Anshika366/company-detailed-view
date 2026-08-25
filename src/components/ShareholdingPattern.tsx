"use client";

import React from "react";
import { ShareholdingQuarter } from "@/types/company";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

interface ShareholdingPatternProps {
  shareholding: ShareholdingQuarter[];
}

export const ShareholdingPattern: React.FC<ShareholdingPatternProps> = ({ shareholding }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">
        Shareholding Pattern
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100/70 text-slate-600 border-b border-slate-200 uppercase text-[11px] tracking-wider">
                <th className="py-2.5 px-3.5 font-bold">Category</th>
                {shareholding.map((q) => (
                  <th key={q.quarter} className="py-2.5 px-3.5 font-bold text-right">
                    {q.quarter}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-3.5 font-semibold text-slate-900 flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 mr-2.5 shadow-xs"></span>
                  Promoters
                </td>
                {shareholding.map((q) => (
                  <td key={q.quarter} className="py-3 px-3.5 text-right text-slate-800 table-tabular-nums font-medium">
                    {q.promoters.toFixed(2)}%
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-3.5 font-semibold text-slate-900 flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2.5 shadow-xs"></span>
                  FIIs
                </td>
                {shareholding.map((q) => (
                  <td key={q.quarter} className="py-3 px-3.5 text-right text-slate-800 table-tabular-nums font-medium">
                    {q.fiis.toFixed(2)}%
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-3.5 font-semibold text-slate-900 flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-2.5 shadow-xs"></span>
                  DIIs
                </td>
                {shareholding.map((q) => (
                  <td key={q.quarter} className="py-3 px-3.5 text-right text-slate-800 table-tabular-nums font-medium">
                    {q.diis.toFixed(2)}%
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-3.5 font-semibold text-slate-900 flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 mr-2.5 shadow-xs"></span>
                  Public
                </td>
                {shareholding.map((q) => (
                  <td key={q.quarter} className="py-3 px-3.5 text-right text-slate-800 table-tabular-nums font-medium">
                    {q.public.toFixed(2)}%
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="h-64 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={shareholding} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: "#64748b" }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderRadius: "8px",
                  border: "none",
                  color: "#fff",
                  fontSize: "12px",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)"
                }}
                formatter={(value: unknown) => [`${Number(value ?? 0).toFixed(2)}%`]}
              />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
              <Bar dataKey="promoters" name="Promoters" stackId="a" fill="#2563eb" />
              <Bar dataKey="fiis" name="FIIs" stackId="a" fill="#10b981" />
              <Bar dataKey="diis" name="DIIs" stackId="a" fill="#f59e0b" />
              <Bar dataKey="public" name="Public" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
