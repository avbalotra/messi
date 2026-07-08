import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "../components/experience/MagneticButton";

export function Hero({ onEnterClick }) {
  const bgRef = useRef(null);
  const [morphStep, setMorphStep] = useState(0);
  const morphWords = ["THE BOY", "THE PLAYER", "THE LEGEND", "THE IMMORTAL"];

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!bgRef.current) return;
      const moveX = (e.clientX - window.innerWidth / 2) * 0.015;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.015;
      bgRef.current.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Text morphing sequence: loop through words then lock on final step
    const interval = setInterval(() => {
      setMorphStep((prev) => {
        if (prev < morphWords.length) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 1000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-background">
      {/* Background Asset */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          ref={bgRef}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out grayscale opacity-60 scale-105"
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSjnY9eMQ5mJat6vs6ndj6RMVMOOtfzEbxU3ocjuNNRXXiZpNBURD0LFwQdnwmMJtgbrMNzsPtHUzvivubCxdcA1Kt6W4hMHqeioS7YvftHwrdflaBbCENf3YrliOGI5syeJivWVB_mjUZ3Ois_gD8yedckZktu65ZBW_Gcw5-jlw6tZBn7lZ0oPfyzv1otRnbHUulrShxLsGGi7l_I4fnGiJog9Py_iCr5TiftC9OsDaazbWQnwNJ8kFwzmI6i0ItycsR7pS6EExC')" 
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-5xl mx-auto flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="block font-label-caps text-[10px] text-secondary mb-4 tracking-[0.4em]"
        >
          A DIGITAL FOOTBALL ODYSSEY
        </motion.span>
        
        <div className="min-h-[220px] md:min-h-[300px] flex items-center justify-center my-6">
          <AnimatePresence mode="wait">
            {morphStep < morphWords.length ? (
              <motion.h2
                key={morphWords[morphStep]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="typography-display text-primary uppercase text-3xl md:text-5xl"
              >
                {morphWords[morphStep]}
              </motion.h2>
            ) : (
              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="typography-display text-on-surface uppercase leading-none"
              >
                MESSI <br className="md:hidden"/> <span className="text-secondary italic">THE ETERNAL</span> <br/> NUMBER 10
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {morphStep >= morphWords.length && (
          <>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="font-display-serif text-lg md:text-2xl text-on-surface/60 max-w-2xl mx-auto italic mb-12"
            >
              "One Child. One Ball. One Destiny."
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 items-center"
            >
              <MagneticButton onClick={onEnterClick}>
                <span 
                  data-cursor="hover" 
                  data-cursor-text="ENTER"
                  className="px-10 py-4 bg-on-background text-background font-label-caps text-xs tracking-widest hover:bg-primary transition-all duration-500 active:scale-95 group flex items-center gap-3 rounded-none"
                >
                  ENTER THE MUSEUM
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </MagneticButton>
              
              <button 
                data-cursor="hover" 
                data-cursor-text="WATCH"
                className="px-10 py-4 border border-white/20 font-label-caps text-xs tracking-widest hover:bg-white/5 transition-all duration-500 glass-panel rounded-none"
              >
                WATCH LEGACY FILM
              </button>
            </motion.div>
          </>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20">
        <span className="font-label-caps text-[10px] text-on-surface/40 tracking-[0.3em]">SCROLL TO EXPLORE</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent animate-pulse" />
      </div>

      {/* Side Coordinates & Indicators */}
      <div className="hidden lg:flex absolute left-margin-desktop top-1/2 -translate-y-1/2 flex-col gap-8 z-20">
        <div className="flex flex-col items-center gap-2">
          <span className="font-label-caps text-[9px] text-primary rotate-90 origin-center translate-y-4">EST. 1987</span>
          <div className="w-[1px] h-8 bg-primary/30" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-label-caps text-[9px] text-on-surface/40 rotate-90 origin-center translate-y-4">COORDS</span>
          <div className="w-[1px] h-8 bg-on-surface/10" />
        </div>
      </div>
    </section>
  );
}
