import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { statistics } from "../data/statistics";

export function CareerStats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="py-24 bg-surface-container-lowest border-t border-b border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {statistics.map((stat, index) => (
            <div key={index} className="flex flex-col items-center space-y-4">
              <span className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase block">
                {stat.label}
              </span>
              
              {/* Stat Counter with tabular nums to prevent jitter */}
              <div 
                data-cursor="record"
                data-cursor-text="RECORD"
                className="font-display-serif font-bold text-5xl md:text-6xl text-secondary select-none font-variant-numeric-tabular-nums cursor-crosshair"
              >
                <CounterTrigger value={stat.value} trigger={isInView} suffix={stat.suffix} />
              </div>

              {/* Progress Line */}
              <div className="w-full max-w-[200px] bg-white/5 h-[2px] mt-2 relative overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${stat.percent}%` } : { width: 0 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-primary h-full shadow-[0_0_10px_rgba(151,204,254,0.4)]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CounterTrigger({ value, trigger, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let startTimestamp = null;
    const duration = 2000;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [value, trigger]);

  return <span>{count}{suffix}</span>;
}
