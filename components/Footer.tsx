"use client";
import { Linkedin, Mail, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative z-10 py-10 px-6 border-t"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="g-text font-black text-lg" style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.04em" }}>NB</span>
          <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>Nikhil Borse · Pimpri Chinchwad, India</span>
        </div>
        <div className="flex items-center gap-5">
          {[
            { icon: Mail, href: "mailto:njborse007@gmail.com", label: "Email" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/nikhilborse-29644232b", label: "LinkedIn" },
            { icon: Globe, href: "https://nikhil-borse-portfolio.vercel.app", label: "Portfolio" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="transition-opacity opacity-30 hover:opacity-80"
              style={{ color: "#a89bff" }}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
