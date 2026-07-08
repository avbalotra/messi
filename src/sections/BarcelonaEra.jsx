import React, { useState } from "react";
import { motion } from "framer-motion";
import barcelonaImg from "../assets/Messi.jpeg";
import { PhotoViewer3D } from "../components/experience/PhotoViewer3D";

export function BarcelonaEra() {
  const [showInspector, setShowInspector] = useState(false);

  return (
    <section id="barcelona" className="relative py-24 md:py-36 px-margin-desktop bg-[#050505] overflow-hidden border-t border-white/5 z-10">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-12 gap-8 items-center">
        {/* Left Side: Asymmetric Image Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-6 flex justify-end relative h-[45vh] md:h-[60vh] order-2 md:order-2"
        >
          <div 
            onClick={() => setShowInspector(true)}
            data-cursor="hover"
            data-cursor-text="VIEW"
            className="w-full h-full max-w-md bg-surface-container relative overflow-hidden border border-neutral-800 rounded-none group cursor-pointer"
          >
            <img 
              src={barcelonaImg} 
              alt="Lionel Messi Barcelona" 
              className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-[10px] font-mono text-neutral-500">
              [CAMP_NOU_BARCELONA_SPAIN]
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-6 flex flex-col justify-center space-y-6 order-1 md:order-1 pr-0 md:pr-12"
        >
          <div className="text-xs font-mono text-primary tracking-wider">[BEAT_02: THE GOLDEN ERA]</div>
          <h2 className="typography-display text-4xl md:text-6xl text-on-surface">
            La Masia & <br />
            <span className="font-normal italic text-primary">European Hegemony</span>
          </h2>
          <p className="max-w-md text-sm md:text-base text-neutral-400 font-normal leading-relaxed">
            The growth at Barcelona was unparalleled. From signing a contract on a paper napkin to leading the greatest club team ever assembled. Under Pep Guardiola, Messi became the epicenter of tactical revolution.
          </p>
          <p className="max-w-md text-sm md:text-base text-neutral-400 font-light leading-relaxed">
            Four Champions League titles, ten La Liga crowns, and a historic sextuple. The period was marked by breathtaking individual runs, magical free kicks, and the legendary MSN trident that tore through European defenses.
          </p>
        </motion.div>
      </div>

      {showInspector && (
        <PhotoViewer3D 
          imageSrc={barcelonaImg}
          title="CAMP NOU ARCHIVE"
          subtitle="2004 - 2021"
          description="A physical look at the original Barcelona registry plate, celebrating the greatest era in the club's history."
          onClose={() => setShowInspector(false)} 
        />
      )}
    </section>
  );
}
