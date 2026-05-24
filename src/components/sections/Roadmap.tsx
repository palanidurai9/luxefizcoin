"use client";

import { CheckCircle2, Circle, ArrowRight } from "lucide-react";

export default function Roadmap() {

  const steps = [
    {
      phase: "PHASE 01",
      title: "Launch",
      status: "COMPLETED",
      statusColor: "text-neon-pink bg-neon-pink/10 border-neon-pink/30",
      icon: <CheckCircle2 className="w-5 h-5 text-neon-pink" />,
      items: [
        "Pump.fun fair launching setup",
        "Official website & assets deploy",
        "Social architecture configuration (X, Telegram)",
        "Organic community bootstrapping",
      ],
    },
    {
      phase: "PHASE 02",
      title: "Growth",
      status: "ACTIVE",
      statusColor: "text-purple-glow bg-purple-glow/10 border-purple-glow/30",
      icon: <div className="w-2.5 h-2.5 rounded-full bg-purple-glow animate-pulse" />,
      items: [
        "DexScreener profile optimization & validation",
        "High-fashion digital community campaigns",
        "Targeted creator & KOL partnerships",
        "Milestone holder acquisition campaign",
      ],
    },
    {
      phase: "PHASE 03",
      title: "Expansion",
      status: "PLANNING",
      statusColor: "text-[#d9d9d9]/60 bg-white/[0.03] border-white/10",
      icon: <Circle className="w-5 h-5 text-white/30" />,
      items: [
        "Raydium liquidity migration & burn locking",
        "CoinGecko & CoinMarketCap fast-track applications",
        "Premium boutique Web3 partnership announcements",
        "Initial luxury merchandise blueprint release",
      ],
    },
    {
      phase: "PHASE 04",
      title: "Future",
      status: "VISION",
      statusColor: "text-[#d9d9d9]/40 bg-white/[0.01] border-white/5",
      icon: <Circle className="w-5 h-5 text-white/20" />,
      items: [
        "Global community governance rollout",
        "Premium digital collectibles & apparel collection",
        "Cross-chain ecosystem expansion",
        "Next-generation Web3 luxury network",
      ],
    },
  ];

  return (
    <section id="roadmap" className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Background glow strip */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-neon-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-24 transition-all duration-700 transform opacity-100 translate-y-0"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-neon-pink" />
            <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-white/50">
              Future Path
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            Tactical <span className="text-gradient-pink-purple">Roadmap</span>
          </h2>
          
          <p className="mt-4 text-xs md:text-sm tracking-[0.15em] text-[#d9d9d9]/50 uppercase">
            Our milestone roadmap for scaling $LXFZ into a global luxury Web3 identity.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Line (Desktop) */}
          <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-white/5 -translate-x-[50%] hidden md:block" />
          
          {/* Vertical Connecting Line (Mobile) */}
          <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-white/5 md:hidden" />

          {/* Phase Cards */}
          <div className="space-y-16">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              
              return (
                <div key={step.phase} className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-center">
                  
                  {/* Left Column (Desktop spacing / Left Side content) */}
                  <div className={`md:col-span-5 flex md:justify-end ${isEven ? "md:order-1" : "md:order-3"}`}>
                    {!isEven ? (
                      // Display nothing for odd phases in desktop on this column (offset structure)
                      <div className="hidden md:block w-full" />
                    ) : (
                      // Desktop Left Phase Card
                      <div
                        className="w-full glassmorphism p-8 rounded-sm border border-white/5 border-opacity-30 relative hover:border-neon-pink/40 hover:shadow-neon-pink/5 transition-all duration-700 transform opacity-100 translate-x-0"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-mono font-bold tracking-[0.25em] text-neon-pink uppercase">{step.phase}</span>
                          <span className={`text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 rounded-sm border ${step.statusColor}`}>{step.status}</span>
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-wider uppercase mb-6">{step.title}</h3>
                        <ul className="space-y-3 font-sans text-xs md:text-sm text-[#d9d9d9]/60 tracking-wider">
                          {step.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                              <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-neon-pink flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Node Connector (Center) */}
                  <div className="md:col-span-2 flex justify-start md:justify-center items-center md:order-2 z-10 pl-2 md:pl-0">
                    <div
                      className={`w-9 h-9 rounded-sm border flex items-center justify-center bg-[#050505] transition-all duration-500 transform scale-100 opacity-100 ${
                        step.status === "COMPLETED"
                          ? "border-neon-pink shadow-neon-pink"
                          : step.status === "ACTIVE"
                          ? "border-purple-glow shadow-neon-purple"
                          : "border-white/10"
                      }`}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Right Column (Desktop Right Side content / Mobile text) */}
                  <div className={`col-span-1 md:col-span-5 pl-8 md:pl-0 flex md:justify-start ${isEven ? "md:order-3" : "md:order-1"}`}>
                    {isEven ? (
                      // Empty spacing in desktop for even card on right side
                      <div className="hidden md:block w-full" />
                    ) : (
                      // Desktop Right / Mobile Phase Card
                      <div
                        className="w-full glassmorphism p-8 rounded-sm border border-white/5 border-opacity-30 relative hover:border-purple-glow/40 hover:shadow-neon-purple/5 transition-all duration-700 transform opacity-100 translate-x-0"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-mono font-bold tracking-[0.25em] text-purple-glow uppercase">{step.phase}</span>
                          <span className={`text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 rounded-sm border ${step.statusColor}`}>{step.status}</span>
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-wider uppercase mb-6">{step.title}</h3>
                        <ul className="space-y-3 font-sans text-xs md:text-sm text-[#d9d9d9]/60 tracking-wider">
                          {step.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                              <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-purple-glow flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Mobile-only Fallback Card for Even nodes (since mobile needs all cards on right of the line) */}
                  <div className="md:hidden col-span-1 pl-8">
                    {isEven && (
                      <div
                        className="w-full glassmorphism p-8 rounded-sm border border-white/5 border-opacity-30 relative transition-all duration-700 transform opacity-100 translate-x-0"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-mono font-bold tracking-[0.25em] text-neon-pink uppercase">{step.phase}</span>
                          <span className={`text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 rounded-sm border ${step.statusColor}`}>{step.status}</span>
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-wider uppercase mb-6">{step.title}</h3>
                        <ul className="space-y-3 font-sans text-xs md:text-sm text-[#d9d9d9]/60 tracking-wider">
                          {step.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                              <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-neon-pink flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
