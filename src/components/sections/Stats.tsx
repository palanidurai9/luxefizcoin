"use client";

import { useEffect, useState } from "react";
import { Activity, Users, Flame, Percent, Cpu } from "lucide-react";


interface CounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function Counter({ value, duration = 1500, prefix = "", suffix = "", decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const endValue = value;

    const timer = setInterval(() => {
      const timePassed = Date.now() - startTime;
      const progress = Math.min(timePassed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const current = easeProgress * endValue;
      
      setCount(current);

      if (progress >= 1) {
        clearInterval(timer);
        setCount(endValue);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export default function Stats() {

  const statsData = [
    {
      label: "MARKET CAP",
      value: 12.5,
      prefix: "$",
      suffix: "M",
      decimals: 1,
      icon: <Activity className="w-5 h-5 text-neon-pink" />,
      glowClass: "shadow-neon-pink/10 hover:shadow-neon-pink/20 hover:border-neon-pink/40",
    },
    {
      label: "TOTAL HOLDERS",
      value: 18402,
      prefix: "",
      suffix: "",
      decimals: 0,
      icon: <Users className="w-5 h-5 text-purple-glow" />,
      glowClass: "shadow-neon-purple/10 hover:shadow-neon-purple/20 hover:border-purple-glow/40",
    },
    {
      label: "24H VOLUME",
      value: 4.2,
      prefix: "$",
      suffix: "M",
      decimals: 1,
      icon: <Flame className="w-5 h-5 text-neon-pink" />,
      glowClass: "shadow-neon-pink/10 hover:shadow-neon-pink/20 hover:border-neon-pink/40",
    },
    {
      label: "LIQUIDITY",
      value: 2.1,
      prefix: "$",
      suffix: "M",
      decimals: 1,
      icon: <Percent className="w-5 h-5 text-purple-glow" />,
      glowClass: "shadow-neon-purple/10 hover:shadow-neon-purple/20 hover:border-purple-glow/40",
    },
  ];

  return (
    <section id="stats" className="relative py-24 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Background glow strip */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-neon-pink/20 to-transparent blur-md" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <div
              key={stat.label}
              style={{
                transitionDelay: `${idx * 100}ms`,
              }}
              className={`glassmorphism p-8 rounded-sm transition-all duration-700 transform flex flex-col justify-between group h-44 ${stat.glowClass} opacity-100 translate-y-0`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#d9d9d9]/50 uppercase">
                  {stat.label}
                </span>
                <div className="p-2 bg-white/[0.02] border border-white/5 rounded-sm group-hover:border-white/10 transition-colors">
                  {stat.icon}
                </div>
              </div>
              
              <div className="mt-4">
                <h3 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-wide">
                  <Counter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </h3>
                <div className="flex items-center gap-1.5 mt-2">
                  <Cpu className="w-3 h-3 text-white/30" />
                  <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase">
                    Solana Network Live
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
