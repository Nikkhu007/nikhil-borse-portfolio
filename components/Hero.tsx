"use client";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, MapPin, Mail, Linkedin } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } },
};

export default function Hero() {
  const scrollToExperience = () => {
    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-32 overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Center glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl w-full mx-auto text-center"
      >
        {/* Status badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className="chip-teal flex items-center gap-1.5 px-4 py-1.5 text-xs">
            <span
              className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"
              style={{ background: "#2dd4bf" }}
            />
            Open to AI &amp; App Development Opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl mb-4 leading-none tracking-tight"
        >
          <span className="gradient-text">Nikhil</span>{" "}
          <span className="text-white">Borse</span>
        </motion.h1>

        {/* Title */}
        <motion.div variants={item} className="mb-6">
          <p
            className="font-mono text-sm sm:text-base tracking-[0.2em] uppercase"
            style={{ color: "#818cf8" }}
          >
            Computer Engineering Student &nbsp;·&nbsp; Aspiring AI &amp; App Developer
          </p>
        </motion.div>

        {/* Summary */}
        <motion.p
          variants={item}
          className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-10"
        >
          Building intelligent solutions at the intersection of{" "}
          <span className="text-indigo-400 font-medium">AI</span> and{" "}
          <span className="text-teal-400 font-medium">full-stack development</span>. 
          Currently mastering the MERN stack while exploring the frontiers of generative AI.
        </motion.p>

        {/* Location */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-1.5 text-gray-500 text-sm mb-10"
        >
          <MapPin size={13} className="text-indigo-400" />
          Pimpri Chinchwad, Maharashtra, India
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={scrollToExperience}
            className="group flex items-center gap-2 px-7 py-3 rounded-xl font-medium text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #6366f1, #4f46e5)",
              boxShadow: "0 0 30px rgba(99,102,241,0.4)",
            }}
          >
            <Sparkles size={16} />
            View Skills
            <ArrowDown
              size={14}
              className="group-hover:translate-y-1 transition-transform"
            />
          </button>
          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 px-7 py-3 rounded-xl font-medium text-gray-300 border border-gray-700 hover:border-indigo-500/50 hover:text-white transition-all duration-300 hover:bg-white/5"
          >
            <Mail size={15} />
            Get In Touch
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <a
            href="https://www.linkedin.com/in/nikhilborse-29644232b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-gray-500 hover:text-indigo-400 transition-colors text-sm"
          >
            <Linkedin size={14} />
            LinkedIn
          </a>
          <span className="text-gray-700">·</span>
          <a
            href="mailto:njborse007@gmail.com"
            className="flex items-center gap-1.5 text-gray-500 hover:text-teal-400 transition-colors text-sm"
          >
            <Mail size={14} />
            njborse007@gmail.com
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-gray-600 text-xs font-mono tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-indigo-500 to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
