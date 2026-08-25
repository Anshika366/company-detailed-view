"use client";

import React from "react";
import { CompanyData } from "@/types/company";
import { LineChart, FileText, TrendingUp, CheckCircle2 } from "lucide-react";

interface ResearchAndEstimatesProps {
  data: CompanyData["researchAndEstimates"];
}

export const ResearchAndEstimates: React.FC<ResearchAndEstimatesProps> = ({ data }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">
        Research Status & Financial Estimates
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex items-start space-x-3.5">
          <div className="w-9 h-9 rounded-lg bg-emerald-100/80 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Research Coverage</div>
            <div className="text-sm font-extrabold text-slate-900 mt-0.5">{data.status}</div>
            <div className="text-xs text-slate-600 mt-0.5 font-medium">{data.coverage}</div>
          </div>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex items-start space-x-3.5">
          <div className="w-9 h-9 rounded-lg bg-blue-100/80 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">3-Year Growth CAGR</div>
            <div className="text-sm font-extrabold text-slate-900 mt-0.5 table-tabular-nums">
              Sales: {data.cagrRevenue3Y}% | Profit: {data.cagrProfit3Y}%
            </div>
            <div className="text-xs text-slate-600 mt-0.5 font-medium">Historical Compound Growth</div>
          </div>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex items-start space-x-3.5">
          <div className="w-9 h-9 rounded-lg bg-purple-100/80 flex items-center justify-center text-purple-600 shrink-0 mt-0.5">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Last Updated</div>
            <div className="text-sm font-extrabold text-slate-900 mt-0.5">{data.lastUpdated}</div>
            <div className="text-xs text-slate-600 mt-0.5 font-medium">Institutional Consensus</div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center">
          <LineChart className="w-4 h-4 mr-2 text-blue-600" />
          Forward Guidance & Consensus Estimates
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="border border-slate-200/80 rounded-lg p-3.5 text-center bg-slate-50/50 hover:border-blue-300 transition-colors">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Est. Revenue FY25</div>
            <div className="text-sm font-black text-slate-900 mt-1 table-tabular-nums">
              ₹{data.estRevenueFY25.toLocaleString("en-IN")} Cr
            </div>
          </div>
          <div className="border border-slate-200/80 rounded-lg p-3.5 text-center bg-slate-50/50 hover:border-blue-300 transition-colors">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Est. Revenue FY26</div>
            <div className="text-sm font-black text-slate-900 mt-1 table-tabular-nums">
              ₹{data.estRevenueFY26.toLocaleString("en-IN")} Cr
            </div>
          </div>
          <div className="border border-slate-200/80 rounded-lg p-3.5 text-center bg-slate-50/50 hover:border-blue-300 transition-colors">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Est. EPS FY25</div>
            <div className="text-sm font-black text-slate-900 mt-1 table-tabular-nums">
              ₹{data.estEpsFY25.toFixed(2)}
            </div>
          </div>
          <div className="border border-slate-200/80 rounded-lg p-3.5 text-center bg-slate-50/50 hover:border-blue-300 transition-colors">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Est. EPS FY26</div>
            <div className="text-sm font-black text-slate-900 mt-1 table-tabular-nums">
              ₹{data.estEpsFY26.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50/50 border border-slate-200/60 rounded-lg p-4">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Key Research Thesis & Drivers</h3>
        <ul className="space-y-2">
          {data.notes.map((note, idx) => (
            <li key={idx} className="text-xs text-slate-700 flex items-start leading-normal">
              <span className="text-blue-600 font-bold mr-2 text-sm leading-none">•</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
