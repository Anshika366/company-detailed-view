"use client";

import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

interface CompanyOverviewProps {
  overview: string;
  pros: string[];
  cons: string[];
}

export const CompanyOverview: React.FC<CompanyOverviewProps> = ({ overview, pros, cons }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-3 border-b border-slate-100 pb-3">
        About Company
      </h2>

      <p className="text-sm text-slate-700 leading-relaxed mb-6 bg-slate-50/50 p-4 rounded-lg border border-slate-100">
        {overview}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-emerald-50/40 border border-emerald-200/80 rounded-xl p-4 shadow-xs">
          <h3 className="text-sm font-bold text-emerald-900 flex items-center mb-3">
            <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600 shrink-0" />
            Pros
          </h3>
          <ul className="space-y-2.5">
            {pros.map((pro, idx) => (
              <li key={idx} className="text-xs text-slate-700 flex items-start leading-normal">
                <span className="text-emerald-500 font-bold mr-2 text-sm leading-none">•</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-rose-50/40 border border-rose-200/80 rounded-xl p-4 shadow-xs">
          <h3 className="text-sm font-bold text-rose-900 flex items-center mb-3">
            <XCircle className="w-4 h-4 mr-2 text-rose-600 shrink-0" />
            Cons
          </h3>
          <ul className="space-y-2.5">
            {cons.map((con, idx) => (
              <li key={idx} className="text-xs text-slate-700 flex items-start leading-normal">
                <span className="text-rose-500 font-bold mr-2 text-sm leading-none">•</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
