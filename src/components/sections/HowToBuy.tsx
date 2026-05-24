"use client";

import { motion } from "framer-motion";
import { HelpCircle, ArrowRightLeft } from "lucide-react";

export default function HowToBuy() {
  const steps = [
    {
      num: "01",
      title: "Install Phantom Wallet",
      desc: "Download and set up Phantom Wallet (available on Desktop or Mobile) to securely access the Solana ecosystem.",
      icon: (
        // Custom Phantom ghost-like SVG icon
        <svg className="w-8 h-8 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 2.21.72 4.25 1.94 5.92.34.46.73.88 1.16 1.25.75.64 1.7.99 2.7.99.78 0 1.54-.22 2.2-.64l1.32-.83c.43-.27.94-.41 1.46-.41.52 0 1.03.14 1.46.41l1.32.83c.66.42 1.42.64 2.2.64.99 0 1.95-.35 2.7-.99.43-.37.82-.79 1.16-1.25C21.28 16.25 22 14.21 22 12c0-5.52-4.48-10-10-10zm-3.5 11c-.83 0-1.5-.67-1.5-1.5S7.67 10 8.5 10s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm7 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
      ),
      glow: "group-hover:border-indigo-500/40 group-hover:shadow-indigo-500/10",
    },
    {
      num: "02",
      title: "Acquire SOL",
      desc: "Purchase Solana (SOL) from a major exchange (e.g. Coinbase or Binance) and transfer it directly to your newly created wallet address.",
      icon: (
        // Standard Solana gradient logo waves SVG
        <svg className="w-8 h-8 text-[#9945FF]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.3 17.5h16.2c.4 0 .7.3.7.7v1.6c0 .4-.3.7-.7.7H4.3c-.4 0-.7-.3-.7-.7v-1.6c0-.4.3-.7.7-.7zm16.2-7.8H4.3c-.4 0-.7-.3-.7-.7V7.4c0-.4.3-.7.7-.7h16.2c.4 0 .7.3.7.7v1.6c0 .4-.3.7-.7.7zm0-5.2H4.3c-.4 0-.7-.3-.7-.7V2.2c0-.4.3-.7.7-.7h16.2c.4 0 .7.3.7.7v1.6c0 .4-.3.7-.7.7z" />
        </svg>
      ),
      glow: "group-hover:border-purple-glow/40 group-hover:shadow-purple-glow/10",
    },
    {
      num: "03",
      title: "Swap SOL for $LXFZ",
      desc: "Connect your wallet and swap SOL for LuxefizCoin ($LXFZ) instantly using Pump.fun or Raydium.",
      icon: <ArrowRightLeft className="w-8 h-8 text-neon-pink" />,
      glow: "group-hover:border-neon-pink/40 group-hover:shadow-neon-pink/10",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="how-to-buy" className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Background Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Decorative Glow */}
      <div className="absolute top-1/3 right-1/10 w-96 h-96 rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 mb-6">
            <HelpCircle className="w-4 h-4 text-neon-pink animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-white/50">
              ONBOARDING GUIDE
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase">
            How To Buy <span className="text-gradient-pink-purple">$LXFZ</span>
          </h2>
          
          <p className="mt-4 text-xs md:text-sm tracking-[0.15em] text-[#d9d9d9]/50 uppercase leading-relaxed">
            Follow this simple onboarding guide to swap Solana for LuxefizCoin.
          </p>
        </div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {steps.map((step) => (
            <motion.div
              key={step.num}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className={`glassmorphism p-8 rounded-sm border border-white/5 flex flex-col justify-between group relative overflow-hidden transition-all duration-300 ${step.glow}`}
            >
              {/* Card Accent Glow on Hover */}
              <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-white/2 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

              <div>
                {/* Step Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl font-mono font-extrabold text-white/10 group-hover:text-white/25 transition-colors">
                    {step.num}
                  </span>
                  <div className="p-3 bg-white/[0.01] border border-white/5 group-hover:border-white/10 rounded-sm transition-all duration-300 shadow-[inset_0_0_15px_rgba(255,255,255,0.01)]">
                    {step.icon}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-wider uppercase">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="mt-4 text-xs tracking-wider text-[#d9d9d9]/60 leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>

              {/* Step Footer Connection */}
              <div className="mt-8 pt-6 border-t border-white/5 text-[9px] font-mono tracking-widest text-white/20 uppercase group-hover:text-white/40 transition-colors">
                Secure & Fast Swap
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
