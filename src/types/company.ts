export interface KeyRatio {
  label: string;
  value: string;
  unit?: string;
}

export interface ChartDataPoint {
  date: string;
  price: number;
  volume: number;
}

export interface PeerCompany {
  name: string;
  ticker: string;
  price: number;
  marketCap: number;
  pe: number;
  roce: number;
  roe: number;
  qtrSales: number;
  qtrProfit: number;
}

export interface FinancialMetricRow {
  metric: string;
  values: { [period: string]: number | string };
}

export interface ShareholdingQuarter {
  quarter: string;
  promoters: number;
  fiis: number;
  diis: number;
  public: number;
}

export interface DocumentItem {
  title: string;
  category: string;
  date: string;
  fileSize: string;
  url: string;
}

export interface CompanyData {
  symbol: string;
  name: string;
  bseCode: string;
  nseCode: string;
  industry: string;
  sector: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  marketCap: number;
  high52: number;
  low52: number;
  stockPe: number;
  bookValue: number;
  dividendYield: number;
  roce: number;
  roe: number;
  faceValue: number;
  evEbitda: number;
  debtToEquity: number;
  overview: string;
  pros: string[];
  cons: string[];
  ratios: KeyRatio[];
  chartData: {
    "1M": ChartDataPoint[];
    "6M": ChartDataPoint[];
    "1Y": ChartDataPoint[];
    "3Y": ChartDataPoint[];
    "5Y": ChartDataPoint[];
    "MAX": ChartDataPoint[];
  };
  peers: PeerCompany[];
  financials: {
    quarterlyPeriods: string[];
    annualPeriods: string[];
    profitAndLossQuarterly: FinancialMetricRow[];
    profitAndLossAnnual: FinancialMetricRow[];
    balanceSheet: FinancialMetricRow[];
    cashFlow: FinancialMetricRow[];
  };
  shareholding: ShareholdingQuarter[];
  analystSummary: {
    buy: number;
    hold: number;
    sell: number;
    totalAnalysts: number;
    targetHigh: number;
    targetMedian: number;
    targetLow: number;
    consensus: string;
  };
  researchAndEstimates: {
    status: string;
    coverage: string;
    lastUpdated: string;
    estRevenueFY25: number;
    estRevenueFY26: number;
    estEpsFY25: number;
    estEpsFY26: number;
    cagrRevenue3Y: number;
    cagrProfit3Y: number;
    notes: string[];
  };
  documents: DocumentItem[];
}
