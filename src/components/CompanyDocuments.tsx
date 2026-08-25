"use client";

import React from "react";
import { DocumentItem } from "@/types/company";
import { FileText, Download, Calendar } from "lucide-react";

interface CompanyDocumentsProps {
  documents: DocumentItem[];
}

export const CompanyDocuments: React.FC<CompanyDocumentsProps> = ({ documents }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
        <h2 className="text-lg font-bold text-slate-900">
          Company Documents & Filings
        </h2>
        <span className="text-xs text-slate-400 font-medium">Official Reports</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((doc, index) => (
          <div
            key={index}
            className="border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 bg-white group"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                  {doc.category}
                </span>
                <span className="text-xs text-slate-400 flex items-center font-medium">
                  <Calendar className="w-3 h-3 mr-1" />
                  {doc.date}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {doc.title}
              </h3>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium flex items-center">
                <FileText className="w-3.5 h-3.5 mr-1 text-slate-400" />
                {doc.fileSize}
              </span>
              <a
                href={doc.url}
                onClick={(e) => e.preventDefault()}
                className="text-blue-600 font-bold hover:text-blue-800 flex items-center space-x-1 bg-blue-50/60 hover:bg-blue-100/80 px-2.5 py-1 rounded-md transition-colors"
              >
                <span>Download</span>
                <Download className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
