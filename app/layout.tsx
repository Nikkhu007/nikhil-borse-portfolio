import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Borse — AI & App Developer",
  description:
    "Computer Engineering Student | Aspiring AI & App Developer. Pimpri Chinchwad, Maharashtra.",
  openGraph: {
    title: "Nikhil Borse — AI & App Developer",
    description: "Building intelligent solutions with AI and the MERN stack.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="noise">{children}</body>
    </html>
  );
}
