"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code2, Layers, Wrench } from "lucide-react";

const skillGroups = [
  {
    icon: Brain,
    label: "AI & Machine Learning",
    color: "#6366f1",
    skills: [
      "Artificial Intelligence (AI)",
      "Generative AI",
      "What Is Generative AI?",
      "AI Fluency: Framework and Foundations",
      "Digital Strategy",
    ],
  },
  {
    icon: Code2,
    label: "Programming Languages",
    color: "#2dd4bf",
    skills: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    icon: Layers,
    label: "Frameworks & Stack",
    color: "#818cf8",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
  },
  {
    icon: Wrench,
    label: "Tools & Platforms",
    color: "#fbbf24",
    skills: ["Microsoft Copilot", "Generative AI Search", "GitHub (learning)"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 px-6" ref={ref}>
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(45,212,191,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-teal-400" />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-teal-400">
            Skills & Technologies
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-3xl sm:text-4xl text-white mb-12"
        >
          Technical{" "}
          <span className="gradient-text">Arsenal</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map(({ icon: Icon, label, color, skills }, gi) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + gi * 0.1 }}
              className="glass-panel rounded-2xl p-6 card-hover relative overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 shimmer rounded-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <h3 className="font-display font-semibold text-white text-sm">
                    {label}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 rounded-lg text-xs font-mono border transition-all duration-200 cursor-default"
                      style={{
                        borderColor: `${color}25`,
                        background: `${color}0d`,
                        color: color,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Top 3 impact strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 p-5 rounded-2xl border border-indigo-500/20"
          style={{ background: "rgba(99,102,241,0.05)" }}
        >
          <p className="font-mono text-xs text-indigo-400 tracking-widest uppercase mb-4">
            Top 3 Impact Areas
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { num: "5+", label: "AI Certifications", sub: "Completed via LinkedIn Learning" },
              { num: "MERN", label: "Stack in Progress", sub: "Full-stack web development" },
              { num: "AI", label: "Focus Area", sub: "Intelligent systems & generative AI" },
            ].map(({ num, label, sub }) => (
              <div key={label} className="flex items-start gap-3">
                <div
                  className="font-display font-black text-2xl gradient-text leading-none"
                  style={{ minWidth: 48 }}
                >
                  {num}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{label}</p>
                  <p className="text-gray-500 text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
