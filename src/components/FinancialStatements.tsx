"use client";

import React, { useState } from "react";
import { FinancialMetricRow } from "@/types/company";

interface FinancialStatementsProps {
  quarterlyPeriods: string[];
  annualPeriods: string[];
  profitAndLossQuarterly: FinancialMetricRow[];
  profitAndLossAnnual: FinancialMetricRow[];
  balanceSheet: FinancialMetricRow[];
  cashFlow: FinancialMetricRow[];
}

type TabType = "pnl" | "bs" | "cf";
type FrequencyType = "quarterly" | "annual";

export const FinancialStatements: React.FC<FinancialStatementsProps> = ({
  quarterlyPeriods,
  annualPeriods,
  profitAndLossQuarterly,
  profitAndLossAnnual,
  balanceSheet,
  cashFlow
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("pnl");
  const [frequency, setFrequency] = useState<FrequencyType>("annual");

  const periods = activeTab === "pnl"
    ? (frequency === "quarterly" ? quarterlyPeriods : annualPeriods)
    : annualPeriods;

  const currentRows = activeTab === "pnl"
    ? (frequency === "quarterly" ? profitAndLossQuarterly : profitAndLossAnnual)
    : activeTab === "bs"
    ? balanceSheet
    : cashFlow;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Financial Statements
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Consolidated Profit & Loss, Balance Sheet, and Cash Flows
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeTab === "pnl" && (
            <div className="flex items-center bg-slate-100/90 p-1 rounded-lg border border-slate-200/60 text-xs">
              <button
                onClick={() => setFrequency("quarterly")}
                className={`px-3 py-1 font-bold rounded-md transition-all duration-200 ${
                  frequency === "quarterly" ? "bg-white text-blue-700 shadow-xs ring-1 ring-slate-200" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Quarterly
              </button>
              <button
                onClick={() => setFrequency("annual")}
                className={`px-3 py-1 font-bold rounded-md transition-all duration-200 ${
                  frequency === "annual" ? "bg-white text-blue-700 shadow-xs ring-1 ring-slate-200" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Annual
              </button>
            </div>
          )}

          <div className="flex items-center space-x-1 border border-slate-200 rounded-lg p-1 bg-slate-50 text-xs">
            <button
              onClick={() => setActiveTab("pnl")}
              className={`px-3.5 py-1.5 font-bold rounded-md transition-all duration-200 ${
                activeTab === "pnl" ? "bg-blue-600 text-white shadow-xs" : "text-slate-700 hover:bg-slate-200/60"
              }`}
            >
              Profit & Loss
            </button>
            <button
              onClick={() => setActiveTab("bs")}
              className={`px-3.5 py-1.5 font-bold rounded-md transition-all duration-200 ${
                activeTab === "bs" ? "bg-blue-600 text-white shadow-xs" : "text-slate-700 hover:bg-slate-200/60"
              }`}
            >
              Balance Sheet
            </button>
            <button
              onClick={() => setActiveTab("cf")}
              className={`px-3.5 py-1.5 font-bold rounded-md transition-all duration-200 ${
                activeTab === "cf" ? "bg-blue-600 text-white shadow-xs" : "text-slate-700 hover:bg-slate-200/60"
              }`}
            >
              Cash Flow
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100/70 text-slate-700 border-b border-slate-200 uppercase text-[11px] tracking-wider">
              <th className="py-3 px-3.5 font-bold min-w-[180px]">Particulars</th>
              {periods.map((period) => (
                <th key={period} className="py-3 px-3.5 font-bold text-right min-w-[100px]">
                  {period}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {currentRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3.5 px-3.5 text-slate-900 font-medium">{row.metric}</td>
                {periods.map((period) => {
                  const rawVal = row.values[period];
                  const formattedVal = typeof rawVal === "number"
                    ? rawVal.toLocaleString("en-IN")
                    : rawVal || "-";
                  return (
                    <td key={period} className="py-3.5 px-3.5 text-right text-slate-800 table-tabular-nums">
                      {formattedVal}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
