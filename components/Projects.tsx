"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, ChevronDown, ChevronUp, Circle } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

const projects = [
  {
    title: "Tic Tac Toe Game",
    emoji: "🎮",
    accent: "#7c6af7",
    stack: ["HTML", "CSS", "JavaScript"],
    tags: ["Front-End", "Game Logic", "DOM Manipulation"],
    description: "A classic game built to master front-end fundamentals and logic-building.",
    bullets: [
      "Built core game logic: player turns, win detection, draw conditions",
      "Strengthened understanding of DOM manipulation and user interaction patterns",
      "Demonstrated front-end development fundamentals through a complete working product",
    ],
    type: "Frontend Project",
  },
  {
    title: "Financial Awareness App",
    emoji: "💰",
    accent: "#34d4be",
    stack: ["HTML", "CSS", "JavaScript"],
    tags: ["Front-End", "UX", "Financial"],
    description: "A user-centric app focused on practical financial awareness and problem-solving.",
    bullets: [
      "Focused on user-centric design principles and practical problem solving",
      "Strengthened logic building and development fundamentals",
      "Built with user interaction in mind for a clean, accessible experience",
    ],
    type: "Frontend Project",
  },
];

const upcoming = [
  { title: "AI Prompt Toolkit", desc: "A tool for designing, testing, and iterating on LLM prompts efficiently", emoji: "🤖", accent: "#a89bff" },
  { title: "MERN Stack App", desc: "Full-stack application using MongoDB, Express.js, React, and Node.js", emoji: "⚡", accent: "#7c6af7" },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-28 px-6" ref={ref}>
      <div
        className="absolute left-0 top-1/2 pointer-events-none"
        style={{ width: 350, height: 350, background: "radial-gradient(circle, rgba(124,106,247,0.07) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div variants={stagger(0.08)} initial="hidden" animate={inView ? "show" : "hidden"}>
          <motion.div variants={fadeUp} className="section-label mb-10">Projects</motion.div>
          <motion.h2 variants={fadeUp} className="text-heading text-3xl sm:text-4xl text-white mb-4">
            What I've <span className="g-text">Built</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mb-12 max-w-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
            Hands-on projects that strengthened my logic building, user interaction, and development fundamentals.
          </motion.p>

          <div className="space-y-5 mb-10">
            {projects.map((p) => (
              <motion.div key={p.title} variants={fadeUp} className="glass-card rounded-2xl overflow-hidden">
                {/* Mock browser bar */}
                <div className="flex items-center gap-2 px-5 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
                  <Circle size={8} style={{ fill: "#ff5f57", color: "#ff5f57" }} />
                  <Circle size={8} style={{ fill: "#ffbd2e", color: "#ffbd2e" }} />
                  <Circle size={8} style={{ fill: "#28c940", color: "#28c940" }} />
                  <div className="flex-1 mx-3 h-5 rounded-md flex items-center px-2" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <span className="text-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>{p.title.toLowerCase().replace(/\s/g, "-")}.html</span>
                  </div>
                  <span className="chip text-[10px]" style={{ borderColor: `${p.accent}30`, background: `${p.accent}0d`, color: p.accent }}>{p.type}</span>
                </div>

                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${p.accent}15` }}>
                      {p.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap mb-2">
                        <h3 className="text-heading text-lg text-white">{p.title}</h3>
                        {p.tags.map((t) => (
                          <span key={t} className="chip text-[10px]" style={{ borderColor: `${p.accent}25`, background: `${p.accent}0a`, color: p.accent }}>{t}</span>
                        ))}
                      </div>
                      <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>{p.description}</p>
                      <div className="flex items-center gap-2 mb-4 flex-wrap">
                        <Code2 size={11} style={{ color: "rgba(255,255,255,0.3)" }} />
                        {p.stack.map((s) => (
                          <span key={s} className="text-mono text-[11px]" style={{ color: "rgba(255,255,255,0.5)" }}>{s}</span>
                        ))}
                      </div>

                      <button
                        onClick={() => setExpanded(expanded === p.title ? null : p.title)}
                        className="flex items-center gap-1.5 text-xs font-medium transition-colors"
                        style={{ color: p.accent }}
                      >
                        {expanded === p.title ? <><ChevronUp size={13} /> Hide Details</> : <><ChevronDown size={13} /> Show Details</>}
                      </button>

                      <motion.div
                        initial={false}
                        animate={{ height: expanded === p.title ? "auto" : 0, opacity: expanded === p.title ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                          {p.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                              <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: p.accent }} />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Coming soon */}
          <motion.div variants={fadeUp}>
            <p className="text-mono text-xs uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.25)" }}>🚧 In Progress</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {upcoming.map(({ title, desc, emoji, accent }) => (
                <div
                  key={title}
                  className="rounded-xl p-5 border border-dashed"
                  style={{ borderColor: `${accent}20`, background: `${accent}05` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl">{emoji}</span>
                    <h4 className="font-semibold text-sm text-white">{title}</h4>
                    <span className="ml-auto chip-amber text-[10px]">Soon</span>
                  </div>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
