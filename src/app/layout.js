import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { tagline } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// TODO: set NEXT_PUBLIC_SITE_URL in Vercel to the production domain so OG URLs are absolute.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Matthew Arcaro | Security Engineer",
    template: "%s | Matthew Arcaro",
  },
  description: tagline,
  openGraph: {
    type: "website",
    siteName: "Matthew Arcaro",
    title: "Matthew Arcaro | Security Engineer",
    description: tagline,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Matthew Arcaro | Security Engineer",
    description: tagline,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0A0A0A]`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#00BFFF] focus:text-[#0A0A0A] focus:rounded"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
