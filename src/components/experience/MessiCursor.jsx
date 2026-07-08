import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { useCursor } from "./CursorContext";

export function MessiCursor() {
  const { cursorVariant, cursorText, setVariant } = useCursor();
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobile, setIsMobile] = useState(true);
  const canvasRef = useRef(null);

  // Position tracking using MotionValues
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring physics for elegant inertia and photographic focus delay
  const springConfig = { damping: 45, stiffness: 220, mass: 0.8 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Velocity tracking for stretching reaction
  const velX = useVelocity(cursorX);
  const velY = useVelocity(cursorY);

  // Compute scale based on velocity (stretch cursor when moving fast)
  const speed = useTransform(
    [velX, velY],
    ([latestVelX, latestVelY]) => {
      const v = Math.sqrt(latestVelX * latestVelX + latestVelY * latestVelY);
      return Math.min(1 + v / 2000, 1.45);
    }
  );

  // Compute rotation angle based on movement direction
  const angle = useTransform(
    [velX, velY],
    ([latestVelX, latestVelY]) => {
      return Math.atan2(latestVelY, latestVelX) * (180 / Math.PI);
    }
  );

  // Counter-rotate the label text to keep it upright when the cursor stretches
  const counterRotate = useTransform(angle, (a) => -a);

  useEffect(() => {
    // Check if touch device
    const checkDevice = () => {
      setIsMobile(
        window.matchMedia("(max-width: 768px)").matches || 
        "ontouchstart" in window || 
        navigator.maxTouchPoints > 0
      );
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);

    const handleMouseMove = (e) => {
      // Find closest magnetic target for magnetic pull attraction (8-12px snap)
      const magneticTarget = e.target.closest("[data-magnetic]");
      if (magneticTarget) {
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Attract toward center by 20% of distance
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        
        mouseX.set(centerX + dx * 0.78);
        mouseY.set(centerY + dy * 0.78);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };

    const handleScrollSpy = () => {
      const sections = ["hero", "childhood", "barcelona", "argentina", "trophies", "legacy"];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        const variant = target.getAttribute("data-cursor");
        const text = target.getAttribute("data-cursor-text") || "";
        setVariant(variant, text);
      } else {
        setVariant("default", "");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScrollSpy);
    document.addEventListener("mouseover", handleMouseOver);

    // Canvas particle trail initialization
    const canvas = canvasRef.current;
    if (canvas && !isMobile) {
      const ctx = canvas.getContext("2d");
      let particles = [];
      let animationFrameId;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Add particle at current cursor spring position
        if (cursorX.get() > 0 && cursorY.get() > 0) {
          particles.push({
            x: cursorX.get(),
            y: cursorY.get(),
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            alpha: 0.65,
            size: Math.random() * 2.2 + 0.8
          });
        }

        // Limit count
        if (particles.length > 25) {
          particles.shift();
        }

        // Render particles based on active section theme
        particles.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.025;
          if (p.alpha <= 0) return;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

          let color = "rgba(255, 255, 255, ";
          if (activeSection === "childhood") {
            // Gold dust
            color = "rgba(180, 140, 100, ";
          } else if (activeSection === "barcelona") {
            // Tactical blue
            color = "rgba(151, 204, 254, ";
          } else if (activeSection === "argentina") {
            // Celebration gold
            color = "rgba(233, 195, 73, ";
          } else if (activeSection === "trophies") {
            // Silver/Gold spotlight
            color = "rgba(233, 195, 73, ";
          } else if (activeSection === "legacy") {
            // Pure white star
            color = "rgba(255, 255, 255, ";
          }

          ctx.fillStyle = color + p.alpha + ")";
          ctx.fill();
        });

        animationFrameId = requestAnimationFrame(render);
      };
      render();

      return () => {
        window.removeEventListener("resize", resize);
        cancelAnimationFrame(animationFrameId);
      };
    }

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScrollSpy);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, cursorX, cursorY, setVariant, isMobile, activeSection]);

  if (isMobile) return null;

  // Custom colors and border styles based on active section (Act I - VI)
  let coreAccentColor = "rgba(151, 204, 254, 0.95)"; // Argentina sky blue
  let glowColorClass = "shadow-[0_0_12px_rgba(255,255,255,0.15)]";

  if (activeSection === "childhood") {
    coreAccentColor = "rgba(180, 140, 100, 0.95)";
    glowColorClass = "shadow-[0_0_12px_rgba(180,140,100,0.2)]";
  } else if (activeSection === "barcelona") {
    coreAccentColor = "rgba(151, 204, 254, 0.95)";
    glowColorClass = "shadow-[0_0_12px_rgba(151,204,254,0.2)]";
  } else if (activeSection === "argentina") {
    coreAccentColor = "rgba(233, 195, 73, 0.95)";
    glowColorClass = "shadow-[0_0_15px_rgba(233,195,73,0.3)]";
  } else if (activeSection === "trophies") {
    coreAccentColor = "rgba(233, 195, 73, 0.95)";
    glowColorClass = "shadow-[0_0_15px_rgba(233,195,73,0.35)]";
  } else if (activeSection === "legacy") {
    coreAccentColor = "rgba(255, 255, 255, 0.95)";
    glowColorClass = "shadow-[0_0_10px_rgba(255,255,255,0.1)]";
  }

  // Outer Ring Framer Motion Variants
  const outerVariants = {
    default: {
      width: 32,
      height: 32,
      borderRadius: "50%",
      backgroundColor: "rgba(255, 255, 255, 0.02)",
      borderColor: activeSection === "trophies" ? "rgba(233, 195, 73, 0.45)" : "rgba(255, 255, 255, 0.45)",
      backdropFilter: "blur(2px)",
    },
    hover: {
      width: 74,
      height: 74,
      borderRadius: "50%",
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      borderColor: activeSection === "argentina" ? "rgba(233, 195, 73, 0.55)" : "rgba(255, 255, 255, 0.25)",
      backdropFilter: "blur(6px)",
      boxShadow: "0 0 20px rgba(255, 255, 255, 0.1)",
    },
    inspect: {
      width: 82,
      height: 82,
      borderRadius: "50%",
      backgroundColor: "rgba(233, 195, 73, 0.04)",
      borderColor: "rgba(233, 195, 73, 0.7)",
      backdropFilter: "blur(8px)",
      boxShadow: "0 0 25px rgba(233, 195, 73, 0.35)",
    },
    remember: {
      width: 78,
      height: 78,
      borderRadius: "50%",
      backgroundColor: "rgba(180, 140, 100, 0.04)",
      borderColor: "rgba(180, 140, 100, 0.7)",
      backdropFilter: "blur(6px)",
      boxShadow: "0 0 22px rgba(180, 140, 100, 0.3)",
    },
    journey: {
      width: 76,
      height: 76,
      borderRadius: "50%",
      backgroundColor: "rgba(151, 204, 254, 0.04)",
      borderColor: "rgba(151, 204, 254, 0.7)",
      backdropFilter: "blur(6px)",
      boxShadow: "0 0 22px rgba(151, 204, 254, 0.3)",
    },
    record: {
      width: 74,
      height: 74,
      borderRadius: "0px", // precision crosshair scanner
      backgroundColor: "rgba(255, 255, 255, 0.01)",
      borderColor: "rgba(255, 255, 255, 0.55)",
      backdropFilter: "blur(3px)",
    }
  };

  const currentVariant = outerVariants[cursorVariant] ? cursorVariant : "default";

  return (
    <>
      {/* Layer 3: Trailing Memory Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[9998] select-none"
      />

      {/* Layer 1: Outer Glass Ring (The Legacy Ring) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          scaleX: speed, // Stretch based on movement velocity
          rotate: angle, // Align stretch with direction angle
        }}
        variants={outerVariants}
        animate={currentVariant}
        transition={{ type: "tween", ease: "backOut", duration: 0.35 }}
        className={`fixed top-0 left-0 border pointer-events-none z-[9999] flex items-center justify-center select-none ${glowColorClass}`}
      >
        {/* Dynamic Context label text */}
        {cursorVariant !== "default" && cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ rotate: counterRotate }} // counter-rotate label text to keep it straight
            className="font-mono text-[8px] tracking-[0.25em] font-bold text-white uppercase absolute whitespace-nowrap"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Layer 2: Inner Core (The Number 10 Energy) */}
      {cursorVariant === "default" && (
        <motion.div
          style={{
            x: cursorX,
            y: cursorY,
            translateX: "-50%",
            translateY: "-50%",
            backgroundColor: coreAccentColor,
          }}
          animate={{
            scale: [1, 1.25, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.1, // 100bpm heartbeat heartbeat pulse frequency
            ease: "easeInOut",
          }}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[10000] select-none shadow-[0_0_8px_rgba(255,255,255,0.8)]"
        />
      )}
    </>
  );
}
