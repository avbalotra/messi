import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CinematicScene({ onComplete }) {
  const canvasRef = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Pulse cardiac sound wave simulator on canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let points = [];
    let count = 120;

    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight || 150;

    for (let i = 0; i < count; i++) {
      points.push({ x: (i / count) * canvas.width, y: canvas.height / 2 });
    }

    let pulseCycle = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pulseCycle += 0.08;

      ctx.strokeStyle = "rgba(116, 172, 223, 0.4)";
      ctx.shadowColor = "rgba(116, 172, 223, 0.6)";
      ctx.shadowBlur = 8;
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      points.forEach((p, idx) => {
        // Generate a classic cardiac wave pattern (ECG spike)
        let offset = 0;
        const normalizedCycle = pulseCycle % (Math.PI * 2);
        
        // Spike condition matching pulse cycle location
        const spikeStart = (canvas.width * 0.4);
        const spikeEnd = (canvas.width * 0.6);
        
        if (p.x > spikeStart && p.x < spikeEnd && Math.sin(normalizedCycle) > 0.8) {
          const mid = (spikeStart + spikeEnd) / 2;
          const dist = Math.abs(p.x - mid);
          offset = Math.sin((p.x - spikeStart) / (spikeEnd - spikeStart) * Math.PI * 3) * (canvas.height * 0.35) * (1 - dist / (w => w / 2)(spikeEnd - spikeStart));
        }

        if (idx === 0) ctx.moveTo(p.x, p.y + offset);
        else ctx.lineTo(p.x, p.y + offset);
      });

      ctx.stroke();
      ctx.shadowBlur = 0; // reset shadow
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Progression of the cinematic sequence
    const t1 = setTimeout(() => setStep(1), 2200); // Reveal "ONE CHILD"
    const t2 = setTimeout(() => setStep(2), 4400); // Reveal "ONE BALL"
    const t3 = setTimeout(() => setStep(3), 6600); // Reveal "ONE DESTINY"
    const t4 = setTimeout(() => onComplete(), 9000); // Transition to main hero

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#050505] flex flex-col justify-center items-center z-[999] overflow-hidden select-none">
      
      {/* Dynamic sound wave simulator */}
      <div className="absolute w-full max-w-lg h-36 top-[65%] opacity-40">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="rosario"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="text-center space-y-4"
          >
            <span className="font-mono text-[10px] text-neutral-600 tracking-[0.4em] uppercase block">ORIGIN ARCHIVE</span>
            <h2 className="font-display-serif text-3xl font-light tracking-widest text-neutral-400">ROSARIO, 1987</h2>
          </motion.div>
        )}

        {step === 1 && (
          <motion.h1
            key="child"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display-serif text-4xl md:text-6xl font-light text-on-surface uppercase tracking-widest"
          >
            ONE CHILD.
          </motion.h1>
        )}

        {step === 2 && (
          <motion.h1
            key="ball"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display-serif text-4xl md:text-6xl font-light text-secondary uppercase tracking-widest"
          >
            ONE BALL.
          </motion.h1>
        )}

        {step === 3 && (
          <motion.h1
            key="destiny"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display-serif text-4xl md:text-6xl font-light text-[#74ACDF] uppercase tracking-widest"
          >
            ONE DESTINY.
          </motion.h1>
        )}
      </AnimatePresence>

      {/* Skip Button */}
      <button 
        onClick={onComplete}
        className="absolute bottom-10 right-10 font-mono text-[9px] text-neutral-500 hover:text-white tracking-[0.2em] border border-white/10 px-4 py-2 hover:bg-white/5 transition-all duration-300"
      >
        SKIP PROLOGUE
      </button>

    </div>
  );
}
