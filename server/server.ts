import express from "express";
import cors from "cors";
import { CompanyData } from "../src/types/company";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

const companiesData: Record<string, CompanyData> = {
  RELIANCE: {
    symbol: "RELIANCE",
    name: "Reliance Industries Limited",
    bseCode: "500325",
    nseCode: "RELIANCE",
    industry: "Oil & Gas - Refining & Marketing",
    sector: "Energy & Conglomerate",
    currentPrice: 2945.50,
    change: 28.40,
    changePercent: 0.97,
    marketCap: 1985420,
    high52: 3024.90,
    low52: 2220.30,
    stockPe: 28.4,
    bookValue: 1180.20,
    dividendYield: 0.35,
    roce: 9.85,
    roe: 9.12,
    faceValue: 10.00,
    evEbitda: 14.2,
    debtToEquity: 0.42,
    overview: "Reliance Industries Limited is a Fortune 500 company and the largest private sector enterprise in India. It operates a vertically integrated value chain across energy, petrochemicals, retail, digital services, and green initiatives. Its flagship digital platform Jio and Reliance Retail lead their respective Indian consumer markets.",
    pros: [
      "Company has maintained a consistent annual dividend payout ratio",
      "Market leader across Retail with 18,000+ stores and Jio with 470M+ subscribers",
      "Strong balance sheet with healthy operating cash flow of ₹1,42,000 Cr",
      "Massive ongoing strategic transition into New Energy & Solar PV manufacturing"
    ],
    cons: [
      "Stock is trading at 2.50x its book value",
      "Interest expenses have grown due to large-scale retail & 5G infrastructure capex",
      "Return on Equity (9.12%) has stayed below historic peak due to high capital base"
    ],
    ratios: [
      { label: "Market Cap", value: "19,85,420", unit: "Cr" },
      { label: "Current Price", value: "2,945.50", unit: "₹" },
      { label: "High / Low", value: "3,024.90 / 2,220.30", unit: "₹" },
      { label: "Stock P/E", value: "28.4", unit: "" },
      { label: "Book Value", value: "1,180.20", unit: "₹" },
      { label: "Dividend Yield", value: "0.35", unit: "%" },
      { label: "ROCE", value: "9.85", unit: "%" },
      { label: "ROE", value: "9.12", unit: "%" },
      { label: "Face Value", value: "10.00", unit: "₹" },
      { label: "EV / EBITDA", value: "14.2", unit: "" },
      { label: "Debt to Equity", value: "0.42", unit: "" }
    ],
    chartData: {
      "1M": [
        { date: "Jul 25", price: 2890, volume: 4200000 },
        { date: "Jul 29", price: 2910, volume: 5100000 },
        { date: "Aug 02", price: 2885, volume: 3800000 },
        { date: "Aug 06", price: 2925, volume: 4900000 },
        { date: "Aug 10", price: 2900, volume: 4100000 },
        { date: "Aug 14", price: 2935, volume: 5600000 },
        { date: "Aug 18", price: 2920, volume: 4500000 },
        { date: "Aug 22", price: 2950, volume: 6200000 },
        { date: "Aug 25", price: 2945.5, volume: 5800000 }
      ],
      "6M": [
        { date: "Mar 24", price: 2740, volume: 6800000 },
        { date: "Apr 24", price: 2820, volume: 7200000 },
        { date: "May 24", price: 2790, volume: 5900000 },
        { date: "Jun 24", price: 2910, volume: 8100000 },
        { date: "Jul 24", price: 3010, volume: 9400000 },
        { date: "Aug 24", price: 2945.5, volume: 5800000 }
      ],
      "1Y": [
        { date: "Sep 23", price: 2420, volume: 6100000 },
        { date: "Nov 23", price: 2380, volume: 5400000 },
        { date: "Jan 24", price: 2710, volume: 8300000 },
        { date: "Mar 24", price: 2740, volume: 6800000 },
        { date: "May 24", price: 2790, volume: 5900000 },
        { date: "Jul 24", price: 3010, volume: 9400000 },
        { date: "Aug 24", price: 2945.5, volume: 5800000 }
      ],
      "3Y": [
        { date: "Aug 21", price: 2150, volume: 7100000 },
        { date: "Feb 22", price: 2380, volume: 6500000 },
        { date: "Aug 22", price: 2560, volume: 7800000 },
        { date: "Feb 23", price: 2320, volume: 5900000 },
        { date: "Aug 23", price: 2480, volume: 6400000 },
        { date: "Feb 24", price: 2850, volume: 8900000 },
        { date: "Aug 24", price: 2945.5, volume: 5800000 }
      ],
      "5Y": [
        { date: "Aug 19", price: 1240, volume: 11200000 },
        { date: "Aug 20", price: 2110, volume: 14500000 },
        { date: "Aug 21", price: 2150, volume: 7100000 },
        { date: "Aug 22", price: 2560, volume: 7800000 },
        { date: "Aug 23", price: 2480, volume: 6400000 },
        { date: "Aug 24", price: 2945.5, volume: 5800000 }
      ],
      "MAX": [
        { date: "2010", price: 520, volume: 15000000 },
        { date: "2013", price: 440, volume: 12000000 },
        { date: "2016", price: 510, volume: 14000000 },
        { date: "2019", price: 1240, volume: 11200000 },
        { date: "2022", price: 2560, volume: 7800000 },
        { date: "2024", price: 2945.5, volume: 5800000 }
      ]
    },
    peers: [
      { name: "Reliance Industries", ticker: "RELIANCE", price: 2945.50, marketCap: 1985420, pe: 28.4, roce: 9.85, roe: 9.12, qtrSales: 225800, qtrProfit: 18950 },
      { name: "Oil & Natural Gas Corp", ticker: "ONGC", price: 312.40, marketCap: 393010, pe: 8.2, roce: 14.50, roe: 13.80, qtrSales: 166500, qtrProfit: 10250 },
      { name: "Indian Oil Corp", ticker: "IOCL", price: 174.15, marketCap: 245900, pe: 11.4, roce: 12.10, roe: 11.40, qtrSales: 198200, qtrProfit: 6200 },
      { name: "Bharat Petroleum", ticker: "BPCL", price: 348.60, marketCap: 151200, pe: 10.8, roce: 15.20, roe: 14.60, qtrSales: 128400, qtrProfit: 4850 },
      { name: "Hindustan Petroleum", ticker: "HPCL", price: 412.30, marketCap: 87800, pe: 9.6, roce: 11.80, roe: 10.90, qtrSales: 112300, qtrProfit: 3120 }
    ],
    financials: {
      quarterlyPeriods: ["Sep 2023", "Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024"],
      annualPeriods: ["Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024", "TTM"],
      profitAndLossQuarterly: [
        { metric: "Sales (₹ Cr)", values: { "Sep 2023": 231886, "Dec 2023": 225086, "Mar 2024": 236533, "Jun 2024": 231784, "Sep 2024": 235481 } },
        { metric: "Expenses (₹ Cr)", values: { "Sep 2023": 196030, "Dec 2023": 184420, "Mar 2024": 193980, "Jun 2024": 192820, "Sep 2024": 196430 } },
        { metric: "Operating Profit (₹ Cr)", values: { "Sep 2023": 35856, "Dec 2023": 40666, "Mar 2024": 42553, "Jun 2024": 38964, "Sep 2024": 39051 } },
        { metric: "OPM %", values: { "Sep 2023": "15.46%", "Dec 2023": "18.07%", "Mar 2024": "17.99%", "Jun 2024": "16.81%", "Sep 2024": "16.58%" } },
        { metric: "Other Income (₹ Cr)", values: { "Sep 2023": 3840, "Dec 2023": 3920, "Mar 2024": 4150, "Jun 2024": 4320, "Sep 2024": 4410 } },
        { metric: "Interest (₹ Cr)", values: { "Sep 2023": 5730, "Dec 2023": 5790, "Mar 2024": 5760, "Jun 2024": 5840, "Sep 2024": 5910 } },
        { metric: "Depreciation (₹ Cr)", values: { "Sep 2023": 12580, "Dec 2023": 12940, "Mar 2024": 13560, "Jun 2024": 13780, "Sep 2024": 14120 } },
        { metric: "Profit Before Tax (₹ Cr)", values: { "Sep 2023": 21386, "Dec 2023": 25856, "Mar 2024": 27383, "Jun 2024": 23664, "Sep 2024": 23431 } },
        { metric: "Net Profit (₹ Cr)", values: { "Sep 2023": 17394, "Dec 2023": 19641, "Mar 2024": 21243, "Jun 2024": 17448, "Sep 2024": 16563 } },
        { metric: "EPS (₹)", values: { "Sep 2023": 25.70, "Dec 2023": 29.02, "Mar 2024": 31.39, "Jun 2024": 25.78, "Sep 2024": 24.47 } }
      ],
      profitAndLossAnnual: [
        { metric: "Sales (₹ Cr)", values: { "Mar 2021": 466924, "Mar 2022": 699962, "Mar 2023": 877835, "Mar 2024": 900578, "TTM": 935580 } },
        { metric: "Operating Profit (₹ Cr)", values: { "Mar 2021": 80749, "Mar 2022": 110460, "Mar 2023": 142135, "Mar 2024": 158036, "TTM": 159582 } },
        { metric: "OPM %", values: { "Mar 2021": "17.29%", "Mar 2022": "15.78%", "Mar 2023": "16.19%", "Mar 2024": "17.55%", "TTM": "17.05%" } },
        { metric: "Other Income (₹ Cr)", values: { "Mar 2021": 16327, "Mar 2022": 14947, "Mar 2023": 11793, "Mar 2024": 15860, "TTM": 16800 } },
        { metric: "Interest (₹ Cr)", values: { "Mar 2021": 21189, "Mar 2022": 14584, "Mar 2023": 19571, "Mar 2024": 23079, "TTM": 23300 } },
        { metric: "Net Profit (₹ Cr)", values: { "Mar 2021": 53739, "Mar 2022": 67845, "Mar 2023": 73670, "Mar 2024": 79020, "TTM": 74919 } },
        { metric: "EPS (₹)", values: { "Mar 2021": 79.41, "Mar 2022": 100.26, "Mar 2023": 108.87, "Mar 2024": 116.78, "TTM": 110.72 } }
      ],
      balanceSheet: [
        { metric: "Share Capital (₹ Cr)", values: { "Mar 2021": 6445, "Mar 2022": 6765, "Mar 2023": 6766, "Mar 2024": 6766, "TTM": 6766 } },
        { metric: "Reserves (₹ Cr)", values: { "Mar 2021": 693727, "Mar 2022": 772720, "Mar 2023": 798442, "Mar 2024": 870535, "TTM": 912400 } },
        { metric: "Borrowings (₹ Cr)", values: { "Mar 2021": 257413, "Mar 2022": 266305, "Mar 2023": 314019, "Mar 2024": 324622, "TTM": 331500 } },
        { metric: "Other Liabilities (₹ Cr)", values: { "Mar 2021": 362489, "Mar 2022": 444318, "Mar 2023": 479901, "Mar 2024": 497840, "TTM": 512000 } },
        { metric: "Total Liabilities (₹ Cr)", values: { "Mar 2021": 1320074, "Mar 2022": 1490108, "Mar 2023": 1599128, "Mar 2024": 1699763, "TTM": 1762666 } },
        { metric: "Fixed Assets (₹ Cr)", values: { "Mar 2021": 541258, "Mar 2022": 627798, "Mar 2023": 724584, "Mar 2024": 812450, "TTM": 854000 } },
        { metric: "CWIP (₹ Cr)", values: { "Mar 2021": 125953, "Mar 2022": 170987, "Mar 2023": 174092, "Mar 2024": 152340, "TTM": 142000 } },
        { metric: "Investments (₹ Cr)", values: { "Mar 2021": 364828, "Mar 2022": 394825, "Mar 2023": 392500, "Mar 2024": 412300, "TTM": 428000 } },
        { metric: "Total Assets (₹ Cr)", values: { "Mar 2021": 1320074, "Mar 2022": 1490108, "Mar 2023": 1599128, "Mar 2024": 1699763, "TTM": 1762666 } }
      ],
      cashFlow: [
        { metric: "Cash from Operating Activity (₹ Cr)", values: { "Mar 2021": 26185, "Mar 2022": 110654, "Mar 2023": 142820, "Mar 2024": 152430, "TTM": 156000 } },
        { metric: "Cash from Investing Activity (₹ Cr)", values: { "Mar 2021": -141629, "Mar 2022": -101650, "Mar 2023": -118450, "Mar 2024": -124500, "TTM": -128000 } },
        { metric: "Cash from Financing Activity (₹ Cr)", values: { "Mar 2021": 103755, "Mar 2022": -8954, "Mar 2023": -21840, "Mar 2024": -26400, "TTM": -25100 } },
        { metric: "Net Cash Flow (₹ Cr)", values: { "Mar 2021": -11689, "Mar 2022": 50, "Mar 2023": 2530, "Mar 2024": 1530, "TTM": 2900 } }
      ]
    },
    shareholding: [
      { quarter: "Sep 2023", promoters: 50.39, fiis: 22.54, diis: 15.82, public: 11.25 },
      { quarter: "Dec 2023", promoters: 50.37, fiis: 22.48, diis: 16.01, public: 11.14 },
      { quarter: "Mar 2024", promoters: 50.31, fiis: 22.45, diis: 16.12, public: 11.12 },
      { quarter: "Jun 2024", promoters: 50.31, fiis: 22.38, diis: 16.25, public: 11.06 },
      { quarter: "Sep 2024", promoters: 50.31, fiis: 22.40, diis: 16.30, public: 10.99 }
    ],
    analystSummary: {
      buy: 28,
      hold: 5,
      sell: 2,
      totalAnalysts: 35,
      targetHigh: 3400,
      targetMedian: 3150,
      targetLow: 2600,
      consensus: "Strong Buy"
    },
    researchAndEstimates: {
      status: "Active Coverage",
      coverage: "Overweight / Outperform",
      lastUpdated: "August 2026",
      estRevenueFY25: 1045000,
      estRevenueFY26: 1180000,
      estEpsFY25: 108.50,
      estEpsFY26: 125.00,
      cagrRevenue3Y: 14.5,
      cagrProfit3Y: 12.8,
      notes: [
        "Retail segment expanding pan-India presence with focus on fashion & quick commerce integration",
        "Jio ARPU estimated to rise to ₹210 by Q4 FY25 driven by tariff adjustments & 5G monetization",
        "Oil-to-Chemicals (O2C) margin stabilizing with expected recovery in global refining spreads",
        "Solar giga-factory in Jamnagar scheduled for commercial phase 1 rollout in FY25"
      ]
    },
    documents: [
      { title: "Annual Report FY 2023-24", category: "Annual Reports", date: "Jul 2024", fileSize: "18.4 MB", url: "#" },
      { title: "Investor Presentation Q1 FY25", category: "Investor Presentations", date: "Jul 2024", fileSize: "6.2 MB", url: "#" },
      { title: "Earnings Concall Transcript Q1 FY25", category: "Transcripts", date: "Jul 2024", fileSize: "1.1 MB", url: "#" },
      { title: "Credit Rating Report (CRISIL AAA / Stable)", category: "Credit Ratings", date: "May 2024", fileSize: "450 KB", url: "#" },
      { title: "Postal Ballot Outcome & Scrutinizer Report", category: "Disclosures", date: "Mar 2024", fileSize: "820 KB", url: "#" }
    ]
  },
  TCS: {
    symbol: "TCS",
    name: "Tata Consultancy Services Limited",
    bseCode: "532540",
    nseCode: "TCS",
    industry: "Computers - Software & IT Services",
    sector: "Information Technology",
    currentPrice: 4215.80,
    change: 45.20,
    changePercent: 1.08,
    marketCap: 1525400,
    high52: 4585.90,
    low52: 3312.00,
    stockPe: 31.8,
    bookValue: 285.40,
    dividendYield: 1.25,
    roce: 58.40,
    roe: 48.20,
    faceValue: 1.00,
    evEbitda: 21.5,
    debtToEquity: 0.08,
    overview: "Tata Consultancy Services Limited (TCS) is an Indian multinational information technology services and consulting company headquartered in Mumbai. It is a part of the Tata Group and operates in 150 locations across 50 countries.",
    pros: [
      "Company is virtually debt free with exceptionally high ROCE of 58.4%",
      "Maintains a high dividend payout ratio of 75%+",
      "Industry leader in digital transformation projects and cloud migration deals"
    ],
    cons: [
      "Stock is trading at 14.7x its book value",
      "Slower discretionary tech spending in North America and Europe"
    ],
    ratios: [
      { label: "Market Cap", value: "15,25,400", unit: "Cr" },
      { label: "Current Price", value: "4,215.80", unit: "₹" },
      { label: "High / Low", value: "4,585.90 / 3,312.00", unit: "₹" },
      { label: "Stock P/E", value: "31.8", unit: "" },
      { label: "Book Value", value: "285.40", unit: "₹" },
      { label: "Dividend Yield", value: "1.25", unit: "%" },
      { label: "ROCE", value: "58.40", unit: "%" },
      { label: "ROE", value: "48.20", unit: "%" },
      { label: "Face Value", value: "1.00", unit: "₹" },
      { label: "EV / EBITDA", value: "21.5", unit: "" },
      { label: "Debt to Equity", value: "0.08", unit: "" }
    ],
    chartData: {
      "1M": [
        { date: "Jul 25", price: 4120, volume: 2200000 },
        { date: "Jul 29", price: 4150, volume: 2400000 },
        { date: "Aug 02", price: 4100, volume: 1800000 },
        { date: "Aug 06", price: 4180, volume: 2600000 },
        { date: "Aug 10", price: 4160, volume: 2100000 },
        { date: "Aug 14", price: 4210, volume: 2900000 },
        { date: "Aug 25", price: 4215.8, volume: 2700000 }
      ],
      "6M": [
        { date: "Mar 24", price: 3950, volume: 3100000 },
        { date: "Apr 24", price: 3880, volume: 2900000 },
        { date: "May 24", price: 3820, volume: 2700000 },
        { date: "Jun 24", price: 4050, volume: 3400000 },
        { date: "Jul 24", price: 4280, volume: 4100000 },
        { date: "Aug 24", price: 4215.8, volume: 2700000 }
      ],
      "1Y": [
        { date: "Sep 23", price: 3580, volume: 2800000 },
        { date: "Nov 23", price: 3450, volume: 2500000 },
        { date: "Jan 24", price: 3890, volume: 3900000 },
        { date: "Mar 24", price: 3950, volume: 3100000 },
        { date: "May 24", price: 3820, volume: 2700000 },
        { date: "Jul 24", price: 4280, volume: 4100000 },
        { date: "Aug 24", price: 4215.8, volume: 2700000 }
      ],
      "3Y": [
        { date: "Aug 21", price: 3550, volume: 3200000 },
        { date: "Feb 22", price: 3780, volume: 3100000 },
        { date: "Aug 22", price: 3250, volume: 2900000 },
        { date: "Feb 23", price: 3480, volume: 2600000 },
        { date: "Aug 23", price: 3420, volume: 2800000 },
        { date: "Aug 24", price: 4215.8, volume: 2700000 }
      ],
      "5Y": [
        { date: "Aug 19", price: 2240, volume: 4500000 },
        { date: "Aug 20", price: 2280, volume: 4800000 },
        { date: "Aug 21", price: 3550, volume: 3200000 },
        { date: "Aug 22", price: 3250, volume: 2900000 },
        { date: "Aug 23", price: 3420, volume: 2800000 },
        { date: "Aug 24", price: 4215.8, volume: 2700000 }
      ],
      "MAX": [
        { date: "2010", price: 450, volume: 6500000 },
        { date: "2013", price: 980, volume: 5500000 },
        { date: "2016", price: 1250, volume: 5100000 },
        { date: "2019", price: 2240, volume: 4500000 },
        { date: "2022", price: 3780, volume: 3100000 },
        { date: "2024", price: 4215.8, volume: 2700000 }
      ]
    },
    peers: [
      { name: "Tata Consultancy Services", ticker: "TCS", price: 4215.80, marketCap: 1525400, pe: 31.8, roce: 58.40, roe: 48.20, qtrSales: 62613, qtrProfit: 12105 },
      { name: "Infosys", ticker: "INFY", price: 1845.20, marketCap: 765400, pe: 29.2, roce: 41.50, roe: 32.80, qtrSales: 39315, qtrProfit: 6368 },
      { name: "HCL Technologies", ticker: "HCLTECH", price: 1685.40, marketCap: 457200, pe: 28.5, roce: 36.20, roe: 28.40, qtrSales: 28057, qtrProfit: 4257 },
      { name: "Wipro", ticker: "WIPRO", price: 524.30, marketCap: 274100, pe: 24.1, roce: 18.50, roe: 15.60, qtrSales: 21964, qtrProfit: 3003 }
    ],
    financials: {
      quarterlyPeriods: ["Sep 2023", "Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024"],
      annualPeriods: ["Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024", "TTM"],
      profitAndLossQuarterly: [
        { metric: "Sales (₹ Cr)", values: { "Sep 2023": 59692, "Dec 2023": 60583, "Mar 2024": 61237, "Jun 2024": 62613, "Sep 2024": 64250 } },
        { metric: "Operating Profit (₹ Cr)", values: { "Sep 2023": 14483, "Dec 2023": 15155, "Mar 2024": 15918, "Jun 2024": 15442, "Sep 2024": 16080 } },
        { metric: "OPM %", values: { "Sep 2023": "24.26%", "Dec 2023": "25.01%", "Mar 2024": "26.00%", "Jun 2024": "24.66%", "Sep 2024": "25.03%" } },
        { metric: "Net Profit (₹ Cr)", values: { "Sep 2023": 11380, "Dec 2023": 11097, "Mar 2024": 12502, "Jun 2024": 12105, "Sep 2024": 12540 } },
        { metric: "EPS (₹)", values: { "Sep 2023": 31.10, "Dec 2023": 30.33, "Mar 2024": 34.17, "Jun 2024": 33.42, "Sep 2024": 34.60 } }
      ],
      profitAndLossAnnual: [
        { metric: "Sales (₹ Cr)", values: { "Mar 2021": 164177, "Mar 2022": 191754, "Mar 2023": 225458, "Mar 2024": 240893, "TTM": 248700 } },
        { metric: "Operating Profit (₹ Cr)", values: { "Mar 2021": 42481, "Mar 2022": 48454, "Mar 2023": 54257, "Mar 2024": 61000, "TTM": 63400 } },
        { metric: "Net Profit (₹ Cr)", values: { "Mar 2021": 32562, "Mar 2022": 38449, "Mar 2023": 42303, "Mar 2024": 46099, "TTM": 48100 } },
        { metric: "EPS (₹)", values: { "Mar 2021": 87.67, "Mar 2022": 104.20, "Mar 2023": 115.60, "Mar 2024": 127.20, "TTM": 132.50 } }
      ],
      balanceSheet: [
        { metric: "Share Capital (₹ Cr)", values: { "Mar 2021": 370, "Mar 2022": 366, "Mar 2023": 366, "Mar 2024": 362, "TTM": 362 } },
        { metric: "Reserves (₹ Cr)", values: { "Mar 2021": 86063, "Mar 2022": 88773, "Mar 2023": 90058, "Mar 2024": 90127, "TTM": 95400 } },
        { metric: "Borrowings (₹ Cr)", values: { "Mar 2021": 7795, "Mar 2022": 7818, "Mar 2023": 7688, "Mar 2024": 7520, "TTM": 7400 } },
        { metric: "Total Assets (₹ Cr)", values: { "Mar 2021": 130324, "Mar 2022": 141514, "Mar 2023": 143372, "Mar 2024": 146800, "TTM": 152000 } }
      ],
      cashFlow: [
        { metric: "Cash from Operating Activity (₹ Cr)", values: { "Mar 2021": 38802, "Mar 2022": 39949, "Mar 2023": 41961, "Mar 2024": 44200, "TTM": 46500 } },
        { metric: "Net Cash Flow (₹ Cr)", values: { "Mar 2021": 1782, "Mar 2022": -2890, "Mar 2023": 1050, "Mar 2024": 1240, "TTM": 1800 } }
      ]
    },
    shareholding: [
      { quarter: "Sep 2023", promoters: 72.30, fiis: 12.45, diis: 10.12, public: 5.13 },
      { quarter: "Dec 2023", promoters: 72.41, fiis: 12.50, diis: 10.05, public: 5.04 },
      { quarter: "Mar 2024", promoters: 71.77, fiis: 12.70, diis: 10.45, public: 5.08 },
      { quarter: "Jun 2024", promoters: 71.77, fiis: 12.65, diis: 10.52, public: 5.06 },
      { quarter: "Sep 2024", promoters: 71.77, fiis: 12.72, diis: 10.55, public: 4.96 }
    ],
    analystSummary: {
      buy: 26,
      hold: 9,
      sell: 4,
      totalAnalysts: 39,
      targetHigh: 4850,
      targetMedian: 4500,
      targetLow: 3750,
      consensus: "Buy"
    },
    researchAndEstimates: {
      status: "Active Coverage",
      coverage: "Outperform",
      lastUpdated: "August 2026",
      estRevenueFY25: 258000,
      estRevenueFY26: 285000,
      estEpsFY25: 135.20,
      estEpsFY26: 152.40,
      cagrRevenue3Y: 13.8,
      cagrProfit3Y: 12.2,
      notes: [
        "Strong TCV (Total Contract Value) order book exceeding $10 Billion per quarter",
        "Higher operating margins expected as cloud optimization cycles mature",
        "Expanding partnership with NVIDIA for Enterprise data center solutions"
      ]
    },
    documents: [
      { title: "Annual Report FY 2023-24", category: "Annual Reports", date: "Jun 2024", fileSize: "14.2 MB", url: "#" },
      { title: "Investor Presentation Q1 FY25", category: "Investor Presentations", date: "Jul 2024", fileSize: "4.8 MB", url: "#" },
      { title: "Earnings Concall Transcript Q1 FY25", category: "Transcripts", date: "Jul 2024", fileSize: "920 KB", url: "#" }
    ]
  },
  INFY: {
    symbol: "INFY",
    name: "Infosys Limited",
    bseCode: "500209",
    nseCode: "INFY",
    industry: "Computers - Software & IT Services",
    sector: "Information Technology",
    currentPrice: 1845.20,
    change: 18.60,
    changePercent: 1.02,
    marketCap: 765400,
    high52: 1950.00,
    low52: 1355.00,
    stockPe: 29.2,
    bookValue: 212.50,
    dividendYield: 2.10,
    roce: 41.50,
    roe: 32.80,
    faceValue: 5.00,
    evEbitda: 18.4,
    debtToEquity: 0.09,
    overview: "Infosys Limited is a global leader in next-generation digital services and consulting. Enabling clients in 56 countries to navigate their digital transformation.",
    pros: [
      "Company has been maintaining a healthy dividend payout ratio of 80%",
      "ROCE of 41.5% and ROE of 32.8%",
      "Consistent share buyback track record"
    ],
    cons: [
      "Stock is trading at 8.6x its book value"
    ],
    ratios: [
      { label: "Market Cap", value: "7,65,400", unit: "Cr" },
      { label: "Current Price", value: "1,845.20", unit: "₹" },
      { label: "High / Low", value: "1,950.00 / 1,355.00", unit: "₹" },
      { label: "Stock P/E", value: "29.2", unit: "" },
      { label: "Book Value", value: "212.50", unit: "₹" },
      { label: "Dividend Yield", value: "2.10", unit: "%" },
      { label: "ROCE", value: "41.50", unit: "%" },
      { label: "ROE", value: "32.80", unit: "%" },
      { label: "Face Value", value: "5.00", unit: "₹" },
      { label: "EV / EBITDA", value: "18.4", unit: "" },
      { label: "Debt to Equity", value: "0.09", unit: "" }
    ],
    chartData: {
      "1M": [
        { date: "Jul 25", price: 1800, volume: 5200000 },
        { date: "Aug 02", price: 1820, volume: 4800000 },
        { date: "Aug 10", price: 1810, volume: 5100000 },
        { date: "Aug 25", price: 1845.2, volume: 6200000 }
      ],
      "6M": [
        { date: "Mar 24", price: 1610, volume: 6500000 },
        { date: "Jun 24", price: 1750, volume: 7200000 },
        { date: "Aug 24", price: 1845.2, volume: 6200000 }
      ],
      "1Y": [
        { date: "Sep 23", price: 1480, volume: 5800000 },
        { date: "Mar 24", price: 1610, volume: 6500000 },
        { date: "Aug 24", price: 1845.2, volume: 6200000 }
      ],
      "3Y": [
        { date: "Aug 21", price: 1720, volume: 6100000 },
        { date: "Aug 23", price: 1410, volume: 5400000 },
        { date: "Aug 24", price: 1845.2, volume: 6200000 }
      ],
      "5Y": [
        { date: "Aug 19", price: 780, volume: 9200000 },
        { date: "Aug 24", price: 1845.2, volume: 6200000 }
      ],
      "MAX": [
        { date: "2010", price: 320, volume: 12000000 },
        { date: "2024", price: 1845.2, volume: 6200000 }
      ]
    },
    peers: [
      { name: "Infosys", ticker: "INFY", price: 1845.20, marketCap: 765400, pe: 29.2, roce: 41.50, roe: 32.80, qtrSales: 39315, qtrProfit: 6368 },
      { name: "Tata Consultancy Services", ticker: "TCS", price: 4215.80, marketCap: 1525400, pe: 31.8, roce: 58.40, roe: 48.20, qtrSales: 62613, qtrProfit: 12105 }
    ],
    financials: {
      quarterlyPeriods: ["Sep 2023", "Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024"],
      annualPeriods: ["Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024", "TTM"],
      profitAndLossQuarterly: [
        { metric: "Sales (₹ Cr)", values: { "Sep 2023": 38994, "Dec 2023": 38821, "Mar 2024": 37923, "Jun 2024": 39315, "Sep 2024": 40580 } },
        { metric: "Net Profit (₹ Cr)", values: { "Sep 2023": 6212, "Dec 2023": 6106, "Mar 2024": 7969, "Jun 2024": 6368, "Sep 2024": 6500 } }
      ],
      profitAndLossAnnual: [
        { metric: "Sales (₹ Cr)", values: { "Mar 2021": 100473, "Mar 2022": 121641, "Mar 2023": 146767, "Mar 2024": 153670, "TTM": 158200 } },
        { metric: "Net Profit (₹ Cr)", values: { "Mar 2021": 19351, "Mar 2022": 22110, "Mar 2023": 24095, "Mar 2024": 26233, "TTM": 27100 } }
      ],
      balanceSheet: [
        { metric: "Share Capital (₹ Cr)", values: { "Mar 2021": 2129, "Mar 2022": 2098, "Mar 2023": 2069, "Mar 2024": 2070, "TTM": 2070 } },
        { metric: "Total Assets (₹ Cr)", values: { "Mar 2021": 107736, "Mar 2022": 117765, "Mar 2023": 125830, "Mar 2024": 138500, "TTM": 142000 } }
      ],
      cashFlow: [
        { metric: "Cash from Operating Activity (₹ Cr)", values: { "Mar 2021": 23224, "Mar 2022": 24964, "Mar 2023": 23047, "Mar 2024": 27200, "TTM": 28500 } }
      ]
    },
    shareholding: [
      { quarter: "Sep 2023", promoters: 14.89, fiis: 33.42, diis: 35.12, public: 16.57 },
      { quarter: "Sep 2024", promoters: 14.70, fiis: 34.10, diis: 35.25, public: 15.95 }
    ],
    analystSummary: {
      buy: 24,
      hold: 8,
      sell: 3,
      totalAnalysts: 35,
      targetHigh: 2100,
      targetMedian: 1980,
      targetLow: 1600,
      consensus: "Buy"
    },
    researchAndEstimates: {
      status: "Active Coverage",
      coverage: "Outperform",
      lastUpdated: "August 2026",
      estRevenueFY25: 162000,
      estRevenueFY26: 178000,
      estEpsFY25: 68.40,
      estEpsFY26: 76.50,
      cagrRevenue3Y: 12.1,
      cagrProfit3Y: 10.5,
      notes: [
        "Large deal pipeline Remains robust with Top Cloud Infrastructure integration",
        "Margin expansion targeted at 20-22% band"
      ]
    },
    documents: [
      { title: "Annual Report FY 2023-24", category: "Annual Reports", date: "Jun 2024", fileSize: "12.5 MB", url: "#" }
    ]
  },
  TATAMOTORS: {
    symbol: "TATAMOTORS",
    name: "Tata Motors Limited",
    bseCode: "500570",
    nseCode: "TATAMOTORS",
    industry: "Automobiles - Passenger Cars & Commercial Vehicles",
    sector: "Automobile",
    currentPrice: 1085.40,
    change: 15.80,
    changePercent: 1.47,
    marketCap: 360800,
    high52: 1179.00,
    low52: 593.50,
    stockPe: 11.2,
    bookValue: 265.80,
    dividendYield: 0.55,
    roce: 18.20,
    roe: 28.50,
    faceValue: 2.00,
    evEbitda: 6.8,
    debtToEquity: 0.65,
    overview: "Tata Motors Limited is a leading global automobile manufacturer of cars, utility vehicles, buses, trucks, and defense vehicles. It owns Jaguar Land Rover (JLR) and dominates the Indian EV passenger market.",
    pros: [
      "Turnaround in JLR profitability & cash flow debt reduction",
      "Market leader in Indian Passenger Electric Vehicles with 70%+ market share",
      "Low P/E valuation of 11.2x"
    ],
    cons: [
      "Cyclical slowdown risks in commercial vehicles segment"
    ],
    ratios: [
      { label: "Market Cap", value: "3,60,800", unit: "Cr" },
      { label: "Current Price", value: "1,085.40", unit: "₹" },
      { label: "High / Low", value: "1,179.00 / 593.50", unit: "₹" },
      { label: "Stock P/E", value: "11.2", unit: "" },
      { label: "Book Value", value: "265.80", unit: "₹" },
      { label: "Dividend Yield", value: "0.55", unit: "%" },
      { label: "ROCE", value: "18.20", unit: "%" },
      { label: "ROE", value: "28.50", unit: "%" },
      { label: "Face Value", value: "2.00", unit: "₹" },
      { label: "EV / EBITDA", value: "6.8", unit: "" },
      { label: "Debt to Equity", value: "0.65", unit: "" }
    ],
    chartData: {
      "1M": [
        { date: "Jul 25", price: 1020, volume: 12000000 },
        { date: "Aug 25", price: 1085.4, volume: 15400000 }
      ],
      "6M": [
        { date: "Mar 24", price: 950, volume: 14000000 },
        { date: "Aug 24", price: 1085.4, volume: 15400000 }
      ],
      "1Y": [
        { date: "Sep 23", price: 620, volume: 16000000 },
        { date: "Aug 24", price: 1085.4, volume: 15400000 }
      ],
      "3Y": [
        { date: "Aug 21", price: 290, volume: 18000000 },
        { date: "Aug 24", price: 1085.4, volume: 15400000 }
      ],
      "5Y": [
        { date: "Aug 19", price: 120, volume: 22000000 },
        { date: "Aug 24", price: 1085.4, volume: 15400000 }
      ],
      "MAX": [
        { date: "2010", price: 210, volume: 25000000 },
        { date: "2024", price: 1085.4, volume: 15400000 }
      ]
    },
    peers: [
      { name: "Tata Motors", ticker: "TATAMOTORS", price: 1085.40, marketCap: 360800, pe: 11.2, roce: 18.20, roe: 28.50, qtrSales: 108048, qtrProfit: 5566 }
    ],
    financials: {
      quarterlyPeriods: ["Sep 2023", "Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024"],
      annualPeriods: ["Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024", "TTM"],
      profitAndLossQuarterly: [
        { metric: "Sales (₹ Cr)", values: { "Sep 2023": 105128, "Dec 2023": 110577, "Mar 2024": 119986, "Jun 2024": 108048, "Sep 2024": 112500 } },
        { metric: "Net Profit (₹ Cr)", values: { "Sep 2023": 3764, "Dec 2023": 7025, "Mar 2024": 17407, "Jun 2024": 5566, "Sep 2024": 5800 } }
      ],
      profitAndLossAnnual: [
        { metric: "Sales (₹ Cr)", values: { "Mar 2021": 249795, "Mar 2022": 278454, "Mar 2023": 345967, "Mar 2024": 437928, "TTM": 446500 } },
        { metric: "Net Profit (₹ Cr)", values: { "Mar 2021": -13451, "Mar 2022": -11441, "Mar 2023": 2414, "Mar 2024": 31807, "TTM": 33200 } }
      ],
      balanceSheet: [
        { metric: "Share Capital (₹ Cr)", values: { "Mar 2021": 766, "Mar 2022": 766, "Mar 2023": 766, "Mar 2024": 766, "TTM": 766 } },
        { metric: "Total Assets (₹ Cr)", values: { "Mar 2021": 341838, "Mar 2022": 330225, "Mar 2023": 334960, "Mar 2024": 375200, "TTM": 388000 } }
      ],
      cashFlow: [
        { metric: "Cash from Operating Activity (₹ Cr)", values: { "Mar 2021": 29015, "Mar 2022": 14277, "Mar 2023": 35387, "Mar 2024": 58200, "TTM": 61000 } }
      ]
    },
    shareholding: [
      { quarter: "Sep 2023", promoters: 46.38, fiis: 18.42, diis: 17.65, public: 17.55 },
      { quarter: "Sep 2024", promoters: 46.36, fiis: 19.20, diis: 17.80, public: 16.64 }
    ],
    analystSummary: {
      buy: 22,
      hold: 6,
      sell: 2,
      totalAnalysts: 30,
      targetHigh: 1300,
      targetMedian: 1220,
      targetLow: 980,
      consensus: "Strong Buy"
    },
    researchAndEstimates: {
      status: "Active Coverage",
      coverage: "Overweight",
      lastUpdated: "August 2026",
      estRevenueFY25: 465000,
      estRevenueFY26: 512000,
      estEpsFY25: 96.50,
      estEpsFY26: 112.00,
      cagrRevenue3Y: 20.5,
      cagrProfit3Y: 45.2,
      notes: [
        "JLR order book remains strong with Range Rover EV launch upcoming",
        "Passenger EV division spinning off into dedicated clean mobility subsidiary"
      ]
    },
    documents: [
      { title: "Annual Report FY 2023-24", category: "Annual Reports", date: "Jul 2024", fileSize: "16.8 MB", url: "#" }
    ]
  },
  HDFCBANK: {
    symbol: "HDFCBANK",
    name: "HDFC Bank Limited",
    bseCode: "500180",
    nseCode: "HDFCBANK",
    industry: "Banks - Private Sector",
    sector: "Financial Services",
    currentPrice: 1642.50,
    change: 12.30,
    changePercent: 0.75,
    marketCap: 1251000,
    high52: 1794.00,
    low52: 1363.50,
    stockPe: 18.5,
    bookValue: 562.40,
    dividendYield: 1.15,
    roce: 7.20,
    roe: 15.80,
    faceValue: 1.00,
    evEbitda: 12.1,
    debtToEquity: 6.80,
    overview: "HDFC Bank Limited is India's largest private sector bank by assets and market capitalization. Following its landmark merger with HDFC Limited, it commands a massive market share in retail & corporate banking.",
    pros: [
      "India's largest private bank with robust asset quality & low NPAs",
      "Merger synergies unlocking cross-selling of home loans across 8,000+ branches",
      "Attractive valuation P/E of 18.5x"
    ],
    cons: [
      "Credit to Deposit (CD) ratio normalization taking time post-merger"
    ],
    ratios: [
      { label: "Market Cap", value: "12,51,000", unit: "Cr" },
      { label: "Current Price", value: "1,642.50", unit: "₹" },
      { label: "High / Low", value: "1,794.00 / 1,363.50", unit: "₹" },
      { label: "Stock P/E", value: "18.5", unit: "" },
      { label: "Book Value", value: "562.40", unit: "₹" },
      { label: "Dividend Yield", value: "1.15", unit: "%" },
      { label: "ROCE", value: "7.20", unit: "%" },
      { label: "ROE", value: "15.80", unit: "%" },
      { label: "Face Value", value: "1.00", unit: "₹" },
      { label: "EV / EBITDA", value: "12.1", unit: "" },
      { label: "Debt to Equity", value: "6.80", unit: "" }
    ],
    chartData: {
      "1M": [
        { date: "Jul 25", price: 1610, volume: 14000000 },
        { date: "Aug 25", price: 1642.5, volume: 16200000 }
      ],
      "6M": [
        { date: "Mar 24", price: 1450, volume: 18000000 },
        { date: "Aug 24", price: 1642.5, volume: 16200000 }
      ],
      "1Y": [
        { date: "Sep 23", price: 1520, volume: 15000000 },
        { date: "Aug 24", price: 1642.5, volume: 16200000 }
      ],
      "3Y": [
        { date: "Aug 21", price: 1510, volume: 14000000 },
        { date: "Aug 24", price: 1642.5, volume: 16200000 }
      ],
      "5Y": [
        { date: "Aug 19", price: 1110, volume: 19000000 },
        { date: "Aug 24", price: 1642.5, volume: 16200000 }
      ],
      "MAX": [
        { date: "2010", price: 230, volume: 22000000 },
        { date: "2024", price: 1642.5, volume: 16200000 }
      ]
    },
    peers: [
      { name: "HDFC Bank", ticker: "HDFCBANK", price: 1642.50, marketCap: 1251000, pe: 18.5, roce: 7.20, roe: 15.80, qtrSales: 73823, qtrProfit: 16175 }
    ],
    financials: {
      quarterlyPeriods: ["Sep 2023", "Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024"],
      annualPeriods: ["Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024", "TTM"],
      profitAndLossQuarterly: [
        { metric: "Interest Income (₹ Cr)", values: { "Sep 2023": 67698, "Dec 2023": 70583, "Mar 2024": 71473, "Jun 2024": 73823, "Sep 2024": 75600 } },
        { metric: "Net Profit (₹ Cr)", values: { "Sep 2023": 15976, "Dec 2023": 16372, "Mar 2024": 16511, "Jun 2024": 16175, "Sep 2024": 16820 } }
      ],
      profitAndLossAnnual: [
        { metric: "Interest Income (₹ Cr)", values: { "Mar 2021": 120857, "Mar 2022": 127653, "Mar 2023": 161586, "Mar 2024": 264250, "TTM": 289000 } },
        { metric: "Net Profit (₹ Cr)", values: { "Mar 2021": 31116, "Mar 2022": 36961, "Mar 2023": 44108, "Mar 2024": 60810, "TTM": 64900 } }
      ],
      balanceSheet: [
        { metric: "Share Capital (₹ Cr)", values: { "Mar 2021": 551, "Mar 2022": 554, "Mar 2023": 558, "Mar 2024": 759, "TTM": 759 } },
        { metric: "Total Assets (₹ Cr)", values: { "Mar 2021": 1746870, "Mar 2022": 2068535, "Mar 2023": 2466081, "Mar 2024": 3617623, "TTM": 3780000 } }
      ],
      cashFlow: [
        { metric: "Cash from Operating Activity (₹ Cr)", values: { "Mar 2021": 42350, "Mar 2022": 48920, "Mar 2023": 54120, "Mar 2024": 72400, "TTM": 78000 } }
      ]
    },
    shareholding: [
      { quarter: "Sep 2023", promoters: 0.00, fiis: 52.14, diis: 30.45, public: 17.41 },
      { quarter: "Sep 2024", promoters: 0.00, fiis: 51.80, diis: 31.20, public: 17.00 }
    ],
    analystSummary: {
      buy: 32,
      hold: 3,
      sell: 1,
      totalAnalysts: 36,
      targetHigh: 2050,
      targetMedian: 1880,
      targetLow: 1550,
      consensus: "Strong Buy"
    },
    researchAndEstimates: {
      status: "Active Coverage",
      coverage: "Outperform",
      lastUpdated: "August 2026",
      estRevenueFY25: 315000,
      estRevenueFY26: 358000,
      estEpsFY25: 89.20,
      estEpsFY26: 102.50,
      cagrRevenue3Y: 22.4,
      cagrProfit3Y: 18.6,
      notes: [
        "Deposit growth acceleration driving net interest margin stabilization",
        "Branch expansion into Tier 2/3 towns driving retail loan origination"
      ]
    },
    documents: [
      { title: "Annual Report FY 2023-24", category: "Annual Reports", date: "Jul 2024", fileSize: "19.1 MB", url: "#" }
    ]
  }
};

app.get("/api/company", (req, res) => {
  const query = (req.query.q as string || req.query.ticker as string || "RELIANCE").trim().toUpperCase();
  
  if (companiesData[query]) {
    return res.json(companiesData[query]);
  }

  const matchedKey = Object.keys(companiesData).find(key => {
    const item = companiesData[key];
    return item.name.toUpperCase().includes(query) || item.symbol.toUpperCase().includes(query) || item.bseCode === query;
  });

  if (matchedKey) {
    return res.json(companiesData[matchedKey]);
  }

  return res.status(404).json({
    error: `Company "${req.query.q || req.query.ticker}" not found. Try searching for Reliance, TCS, Infosys, Tata Motors, or HDFC Bank.`
  });
});

app.get("/api/search", (req, res) => {
  const q = (req.query.q as string || "").toLowerCase().trim();
  const allList = Object.values(companiesData).map(c => ({
    symbol: c.symbol,
    name: c.name,
    bseCode: c.bseCode,
    nseCode: c.nseCode
  }));

  if (!q) {
    return res.json(allList);
  }

  const filtered = allList.filter(c => 
    c.name.toLowerCase().includes(q) || 
    c.symbol.toLowerCase().includes(q) ||
    c.bseCode.includes(q)
  );

  return res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
