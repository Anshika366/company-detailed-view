"use client";

import React from "react";
import { CompanyData } from "@/types/company";
import { TrendingUp, TrendingDown, Building2, Tag } from "lucide-react";

interface CompanyHeaderProps {
  company: CompanyData;
}

export const CompanyHeader: React.FC<CompanyHeaderProps> = ({ company }) => {
  const isPositive = company.change >= 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-3 flex-wrap gap-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {company.name}
            </h1>
            <div className="flex items-center space-x-2">
              <span className="bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold px-2.5 py-0.5 rounded-md font-mono">
                BSE: {company.bseCode}
              </span>
              <span className="bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-semibold px-2.5 py-0.5 rounded-md font-mono">
                NSE: {company.nseCode}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs sm:text-sm text-slate-600 flex-wrap gap-y-1 font-medium">
            <span className="flex items-center space-x-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>{company.industry}</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              <span>{company.sector}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end justify-center bg-slate-50/80 md:bg-transparent p-4 md:p-0 rounded-lg border border-slate-100 md:border-none">
          <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight table-tabular-nums">
            ₹{company.currentPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </div>
          <div
            className={`inline-flex items-center text-xs sm:text-sm font-bold mt-1.5 px-3 py-1 rounded-full border ${
              isPositive
                ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                : "bg-rose-50 text-rose-700 border-rose-200/80"
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-4 h-4 mr-1 text-emerald-600" />
            ) : (
              <TrendingDown className="w-4 h-4 mr-1 text-rose-600" />
            )}
            <span>
              {isPositive ? "+" : ""}{company.change.toFixed(2)} ({isPositive ? "+" : ""}{company.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
