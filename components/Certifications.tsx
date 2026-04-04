"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, CheckCircle2 } from "lucide-react";

const certs = [
  {
    title: "AI Fluency: Framework and Foundations",
    issuer: "LinkedIn Learning",
    icon: "🧠",
    color: "#6366f1",
    type: "AI",
  },
  {
    title: "Python Essential Training",
    issuer: "LinkedIn Learning",
    icon: "🐍",
    color: "#2dd4bf",
    type: "Programming",
  },
  {
    title: "What Is Generative AI?",
    issuer: "LinkedIn Learning",
    icon: "✨",
    color: "#818cf8",
    type: "AI",
  },
  {
    title: "Generative AI: The Evolution of Thoughtful Online Search",
    issuer: "LinkedIn Learning",
    icon: "🔍",
    color: "#fbbf24",
    type: "AI",
  },
  {
    title: "Streamlining Your Work with Microsoft Copilot",
    issuer: "LinkedIn Learning",
    icon: "🤖",
    color: "#6366f1",
    type: "Tools",
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="relative py-24 px-6" ref={ref}>
      <div
        className="absolute right-1/4 bottom-0 pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background: "radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-amber-400" />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amber-400">
            Certifications
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-3xl sm:text-4xl text-white mb-4"
        >
          Verified{" "}
          <span className="gradient-text-amber">Credentials</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-gray-500 mb-12 max-w-xl"
        >
          {certs.length} certifications completed — strengthening AI knowledge and practical skills
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="glass-panel rounded-2xl p-5 relative overflow-hidden group cursor-default"
              style={{ borderColor: `${cert.color}20` }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${cert.color}12, transparent)`,
                }}
              />

              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, ${cert.color}60, transparent)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: `${cert.color}15` }}
                  >
                    {cert.icon}
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2
                      size={14}
                      style={{ color: cert.color }}
                    />
                    <span
                      className="text-[10px] font-mono"
                      style={{ color: cert.color }}
                    >
                      {cert.type}
                    </span>
                  </div>
                </div>

                <h3 className="font-medium text-sm text-white leading-snug mb-2">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1.5">
                  <Award size={10} className="text-gray-600" />
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
