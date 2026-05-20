"use client";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Splash({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");

  const done = useCallback(() => {
    setPhase("out");
    setTimeout(onComplete, 700);
  }, [onComplete]);

  useEffect(() => {
    let frame = 0;
    const TOTAL = 90; // ~1.5s at 60fps
    const id = setInterval(() => {
      frame++;
      // Ease out curve
      const t = frame / TOTAL;
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setProgress(Math.min(eased * 100, 100));
      if (frame >= TOTAL) {
        clearInterval(id);
        setTimeout(done, 200);
      }
    }, 16);
    return () => clearInterval(id);
  }, [done]);

  return (
    <AnimatePresence>
      {phase !== "out" && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center select-none"
          style={{ background: "#080810" }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(124,106,247,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,106,247,0.08) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            }}
          />

          {/* Ambient glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: 400, height: 400,
              background: "radial-gradient(circle, rgba(124,106,247,0.15) 0%, transparent 70%)",
              borderRadius: "50%",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}
          />

          {/* Monogram */}
          <motion.div
            className="relative mb-12"
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.34, 1.3, 0.64, 1] }}
          >
            {/* Spinning ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ padding: 2 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #7c6af7 0%, #34d4be 40%, transparent 60%, #7c6af7 100%)",
                  borderRadius: "50%",
                  padding: 1.5,
                }}
              >
                <div className="w-full h-full rounded-full" style={{ background: "#080810" }} />
              </div>
            </motion.div>

            {/* Inner glow ring */}
            <div
              style={{
                width: 128, height: 128,
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, rgba(124,106,247,0.2), rgba(8,8,16,0.9))",
                border: "1px solid rgba(124,106,247,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 40px rgba(124,106,247,0.2), inset 0 0 20px rgba(124,106,247,0.05)",
              }}
            >
              <span
                className="g-text"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 38, letterSpacing: "-0.04em" }}
              >
                NB
              </span>
            </div>
          </motion.div>

          {/* Name + title */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            <p className="text-white font-semibold text-lg tracking-tight mb-1">
              Nikhil Borse
            </p>
            <p className="text-mono text-xs tracking-[0.25em] uppercase" style={{ color: "#7c6af7" }}>
              AI Product · Prompt Engineering
            </p>
          </motion.div>

          {/* Progress */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-3"
          >
            <div
              className="relative overflow-hidden rounded-full"
              style={{ width: 180, height: 2, background: "rgba(255,255,255,0.06)" }}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #7c6af7, #34d4be)",
                  transition: "width 0.016s linear",
                  boxShadow: "0 0 8px rgba(124,106,247,0.6)",
                }}
              />
            </div>
            <span className="text-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
              {Math.round(progress)}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
