import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "N7 — The New Foundation of Modern Banking",
  description:
    "N7 drives innovation and growth with modern banking solutions. Core Banking, Digital Banking, Open Banking, and Loan Origination — all tailor-made for your needs.",
  keywords: ["banking", "fintech", "digital banking", "core banking", "N7", "CB7"],
  openGraph: {
    title: "N7 — The New Foundation of Modern Banking",
    description: "We drive innovation and growth, you dream new customer experience and operational excellence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
