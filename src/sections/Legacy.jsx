import React from "react";

export function Legacy() {
  return (
    <section id="legacy" className="relative h-[90vh] flex items-center justify-center bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background desaturated crowd bokeh overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-fixed bg-center opacity-15 grayscale pointer-events-none"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1000')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none" />

      <div className="relative z-10 text-center max-w-5xl px-margin-mobile mx-auto flex flex-col justify-center items-center h-full">
        {/* Large Cinematic Typography */}
        <div className="space-y-6">
          <div className="text-xs font-mono text-secondary tracking-widest">[THE ETERNAL VERDICT]</div>
          
          <h2 className="typography-display text-4xl md:text-7xl text-on-surface uppercase">
            Some players play football. <br />
            <span className="font-normal italic text-secondary">Some players redefine it.</span>
          </h2>

          <p className="font-body-sans text-sm md:text-base text-neutral-500 max-w-lg mx-auto leading-relaxed pt-6">
            Lionel Messi's journey is not merely a record of statistics or trophies, but an immortal narrative of human grace, resilience, and the quiet pursuit of sporting perfection.
          </p>
        </div>
      </div>
    </section>
  );
}
