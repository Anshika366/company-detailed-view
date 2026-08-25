"use client";

import React from "react";
import { KeyRatio } from "@/types/company";

interface KeyRatiosProps {
  ratios: KeyRatio[];
}

export const KeyRatios: React.FC<KeyRatiosProps> = ({ ratios }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3 flex items-center justify-between">
        <span>Key Ratios</span>
        <span className="text-xs text-slate-400 font-normal">Screener Metrics</span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
        {ratios.map((ratio, index) => (
          <div
            key={index}
            className="bg-slate-50/70 border border-slate-200/80 rounded-lg p-3.5 hover:bg-white hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider truncate group-hover:text-blue-600 transition-colors">
              {ratio.label}
            </div>
            <div className="text-base font-extrabold text-slate-900 mt-1 table-tabular-nums">
              {ratio.unit === "₹" ? `₹${ratio.value}` : ratio.value}
              {ratio.unit && ratio.unit !== "₹" ? <span className="text-xs font-semibold text-slate-500 ml-1">{ratio.unit}</span> : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
