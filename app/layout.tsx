import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Dechdecho (Day) — Web Developer",
  description: "Portfolio/Resume — Frontend & Full-stack developer (Next.js/TypeScript)",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Dechdecho (Day) — Web Developer",
    description: "Portfolio/Resume — Frontend & Full-stack developer (Next.js/TypeScript)",
    type: "website",
    url: "https://example.com",
  },
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className="dark">
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        <Navbar />
        <main className="mx-auto max-w-[1200px] px-4 sm:px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
