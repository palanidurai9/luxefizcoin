"use client";

import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-[10%] w-[1px] bg-white/[0.02]" />
      <div className="absolute top-0 bottom-0 right-[10%] w-[1px] bg-white/[0.02]" />

      {/* Glow highlight */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-glow/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text/Story Content */}
          <div
            className="lg:col-span-6 flex flex-col justify-center transition-all duration-700 transform opacity-100 translate-y-0"
          >
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase text-neon-pink">
                THE NARRATIVE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
            </div>

            {/* Section Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-[0.1em] text-white uppercase leading-tight">
              What is <br />
              <span className="text-gradient-metallic">Luxefiz?</span>
            </h2>

            {/* Story Paragraphs */}
            <div className="mt-8 space-y-6 text-sm md:text-base tracking-[0.12em] text-[#d9d9d9]/70 leading-relaxed font-sans">
              <p
                style={{ transitionDelay: "100ms" }}
                className="transition-all duration-700 transform opacity-100 translate-y-0"
              >
                Luxefiz is not just a memecoin. It is a luxury-driven digital movement powered by community and built for the next era of Web3 culture. We bridge the gap between high-end digital aesthetics and the raw speed of the Solana blockchain.
              </p>

              <p
                style={{ transitionDelay: "200ms" }}
                className="transition-all duration-700 transform opacity-100 translate-y-0"
              >
                Born from the fusion of high-fashion editorial visual styles and modern cryptocurrency culture, $LXFZ serves as an identity for collectors, creators, and visionaries who value visual excellence and decentralized technology.
              </p>

              <p
                style={{ transitionDelay: "300ms" }}
                className="transition-all duration-700 transform opacity-100 translate-y-0"
              >
                Our core philosophy centers on aesthetic integrity, transparent community building, and long-term expansion within the digital luxury ecosystem. No fake promises, no cartoon mascots—just pure design and a solid decentralized community.
              </p>
            </div>

            {/* Quote Block */}
            <div
              style={{ transitionDelay: "400ms" }}
              className="mt-8 p-6 border-l-2 border-neon-pink bg-white/[0.01] glassmorphism rounded-r-sm transition-all duration-700 transform opacity-100 translate-x-0"
            >
              <p className="text-xs md:text-sm font-mono tracking-widest text-white uppercase italic">
                &ldquo;WE ARE REDEFINING THE AESTHETIC LAWS OF CRYPTO CULTURE. LUXEFIZ IS THE NEW STANDARD FOR PREMIUM DIGITAL MOVEMENT.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Image Content */}
          <div
            style={{ transitionDelay: "200ms" }}
            className="lg:col-span-6 relative flex justify-center transition-all duration-1000 transform opacity-100 scale-100"
          >
            {/* Futuristic double frames */}
            <div className="absolute inset-0 border border-white/5 translate-x-4 translate-y-4 rounded-sm pointer-events-none" />
            <div className="absolute -inset-1 border border-neon-pink/20 -translate-x-1.5 -translate-y-1.5 rounded-sm blur-[2px] pointer-events-none" />
            
            {/* The Image */}
            <div className="relative w-full aspect-square max-w-[480px] overflow-hidden rounded-sm border border-white/10 shadow-neon-pink/5 hover:border-neon-pink/40 hover:shadow-neon-pink/10 transition-all duration-500 group">
              {/* Glossy Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60 z-10" />
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/5 via-transparent to-purple-glow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              
              <Image
                src="/images/about_hero.png"
                alt="Luxefiz Cyberpunk Fashion Artwork"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Corner tech indicators */}
              <div className="absolute top-3 left-3 z-20 w-3 h-3 border-t border-l border-white/30" />
              <div className="absolute top-3 right-3 z-20 w-3 h-3 border-t border-r border-white/30" />
              <div className="absolute bottom-3 left-3 z-20 w-3 h-3 border-b border-l border-white/30" />
              <div className="absolute bottom-3 right-3 z-20 w-3 h-3 border-b border-r border-white/30" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
