"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Linkedin, Mail, Globe, Cpu, Brain } from "lucide-react";
import { stagger, fadeUp, fadeIn } from "@/lib/motion";

export default function Hero() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!spotRef.current) return;
      const { clientX: x, clientY: y } = e;
      spotRef.current.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(124,106,247,0.07), transparent 70%)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-36 overflow-hidden"
    >
      {/* Cursor spotlight */}
      <div ref={spotRef} className="fixed inset-0 pointer-events-none z-[2] transition-[background] duration-300" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,106,247,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,106,247,0.06) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute pointer-events-none z-[1]"
        style={{ top: "15%", left: "10%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,106,247,0.14) 0%, transparent 70%)", filter: "blur(40px)" }}
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute pointer-events-none z-[1]"
        style={{ bottom: "20%", right: "8%", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(52,212,190,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
        animate={{ y: [0, 16, 0], x: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl w-full text-center"
      >
        {/* Status pill */}
        <motion.div variants={fadeUp} className="flex justify-center mb-8">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono border"
            style={{ borderColor: "rgba(52,212,190,0.25)", background: "rgba(52,212,190,0.06)", color: "#34d4be" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" style={{ background: "#34d4be" }} />
            Open to AI PM & Prompt Engineering Roles
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          className="text-display mb-4"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)" }}
        >
          <span className="text-white">Nikhil </span>
          <span className="g-text">Borse</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={fadeUp}
          className="text-mono text-sm sm:text-base tracking-[0.18em] uppercase mb-6"
          style={{ color: "rgba(168,155,255,0.9)" }}
        >
          AI Product Enthusiast &nbsp;·&nbsp; Prompt Engineering &nbsp;·&nbsp; LLMs & Automation
        </motion.p>

        {/* Summary */}
        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          Building real-world{" "}
          <span style={{ color: "#a89bff" }}>AI solutions</span> and user-centric products.
          Designing effective{" "}
          <span style={{ color: "#34d4be" }}>AI interactions</span> and exploring how
          intelligent systems solve problems at scale.
        </motion.p>

        {/* Skill chips */}
        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-2 mb-10">
          {["Prompt Engineering", "AI Product Thinking", "MERN Stack", "LLMs", "Python", "Digital Strategy"].map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300"
            style={{ background: "linear-gradient(135deg, #7c6af7, #5b50d6)", boxShadow: "0 0 30px rgba(124,106,247,0.4)" }}
          >
            <Cpu size={15} />
            View Skills
            <ArrowDown size={13} className="group-hover:translate-y-1 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 glass-card"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            <Brain size={15} />
            View Projects
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
            style={{ color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <Mail size={15} />
            Contact
          </button>
        </motion.div>

        {/* Links */}
        <motion.div variants={fadeIn} className="flex justify-center gap-6 mt-10">
          {[
            { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/nikhilborse-29644232b", color: "#7c6af7" },
            { icon: Globe, label: "Portfolio", href: "https://nikhil-borse-portfolio.vercel.app", color: "#34d4be" },
            { icon: Mail, label: "Email", href: "mailto:njborse007@gmail.com", color: "#f5a623" },
          ].map(({ icon: Icon, label, href, color }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm transition-all hover:opacity-100 opacity-50"
              style={{ color }}
            >
              <Icon size={13} /> {label}
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>Scroll</span>
        <motion.div
          className="w-px h-8 rounded-full"
          style={{ background: "linear-gradient(to bottom, #7c6af7, transparent)" }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
