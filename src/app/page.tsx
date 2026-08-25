"use client";

import React, { useState, useEffect } from "react";
import { CompanyData } from "@/types/company";
import { Header } from "@/components/Header";
import { CompanyHeader } from "@/components/CompanyHeader";
import { KeyRatios } from "@/components/KeyRatios";
import { CompanyOverview } from "@/components/CompanyOverview";
import { PriceChart } from "@/components/PriceChart";
import { PeerComparison } from "@/components/PeerComparison";
import { FinancialStatements } from "@/components/FinancialStatements";
import { ShareholdingPattern } from "@/components/ShareholdingPattern";
import { AnalystSummary } from "@/components/AnalystSummary";
import { ResearchAndEstimates } from "@/components/ResearchAndEstimates";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { ErrorView } from "@/components/ErrorView";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

export default function Home() {
  const [company, setCompany] = useState<CompanyData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("RELIANCE");
  const [activeSymbol, setActiveSymbol] = useState<string>("RELIANCE");

  useEffect(() => {
    let isMounted = true;

    const fetchCompanyData = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/company?q=${encodeURIComponent(activeSymbol)}`);
        if (!response.ok) {
          const errorBody = await response.json().catch(() => ({}));
          throw new Error(errorBody.error || "Failed to fetch company data from API server.");
        }
        const data: CompanyData = await response.json();
        if (isMounted) {
          setCompany(data);
          setError(null);
          setLoading(false);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError((err as Error).message || "An unexpected error occurred while fetching company data.");
          setLoading(false);
        }
      }
    };

    fetchCompanyData();

    return () => {
      isMounted = false;
    };
  }, [activeSymbol]);

  const handleSearch = (query: string) => {
    setLoading(true);
    setActiveSymbol(query);
  };

  const handleRetry = () => {
    setLoading(true);
    setActiveSymbol(searchTerm || "RELIANCE");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header
        onSearch={handleSearch}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading && <LoadingSkeleton />}

        {error && !loading && (
          <ErrorView
            message={error}
            onRetry={handleRetry}
          />
        )}

        {!loading && !error && company && (
          <div>
            <CompanyHeader company={company} />
            <KeyRatios ratios={company.ratios} />
            <CompanyOverview
              overview={company.overview}
              pros={company.pros}
              cons={company.cons}
            />
            <PriceChart chartData={company.chartData} />
            <PeerComparison peers={company.peers} />
            <FinancialStatements
              quarterlyPeriods={company.financials.quarterlyPeriods}
              annualPeriods={company.financials.annualPeriods}
              profitAndLossQuarterly={company.financials.profitAndLossQuarterly}
              profitAndLossAnnual={company.financials.profitAndLossAnnual}
              balanceSheet={company.financials.balanceSheet}
              cashFlow={company.financials.cashFlow}
            />
            <ShareholdingPattern shareholding={company.shareholding} />
            <AnalystSummary analystSummary={company.analystSummary} />
            <ResearchAndEstimates data={company.researchAndEstimates} />
            <CompanyDocuments documents={company.documents} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          Company Detailed View • Reliance Industries Limited
        </div>
      </footer>
    </div>
  );
}
