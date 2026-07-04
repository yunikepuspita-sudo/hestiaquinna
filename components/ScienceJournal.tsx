"use client";

import { motion } from "framer-motion";
import { missions } from "@/lib/content";

export default function ScienceJournal() {
  return (
    <section id="journal" className="section-shell">
      <header className="mb-12 text-center">
        <span className="eyebrow mx-auto">📚 Science Journal</span>
        <h2 className="font-display text-3xl font-bold sm:text-5xl">
          Mission <span className="gradient-text">Log</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ice/70">
          Not a blog — a record of expeditions into ideas. Each entry is logged
          like a transmission from the field.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {missions.map((m, i) => (
          <motion.article
            key={m.code}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            className="glass group relative overflow-hidden rounded-xl p-6 transition-colors hover:border-aurora/40"
          >
            {/* scan line */}
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aurora/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.3em] text-aurora">
                MISSION {m.code}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ice/50">
                {m.category}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-ice transition-colors group-hover:text-aurora">
              {m.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ice/65">{m.excerpt}</p>

            <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ice/40">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Signal received
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
