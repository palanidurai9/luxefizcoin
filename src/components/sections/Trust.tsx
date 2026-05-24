"use client";

import { motion } from "framer-motion";
import { ShieldAlert, CheckCircle2 } from "lucide-react";

export default function Trust() {
  const trustPoints = [
    {
      title: "Community Driven",
      desc: "Completely focused on organic growth, long-term luxury digital branding, and high-fashion creator collaborations.",
    },
    {
      title: "No Buy/Sell Tax",
      desc: "Features a clean 0% transaction tax structure, allowing participants to acquire and exchange tokens without friction.",
    },
    {
      title: "Solana Powered",
      desc: "Leverages the fast, energy-efficient, and low-fee Solana blockchain for rapid trades and high liquidity stability.",
    },
    {
      title: "Open Community",
      desc: "Built transparently for Web3 culture creators, collectors, and early believers sharing a collective luxury future.",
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
    <section id="trust" className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-neon-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <ShieldAlert className="w-4 h-4 text-purple-glow animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-white/50">
              CORE PHILOSOPHY
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            Built With <span className="text-gradient-pink-purple">Transparency</span>
          </h2>
          
          <p className="mt-4 text-xs md:text-sm tracking-[0.15em] text-[#d9d9d9]/50 uppercase leading-relaxed">
            A premium, reliable digital movement built on sustainable Web3 standards.
          </p>
        </div>

        {/* Value Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {trustPoints.map((point) => (
            <motion.div
              key={point.title}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="glassmorphism p-6 rounded-sm border border-white/5 hover:border-neon-pink/20 transition-all duration-300 flex flex-col justify-between h-64 group relative overflow-hidden"
            >
              {/* Internal Accent Glow */}
              <div className="absolute -left-12 -top-12 w-24 h-24 rounded-full bg-neon-pink/2 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />

              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-neon-pink group-hover:scale-110 transition-transform duration-300 flex-shrink-0" />
                <div>
                  <h3 className="text-sm md:text-base font-display font-bold text-white tracking-wider uppercase">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-xs tracking-wider text-[#d9d9d9]/60 leading-relaxed font-sans">
                    {point.desc}
                  </p>
                </div>
              </div>

              {/* Status bar */}
              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[9px] font-mono tracking-widest text-[#d9d9d9]/30 uppercase group-hover:text-neon-pink/70 transition-colors">
                <span>Verified Status</span>
                <span>Active</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
