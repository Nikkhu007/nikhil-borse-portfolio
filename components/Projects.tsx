"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, ExternalLink, GitBranch } from "lucide-react";

const projects = [
  {
    title: "Tic Tac Toe Game",
    stack: ["HTML", "CSS", "JavaScript"],
    bullets: [
      "Developed core game logic handling player turns, win detection, and draw conditions",
      "Built interactive UI with responsive design principles and user-friendly interactions",
      "Strengthened understanding of front-end development fundamentals",
      "Demonstrated logic building and user interaction patterns",
    ],
    tags: ["Front-End", "Game Logic", "DOM Manipulation"],
    color: "#6366f1",
    icon: "🎮",
  },
];

const upcoming = [
  {
    title: "AI-Powered App",
    desc: "Exploring intelligent application development with generative AI APIs",
    color: "#2dd4bf",
    icon: "🤖",
  },
  {
    title: "MERN Stack Project",
    desc: "Full-stack web application using MongoDB, Express.js, React, and Node.js",
    color: "#818cf8",
    icon: "⚡",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-24 px-6" ref={ref}>
      <div
        className="absolute left-0 top-1/3 pointer-events-none"
        style={{
          width: 350,
          height: 350,
          background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px" style={{ background: "#6366f1" }} />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-indigo-400">
            Projects
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-3xl sm:text-4xl text-white mb-12"
        >
          What I've{" "}
          <span className="gradient-text">Built</span>
        </motion.h2>

        {/* Main projects */}
        <div className="space-y-6 mb-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1 }}
              className="glass-panel rounded-2xl p-6 sm:p-8 card-hover relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 h-px w-full"
                style={{
                  background: `linear-gradient(90deg, ${project.color}, transparent)`,
                }}
              />

              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${project.color}15` }}
                >
                  {project.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="font-display font-bold text-xl text-white">
                      {project.title}
                    </h3>
                    <div className="flex gap-1.5 flex-wrap">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="chip text-[10px]"
                          style={{
                            borderColor: `${project.color}30`,
                            background: `${project.color}10`,
                            color: project.color,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stack */}
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <Code2 size={12} className="text-gray-500" />
                    {project.stack.map((s) => (
                      <span key={s} className="text-xs font-mono text-gray-400">
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2">
                    {project.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-gray-400 text-sm">
                        <span
                          className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                          style={{ background: project.color }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Upcoming / In Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <p className="font-mono text-xs text-gray-500 tracking-widest uppercase mb-4 flex items-center gap-2">
            <GitBranch size={12} />
            Coming Soon
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {upcoming.map(({ title, desc, color, icon }) => (
              <div
                key={title}
                className="glass rounded-xl p-5 border border-dashed"
                style={{ borderColor: `${color}20` }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{icon}</span>
                  <h4 className="font-display font-semibold text-sm text-gray-300">
                    {title}
                  </h4>
                  <span
                    className="ml-auto chip text-[10px]"
                    style={{ borderColor: `${color}30`, background: `${color}0d`, color }}
                  >
                    Soon
                  </span>
                </div>
                <p className="text-gray-500 text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
