"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Soft nebula wash */}
      <div className="pointer-events-none absolute inset-0 bg-radial-nebula" />

      {/* The telescope, slowly raising toward the sky */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-0 left-1/2 hidden -translate-x-1/2 md:block"
        aria-hidden="true"
      >
        <Telescope />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="eyebrow mx-auto"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-aurora" /> A Cosmic Journey
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 1 }}
          className="mx-auto mt-6 max-w-xl text-balance text-lg text-ice/80 sm:text-xl"
        >
          Exploring <span className="text-aurora">Physics</span>,{" "}
          <span className="text-plasma">Astronomy</span> and{" "}
          <span className="text-stardust">Artificial Intelligence</span>.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-3 font-mono text-xs uppercase tracking-[0.35em] text-ice/40"
        >
          {profile.slogan}
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#earth"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ice/60 transition hover:text-aurora"
        aria-label="Scroll to begin the journey"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to explore</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-ice/40 p-1">
          <motion.span
            className="block h-2 w-1 rounded-full bg-aurora"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}

function Telescope() {
  return (
    <svg
      width="320"
      height="300"
      viewBox="0 0 320 300"
      fill="none"
      className="opacity-90 drop-shadow-[0_0_25px_rgba(76,201,240,0.25)]"
    >
      {/* faint beam of sight */}
      <motion.path
        d="M210 90 L320 -40"
        stroke="url(#beam)"
        strokeWidth="40"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0.2] }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
      />
      {/* tripod */}
      <path d="M120 200 L90 300" stroke="#2a3357" strokeWidth="7" strokeLinecap="round" />
      <path d="M150 200 L170 300" stroke="#2a3357" strokeWidth="7" strokeLinecap="round" />
      <path d="M135 200 L135 270" stroke="#222a49" strokeWidth="7" strokeLinecap="round" />
      {/* mount */}
      <circle cx="135" cy="195" r="12" fill="#3a4677" />
      {/* tube, angled to the sky */}
      <g transform="rotate(-38 135 190)">
        <rect x="70" y="172" width="150" height="34" rx="17" fill="#4a5691" />
        <rect x="70" y="172" width="150" height="34" rx="17" fill="url(#tube)" />
        <rect x="205" y="166" width="26" height="46" rx="8" fill="#6b79bd" />
        {/* eyepiece */}
        <rect x="58" y="180" width="20" height="18" rx="5" fill="#2a3357" />
      </g>
      <defs>
        <linearGradient id="tube" x1="70" y1="172" x2="220" y2="206" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4cc9f0" stopOpacity="0.25" />
          <stop offset="1" stopColor="#7b2ff7" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="beam" x1="210" y1="90" x2="320" y2="-40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#caf0f8" stopOpacity="0.35" />
          <stop offset="1" stopColor="#caf0f8" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
