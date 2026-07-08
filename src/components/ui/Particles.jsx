import React, { useEffect, useState } from "react";

export function Particles({ count = 40 }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const size = Math.random() * 3 + 1;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 8;
      const opacity = Math.random() * 0.4 + 0.1;
      // alternate between sky blue and gold
      const color = i % 2 === 0 ? "#97ccfe" : "#e9c349";

      items.push({
        id: i,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}vw`,
          top: `${top}vh`,
          opacity: opacity,
          backgroundColor: color,
          "--duration": `${duration}s`,
          "--delay": `${delay}s`,
        }
      });
    }
    setParticles(items);
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none filter blur-[1px] animate-particle"
          style={p.style}
        />
      ))}
    </div>
  );
}
