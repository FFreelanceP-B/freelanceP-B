import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Pranav & Basavraj — Freelance Web Designers | Cinematic Digital Experiences",
  description:
    "Premium freelance web design studio by Pranav & Basavraj. We create cinematic websites, motion graphics, UI/UX systems, and animated digital experiences for brands, startups, and creators.",
  keywords: [
    "web design",
    "freelance designer",
    "cinematic websites",
    "motion graphics",
    "UI/UX design",
    "Pranav",
    "Basavraj",
    "portfolio",
    "creative agency",
  ],
  authors: [{ name: "Pranav & Basavraj" }],
  openGraph: {
    title: "Pranav & Basavraj — Cinematic Digital Experiences",
    description:
      "Transforming ideas into cinematic digital experiences. Premium web design, motion graphics, and animated visuals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} antialiased`}
    >
      <body className="bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
