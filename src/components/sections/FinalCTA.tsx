"use client";

import Image from "next/image";

export default function FinalCTA() {

  return (
    <section id="buy" className="relative min-h-[70vh] flex items-center justify-center overflow-hidden py-32">
      {/* City skyline background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta_bg.png"
          alt="Cyberpunk City Skyline"
          fill
          className="object-cover opacity-35"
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
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        
        {/* Visual node */}
        <div
          className="w-12 h-[1px] bg-white/20 mb-8 transition-all duration-700 transform scale-x-100 opacity-100"
        />

        {/* Cinematic Headline */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[0.15em] text-white leading-tight uppercase transition-all duration-700 transform opacity-100 translate-y-0"
        >
          WE AREN&apos;T JUST A COIN.
        </h2>

        <h2
          style={{ transitionDelay: "150ms" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-[0.18em] text-gradient-pink-purple mt-2 uppercase leading-none drop-shadow-neon-pink transition-all duration-700 transform opacity-100 translate-y-0"
        >
          WE ARE A MOVEMENT.
        </h2>

        {/* Subtext */}
        <p
          style={{ transitionDelay: "300ms" }}
          className="mt-6 text-xs md:text-sm tracking-[0.2em] text-[#d9d9d9]/60 uppercase max-w-xl transition-all duration-700 transform opacity-100 translate-y-0"
        >
          Join the believers shaping the next frontier of Web3 prestige. Acquire your piece of the movement today.
        </p>

        {/* Buttons */}
        <div
          style={{ transitionDelay: "450ms" }}
          className="mt-12 flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center transition-all duration-700 transform opacity-100 translate-y-0"
        >
          <a
            href="https://join.pump.fun/HSag/jqaukllv"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 text-center text-xs font-bold tracking-[0.25em] uppercase text-black bg-white hover:bg-transparent hover:text-white border border-white transition-all duration-300 rounded-sm hover:shadow-neon-pink/40"
          >
            Buy $LXFZ
          </a>
          <a
            href="#community"
            className="px-10 py-4 text-center text-xs font-bold tracking-[0.25em] uppercase text-white bg-transparent border border-white/20 hover:border-purple-glow hover:text-white transition-all duration-300 rounded-sm hover:shadow-neon-purple"
          >
            Join Telegram
          </a>
        </div>

      </div>
    </section>
  );
}
