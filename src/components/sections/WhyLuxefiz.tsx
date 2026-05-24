"use client";

import { Sparkles, Users2, ShieldAlert } from "lucide-react";

export default function WhyLuxefiz() {

  const features = [
    {
      title: "Luxury Driven",
      description: "Premium branding and futuristic digital identity engineered for collectors of aesthetic value.",
      icon: <Sparkles className="w-6 h-6 text-neon-pink group-hover:scale-110 transition-transform duration-300" />,
      tag: "BRANDING",
      glowColor: "group-hover:border-neon-pink/50 group-hover:shadow-neon-pink/20",
      accentLine: "bg-neon-pink",
    },
    {
      title: "Community Powered",
      description: "Built by believers, creators, and developers. A transparent digital movement with shared value.",
      icon: <Users2 className="w-6 h-6 text-purple-glow group-hover:scale-110 transition-transform duration-300" />,
      tag: "Ecosystem",
      glowColor: "group-hover:border-purple-glow/50 group-hover:shadow-neon-purple/20",
      accentLine: "bg-purple-glow",
    },
    {
      title: "Future Ready",
      description: "Designed for the next generation of Web3 culture, blending high art, fashion, and Solana speed.",
      icon: <ShieldAlert className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />,
      tag: "CULTURE",
      glowColor: "group-hover:border-white/30 group-hover:shadow-white/5",
      accentLine: "bg-white",
    },
  ];

  return (
    <section id="features" className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute top-1/3 left-10 w-[2px] h-[200px] bg-gradient-to-b from-neon-pink/30 to-transparent blur-[1px]" />
      <div className="absolute bottom-1/3 right-10 w-[2px] h-[200px] bg-gradient-to-t from-purple-glow/30 to-transparent blur-[1px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-20 transition-all duration-700 transform opacity-100 translate-y-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/5 rounded-full bg-white/[0.01] mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-glow animate-pulse" />
            <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-white/50">
              Core Pillars
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            Why <span className="text-gradient-pink-purple">Luxefiz?</span>
          </h2>
          
          <p className="mt-4 text-xs md:text-sm tracking-[0.15em] text-[#d9d9d9]/50 uppercase">
            Establishing the blueprint for digital prestige.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              style={{
                transitionDelay: `${idx * 150}ms`,
              }}
              className={`glassmorphism p-10 rounded-sm border border-white/5 flex flex-col justify-between group relative transition-all duration-700 transform h-96 hover:-translate-y-1.5 ${
                feature.glowColor
              } opacity-100 translate-y-0`}
            >
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 w-full h-[1px] ${feature.accentLine} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              
              <div>
                {/* Tech tag & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[9px] font-mono tracking-[0.25em] text-[#d9d9d9]/40 uppercase">
                    {feature.tag}
                  </span>
                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded-sm group-hover:border-white/10 transition-all duration-300">
                    {feature.icon}
                  </div>
                </div>

                {/* Card Title */}
                <h3 className="text-xl md:text-2xl font-display font-bold text-white tracking-wider uppercase group-hover:text-white transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Card Description */}
                <p className="mt-4 text-xs md:text-sm tracking-[0.12em] text-[#d9d9d9]/60 leading-relaxed font-sans">
                  {feature.description}
                </p>
              </div>

              {/* Bottom decorative details */}
              <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
                <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase">
                  0{idx + 1} {'// LXFZ_CORE'}
                </span>
                <span className="w-1.5 h-1.5 bg-white/20 group-hover:bg-neon-pink rounded-full transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
