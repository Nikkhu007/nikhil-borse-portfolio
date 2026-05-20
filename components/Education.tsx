"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div variants={stagger(0.08)} initial="hidden" animate={inView ? "show" : "hidden"}>
          <motion.div variants={fadeUp} className="section-label mb-10">Education</motion.div>
          <motion.h2 variants={fadeUp} className="text-heading text-3xl sm:text-4xl text-white mb-12">
            Academic <span className="g-text">Foundation</span>
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="border-animated rounded-2xl p-8 max-w-2xl relative overflow-hidden"
          >
            <div
              className="absolute top-0 right-0 pointer-events-none"
              style={{ width: 200, height: 200, background: "radial-gradient(circle, rgba(124,106,247,0.1) 0%, transparent 70%)" }}
            />
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row gap-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(124,106,247,0.12)" }}
                >
                  <GraduationCap size={26} style={{ color: "#a89bff" }} />
                </div>
                <div>
                  <span className="chip mb-3 inline-flex">Currently Enrolled</span>
                  <h3 className="text-heading text-xl text-white mb-1">Bachelor of Engineering</h3>
                  <p className="font-semibold mb-1" style={{ color: "#a89bff" }}>Computer Engineering</p>
                  <p className="text-white font-medium mb-5">Savitribai Phule Pune University</p>

                  <div className="flex flex-wrap gap-5 text-sm mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} style={{ color: "rgba(255,255,255,0.25)" }} />
                      January 2024 – August 2028
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} style={{ color: "rgba(255,255,255,0.25)" }} />
                      Pune, Maharashtra, India
                    </span>
                  </div>

                  <div className="pt-5 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                    <p className="text-mono text-[11px] uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>
                      <BookOpen size={10} className="inline mr-1" />Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Artificial Intelligence", "Prompt Engineering", "App Development", "MERN Stack", "Computer Science Fundamentals", "AI Product Thinking"].map((a) => (
                        <span key={a} className="chip">{a}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
