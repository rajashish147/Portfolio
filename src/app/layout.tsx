import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meowsician.tech"),
  title: "Ashish Raj — Android & Backend Engineer",
  description:
    "Production-grade Android and backend engineer specializing in deterministic sync architecture, secure mobile systems, and enterprise-level workforce solutions.",
  keywords: [
    "Ashish Raj",
    "Android Engineer",
    "Backend Engineer",
    "Kotlin",
    "Supabase",
    "MVVM",
    "FieldTrack",
    "Portfolio",
  ],
  authors: [{ name: "Ashish Raj" }],
  alternates: {
    canonical: "https://meowsician.tech",
  },
  openGraph: {
    title: "Ashish Raj — Android & Backend Engineer",
    description:
      "Production-grade Android and backend engineer specializing in deterministic sync architecture, secure mobile systems, and enterprise-level workforce solutions.",
    type: "website",
    locale: "en_IN",
    url: "https://meowsician.tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashish Raj — Android & Backend Engineer",
    description:
      "Building production-safe mobile systems with deterministic backend architecture.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="bg-gradient-animated" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
