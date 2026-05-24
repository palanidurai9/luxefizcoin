"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, ShieldCheck } from "lucide-react";

export default function ContractAddress() {
  const [copied, setCopied] = useState(false);
  const contractAddress = "7xKXeLxfzOnSolanaNetworkGlow111111111111111";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy address:", err);
    }
  };

  return (
    <section id="contract" className="relative py-16 bg-[#050505] overflow-hidden">
      {/* Subtle radial glow background overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full bg-neon-pink/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glassmorphism p-6 md:p-8 rounded-sm border border-white/5 relative overflow-hidden flex flex-col items-center justify-between gap-6"
        >
          {/* Top Decorative Verification Badge */}
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.05)]">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase">
              Verified Smart Contract
            </span>
          </div>

          <div className="text-center max-w-lg">
            <h3 className="text-xl md:text-2xl font-display font-extrabold tracking-[0.15em] text-white uppercase">
              Contract Address
            </h3>
            <p className="mt-2 text-[10px] md:text-xs tracking-[0.2em] text-[#d9d9d9]/40 uppercase">
              Built transparently on the Solana blockchain.
            </p>
          </div>

          {/* Address Display Box */}
          <div className="w-full flex flex-col md:flex-row items-center gap-3 bg-black/40 border border-white/5 p-3 md:p-4 rounded-sm relative group hover:border-neon-pink/20 transition-all duration-300">
            <div className="flex-1 font-mono text-[10px] sm:text-xs md:text-sm text-[#d9d9d9]/80 break-all select-all text-center md:text-left tracking-wider">
              {contractAddress}
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="relative px-5 py-2.5 rounded-sm border border-white/10 hover:border-neon-pink hover:text-white bg-white/[0.02] hover:bg-neon-pink/10 transition-all duration-300 flex items-center justify-center gap-2 text-xs font-mono font-bold tracking-widest uppercase cursor-pointer w-full md:w-auto"
              aria-label="Copy contract address"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-1.5 text-emerald-400"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-1.5 text-white/70"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          <div className="text-[9px] font-mono tracking-widest text-[#d9d9d9]/30 uppercase text-center mt-1">
            Always double-check the contract address before sending transactions.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
