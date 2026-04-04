"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-indigo-500" />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-indigo-400">
            Education
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-3xl sm:text-4xl text-white mb-12"
        >
          Academic{" "}
          <span className="gradient-text">Foundation</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="animated-border rounded-2xl p-8 relative overflow-hidden max-w-2xl"
        >
          {/* Background glow */}
          <div
            className="absolute top-0 right-0 pointer-events-none"
            style={{
              width: 200,
              height: 200,
              background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />

          <div className="relative z-10 flex flex-col sm:flex-row gap-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(99,102,241,0.15)" }}
            >
              <GraduationCap size={28} className="text-indigo-400" />
            </div>

            <div>
              <div className="chip mb-3 inline-flex">Currently Enrolled</div>
              <h3 className="font-display font-bold text-xl text-white mb-1">
                Bachelor of Engineering
              </h3>
              <p className="text-indigo-400 font-medium mb-1">Computer Engineering</p>
              <p className="text-gray-300 font-medium mb-4">
                Savitribai Phule Pune University
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-gray-600" />
                  January 2024 – August 2028
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-gray-600" />
                  Pune, Maharashtra, India
                </span>
              </div>

              <div className="mt-6 pt-5 border-t border-gray-800">
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Artificial Intelligence",
                    "App Development",
                    "MERN Stack",
                    "Computer Science Fundamentals",
                  ].map((area) => (
                    <span key={area} className="chip">{area}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
