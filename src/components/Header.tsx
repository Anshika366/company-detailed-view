"use client";

import React, { useState, useEffect } from "react";
import { Search, Building } from "lucide-react";

interface HeaderProps {
  onSearch: (query: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

interface SearchItem {
  symbol: string;
  name: string;
  bseCode: string;
  nseCode: string;
}

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

export const Header: React.FC<HeaderProps> = ({ onSearch, searchTerm, setSearchTerm }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchItem[]>([]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      fetch(`${API_BASE}/api/search`)
        .then((res) => res.json())
        .then((data) => setSuggestions(data))
        .catch(() => {});
      return;
    }

    const timer = setTimeout(() => {
      fetch(`${API_BASE}/api/search?q=${encodeURIComponent(searchTerm)}`)
        .then((res) => res.json())
        .then((data) => setSuggestions(data))
        .catch(() => {});
    }, 150);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setIsOpen(false);
    }
  };

  const handleSelect = (symbol: string, name: string) => {
    setSearchTerm(name);
    onSearch(symbol);
    setIsOpen(false);
  };

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
            <Building className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold text-slate-900 tracking-tight">
            Company Detailed View
          </span>
        </div>

        <div className="relative w-full max-w-md">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              placeholder="Search company or ticker (e.g. Reliance, TCS, INFY)..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 transition-all duration-200"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          {isOpen && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-xl z-50 max-h-64 overflow-y-auto py-1.5 divide-y divide-slate-100">
              {suggestions.map((item) => (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => handleSelect(item.symbol, item.name)}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50/70 hover:text-blue-700 flex justify-between items-center transition-colors"
                >
                  <span className="font-medium text-slate-900 truncate">{item.name}</span>
                  <span className="text-xs font-mono font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded ml-2">
                    {item.symbol}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
