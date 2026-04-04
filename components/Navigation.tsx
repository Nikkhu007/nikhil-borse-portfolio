"use client";
import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="progress-bar"
        style={{ scaleX, transformOrigin: "0%" }}
      />

      {/* Desktop nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 py-4 glass">
        <button
          onClick={() => scrollTo("hero")}
          className="font-display font-bold text-lg gradient-text"
        >
          NB
        </button>
        <div className="flex items-center gap-1">
          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`px-3 py-1.5 text-sm rounded-lg font-body transition-all duration-200 ${
                active === id
                  ? "text-white bg-indigo-500/20 border border-indigo-500/30"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
          style={{
            background: "linear-gradient(135deg, #6366f1, #4f46e5)",
            boxShadow: "0 0 20px rgba(99,102,241,0.3)",
          }}
        >
          <Download size={14} /> Resume
        </a>
      </nav>

      {/* Mobile nav */}
      <div className="mobile-nav md:hidden">
        <div className="flex justify-around items-center px-2">
          {SECTIONS.slice(0, 5).map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-all ${
                active === id ? "text-indigo-400" : "text-gray-500"
              }`}
            >
              <div
                className={`w-1 h-1 rounded-full transition-all ${
                  active === id ? "bg-indigo-400 scale-125" : "bg-transparent"
                }`}
              />
              <span className="text-[10px] font-mono tracking-wider uppercase">
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile hamburger for full menu */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-4 right-4 z-[60] md:hidden glass rounded-lg p-2"
      >
        {menuOpen ? (
          <X size={18} className="text-white" />
        ) : (
          <Menu size={18} className="text-gray-300" />
        )}
      </button>

      {/* Mobile full menu */}
      {menuOpen && (
        <motion.div
          className="fixed inset-0 z-[55] flex flex-col items-center justify-center md:hidden"
          style={{ background: "rgba(6,6,10,0.97)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {SECTIONS.map(({ id, label }, i) => (
            <motion.button
              key={id}
              onClick={() => scrollTo(id)}
              className={`text-2xl font-display font-bold py-3 transition-colors ${
                active === id ? "gradient-text" : "text-gray-400"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              {label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </>
  );
}
