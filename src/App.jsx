import React, { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";

// Components
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ParticleWorld } from "./components/experience/ParticleWorld";
import { CinematicScene } from "./components/experience/CinematicScene";
import { MessiCursor } from "./components/experience/MessiCursor";
import { CursorProvider } from "./components/experience/CursorContext";

// Sections
import { Hero } from "./sections/Hero";
import { Childhood } from "./sections/Childhood";
import { BarcelonaEra } from "./sections/BarcelonaEra";
import { ArgentinaGlory } from "./sections/ArgentinaGlory";
import { TrophyMuseum } from "./sections/TrophyMuseum";
import { CareerStats } from "./sections/CareerStats";
import { Legacy } from "./sections/Legacy";

function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [prologueCompleted, setPrologueCompleted] = useState(false);

  useEffect(() => {
    if (!prologueCompleted) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.85,
      touchMultiplier: 1.8,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // ScrollSpy implementation for nav highlights
    const sections = ["hero", "childhood", "barcelona", "argentina", "trophies", "legacy"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      lenis.destroy();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prologueCompleted]);

  const handleNavClick = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  return (
    <CursorProvider>
      {/* Luxury Focus Cursor overlay layer */}
      <MessiCursor />

      {!prologueCompleted ? (
        <CinematicScene onComplete={() => setPrologueCompleted(true)} />
      ) : (
        <div className="relative min-h-screen bg-[#050505] text-on-surface overflow-x-hidden font-body-sans selection:bg-secondary selection:text-on-secondary">
          {/* Dynamic background atmospheric particle systems morphing by active section */}
          <ParticleWorld activeSection={activeSection} />

          {/* Global Navigation */}
          <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

          {/* Main Page Layout */}
          <main>
            {/* Hero Experience */}
            <Hero onEnterClick={() => handleNavClick("childhood")} />

            {/* Childhood Origins */}
            <Childhood />

            {/* Barcelona Golden Years */}
            <BarcelonaEra />

            {/* Argentina Glory */}
            <ArgentinaGlory />

            {/* Trophy Pantheon */}
            <TrophyMuseum />

            {/* Stats Metrics Dashboard */}
            <CareerStats />

            {/* Legacy Ending */}
            <Legacy />
          </main>

          {/* Footnote */}
          <Footer onNavClick={handleNavClick} />
        </div>
      )}
    </CursorProvider>
  );
}

export default App;

