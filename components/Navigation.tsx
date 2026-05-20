"use client";
import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ExternalLink } from "lucide-react";

const NAV = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const MOBILE_NAV = NAV.slice(0, 5);

export default function Navigation() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Progress bar */}
      <motion.div className="scroll-progress" style={{ scaleX, width: "100%" }} />

      {/* Desktop nav */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 ${
          scrolled ? "glass shadow-card" : "glass"
        }`}
        style={{ maxWidth: "fit-content" }}
        role="navigation"
        aria-label="Main navigation"
      >
        <button
          onClick={() => go("hero")}
          className="mr-2 px-3 py-1.5 font-semibold g-text text-sm"
          aria-label="Go to home"
        >
          NB
        </button>
        {NAV.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => go(id)}
            aria-current={active === id ? "page" : undefined}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
              active === id
                ? "bg-white/8 text-white"
                : "text-white/50 hover:text-white/80 hover:bg-white/5"
            }`}
          >
            {label}
          </button>
        ))}
        <a
          href="https://www.linkedin.com/in/nikhilborse-29644232b"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-sm font-medium text-white transition-all"
          style={{ background: "linear-gradient(135deg, #7c6af7, #5b50d6)", boxShadow: "0 0 20px rgba(124,106,247,0.35)" }}
        >
          <ExternalLink size={12} /> LinkedIn
        </a>
      </nav>

      {/* Mobile top-right menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-4 right-4 z-[70] md:hidden glass rounded-xl p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
          {menuOpen ? <X size={18} className="text-white" /> : <Menu size={18} className="text-white/70" />}
        </motion.div>
      </button>

      {/* Mobile full-screen menu */}
      <motion.div
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center md:hidden"
        style={{ background: "rgba(8,8,16,0.97)", backdropFilter: "blur(20px)" }}
        initial={false}
        animate={menuOpen ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
        transition={{ duration: 0.25 }}
      >
        {NAV.map(({ id, label }, i) => (
          <motion.button
            key={id}
            onClick={() => go(id)}
            className="text-3xl font-bold py-4 transition-colors focus:outline-none"
            style={{ color: active === id ? "#a89bff" : "rgba(255,255,255,0.4)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
          >
            {label}
          </motion.button>
        ))}
      </motion.div>

      {/* Mobile bottom nav */}
      <nav className="mobile-nav md:hidden" aria-label="Mobile navigation">
        <div className="flex justify-around items-center">
          {MOBILE_NAV.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              aria-current={active === id ? "page" : undefined}
              className="flex flex-col items-center gap-1 px-3 py-1 focus:outline-none"
              style={{ color: active === id ? "#a89bff" : "rgba(255,255,255,0.3)" }}
            >
              <div
                className="w-1 h-1 rounded-full transition-all duration-300"
                style={{ background: active === id ? "#a89bff" : "transparent", transform: active === id ? "scale(1.5)" : "scale(1)" }}
              />
              <span className="text-[10px] font-mono tracking-wider uppercase">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
