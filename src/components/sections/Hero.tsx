"use client";

import FloatingCoin from "../FloatingCoin";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-pink/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-purple-glow/10 blur-[120px] pointer-events-none animate-pulse-slow" />

      {/* Hero Grid Container */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        {/* Text Area */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left order-2 lg:order-1">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-[1px] bg-neon-pink" />
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase text-neon-pink">
              Solana Blockchain Asset
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-[0.1em] text-white leading-tight uppercase">
            Luxury Meets <br />
            <span className="text-gradient-pink-purple drop-shadow-neon-pink">Web3</span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-sm md:text-base tracking-[0.15em] text-[#d9d9d9]/70 leading-relaxed font-sans max-w-lg">
            Community Powered. <br />
            Built on Solana. <br />
            Driven by the Future.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 max-w-md">
            <a
              href="https://join.pump.fun/HSag/jqaukllv"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-4 px-8 text-center text-xs font-bold tracking-[0.25em] uppercase text-black bg-white hover:bg-transparent hover:text-white border border-white transition-all duration-300 rounded-sm shadow-white/5 hover:shadow-neon-pink/40"
            >
              Buy $LXFZ
            </a>
            <a
              href="#community"
              className="flex-1 py-4 px-8 text-center text-xs font-bold tracking-[0.25em] uppercase text-white bg-transparent border border-white/20 hover:border-purple-glow hover:text-white transition-all duration-300 rounded-sm hover:shadow-neon-purple"
            >
              Join Community
            </a>
          </div>
        </div>

        {/* 3D Model Area */}
        <div className="lg:col-span-6 h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center order-1 lg:order-2 relative">
          {/* Neon Glow Rings Behind Coin */}
          <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full border border-neon-pink/10 animate-ping [animation-duration:4s] pointer-events-none" />
          <div className="absolute w-[220px] h-[220px] md:w-[320px] md:h-[320px] rounded-full border border-purple-glow/15 animate-pulse pointer-events-none" />
          
          <FloatingCoin />
        </div>
      </div>

      {/* Floating indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-[#d9d9d9]/40 hover:text-white transition-colors">
          Scroll Down
        </span>
        <div className="animate-bounce">
          <ArrowDown className="w-4 h-4 text-[#d9d9d9]/40" />
        </div>
      </div>
    </section>
  );
}
