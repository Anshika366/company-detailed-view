# Company Detailed View

A responsive company financial detailed view application built for listed Indian companies. Inspired by Screener.in.

## Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, Recharts, Lucide Icons
- **Backend API**: Node.js, Express, tsx
- **Data Source**: Mock JSON data served via Node/Express API

## Key Features
- **Company Overview**: Business description, key metrics, and pros/cons points.
- **Key Ratios**: Market Cap, Current Price, High/Low, Stock P/E, Book Value, Dividend Yield, ROCE, ROE, Face Value, EV/EBITDA, Debt to Equity.
- **Historical Price & Volume Chart**: Interactive Recharts time-series chart with 1M, 6M, 1Y, 3Y, 5Y, MAX timeframes.
- **Peer Comparison**: Industry peers comparison matrix.
- **Financial Statements**: Tabbed Profit & Loss, Balance Sheet, and Cash Flow with Annual vs Quarterly toggles.
- **Shareholding Pattern**: Quarterly promoter, FII, DII, and public holding table and stacked bar chart.
- **Analyst Summary**: Consensus rating (Buy/Hold/Sell) breakdown and 12M target price range.
- **Research Status & Estimates**: Active coverage status, 3Y CAGR, and FY25/FY26 forward guidance revenue & EPS estimates.
- **Documents**: Categorized download links for Annual Reports, Investor Presentations, Concall Transcripts, and Credit Ratings.
- **Company Search**: Autocomplete ticker and company name search (Reliance Industries, TCS, Infosys, Tata Motors, HDFC Bank).
- **Loading & Error Handling**: Shimmer loading skeletons and user-friendly error views with retry support.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Running

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Start both the Express API Server (Port 5000) and Next.js Dev Server concurrently:
```bash
npm run dev
```

3. Open [http://localhost:3001](http://localhost:3001) in your browser.

### API Endpoints
- `GET /api/company?q=SYMBOL` - Returns detailed company financial JSON payload.
- `GET /api/search?q=query` - Returns search autocomplete suggestions.

## Approach Note
The application follows a clean modular architecture separating the frontend client components from the backend API. 
The Express API serves rich mock financial datasets representing listed Indian companies. 
The Next.js App Router renders reactive TypeScript components styled with Tailwind CSS, utilizing Recharts for financial visualization.
The codebase maintains 100% strict TypeScript type safety and contains zero code comments per strict project specifications.
