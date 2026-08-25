"use client";

import React, { useState } from "react";
import { ChartDataPoint } from "@/types/company";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

interface PriceChartProps {
  chartData: {
    "1M": ChartDataPoint[];
    "6M": ChartDataPoint[];
    "1Y": ChartDataPoint[];
    "3Y": ChartDataPoint[];
    "5Y": ChartDataPoint[];
    "MAX": ChartDataPoint[];
  };
}

type TimeframeKey = "1M" | "6M" | "1Y" | "3Y" | "5Y" | "MAX";

export const PriceChart: React.FC<PriceChartProps> = ({ chartData }) => {
  const [timeframe, setTimeframe] = useState<TimeframeKey>("1Y");

  const currentData = chartData[timeframe] || chartData["1Y"];
  const minPrice = Math.min(...currentData.map((d) => d.price));
  const maxPrice = Math.max(...currentData.map((d) => d.price));
  const yDomain = [Math.floor(minPrice * 0.95), Math.ceil(maxPrice * 1.05)];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Historical Price & Volume Chart
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Interactive price trend with volume overlays
          </p>
        </div>

        <div className="flex items-center space-x-1 bg-slate-100/80 p-1 rounded-lg border border-slate-200/60 self-start sm:self-auto">
          {(["1M", "6M", "1Y", "3Y", "5Y", "MAX"] as TimeframeKey[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all duration-200 ${
                timeframe === tf
                  ? "bg-white text-blue-700 shadow-xs ring-1 ring-slate-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 sm:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={currentData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="price" domain={yDomain} tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="volume" orientation="right" hide domain={[0, "dataMax * 4"]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                borderRadius: "8px",
                border: "none",
                color: "#fff",
                fontSize: "12px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)"
              }}
              formatter={(value: unknown, name: unknown) => {
                if (String(name) === "Price") return [`₹${Number(value ?? 0).toFixed(2)}`, "Price"];
                if (String(name) === "Volume") return [Number(value ?? 0).toLocaleString("en-IN"), "Volume"];
                return [String(value ?? ""), String(name ?? "")];
              }}
            />
            <Bar yAxisId="volume" dataKey="volume" name="Volume" fill="#94a3b8" radius={[3, 3, 0, 0]} opacity={0.4} />
            <Area yAxisId="price" type="monotone" dataKey="price" name="Price" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#priceGradient)" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
