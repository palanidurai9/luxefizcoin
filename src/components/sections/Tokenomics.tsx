"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Coins, ShieldCheck, Flame, Users2, Activity, Sparkles } from "lucide-react";

export default function Tokenomics() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const tokenAllocation = [
    {
      title: "Community & Ecosystem",
      percentage: 60,
      amount: "600,000,000 $LXFZ",
      desc: "Allocated toward community growth, ecosystem expansion, and future digital engagement initiatives.",
      color: "#ff1493", // Neon Pink
      glowClass: "shadow-neon-pink/10 border-neon-pink/40 hover:border-neon-pink",
      dashArray: "301.6 502.6",
      dashOffset: "0",
      icon: <Users2 className="w-5 h-5 text-neon-pink" />,
    },
    {
      title: "Liquidity Pool",
      percentage: 30,
      amount: "300,000,000 $LXFZ",
      desc: "Allocated to liquidity provisioning for trading stability, transaction performance, and market accessibility.",
      color: "#b000ff", // Purple Glow
      glowClass: "shadow-purple-glow/10 border-purple-glow/40 hover:border-purple-glow",
      dashArray: "150.8 502.6",
      dashOffset: "-301.6",
      icon: <Activity className="w-5 h-5 text-purple-glow" />,
    },
    {
      title: "Marketing & Brand Growth",
      percentage: 10,
      amount: "100,000,000 $LXFZ",
      desc: "Reserved for digital marketing, brand collaborations, high-fashion creator partnerships, and community awareness.",
      color: "#d9d9d9", // Metallic Silver
      glowClass: "shadow-white/5 border-white/20 hover:border-white",
      dashArray: "50.3 502.6",
      dashOffset: "-452.4",
      icon: <Sparkles className="w-5 h-5 text-[#d9d9d9]" />,
    },
  ];

  return (
    <section id="tokenomics" className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background radial overlays */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-glow/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-neon-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 mb-6">
            <Coins className="w-4 h-4 text-neon-pink animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase text-white/50">
              SUPPLY STRUCTURE
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            Luxury <span className="text-gradient-pink-purple">Tokenomics</span>
          </h2>

          <p className="mt-4 text-xs md:text-sm tracking-wider text-[#d9d9d9]/60 leading-relaxed font-sans max-w-2xl">
            LuxefizCoin is a community-driven digital asset focused on branding, culture, and Web3 engagement. Built transparently with sustainability in mind.
          </p>
        </div>

        {/* Top Information Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Stat 1: Total Supply */}
          <div className="p-6 bg-white/[0.01] border border-white/5 glassmorphism rounded-sm flex items-center justify-between shadow-[0_0_15px_rgba(255,255,255,0.01)] hover:border-white/10 transition-colors">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 uppercase">Total Supply</span>
              <h4 className="text-lg md:text-xl font-display font-extrabold text-white uppercase mt-1 tracking-wider">
                1,000,000,000
              </h4>
            </div>
            <Coins className="w-6 h-6 text-white/20" />
          </div>

          {/* Stat 2: Network */}
          <div className="p-6 bg-white/[0.01] border border-white/5 glassmorphism rounded-sm flex items-center justify-between shadow-[0_0_15px_rgba(255,255,255,0.01)] hover:border-white/10 transition-colors">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 uppercase">Network Protocol</span>
              <h4 className="text-lg md:text-xl font-display font-extrabold text-white uppercase mt-1 tracking-wider">
                Solana
              </h4>
            </div>
            <ShieldCheck className="w-6 h-6 text-white/20" />
          </div>

          {/* Stat 3: Transaction Tax */}
          <div className="p-6 bg-white/[0.01] border border-white/5 glassmorphism rounded-sm flex items-center justify-between shadow-[0_0_15px_rgba(255,255,255,0.01)] hover:border-neon-pink/20 transition-colors">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#d9d9d9]/40 uppercase">Transaction Tax</span>
              <h4 className="text-lg md:text-xl font-display font-extrabold text-neon-pink uppercase mt-1 tracking-wider">
                0% Buy / 0% Sell
              </h4>
            </div>
            <Flame className="w-6 h-6 text-neon-pink/20" />
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Chart Display Area (left) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] flex items-center justify-center">
              
              {/* Donut Chart SVG */}
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full transform -rotate-90 select-none drop-shadow-[0_0_15px_rgba(5,5,5,0.8)]"
              >
                <defs>
                  <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base background ring */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="transparent"
                  stroke="rgba(255,255,255,0.02)"
                  strokeWidth="12"
                />

                {/* Interactive Allocation Segments */}
                {tokenAllocation.map((alloc, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const isAnyHovered = hoveredIdx !== null;
                  const opacity = isAnyHovered ? (isHovered ? 1.0 : 0.25) : 0.75;
                  const strokeWidth = isHovered ? 18 : 12;

                  return (
                    <circle
                      key={alloc.title}
                      cx="100"
                      cy="100"
                      r="80"
                      fill="transparent"
                      stroke={alloc.color}
                      strokeWidth={strokeWidth}
                      strokeDasharray={alloc.dashArray}
                      strokeDashoffset={alloc.dashOffset}
                      strokeLinecap="round"
                      style={{
                        transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                        opacity,
                        cursor: "pointer",
                      }}
                      filter={isHovered ? "url(#glow-effect)" : undefined}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    />
                  );
                })}
              </svg>

              {/* Inside center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#d9d9d9]/40 uppercase">
                  Total Supply
                </span>
                <span className="text-xl md:text-2xl font-display font-extrabold text-white mt-1 tracking-wider">
                  1,000,000,000
                </span>
                <span className="text-[9px] font-mono tracking-widest text-neon-pink bg-neon-pink/10 border border-neon-pink/20 px-2 py-0.5 mt-2 rounded-sm uppercase">
                  $LXFZ
                </span>
              </div>
            </div>
          </div>

          {/* Details Content Cards (right) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Allocation Interactive List */}
            {tokenAllocation.map((alloc, idx) => {
              const isHovered = hoveredIdx === idx;
              
              return (
                <motion.div
                  key={alloc.title}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  whileHover={{ x: 6 }}
                  className={`p-6 border rounded-sm transition-all duration-300 glassmorphism relative group cursor-pointer ${
                    isHovered 
                      ? alloc.glowClass + " shadow-[0_0_20px_rgba(255,255,255,0.02)]" 
                      : "border-white/5"
                  }`}
                >
                  {/* Color segment identifier left bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-sm transition-all duration-300"
                    style={{ 
                      backgroundColor: alloc.color, 
                      boxShadow: isHovered ? `0 0 15px ${alloc.color}` : "none" 
                    }}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/[0.02] border border-white/5 rounded-sm group-hover:border-white/10 transition-colors">
                        {alloc.icon}
                      </div>
                      <h3 className="text-sm md:text-base font-display font-bold text-white tracking-wider uppercase">
                        {alloc.title}
                      </h3>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-mono font-bold px-2 py-0.5 rounded-sm"
                        style={{ backgroundColor: `${alloc.color}15`, color: alloc.color, border: `1px solid ${alloc.color}30` }}
                      >
                        {alloc.percentage}%
                      </span>
                      <span className="text-xs font-mono tracking-widest text-[#d9d9d9]/50">
                        {alloc.amount}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs tracking-wider text-[#d9d9d9]/60 font-sans leading-relaxed">
                    {alloc.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
