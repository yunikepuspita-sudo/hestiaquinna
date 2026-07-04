"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { researchPlanets } from "@/lib/content";

export default function Research() {
  const [activeId, setActiveId] = useState(researchPlanets[0].id);
  const active = researchPlanets.find((p) => p.id === activeId)!;

  return (
    <section id="research" className="section-shell">
      <header className="mb-12 text-center">
        <span className="eyebrow mx-auto">✨ Research</span>
        <h2 className="font-display text-3xl font-bold sm:text-5xl">
          Choose a world. <span className="gradient-text">Open the research.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ice/70">
          Each planet holds a working investigation — from a physics simulation
          down to the paper and the reproducible notebook behind it.
        </p>
      </header>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Planet selector */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {researchPlanets.map((p) => {
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className="group relative flex flex-col items-center gap-3 outline-none"
                aria-pressed={isActive}
                aria-label={`Open research for ${p.name}`}
              >
                <span
                  className={`relative block h-24 w-24 rounded-full transition-all duration-500 sm:h-28 sm:w-28 ${
                    isActive ? "scale-110" : "opacity-70 group-hover:opacity-100"
                  }`}
                  style={{
                    background: `radial-gradient(circle at 34% 30%, ${p.accent}, ${p.color} 55%, #000 120%)`,
                    boxShadow: isActive
                      ? `0 0 46px 6px ${p.color}88, inset -12px -8px 30px rgba(0,0,0,0.6)`
                      : `inset -12px -8px 30px rgba(0,0,0,0.6)`,
                    animation: "spin 26s linear infinite",
                  }}
                >
                  {/* ring for Saturn */}
                  {p.id === "saturn" && (
                    <span className="absolute left-1/2 top-1/2 h-6 w-40 -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-2 border-[#e8d9a8]/70" />
                  )}
                </span>
                <span
                  className={`font-mono text-xs uppercase tracking-widest transition ${
                    isActive ? "text-aurora" : "text-ice/50"
                  }`}
                >
                  {p.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Research detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ background: active.accent, boxShadow: `0 0 12px ${active.accent}` }}
              />
              <h3 className="font-display text-2xl font-bold">{active.name}</h3>
            </div>
            <p className="mb-6 text-sm text-ice/70">{active.summary}</p>

            <ol className="relative space-y-4 border-l border-white/10 pl-6">
              {active.layers.map((layer, i) => (
                <motion.li
                  key={layer.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="relative"
                >
                  <span
                    className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-aurora/60 bg-void text-[8px] text-aurora"
                  >
                    {i + 1}
                  </span>
                  <p className="font-mono text-xs uppercase tracking-widest text-aurora">
                    {layer.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ice/75">
                    {layer.detail}
                  </p>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
