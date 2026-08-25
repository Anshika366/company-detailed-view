"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({ message, onRetry }) => {
  return (
    <div className="max-w-2xl mx-auto my-12 p-8 bg-white border border-rose-200 rounded-lg shadow-sm text-center">
      <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2">
        Failed to Load Company Data
      </h2>
      <p className="text-sm text-slate-600 mb-6">
        {message}
      </p>
      <button
        onClick={onRetry}
        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-md hover:bg-blue-700 transition-colors shadow-sm"
      >
        <RefreshCw className="w-4 h-4 mr-2" />
        Retry Loading
      </button>
    </div>
  );
};
