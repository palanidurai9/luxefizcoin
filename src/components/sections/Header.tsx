"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Why Luxefiz", href: "#features" },
    { name: "Tokenomics", href: "#tokenomics" },
    { name: "Roadmap", href: "#roadmap" },
    { name: "Community", href: "#community" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 animate-fade-in-up ${
          scrolled
            ? "py-4 bg-[#050505]/75 backdrop-blur-md border-b border-white/5"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="font-display font-extrabold text-xl md:text-2xl tracking-[0.15em] text-white group-hover:text-neon-pink transition-colors">
              LUXEFIZ
            </span>
            <span className="px-2 py-0.5 text-[10px] font-mono tracking-widest font-bold bg-neon-pink/10 border border-neon-pink/30 text-neon-pink rounded-sm">
              $LXFZ
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium tracking-[0.2em] text-[#d9d9d9]/70 hover:text-white transition-colors relative py-1 uppercase"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden md:block">
            <a
              href="https://join.pump.fun/HSag/jqaukllv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold tracking-[0.2em] uppercase rounded-sm border border-neon-pink/40 bg-neon-pink/5 hover:bg-neon-pink hover:text-white hover:border-neon-pink shadow-neon-pink/10 hover:shadow-neon-pink transition-all duration-300 group"
            >
              Buy $LXFZ
              <ArrowUpRight className="ml-2 w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#d9d9d9] hover:text-white transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-x-0 top-[72px] z-40 md:hidden bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 py-8 px-6 flex flex-col gap-6 transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-[0.25em] text-[#d9d9d9]/70 hover:text-white transition-colors uppercase py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
        </div>
        <a
          href="https://join.pump.fun/HSag/jqaukllv"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center justify-center w-full py-4 text-xs font-bold tracking-[0.2em] uppercase rounded-sm border border-neon-pink bg-neon-pink/10 text-white shadow-neon-pink/20 hover:bg-neon-pink transition-all duration-300"
        >
          Buy $LXFZ
          <ArrowUpRight className="ml-2 w-4 h-4" />
        </a>
      </div>
    </>
  );
}
