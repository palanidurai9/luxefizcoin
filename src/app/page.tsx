import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import WhyLuxefiz from "@/components/sections/WhyLuxefiz";
import Tokenomics from "@/components/sections/Tokenomics";
import Roadmap from "@/components/sections/Roadmap";
import Community from "@/components/sections/Community";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import ParticleBackground from "@/components/ParticleBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-[#d9d9d9] overflow-x-hidden">
      {/* Background Particles */}
      <ParticleBackground />

      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <Hero />
      <Stats />
      <About />
      <WhyLuxefiz />
      <Tokenomics />
      <Roadmap />
      <Community />
      <FinalCTA />

      {/* Footer Disclaimer & Info */}
      <Footer />
    </main>
  );
}
