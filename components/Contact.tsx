"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Linkedin, MapPin, Globe, ArrowRight, Send } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-28 px-6 pb-44 md:pb-28" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(124,106,247,0.07) 0%, transparent 60%)" }}
      />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div variants={stagger(0.08)} initial="hidden" animate={inView ? "show" : "hidden"}>
          <motion.div variants={fadeUp} className="section-label mb-10" style={{ color: "#34d4be" }}>
            Contact
          </motion.div>

          <div className="grid md:grid-cols-2 gap-14 items-start">
            <div>
              <motion.h2 variants={fadeUp} className="text-display text-4xl sm:text-5xl text-white mb-4" style={{ lineHeight: 1.05 }}>
                Let's build<br /><span className="g-text">something</span><br />impactful
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.45)" }}>
                I'm always open to new opportunities, collaborations, and connections in AI Product Management and Prompt Engineering. Reach out and let's connect!
              </motion.p>

              <motion.div variants={stagger(0.08)} className="space-y-3">
                {[
                  { icon: Mail, label: "Email", value: "njborse007@gmail.com", href: "mailto:njborse007@gmail.com", accent: "#7c6af7" },
                  { icon: Linkedin, label: "LinkedIn", value: "nikhilborse-29644232b", href: "https://www.linkedin.com/in/nikhilborse-29644232b", accent: "#34d4be" },
                  { icon: Globe, label: "Portfolio", value: "nikhil-borse-portfolio.vercel.app", href: "https://nikhil-borse-portfolio.vercel.app", accent: "#a89bff" },
                  { icon: MapPin, label: "Location", value: "Pimpri Chinchwad, Maharashtra, India", href: null, accent: "#f5a623" },
                ].map(({ icon: Icon, label, value, href, accent }) => (
                  <motion.div key={label} variants={fadeUp}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="glass-card flex items-center gap-4 rounded-xl p-4 group"
                      >
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${accent}12` }}>
                          <Icon size={14} style={{ color: accent }} />
                        </div>
                        <div>
                          <p className="text-mono text-[10px] uppercase tracking-wider mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</p>
                          <p className="text-white text-sm font-medium">{value}</p>
                        </div>
                        <ArrowRight size={13} className="ml-auto transition-all group-hover:translate-x-1" style={{ color: accent }} />
                      </a>
                    ) : (
                      <div className="glass-card flex items-center gap-4 rounded-xl p-4">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${accent}12` }}>
                          <Icon size={14} style={{ color: accent }} />
                        </div>
                        <div>
                          <p className="text-mono text-[10px] uppercase tracking-wider mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</p>
                          <p className="text-white text-sm font-medium">{value}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Quick info panel */}
            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-8">
              <div
                className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(52,212,190,0.07) 0%, transparent 70%)" }}
              />
              <h3 className="font-semibold text-white mb-6">Quick Info</h3>
              <div className="space-y-5">
                {[
                  { label: "Status", value: "Open to Opportunities", color: "#34d4be", dot: true },
                  { label: "Target Role", value: "AI PM / Prompt Engineer", color: "#7c6af7" },
                  { label: "Stack", value: "MERN + Python + AI", color: "#a89bff" },
                  { label: "Certifications", value: "5 AI Certs Completed", color: "#f5a623" },
                  { label: "University", value: "SPPU, Pune", color: "#7c6af7" },
                  { label: "Grad Year", value: "August 2028", color: "rgba(255,255,255,0.5)" },
                ].map(({ label, value, color, dot }) => (
                  <div key={label} className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</span>
                    <span className="text-sm font-medium flex items-center gap-1.5" style={{ color }}>
                      {dot && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }} />}
                      {value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                <a
                  href="mailto:njborse007@gmail.com"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-all"
                  style={{ background: "linear-gradient(135deg, #7c6af7, #5b50d6)", boxShadow: "0 0 25px rgba(124,106,247,0.35)" }}
                >
                  <Send size={13} /> Send Message
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
