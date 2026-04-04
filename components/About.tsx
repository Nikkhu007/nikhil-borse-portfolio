"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User, Zap, Globe, Heart } from "lucide-react";

const traits = [
  { icon: Zap, label: "Quick Learner", desc: "Rapidly adapts to new technologies and frameworks" },
  { icon: Globe, label: "Curious by Nature", desc: "Always exploring the frontiers of AI and development" },
  { icon: Heart, label: "Collaborative", desc: "Enjoys working with others to create impactful solutions" },
  { icon: User, label: "Growth Mindset", desc: "Open to learning and improving technical & communication skills" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-indigo-500" />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-indigo-400">
            About Me
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-6 leading-tight">
              Building Tomorrow's{" "}
              <span className="gradient-text">Solutions</span> Today
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm a Computer Engineering student at{" "}
                <span className="text-white font-medium">
                  Savitribai Phule Pune University
                </span>{" "}
                with a strong interest in Artificial Intelligence and Application Development.
              </p>
              <p>
                Currently developing skills in the{" "}
                <span className="text-indigo-400 font-medium">MERN stack</span> —
                MongoDB, Express.js, React, Node.js — alongside core web technologies
                like HTML, CSS, and JavaScript.
              </p>
              <p>
                I've completed multiple{" "}
                <span className="text-teal-400 font-medium">AI certifications</span>{" "}
                that have strengthened my understanding of intelligent systems and their
                real-world applications.
              </p>
              <p>
                I'm currently looking for opportunities in{" "}
                <span className="text-amber-400 font-medium">
                  AI and App Development
                </span>{" "}
                where I can contribute, learn, and grow as a developer.{" "}
                <em>Let's connect and build something amazing!</em>
              </p>
            </div>
          </motion.div>

          {/* Traits grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="grid grid-cols-2 gap-4"
          >
            {traits.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass-panel rounded-xl p-5 card-hover"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: "rgba(99,102,241,0.15)" }}
                >
                  <Icon size={16} className="text-indigo-400" />
                </div>
                <p className="text-white font-medium text-sm mb-1">{label}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 flex items-center gap-3 flex-wrap"
        >
          <span className="text-gray-600 text-sm font-mono">Languages spoken:</span>
          <span className="chip">English</span>
          <span className="chip">Japanese (Elementary)</span>
        </motion.div>
      </div>
    </section>
  );
}
