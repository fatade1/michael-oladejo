import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Michael Oladejo — Regulatory Risk & RegTech Advisory",
    template: "%s | Michael Oladejo",
  },
  description:
    "Michael Oladejo helps banks and financial institutions translate complex regulatory requirements into practical operating models, controlled data workflows, and audit-ready evidence. Basel, IFRS 9, RegTech, and reporting advisory.",
  keywords: [
    "Michael Oladejo",
    "Basel consultant",
    "IFRS 9 consultant",
    "regulatory reporting advisor",
    "credit risk consultant",
    "RegTech advisor",
    "risk data transformation",
    "Basel 3.1 advisory",
    "banking risk consultant",
    "regulatory reporting transformation",
  ],
  authors: [{ name: "Michael Oladejo" }],
  creator: "Michael Oladejo",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://michaeloladejo.com",
    siteName: "Michael Oladejo Advisory",
    title: "Michael Oladejo — Regulatory Risk & RegTech Advisory",
    description:
      "Helping banks turn regulatory complexity into operating models, controlled data workflows, and evidence senior stakeholders can defend.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Michael Oladejo — Regulatory Risk Advisory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Oladejo — Regulatory Risk & RegTech Advisory",
    description:
      "Helping banks turn regulatory complexity into operating models, controlled data workflows, and evidence senior stakeholders can defend.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
