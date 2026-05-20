"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

import Splash from "@/components/Splash";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Lazy-load canvas background for performance
const AnimatedBackground = dynamic(() => import("@/components/AnimatedBackground"), {
  ssr: false,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Splash onComplete={() => setLoaded(true)} />
      {loaded && (
        <>
          <AnimatedBackground />
          <Navigation />
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Education />
            <Contact />
            <Footer />
          </main>
        </>
      )}
    </>
  );
}
