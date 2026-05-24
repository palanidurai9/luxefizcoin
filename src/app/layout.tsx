import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LuxefizCoin ($LXFZ) | Luxury Meets Web3 on Solana",
  description: "Luxefiz is a premium, community-powered Web3 movement built for the next era of digital culture on Solana. Experience luxury meets decentralized technology.",
  keywords: ["Luxefiz", "LXFZ", "Solana", "Memecoin", "Luxury Crypto", "Web3 Fashion", "Crypto Movement"],
  authors: [{ name: "Luxefiz Community" }],
  openGraph: {
    title: "LuxefizCoin ($LXFZ) | Luxury Meets Web3 on Solana",
    description: "Luxefiz is a premium, community-powered Web3 movement built for the next era of digital culture on Solana.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxefizCoin ($LXFZ) | Luxury Meets Web3",
    description: "Luxefiz is a premium, community-powered Web3 movement built for the next era of digital culture on Solana.",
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
      className={`${syne.variable} ${spaceGrotesk.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#050505] text-[#d9d9d9] font-sans antialiased overflow-x-hidden selection:bg-[#ff1493]/30 selection:text-[#ffffff]">
        {children}
      </body>
    </html>
  );
}
