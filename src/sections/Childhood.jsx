import React, { useState } from "react";
import { motion } from "framer-motion";
import childhoodImg from "../assets/messi 👽.jpeg";
import { PhotoViewer3D } from "../components/experience/PhotoViewer3D";

export function Childhood() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [showInspector, setShowInspector] = useState(false);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5; // range -0.5 to 0.5
    const y = (clientY - top) / height - 0.5;
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  return (
    <section 
      id="childhood" 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative py-24 md:py-36 px-margin-desktop bg-[#050505] overflow-hidden border-t border-white/5 z-10"
    >
      {/* Structural layout grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Photo Depth Fragment */}
        <div className="col-span-12 md:col-span-6 flex justify-start relative h-[45vh] md:h-[60vh]">
          {/* Main Photo Container with 3D depth tilt */}
          <div 
            style={{
              transform: `perspective(1000px) rotateY(${coords.x * 15}deg) rotateX(${-coords.y * 15}deg)`,
              transition: "transform 0.25s ease-out",
              transformStyle: "preserve-3d"
            }}
            onClick={() => setShowInspector(true)}
            data-cursor="remember"
            data-cursor-text="REMEMBER"
            className="w-full h-full max-w-md bg-surface-container relative overflow-hidden border border-neutral-800 rounded-none group cursor-pointer"
          >
            {/* Interactive Paper texture offset */}
            <div 
              style={{
                transform: `translate(${coords.x * -12}px, ${coords.y * -12}px) translateZ(20px)`,
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "20px 20px"
              }}
              className="absolute inset-0 z-20 pointer-events-none opacity-40"
            />
            
            <img 
              src={childhoodImg} 
              alt="Rosario Childhood Lionel Messi" 
              style={{
                transform: `scale(1.05) translate(${coords.x * 8}px, ${coords.y * 8}px) translateZ(-10px)`
              }}
              className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-300 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <div className="absolute bottom-4 left-4 text-[10px] font-mono text-neutral-500 z-20">
              [ROSARIO_ARGENTINA_1987]
            </div>
          </div>
        </div>

        {/* Right Side: Memory Fragments Editorial Prose */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-6 flex flex-col justify-center space-y-8 pl-0 md:pl-12"
        >
          <div className="text-xs font-mono text-secondary tracking-widest">[ACT II — THE BOY FROM ROSARIO]</div>
          
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-500">ROSARIO, ARGENTINA</h3>
            <p className="typography-display text-4xl md:text-5xl text-on-surface leading-none">
              Before stadiums. <br/>
              Before trophies. <br/>
              Before history.
            </p>
          </div>

          <p className="max-w-md text-sm md:text-base text-neutral-400 font-normal leading-relaxed">
            There was only a boy and a dream. Running across clay pitches, dribbling past bricks, battling growth constraints with a ball glued to his feet. Every step in Rosario was a fragment of code building the greatest database of soccer talent the world would ever witness.
          </p>
        </motion.div>

      </div>

      {/* 3D Archive Photo Viewer modal */}
      {showInspector && (
        <PhotoViewer3D 
          imageSrc={childhoodImg}
          title="ROSARIO ARCHIVE"
          subtitle="EST. 1987"
          description="A physical look at the original childhood documentation, cataloging the early beginnings of Lionel Messi in Rosario, Argentina."
          onClose={() => setShowInspector(false)} 
        />
      )}
    </section>
  );
}
