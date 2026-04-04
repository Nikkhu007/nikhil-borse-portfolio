"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Linkedin, MapPin, ArrowRight, Sparkles } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-24 px-6 pb-40 md:pb-24" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-teal-400" />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-teal-400">
            Contact
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4 leading-tight">
              Let's Build{" "}
              <span className="gradient-text">Something</span>{" "}
              Amazing
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              I'm always open to new opportunities, collaborations, and connections.
              Whether you have a project in mind or just want to chat about AI and
              development — reach out!
            </p>

            <div className="space-y-4">
              <a
                href="mailto:njborse007@gmail.com"
                className="flex items-center gap-4 glass-panel rounded-xl p-4 card-hover group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(99,102,241,0.15)" }}
                >
                  <Mail size={16} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono mb-0.5">Email</p>
                  <p className="text-white text-sm font-medium">njborse007@gmail.com</p>
                </div>
                <ArrowRight
                  size={14}
                  className="ml-auto text-gray-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/nikhilborse-29644232b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass-panel rounded-xl p-4 card-hover group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(45,212,191,0.12)" }}
                >
                  <Linkedin size={16} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono mb-0.5">LinkedIn</p>
                  <p className="text-white text-sm font-medium">nikhilborse-29644232b</p>
                </div>
                <ArrowRight
                  size={14}
                  className="ml-auto text-gray-600 group-hover:text-teal-400 group-hover:translate-x-1 transition-all"
                />
              </a>

              <div className="flex items-center gap-4 glass-panel rounded-xl p-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(251,191,36,0.1)" }}
                >
                  <MapPin size={16} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono mb-0.5">Location</p>
                  <p className="text-white text-sm font-medium">
                    Pimpri Chinchwad, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass-panel rounded-2xl p-8 relative overflow-hidden"
          >
            <div
              className="absolute top-0 right-0 pointer-events-none"
              style={{
                width: 200,
                height: 200,
                background: "radial-gradient(circle, rgba(45,212,191,0.08) 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={16} className="text-teal-400" />
                <h3 className="font-display font-semibold text-white">Quick Info</h3>
              </div>

              <div className="space-y-5">
                {[
                  {
                    label: "Status",
                    value: "Open to Opportunities",
                    color: "#2dd4bf",
                    dot: true,
                  },
                  {
                    label: "Focus",
                    value: "AI & App Development",
                    color: "#6366f1",
                  },
                  {
                    label: "Stack",
                    value: "MERN + Python + AI",
                    color: "#818cf8",
                  },
                  {
                    label: "Based In",
                    value: "Pimpri Chinchwad, India",
                    color: "#fbbf24",
                  },
                  {
                    label: "Studying At",
                    value: "Savitribai Phule Pune University",
                    color: "#6366f1",
                  },
                ].map(({ label, value, color, dot }) => (
                  <div key={label} className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{label}</span>
                    <span
                      className="text-sm font-medium flex items-center gap-1.5"
                      style={{ color }}
                    >
                      {dot && (
                        <span
                          className="w-1.5 h-1.5 rounded-full animate-pulse"
                          style={{ background: color }}
                        />
                      )}
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-800">
                <a
                  href="mailto:njborse007@gmail.com"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white text-sm transition-all"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
                    boxShadow: "0 0 20px rgba(99,102,241,0.3)",
                  }}
                >
                  <Mail size={14} />
                  Send Message
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
