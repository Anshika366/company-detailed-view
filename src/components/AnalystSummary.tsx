"use client";

import React from "react";
import { CompanyData } from "@/types/company";
import { Award, Target } from "lucide-react";

interface AnalystSummaryProps {
  analystSummary: CompanyData["analystSummary"];
}

export const AnalystSummary: React.FC<AnalystSummaryProps> = ({ analystSummary }) => {
  const buyPercent = Math.round((analystSummary.buy / analystSummary.totalAnalysts) * 100);
  const holdPercent = Math.round((analystSummary.hold / analystSummary.totalAnalysts) * 100);
  const sellPercent = Math.round((analystSummary.sell / analystSummary.totalAnalysts) * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">
        Analyst Consensus & Target Price
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center">
              <Award className="w-4 h-4 mr-1.5 text-blue-600" />
              Consensus Rating
            </span>
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {analystSummary.consensus}
            </span>
          </div>

          <div className="text-xs font-semibold text-slate-600 mb-2.5">
            Coverage by {analystSummary.totalAnalysts} Institutional Analysts
          </div>

          <div className="w-full bg-slate-200 h-3.5 rounded-full overflow-hidden flex mb-3.5 shadow-inner">
            <div style={{ width: `${buyPercent}%` }} className="bg-emerald-500 h-full transition-all duration-300"></div>
            <div style={{ width: `${holdPercent}%` }} className="bg-amber-500 h-full transition-all duration-300"></div>
            <div style={{ width: `${sellPercent}%` }} className="bg-rose-500 h-full transition-all duration-300"></div>
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5 shadow-xs"></span>
              Buy: {analystSummary.buy} ({buyPercent}%)
            </span>
            <span className="flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-1.5 shadow-xs"></span>
              Hold: {analystSummary.hold} ({holdPercent}%)
            </span>
            <span className="flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mr-1.5 shadow-xs"></span>
              Sell: {analystSummary.sell} ({sellPercent}%)
            </span>
          </div>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-5">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3.5 flex items-center">
            <Target className="w-4 h-4 mr-1.5 text-blue-600" />
            Price Target Range (12 Months)
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-xs">
              <div className="text-[11px] font-semibold text-slate-500 uppercase">Low</div>
              <div className="text-sm font-extrabold text-rose-600 mt-1 table-tabular-nums">
                ₹{analystSummary.targetLow.toLocaleString("en-IN")}
              </div>
            </div>

            <div className="bg-blue-50/80 border border-blue-200 rounded-lg p-3 shadow-xs">
              <div className="text-[11px] font-bold text-blue-800 uppercase">Median</div>
              <div className="text-base font-black text-blue-900 mt-0.5 table-tabular-nums">
                ₹{analystSummary.targetMedian.toLocaleString("en-IN")}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-xs">
              <div className="text-[11px] font-semibold text-slate-500 uppercase">High</div>
              <div className="text-sm font-extrabold text-emerald-600 mt-1 table-tabular-nums">
                ₹{analystSummary.targetHigh.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
