"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashProps {
  onComplete: () => void;
}

export default function Splash({ onComplete }: SplashProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 1500;
    const interval = 16;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setProgress(Math.min((step / steps) * 100, 100));
      if (step >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 600);
        }, 100);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: "#06060a" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Grid bg */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(99,102,241,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.15) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Logo monogram */}
          <motion.div
            className="relative mb-10"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, #6366f1, #2dd4bf, #6366f1)",
                padding: "2px",
                borderRadius: "50%",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <div
                className="w-full h-full rounded-full"
                style={{ background: "#06060a" }}
              />
            </motion.div>

            <div
              className="relative flex items-center justify-center rounded-full"
              style={{
                width: 120,
                height: 120,
                background:
                  "radial-gradient(circle at 40% 40%, rgba(99,102,241,0.15), transparent)",
              }}
            >
              <span
                className="font-display font-bold text-4xl gradient-text"
                style={{ letterSpacing: "-0.02em" }}
              >
                NB
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.p
            className="font-mono text-xs tracking-[0.3em] text-indigo-400 mb-1 uppercase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Nikhil Borse
          </motion.p>
          <motion.p
            className="text-gray-500 text-xs tracking-widest mb-12 font-mono uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            AI &amp; App Developer
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 h-px bg-gray-800 overflow-hidden rounded-full">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #6366f1, #2dd4bf)",
                width: `${progress}%`,
                transition: "width 0.016s linear",
              }}
            />
          </div>
          <motion.p
            className="font-mono text-[10px] text-gray-600 mt-3 tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Math.round(progress)}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
