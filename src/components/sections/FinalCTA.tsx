"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FinalCTA() {
  return (
    <section id="buy" className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-32 border-t border-white/5">
      {/* City skyline background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta_bg.png"
          alt="Cyberpunk City Skyline"
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
        {/* Dark radial and vertical overlays to blend the image into background black */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050505_95%)]" />
      </div>

      {/* Glow highlight spheres */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-neon-pink/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-60 h-60 rounded-full bg-purple-glow/10 blur-[110px] pointer-events-none" />

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        
        {/* Visual node line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-16 h-[1px] bg-white/20 mb-10 origin-center"
        />

        {/* Cinematic Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[0.15em] text-white leading-tight uppercase"
        >
          WE AREN&apos;T JUST A COIN.
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-[0.18em] text-gradient-pink-purple mt-2 uppercase leading-none drop-shadow-neon-pink"
        >
          WE ARE A MOVEMENT.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mt-8 text-xs md:text-sm tracking-[0.2em] text-[#d9d9d9]/60 uppercase max-w-xl leading-relaxed"
        >
          Join the believers shaping the next frontier of Web3 prestige. Acquire your piece of the movement today.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
          className="mt-12 flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center"
        >
          <a
            href="https://join.pump.fun/HSag/jqaukllv"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 text-center text-xs font-bold tracking-[0.25em] uppercase text-white bg-neon-pink/10 hover:bg-neon-pink border border-neon-pink/40 hover:border-neon-pink rounded-sm glassmorphism transition-all duration-300 shadow-[0_0_15px_rgba(255,20,147,0.1)] hover:shadow-[0_0_25px_rgba(255,20,147,0.4)]"
          >
            Buy $LXFZ
          </a>
          <a
            href="#community"
            className="px-10 py-4 text-center text-xs font-bold tracking-[0.25em] uppercase text-white bg-purple-glow/5 hover:bg-purple-glow border border-purple-glow/30 hover:border-purple-glow rounded-sm glassmorphism transition-all duration-300 shadow-[0_0_15px_rgba(176,0,255,0.05)] hover:shadow-[0_0_25px_rgba(176,0,255,0.3)]"
          >
            Join Community
          </a>
        </motion.div>

      </div>
    </section>
  );
}
