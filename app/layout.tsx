import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MS Falcon Tooling | Precision Machining & Injection Moulding",
    template: "%s | MS Falcon Tooling",
  },
  description:
    "MS Falcon Tooling is a Scarborough-based precision machining and injection moulding company. Custom plastic components from prototype to full production — on time, within budget.",
  keywords: [
    "precision machining",
    "injection moulding",
    "custom mould making",
    "tooling Ontario",
    "plastic injection moulding Canada",
    "mould repair Scarborough",
    "mould making Toronto",
    "jigs and fixtures",
    "injection mould testing",
  ],
  authors: [{ name: "MS Falcon Tooling" }],
  metadataBase: new URL("https://beta.msfalcon.ca"),
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "MS Falcon Tooling",
    type: "website",
    locale: "en_CA",
    url: "https://beta.msfalcon.ca",
    title: "MS Falcon Tooling | Precision Machining & Injection Moulding",
    description:
      "Scarborough-based precision machining and injection moulding. Custom moulds, jigs, fixtures, and plastic components for automotive, industrial, and consumer sectors.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-CA"
      className={`${bebasNeue.variable} ${outfit.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-msf-black text-msf-light antialiased">
        <Navbar />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
