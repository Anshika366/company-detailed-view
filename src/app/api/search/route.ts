import { NextRequest, NextResponse } from "next/server";

const searchList = [
  { symbol: "RELIANCE", name: "Reliance Industries Limited", bseCode: "500325", nseCode: "RELIANCE" },
  { symbol: "TCS", name: "Tata Consultancy Services Limited", bseCode: "532540", nseCode: "TCS" },
  { symbol: "INFY", name: "Infosys Limited", bseCode: "500209", nseCode: "INFY" },
  { symbol: "TATAMOTORS", name: "Tata Motors Limited", bseCode: "500570", nseCode: "TATAMOTORS" },
  { symbol: "HDFCBANK", name: "HDFC Bank Limited", bseCode: "500180", nseCode: "HDFCBANK" }
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = (searchParams.get("q") || "").toLowerCase().trim();

  if (!q) {
    return NextResponse.json(searchList);
  }

  const filtered = searchList.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.symbol.toLowerCase().includes(q) ||
    c.bseCode.includes(q)
  );

  return NextResponse.json(filtered);
}
