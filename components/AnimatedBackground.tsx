"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

const PALETTE = [
  "124,106,247",
  "168,155,255",
  "52,212,190",
  "79,70,229",
  "245,166,35",
];

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mobile = window.innerWidth < 768;
    const COUNT = mobile ? 30 : 70;
    const MAX_DIST = mobile ? 90 : 140;
    let raf: number;
    let particles: Particle[] = [];
    let W = 0, H = 0;

    // Blob positions that drift slowly
    let blobs = [
      { x: 0.18, y: 0.22, vx: 0.00008, vy: 0.00005, r: 0.38, color: "124,106,247", a: 0.07 },
      { x: 0.82, y: 0.72, vx: -0.00006, vy: -0.00007, r: 0.32, color: "52,212,190", a: 0.05 },
      { x: 0.5, y: 0.48, vx: 0.00004, vy: 0.00004, r: 0.28, color: "79,70,229", a: 0.04 },
    ];

    function resize() {
      W = canvas!.width = window.innerWidth;
      H = canvas!.height = window.innerHeight;
    }

    function makeParticle(): Particle {
      const baseAlpha = Math.random() * 0.35 + 0.08;
      return {
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.4 + 0.4,
        alpha: baseAlpha, baseAlpha,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.012,
      };
    }

    function init() {
      resize();
      particles = Array.from({ length: COUNT }, makeParticle);
    }

    function drawBlobs(t: number) {
      blobs.forEach((b) => {
        // Gently drift blobs
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0.05 || b.x > 0.95) b.vx *= -1;
        if (b.y < 0.05 || b.y > 0.95) b.vy *= -1;

        const cx = b.x * W;
        const cy = b.y * H;
        const r = b.r * Math.min(W, H);
        const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, r);
        const pulse = 0.6 + 0.4 * Math.sin(t * 0.0006 + blobs.indexOf(b));
        grad.addColorStop(0, `rgba(${b.color},${b.a * pulse})`);
        grad.addColorStop(0.5, `rgba(${b.color},${b.a * pulse * 0.3})`);
        grad.addColorStop(1, "transparent");
        ctx!.fillStyle = grad;
        ctx!.fillRect(0, 0, W, H);
      });
    }

    let last = 0;
    function frame(t: number) {
      const dt = Math.min(t - last, 32);
      last = t;

      ctx!.clearRect(0, 0, W, H);
      drawBlobs(t);

      // Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -2) p.x = W + 2;
        if (p.x > W + 2) p.x = -2;
        if (p.y < -2) p.y = H + 2;
        if (p.y = H + 2) p.y = -2;

        p.pulse += p.pulseSpeed;
        p.alpha = p.baseAlpha * (0.7 + 0.3 * Math.sin(p.pulse));

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx!.fill();
      }

      // Connecting lines (faint)
      ctx!.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const a = (1 - d / MAX_DIST) * 0.09;
            ctx!.strokeStyle = `rgba(124,106,247,${a})`;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
      }

      raf = requestAnimationFrame(frame);
    }

    init();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
}
