"use client";

import { useState } from "react";
import { Landmark } from "lucide-react";

export default function Tokenomics() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const tokenAllocation = [
    {
      title: "Community Allocation",
      percentage: 60,
      amount: "600,000,000 $LXFZ",
      desc: "Distributed to supporters, creators, and contributors via organic rewards.",
      color: "#ff1493", // Pink
      glowClass: "shadow-neon-pink/10 hover:border-neon-pink/50",
      dashArray: "301.6 502.6",
      dashOffset: "0",
    },
    {
      title: "Liquidity Pool",
      percentage: 30,
      amount: "300,000,000 $LXFZ",
      desc: "100% locked on launch to guarantee trust, stability, and trade speed.",
      color: "#c000ff", // Purple
      glowClass: "shadow-neon-purple/10 hover:border-purple-glow/50",
      dashArray: "150.8 502.6",
      dashOffset: "-301.6",
    },
    {
      title: "Marketing & Ecosystem",
      percentage: 10,
      amount: "100,000,000 $LXFZ",
      desc: "Reserved for high-fashion partnerships, brand collaborations, and tech expansions.",
      color: "#d9d9d9", // Silver
      glowClass: "shadow-white/5 hover:border-white/30",
      dashArray: "50.3 502.6",
      dashOffset: "-452.4",
    },
  ];

  return (
    <section id="tokenomics" className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-neon-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div
          className="max-w-2xl mb-20 text-left transition-all duration-700 transform opacity-100 translate-y-0"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-[1px] bg-purple-glow" />
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase text-purple-glow">
              DISTRIBUTION MODEL
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            Luxury <span className="text-gradient-metallic">Tokenomics</span>
          </h2>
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
                {/* SVG Filter for Glow Effect */}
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
                <span className="text-xl md:text-2xl font-display font-extrabold text-white mt-1">
                  1 BILLION
                </span>
                <span className="text-[9px] font-mono tracking-widest text-neon-pink bg-neon-pink/10 border border-neon-pink/20 px-2 py-0.5 mt-2 rounded-sm uppercase">
                  $LXFZ
                </span>
              </div>
            </div>
          </div>

          {/* Details Content Cards (right) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Supply Summary Card */}
            <div
              style={{ transitionDelay: "100ms" }}
              className="p-6 border border-white/5 bg-white/[0.01] glassmorphism rounded-sm flex items-center justify-between transition-all duration-700 transform opacity-100 translate-y-0"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-sm">
                  <Landmark className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-widest text-[#d9d9d9]/50 uppercase">Network Protocol</h4>
                  <p className="text-sm font-display font-bold text-white tracking-wider uppercase mt-0.5">Solana Blockchain</p>
                </div>
              </div>
              <div className="text-right">
                <h4 className="text-xs font-mono tracking-widest text-[#d9d9d9]/50 uppercase">Burn Fee</h4>
                <p className="text-sm font-display font-bold text-neon-pink tracking-wider uppercase mt-0.5">0% (Pure Value)</p>
              </div>
            </div>

            {/* Allocation Interactive List */}
            {tokenAllocation.map((alloc, idx) => {
              const isHovered = hoveredIdx === idx;
              
              return (
                <div
                  key={alloc.title}
                  style={{ transitionDelay: `${(idx + 2) * 100}ms` }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`p-6 border rounded-sm transition-all duration-300 glassmorphism relative group cursor-pointer transform ${
                    isHovered 
                      ? alloc.glowClass + " border-opacity-100 translate-x-2" 
                      : "border-white/5 border-opacity-30"
                  } opacity-100 translate-y-0`}
                >
                  {/* Color segment identifier left bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-sm"
                    style={{ backgroundColor: alloc.color }}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-white/30">0{idx + 1}</span>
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
                      <span className="text-xs font-mono tracking-widest text-white/50">
                        {alloc.amount}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs tracking-wider text-[#d9d9d9]/60 font-sans leading-relaxed">
                    {alloc.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
