import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nikhil-borse-portfolio.vercel.app"),
  title: "Nikhil Borse — AI Product Enthusiast & Prompt Engineer",
  description:
    "Computer Engineering Student | Aspiring AI Product Manager & Prompt Engineer. Building real-world AI solutions and user-centric products.",
  keywords: [
    "Nikhil Borse",
    "AI Product Manager",
    "Prompt Engineer",
    "LLMs",
    "MERN Stack",
    "Computer Engineering",
    "Pune",
    "Portfolio",
  ],
  authors: [{ name: "Nikhil Borse", url: "https://nikhil-borse-portfolio.vercel.app" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nikhil-borse-portfolio.vercel.app",
    title: "Nikhil Borse — AI Product Enthusiast & Prompt Engineer",
    description:
      "Building real-world AI solutions and user-centric products. Exploring LLMs, Automation & Scalable Tech.",
    siteName: "Nikhil Borse Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Borse — AI Product Enthusiast & Prompt Engineer",
    description: "Building real-world AI solutions and user-centric products.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </head>
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
