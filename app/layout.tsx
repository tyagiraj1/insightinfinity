import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raj Tyagi — Senior Business Analyst & BI Expert",
  description:
    "Portfolio of Raj Tyagi — 6+ years in Healthcare Analytics, Data Engineering, and BI Solutions. Based in Haldwani, India.",
  keywords: [
    "Raj Tyagi",
    "Business Analyst",
    "Data Analytics",
    "BI Solutions",
    "Healthcare Analytics",
    "Power BI",
    "SQL",
    "Python",
  ],
  authors: [{ name: "Raj Tyagi" }],
  openGraph: {
    title: "Raj Tyagi — Senior Business Analyst",
    description: "Analytics & BI Solutions Expert with 6+ years in Healthcare",
    url: "https://insightinfinity.tech",
    siteName: "InsightInfinity",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}