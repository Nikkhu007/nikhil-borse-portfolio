"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Globe2, Users, Target, Lightbulb, Rocket } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

const traits = [
  { icon: Zap, label: "Quick Learner", desc: "Rapidly adapts to emerging technologies and frameworks" },
  { icon: Lightbulb, label: "Curious by Nature", desc: "Constantly exploring AI frontiers and new possibilities" },
  { icon: Users, label: "Collaborative", desc: "Creates impactful, user-focused solutions with teams" },
  { icon: Target, label: "Product Thinker", desc: "Focuses on how AI can solve real-world problems at scale" },
  { icon: Globe2, label: "Open to Growth", desc: "Always improving both technical and product thinking skills" },
  { icon: Rocket, label: "Impact-Driven", desc: "Seeking AI PM and Prompt Engineering opportunities to grow" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.div variants={fadeUp} className="section-label mb-10">About Me</motion.div>

          <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-start">
            {/* Left */}
            <div>
              <motion.h2
                variants={fadeUp}
                className="text-heading text-3xl sm:text-4xl text-white mb-6"
              >
                Aspiring to bridge{" "}
                <span className="g-text">AI intelligence</span>{" "}
                with real-world impact
              </motion.h2>

              <div className="space-y-4" style={{ color: "rgba(255,255,255,0.55)" }}>
                {[
                  "Computer Engineering student at Savitribai Phule Pune University with a strong interest in Artificial Intelligence, Prompt Engineering, and AI Product Development.",
                  "Currently developing skills in Prompt Engineering — designing effective AI interactions and optimizing outputs from large language models. Also learning fundamentals of AI product thinking, focusing on how intelligent systems can solve real-world problems at scale.",
                  "Experienced with the MERN stack (MongoDB, Express.js, React, Node.js) and core web technologies like HTML, CSS, and JavaScript, giving me a solid technical foundation for building and deploying applications.",
                  "Currently looking for opportunities in AI Product Management and Prompt Engineering where I can contribute, learn, and grow. Let's connect and build something impactful!",
                ].map((text, i) => (
                  <motion.p key={i} variants={fadeUp} className="text-base leading-relaxed">
                    {i === 1 ? (
                      <>
                        Currently developing skills in{" "}
                        <span style={{ color: "#a89bff" }}>Prompt Engineering</span> — designing effective AI
                        interactions and optimizing outputs from large language models. Also learning fundamentals of{" "}
                        <span style={{ color: "#34d4be" }}>AI product thinking</span>, focusing on how intelligent
                        systems can solve real-world problems at scale.
                      </>
                    ) : text}
                  </motion.p>
                ))}
              </div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mt-8">
                <span className="chip">Pimpri Chinchwad, India</span>
                <span className="chip-teal">B.E. Computer Engineering</span>
                <span className="chip">Japanese (Elementary)</span>
              </motion.div>
            </div>

            {/* Right — trait grid */}
            <motion.div variants={stagger(0.06)} className="grid grid-cols-2 gap-3">
              {traits.map(({ icon: Icon, label, desc }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className="glass-card rounded-2xl p-4"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: "rgba(124,106,247,0.12)" }}
                  >
                    <Icon size={14} style={{ color: "#a89bff" }} />
                  </div>
                  <p className="text-white text-xs font-semibold mb-1">{label}</p>
                  <p className="text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
