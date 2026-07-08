import React, { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import * as THREE from "three";
import ballModel from "../../assets/Ball OBJ.obj";

function TransitionSoccerBall3D() {
  const groupRef = useRef(null);
  
  // Load the Wavefront OBJ model
  const obj = useLoader(OBJLoader, ballModel);

  // Traverse model to apply shiny white material with subtle panel details
  useEffect(() => {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: "#ffffff",
          roughness: 0.18,
          metalness: 0.1,
        });
      }
    });
  }, [obj]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Transition duration is 1.2s total
    const elapsedTime = state.clock.getElapsedTime();
    const progress = Math.min(elapsedTime / 1.2, 1); // clamp between 0 and 1

    // Diagonal roll: top-left (x: -8, y: 5.5) to bottom-right (x: 8, y: -5.5)
    groupRef.current.position.x = -8 + progress * 16;
    groupRef.current.position.y = 5.5 - progress * 11;
    
    // Spin rapidly as it rolls
    groupRef.current.rotation.y = -elapsedTime * 6;
    groupRef.current.rotation.z = -elapsedTime * 4;

    // Scale up to cover exactly 50% of the screen at the center (progress = 0.5) without clipping the camera inside
    const scaleFactor = Math.sin(progress * Math.PI); // ranges 0 -> 1 -> 0
    groupRef.current.scale.setScalar(0.25 + scaleFactor * 3.20);
  });

  return (
    <group ref={groupRef}>
      <primitive object={obj} />
    </group>
  );
}

export function PhotoViewer3D({ imageSrc, title, subtitle, description, onClose }) {
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const rotateX = useSpring(useMotionValue(0), { damping: 25, stiffness: 200 });
  const rotateY = useSpring(useMotionValue(0), { damping: 25, stiffness: 200 });

  useEffect(() => {
    // Stage 1: Transition ball sweeps in from left, covers screen, and rolls out right
    const contentTimeout = setTimeout(() => {
      setShowContent(true);
    }, 600); // Reveal card content when ball fully covers screen

    const transitionTimeout = setTimeout(() => {
      setIsTransitioning(false);
    }, 1200); // End transition sequence

    return () => {
      clearTimeout(contentTimeout);
      clearTimeout(transitionTimeout);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (isTransitioning) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    rotateX.set(-y * 30);
    rotateY.set(x * 30);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div 
      onClick={onClose}
      style={{ 
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        backgroundColor: "rgba(5, 5, 5, 0.85)"
      }}
      className="fixed inset-0 w-full h-full z-[9999] flex flex-col justify-center items-center select-none cursor-pointer p-6 overflow-hidden"
    >
      
      {/* 3D WebGL Football Transition Overlay (Using Ball OBJ.obj) */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 pointer-events-none w-full h-full"
          >
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ antialias: true }}>
              <ambientLight intensity={0.95} />
              <spotLight position={[5, 10, 5]} intensity={3.5} color="#ffffff" penumbra={1} />
              <directionalLight position={[-5, 5, -2]} intensity={0.8} />
              <pointLight position={[0, 0, 3]} intensity={1.2} />
              
              <Suspense fallback={null}>
                <TransitionSoccerBall3D />
              </Suspense>
            </Canvas>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content card modal (Fades in after the 3D ball covers the screen) */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center justify-center w-full h-full"
          >
            {/* Background glow flares */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
              <div className="absolute w-[400px] h-[400px] bg-primary/10 rounded-full blur-[140px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>

            {/* 3D Card Stage (Perfect Center) */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full max-w-sm flex items-center justify-center relative"
              style={{ perspective: 1000 }}
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="w-64 h-96 md:w-72 md:h-[420px] bg-[#111] border border-white/10 relative shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9)] overflow-hidden group"
              >
                {/* Frosted gloss reflection overlay */}
                <div 
                  style={{ transform: "translateZ(40px)" }}
                  className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none z-20"
                />

                {/* Inner silver/sky-blue border outline frame */}
                <div 
                  style={{ transform: "translateZ(10px)" }}
                  className="absolute inset-2 border border-primary/20 pointer-events-none z-10"
                />

                {/* Image */}
                <img 
                  src={imageSrc} 
                  alt={title} 
                  style={{ transform: "scale(1.02) translateZ(-5px)" }}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Label bottom plate */}
                <div 
                  style={{ transform: "translateZ(25px)" }}
                  className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-20"
                >
                  <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest">[ARCHIVE_SCAN]</span>
                  <span className="font-mono text-[8px] text-primary">{subtitle}</span>
                </div>
              </motion.div>
            </div>

            {/* Content description centered below card */}
            <div className="text-center space-y-2.5 max-w-sm mt-6 z-10">
              <span className="font-mono text-[9px] text-primary tracking-[0.25em] block uppercase">[3D INTERACTION]</span>
              <h3 className="font-display-serif text-xl text-on-surface uppercase tracking-wider">{title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light px-2">
                {description}
              </p>
            </div>

            {/* Close button */}
            <button 
              onClick={onClose}
              className="mt-8 font-mono text-[9px] text-neutral-500 hover:text-white tracking-[0.2em] border border-white/10 px-5 py-2 hover:bg-white/5 transition-all duration-300 z-10"
            >
              CLOSE INSPECTOR
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
