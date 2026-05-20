"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Code2, Server, Wrench } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

const groups = [
  {
    icon: Brain,
    label: "AI & Prompt Engineering",
    accent: "#7c6af7",
    skills: [
      { name: "Prompt Engineering", level: 80 },
      { name: "Artificial Intelligence (AI)", level: 75 },
      { name: "Generative AI", level: 72 },
      { name: "LLMs", level: 70 },
      { name: "AI Product Thinking", level: 68 },
      { name: "Digital Strategy", level: 65 },
      { name: "Automation", level: 60 },
    ],
  },
  {
    icon: Code2,
    label: "Frontend",
    accent: "#34d4be",
    skills: [
      { name: "HTML", level: 82 },
      { name: "CSS", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "React", level: 65 },
    ],
  },
  {
    icon: Server,
    label: "Backend & Stack",
    accent: "#a89bff",
    skills: [
      { name: "Node.js", level: 60 },
      { name: "Express.js", level: 58 },
      { name: "MongoDB", level: 60 },
      { name: "MERN Stack", level: 60 },
      { name: "Python", level: 65 },
    ],
  },
  {
    icon: Wrench,
    label: "Tools & Platforms",
    accent: "#f5a623",
    skills: [
      { name: "Microsoft Copilot", level: 70 },
      { name: "Generative AI Tools", level: 72 },
      { name: "Scalable Tech (Learning)", level: 50 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-28 px-6" ref={ref}>
      <div
        className="absolute right-0 top-1/3 pointer-events-none"
        style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(52,212,190,0.06) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div variants={stagger(0.08)} initial="hidden" animate={inView ? "show" : "hidden"}>
          <motion.div variants={fadeUp} className="section-label mb-10" style={{ color: "#34d4be" }}>
            <span style={{ background: "#34d4be" }} className="w-6 h-px" />
            Skills & Technologies
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-heading text-3xl sm:text-4xl text-white mb-4">
            Technical <span className="g-text">Arsenal</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mb-12 max-w-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
            Actively building across AI product thinking, prompt engineering, and full-stack development.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-5">
            {groups.map(({ icon: Icon, label, accent, skills }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="glass-card rounded-2xl p-6 relative overflow-hidden"
              >
                {/* shimmer */}
                <div className="absolute inset-0 shimmer-effect pointer-events-none rounded-2xl" />
                {/* top accent */}
                <div className="absolute top-0 left-6 right-6 h-px" style={{ background: `linear-gradient(90deg, ${accent}50, transparent)` }} />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${accent}18` }}>
                      <Icon size={15} style={{ color: accent }} />
                    </div>
                    <span className="font-semibold text-sm text-white">{label}</span>
                  </div>

                  <div className="space-y-3">
                    {skills.map(({ name, level }) => (
                      <div key={name}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>{name}</span>
                          <span className="text-mono text-[10px]" style={{ color: accent }}>{level}%</span>
                        </div>
                        <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${accent}, ${accent}80)` }}
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${level}%` } : { width: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Impact strip */}
          <motion.div
            variants={fadeUp}
            className="mt-8 glass-card rounded-2xl p-6"
          >
            <p className="text-mono text-xs uppercase tracking-widest mb-5" style={{ color: "rgba(255,255,255,0.3)" }}>
              Top 3 Focus Areas
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { num: "5+", label: "AI Certifications", sub: "Completed via LinkedIn Learning", color: "#7c6af7" },
                { num: "2", label: "Projects Built", sub: "Tic Tac Toe + Financial Awareness App", color: "#34d4be" },
                { num: "AI PM", label: "Career Target", sub: "Prompt Engineering & AI Product Management", color: "#f5a623" },
              ].map(({ num, label, sub, color }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="text-3xl font-black leading-none" style={{ color, fontFamily: "'Inter', sans-serif", letterSpacing: "-0.04em" }}>{num}</div>
                  <div>
                    <p className="text-white text-sm font-semibold">{label}</p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
