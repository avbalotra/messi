import React, { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { timelineEvents } from "../data/timeline";

export function ArgentinaGlory() {
  const bgRef = useRef(null);
  const [showTrophy, setShowTrophy] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!bgRef.current) return;
      const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
      bgRef.current.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Reveal World Cup trophy after 2.5 seconds of scrolling/viewing
    const timeout = setTimeout(() => setShowTrophy(true), 2500);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section id="argentina" className="relative bg-[#050505] overflow-hidden border-t border-white/5 z-10 w-full">
      
      {/* Act IV Climax Chapter Intro */}
      <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background image & gradient masks */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10"></div>
          <div 
            ref={bgRef}
            className="w-full h-full bg-cover bg-center transition-transform duration-300 ease-out opacity-40" 
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBaNT3VI2phRX5KO1PsJ_9K7GJNRMnKSBIG0Yyq1F0KpX6Cx2No2ShEDMTRQ69oUB7gmULB1vevxzQvryGtLGccvbFz8Xx4J8-uAGBz86PRu7UpbSwaVLhDZVyb3P99KlJmnIcXWrZJ0dXD5lXrvG7sFhK7GiVkg15vVh5bLZoAbyWqCTEjJge08u6S2ODGJvcESMFR76TW6egRWbpO3Zj9xO5uOf47eZ6JlW7b_TK_BZ1wHNuKgrkH13-xlfO9_5jSGEh8Kepb8VKw')" 
            }}
          />
        </div>

        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-4xl">
          <AnimatePresence mode="wait">
            {!showTrophy ? (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <span className="font-mono text-xs text-[#74ACDF] tracking-widest block uppercase">[ACT IV — THE IMPOSSIBLE DREAM]</span>
                <h1 className="typography-display text-4xl md:text-7xl text-on-surface uppercase leading-none">
                  THE ONE THING <br/> HE DIDN'T HAVE.
                </h1>
              </motion.div>
            ) : (
              <motion.div
                key="trophy"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <span className="font-mono text-xs text-secondary tracking-[0.3em] block uppercase">DECEMBER 18, 2022</span>
                <h1 className="typography-display text-5xl md:text-8xl text-secondary uppercase leading-none">
                  A WORLD CUP.
                </h1>
                <p className="font-body-sans text-sm md:text-base text-neutral-400 max-w-lg mx-auto leading-relaxed pt-4">
                  The crowning achievement. The final, golden piece of the puzzle that elevated Lionel Messi to absolute footballing immortality.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="py-24 px-margin-desktop bg-surface-dim relative max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-12 gap-gutter">
          {/* Header */}
          <div className="col-span-12 md:col-span-5 mb-stack-md">
            <h2 className="font-display-serif text-4xl md:text-6xl text-on-background mb-stack-sm leading-tight uppercase">
              The Path <br/><span className="text-[#74ACDF] italic">of Redemption</span>
            </h2>
            <p className="font-body-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
              Resilience built through pain, pressure, and the ultimate realization of destiny.
            </p>
          </div>

          {/* Timeline Cards */}
          <div className="col-span-12 md:col-span-7 space-y-6 relative">
            <div className="absolute left-0 md:left-[-16px] top-0 bottom-0 w-[2px] timeline-gradient opacity-30"></div>
            
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                data-cursor="journey"
                data-cursor-text="JOURNEY"
                className={`glass-panel p-6 rounded-none group hover:border-primary/45 transition-all duration-500 relative ${
                  event.featured ? "border border-secondary/50 shadow-lg shadow-secondary/5" : ""
                }`}
              >
                {event.featured && (
                  <div className="absolute top-4 right-4 text-secondary">
                    <Star size={20} fill="#e9c349" />
                  </div>
                )}
                <div className="flex flex-col sm:flex-row gap-6">
                  <div 
                    style={{ 
                      "--glow-color": event.color === "#e9c349" ? "rgba(233, 195, 73, 0.4)" : event.color === "#97ccfe" ? "rgba(151, 204, 254, 0.4)" : "rgba(255, 180, 171, 0.4)"
                    }}
                    className="w-full sm:w-40 h-28 overflow-hidden shrink-0 border border-white/10 transition-all duration-500 group-hover:shadow-[0_0_20px_var(--glow-color)] group-hover:border-[var(--glow-color)]"
                  >
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono text-secondary uppercase tracking-wider">{event.category}</span>
                      <span className="text-[10px] font-mono text-neutral-500">{event.date}</span>
                    </div>
                    <h4 className="text-lg font-normal mb-1 font-display-serif text-on-surface">{event.title}</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Celebrate Visual Essay Section */}
      <div className="relative h-[614px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div 
            className="bg-cover bg-fixed bg-center w-full h-full opacity-35" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD4l9AI2YQfBNxyUTx5Ug2xqVcwxLu24emDIzjHdEibgJyFUpNn3kw6B14F8wBItXPB2MvXk7P_ABb1QyMHPlWhxX-qgBnBsd7I2fySw_XB4rqSJ1r6qCwTue1ghdiNcxL1g4O6QZ4T-iJA4jVZmargDUXWkw1_FszejKYJknx11JnjSaWc4vGjDGCcDu16xI32KiN020d8f7EnlYTifJ8d4LntpUNjsDx4SBMnBRHTFn5lOgXO1-dXKgxOmVbfvr4rRPn_c8GSEJrT')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]"></div>
        </div>
        <div className="relative z-10 w-full text-center px-margin-desktop max-w-4xl mx-auto">
          <blockquote className="font-display-serif text-2xl md:text-4xl italic text-on-surface mb-stack-sm leading-relaxed">
            "I knew God was going to give it to me. I had a feeling that this was the one."
          </blockquote>
          <cite className="font-label-caps text-xs text-secondary-fixed-dim tracking-[0.3em] not-italic">— LIONEL MESSI</cite>
        </div>
      </div>

    </section>
  );
}
