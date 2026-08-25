"use client";

import React from "react";

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6 h-36">
        <div className="h-8 bg-slate-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/4"></div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="h-6 bg-slate-200 rounded w-1/5 mb-4"></div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-100 rounded"></div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 h-80">
        <div className="h-6 bg-slate-200 rounded w-1/4 mb-4"></div>
        <div className="h-60 bg-slate-100 rounded"></div>
      </div>
    </div>
  );
};
