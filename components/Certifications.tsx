"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import { fadeUp, stagger, scaleIn } from "@/lib/motion";

const certs = [
  { title: "AI Fluency: Framework and Foundations", icon: "🧠", accent: "#7c6af7", type: "AI" },
  { title: "Python Essential Training", icon: "🐍", accent: "#34d4be", type: "Programming" },
  { title: "What Is Generative AI?", icon: "✨", accent: "#a89bff", type: "AI" },
  { title: "Generative AI: The Evolution of Thoughtful Online Search", icon: "🔍", accent: "#f5a623", type: "AI" },
  { title: "Streamlining Your Work with Microsoft Copilot", icon: "🤖", accent: "#7c6af7", type: "Tools" },
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" className="relative py-28 px-6" ref={ref}>
      <div
        className="absolute right-1/4 bottom-0 pointer-events-none"
        style={{ width: 300, height: 300, background: "radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div variants={stagger(0.07)} initial="hidden" animate={inView ? "show" : "hidden"}>
          <motion.div variants={fadeUp} className="section-label mb-10" style={{ color: "#f5a623" }}>
            Certifications
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-heading text-3xl sm:text-4xl text-white mb-2">
            Verified <span className="g-text-warm">Credentials</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mb-12 max-w-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
            {certs.length} certifications via LinkedIn Learning — all focused on AI fundamentals, generative AI, and practical tools.
          </motion.p>

          {/* Trophy header strip */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-4 p-5 rounded-2xl mb-8"
            style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.15)" }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: "rgba(245,166,35,0.15)" }}>
              🏆
            </div>
            <div>
              <p className="text-white font-semibold text-sm">All AI-Focused</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                Every certification strengthens understanding of intelligent systems, generative AI, and practical automation
              </p>
            </div>
            <div className="ml-auto flex items-center gap-1.5 chip-amber">
              <Sparkles size={10} /> {certs.length} earned
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certs.map((c, i) => (
              <motion.div
                key={c.title}
                variants={scaleIn}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="glass-card rounded-2xl p-5 relative overflow-hidden group cursor-default"
              >
                {/* Spotlight on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${c.accent}15, transparent 60%)` }}
                />
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${c.accent}50, transparent)` }} />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: `${c.accent}15` }}>
                      {c.icon}
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={12} style={{ color: c.accent }} />
                      <span className="text-mono text-[10px]" style={{ color: c.accent }}>{c.type}</span>
                    </div>
                  </div>

                  <p className="text-white text-sm font-medium leading-snug mb-3">{c.title}</p>

                  <div className="flex items-center gap-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                    <Award size={10} />
                    <span className="text-[11px] font-mono">LinkedIn Learning</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
