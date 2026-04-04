"use client";
import { motion } from "framer-motion";
import { Heart, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gray-800/50 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <span className="font-display font-bold gradient-text text-base">NB</span>
          <span>·</span>
          <span>Nikhil Borse</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            Built with <Heart size={12} className="text-indigo-400 mx-1 fill-indigo-400" /> & Next.js
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="mailto:njborse007@gmail.com"
            className="text-gray-500 hover:text-indigo-400 transition-colors"
          >
            <Mail size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/nikhilborse-29644232b"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-teal-400 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <span className="font-mono text-xs text-gray-700">
            Pimpri Chinchwad, India
          </span>
        </div>
      </div>
    </footer>
  );
}
