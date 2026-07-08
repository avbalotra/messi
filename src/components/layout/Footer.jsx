import React from "react";

export function Footer({ onNavClick }) {
  return (
    <footer className="bg-surface-dim border-t border-white/5 py-stack-lg px-margin-desktop shadow-[0_-20px_50px_rgba(233,195,73,0.02)] relative z-20">
      <div className="flex flex-col items-center gap-stack-md text-center max-w-4xl mx-auto">
        <button 
          onClick={() => onNavClick("hero")}
          className="font-display-serif text-5xl md:text-6xl text-secondary hover:text-white transition-colors duration-500 tracking-tighter"
        >
          MESSI
        </button>
        <p className="font-body-sans text-sm text-tertiary/50 italic max-w-lg">
          "Some players play football. Some players redefine it."
        </p>
        <div className="flex flex-wrap justify-center gap-8 text-xs font-label-caps tracking-widest text-tertiary/40">
          <a href="#" className="hover:text-secondary transition-colors">The Rosario Foundation</a>
          <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-secondary transition-colors">Archival Credits</a>
        </div>
        <div className="w-12 h-[1px] bg-white/10 my-2"></div>
        <p className="font-mono text-[10px] text-tertiary/30">
          © 2026 MESSI: The Immortal Journey. A Cinematic Digital Museum.
        </p>
      </div>
    </footer>
  );
}
