import React, { useEffect, useRef } from "react";

export function ParticleWorld({ activeSection }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    let particles = [];
    let count = 40;

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // start scattered
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 20;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        
        // Custom physics properties based on active Act/Section style
        if (activeSection === "childhood") {
          // Sepia/dust drift
          this.speedY = -(Math.random() * 0.5 + 0.25);
          this.color = `rgba(180, 140, 100, ${Math.random() * 0.3 + 0.1})`;
        } else if (activeSection === "barcelona") {
          // Grass ember sparks
          this.speedY = -(Math.random() * 0.9 + 0.4);
          this.color = `rgba(151, 204, 254, ${Math.random() * 0.4 + 0.2})`;
        } else if (activeSection === "argentina") {
          // Golden confetti fall/rise
          this.speedY = -(Math.random() * 1.5 + 0.5);
          this.color = Math.random() > 0.5 
            ? `rgba(233, 195, 73, ${Math.random() * 0.5 + 0.25})`
            : `rgba(116, 172, 223, ${Math.random() * 0.5 + 0.25})`;
          this.size = Math.random() * 4 + 1.5;
        } else {
          // Legacy twinkling stars
          this.speedY = -(Math.random() * 0.2 + 0.1);
          this.color = `rgba(255, 255, 255, ${Math.random() * 0.4})`;
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        if (activeSection === "argentina" && this.size > 3) {
          // draw rectangle for confetti
          ctx.rect(this.x, this.y, this.size, this.size * 0.6);
        } else {
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background light rays in ACT IV (Argentina)
      if (activeSection === "argentina") {
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "rgba(116, 172, 223, 0.03)");
        gradient.addColorStop(0.5, "rgba(233, 195, 73, 0.02)");
        gradient.addColorStop(1, "rgba(5, 5, 5, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeSection]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-10 transition-colors duration-1000"
    />
  );
}
