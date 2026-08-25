import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Company Detailed View",
  description: "Company detailed financial view page for listed Indian company.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
