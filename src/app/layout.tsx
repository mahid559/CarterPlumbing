import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, Lato } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carter Plumbing — Efficient Residential & Commercial Plumbing Services",
  description:
    "Carter Plumbing provides comprehensive, around-the-clock plumbing services including drain cleaning, pipe repair, water heater installation, and 24/7 emergency plumbing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${lato.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="antialiased bg-white text-[#121212] selection:bg-[#f4bd14]/30 selection:text-[#121212]"
      >
        {children}
      </body>
    </html>
  );
}
