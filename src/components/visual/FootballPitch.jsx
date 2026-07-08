import React, { useEffect, useRef, useState } from "react";

export function FootballPitch() {
  const canvasRef = useRef(null);
  const [heatmapNode, setHeatmapNode] = useState(0);

  const heatmapPoints = [
    // 2004 Debut: Right wing
    [{ x: 0.78, y: 0.35, r: 40 }, { x: 0.82, y: 0.3, r: 25 }, { x: 0.75, y: 0.45, r: 15 }],
    // 2009 Era Begins: False 9 center
    [{ x: 0.65, y: 0.5, r: 55 }, { x: 0.7, y: 0.48, r: 35 }, { x: 0.62, y: 0.52, r: 25 }],
    // 2012 91 Goals: Everywhere in the attacking third
    [{ x: 0.7, y: 0.5, r: 70 }, { x: 0.8, y: 0.4, r: 50 }, { x: 0.85, y: 0.55, r: 40 }, { x: 0.65, y: 0.3, r: 35 }, { x: 0.75, y: 0.65, r: 40 }],
    // 2015 Treble: Right wing drifting inside
    [{ x: 0.75, y: 0.35, r: 50 }, { x: 0.72, y: 0.45, r: 45 }, { x: 0.85, y: 0.3, r: 30 }, { x: 0.68, y: 0.5, r: 35 }],
    // 2019 Masterpiece: Center attacking mid / playmaker
    [{ x: 0.6, y: 0.5, r: 65 }, { x: 0.65, y: 0.42, r: 45 }, { x: 0.58, y: 0.58, r: 35 }, { x: 0.72, y: 0.5, r: 50 }]
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight || 300;
    };
    resize();

    let pulse = 0;

    const drawPitch = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pulse = (pulse + 0.05) % (Math.PI * 2);

      const w = canvas.width;
      const h = canvas.height;

      // Draw pitch background
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, w, h);

      // Outer boundary lines
      ctx.strokeStyle = "rgba(151, 204, 254, 0.15)";
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      // Halfway line
      ctx.beginPath();
      ctx.moveTo(w / 2, 10);
      ctx.lineTo(w / 2, h - 10);
      ctx.stroke();

      // Center circle
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, h * 0.15, 0, Math.PI * 2);
      ctx.stroke();

      // Penalty box (left)
      ctx.strokeRect(10, h * 0.25, w * 0.15, h * 0.5);
      // Penalty box (right)
      ctx.strokeRect(w - 10 - w * 0.15, h * 0.25, w * 0.15, h * 0.5);

      // Draw tactical vector lines based on current selected node
      ctx.strokeStyle = "rgba(233, 195, 73, 0.4)";
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      if (heatmapNode === 0) {
        // Run down the wing
        ctx.moveTo(w * 0.5, h * 0.35);
        ctx.lineTo(w * 0.78, h * 0.35);
      } else if (heatmapNode === 1) {
        // Drifts to False 9
        ctx.moveTo(w * 0.45, h * 0.5);
        ctx.lineTo(w * 0.68, h * 0.5);
      } else if (heatmapNode === 2) {
        // Goals arrows
        ctx.moveTo(w * 0.6, h * 0.5);
        ctx.lineTo(w * 0.9, h * 0.5);
      } else if (heatmapNode === 3) {
        // Drift inside
        ctx.moveTo(w * 0.75, h * 0.3);
        ctx.bezierCurveTo(w * 0.7, h * 0.45, w * 0.8, h * 0.45, w * 0.9, h * 0.5);
      } else {
        // Playmaking passes
        ctx.moveTo(w * 0.55, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.3);
        ctx.moveTo(w * 0.55, h * 0.5);
        ctx.lineTo(w * 0.75, h * 0.7);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Heatmap spots with radial blur
      const points = heatmapPoints[heatmapNode] || [];
      points.forEach(p => {
        const xPos = p.x * w;
        const yPos = p.y * h;
        const radius = p.r + Math.sin(pulse) * 4;

        const radGrad = ctx.createRadialGradient(xPos, yPos, 0, xPos, yPos, radius);
        radGrad.addColorStop(0, "rgba(233, 195, 73, 0.45)");
        radGrad.addColorStop(0.3, "rgba(233, 195, 73, 0.2)");
        radGrad.addColorStop(1, "rgba(233, 195, 73, 0)");
        
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(xPos, yPos, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(drawPitch);
    };

    drawPitch();

    return () => cancelAnimationFrame(animationFrameId);
  }, [heatmapNode]);

  return (
    <div className="w-full h-full relative">
      <canvas ref={canvasRef} className="w-full h-full absolute inset-0 z-0" />
      {/* Node controller interface overlay */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 md:gap-4 z-10 px-4 py-2 bg-black/70 backdrop-blur-xl border border-white/10 rounded-full">
        {["DEBUT", "FALSE 9", "91 GOALS", "TREBLE", "PLAYMAKER"].map((label, idx) => (
          <button
            key={idx}
            onClick={() => setHeatmapNode(idx)}
            className={`font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 transition-all ${
              heatmapNode === idx 
                ? "bg-secondary text-background font-bold" 
                : "text-on-surface/60 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
