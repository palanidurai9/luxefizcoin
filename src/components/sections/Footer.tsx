"use client";

import { Cpu } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Footer Top branding */}
        <div className="flex flex-col items-center mb-8">
          <span className="font-display font-extrabold text-lg md:text-xl tracking-[0.2em] text-white">
            LUXEFIZ
          </span>
          <div className="flex items-center gap-1.5 mt-2 text-[#d9d9d9]/40">
            <Cpu className="w-3.5 h-3.5 text-white/30" />
            <span className="text-[9px] font-mono tracking-widest uppercase">
              Solana Blockchain Network
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10">
          <a href="#about" className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 hover:text-white uppercase transition-colors">
            About
          </a>
          <a href="#features" className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 hover:text-white uppercase transition-colors">
            Why Luxefiz
          </a>
          <a href="#tokenomics" className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 hover:text-white uppercase transition-colors">
            Tokenomics
          </a>
          <a href="#roadmap" className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 hover:text-white uppercase transition-colors">
            Roadmap
          </a>
          <a href="#community" className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 hover:text-white uppercase transition-colors">
            Community
          </a>
        </nav>

        {/* Disclaimer Area */}
        <div className="max-w-2xl text-center border-t border-white/5 pt-8 mb-8">
          <p className="text-[9px] md:text-[10px] font-sans tracking-[0.1em] text-[#d9d9d9]/30 leading-relaxed uppercase">
            Disclaimer: LuxefizCoin ($LXFZ) is a community-driven digital asset created for entertainment and Web3 culture. Cryptocurrency investments carry high volatility and financial risk. Please conduct your own research before trading.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-[9px] font-mono tracking-widest text-white/20 uppercase">
          &copy; {currentYear} LUXEFIZCOIN. ALL RIGHTS RESERVED.
        </div>

      </div>
    </footer>
  );
}
