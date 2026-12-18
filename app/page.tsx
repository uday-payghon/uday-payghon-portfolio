import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Credentials } from "@/components/credentials";
import { CyberBackground } from "@/components/cyber-background";
import { EarthIntro } from "@/components/EarthIntro";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { LiveClients } from "@/components/live-clients";
import { Navbar } from "@/components/navbar";
import { PricingSection } from "@/components/pricing-section";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:border focus:border-cyan-300 focus:bg-[#05070d] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-cyan-200"
      >
        Skip to content
      </a>
      <EarthIntro />
      <main className="relative min-h-screen overflow-hidden">
        <CyberBackground />
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <LiveClients />
        <PricingSection />
        <Experience />
        <Credentials />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
