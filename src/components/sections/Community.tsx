"use client";

import { motion } from "framer-motion";
import { MessageSquareCode, BarChart3, TrendingUp, Send } from "lucide-react";

export default function Community() {
  const socials = [
    {
      name: "X / Twitter",
      label: "FOLLOW @LUXEFIZ",
      desc: "Get real-time announcements, luxury digital campaigns, and community highlights.",
      icon: (
        <svg className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      href: "https://x.com/LXFZonSOL",
      glowColor: "group-hover:border-white/30 group-hover:shadow-white/5",
      badge: "Announcements",
    },
    {
      name: "Telegram Hub",
      label: "JOIN COMMUNITY",
      desc: "Engage with core holders, participate in discussions, and connect directly with the founders.",
      icon: <Send className="w-8 h-8 text-[#0088cc] group-hover:scale-110 transition-transform duration-300" />,
      href: "#", // Placeholder as requested
      glowColor: "group-hover:border-sky-500/30 group-hover:shadow-sky-500/5",
      badge: "Core Chat",
    },
    {
      name: "Instagram",
      label: "VIEW DIGITAL EDITORIALS",
      desc: "Explore high-fashion luxury digital assets, 3D renderings, and lifestyle branding.",
      icon: (
        <svg className="w-8 h-8 text-purple-glow group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
      href: "https://www.instagram.com/luxefizcoin/",
      glowColor: "group-hover:border-purple-glow/50 group-hover:shadow-neon-purple/20",
      badge: "Lifestyle Media",
    },
    {
      name: "Pump.fun",
      label: "TRADE $LXFZ",
      desc: "Monitor transaction pools, verify token liquidity metrics, and view real-time market charts.",
      icon: <BarChart3 className="w-8 h-8 text-[#00ffcc] group-hover:scale-110 transition-transform duration-300" />,
      href: "https://join.pump.fun/HSag/jqaukllv",
      glowColor: "group-hover:border-emerald-500/30 group-hover:shadow-emerald-500/5",
      badge: "Liquidity Pool",
    },
    {
      name: "DexScreener",
      label: "TRACK MARKETS",
      desc: "Monitor real-time trading statistics, custom candlestick charts, and historical volumes.",
      icon: <TrendingUp className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform duration-300" />,
      href: "#", // Future-ready placeholder
      glowColor: "group-hover:border-amber-500/30 group-hover:shadow-amber-500/5",
      badge: "Live Charts",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="community" className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Grid background mesh overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Glow highlight */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-neon-pink/5 blur-[150px] pointer-events-none" />

      <div className="max-w-[90rem] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <MessageSquareCode className="w-4 h-4 text-neon-pink animate-pulse" />
            <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-white/50">
              COMMUNITY NODE
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            Join The <span className="text-gradient-pink-purple">Movement</span>
          </h2>
          
          <p className="mt-4 text-xs md:text-sm tracking-[0.15em] text-[#d9d9d9]/50 uppercase leading-relaxed">
            Enter our digital hubs and participate in the next era of luxury Web3 culture.
          </p>
        </div>

        {/* Social Grid (5 items) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glassmorphism p-6 rounded-sm border border-white/5 flex flex-col justify-between group h-80 transition-all duration-300 relative ${social.glowColor}`}
            >
              <div>
                {/* Header details */}
                <div className="flex items-center justify-between mb-8">
                  <span className="px-2 py-0.5 text-[8px] font-mono tracking-widest font-bold border border-white/10 text-white/40 group-hover:text-white group-hover:border-white/20 rounded-sm uppercase transition-colors">
                    {social.badge}
                  </span>
                  <div className="p-2.5 bg-white/[0.01] border border-white/5 group-hover:border-white/10 rounded-sm transition-all duration-300">
                    {social.icon}
                  </div>
                </div>

                {/* Social Name */}
                <h3 className="text-base md:text-lg font-display font-bold text-white tracking-wider uppercase">
                  {social.name}
                </h3>

                {/* Description */}
                <p className="mt-4 text-[11px] tracking-wider text-[#d9d9d9]/55 leading-relaxed font-sans">
                  {social.desc}
                </p>
              </div>

              {/* Action trigger button */}
              <div className="mt-8 border-t border-white/5 pt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest text-white/30 group-hover:text-white/60 transition-colors uppercase">
                  {social.label}
                </span>
                <span className="text-white/20 group-hover:text-white transition-colors">&rarr;</span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
