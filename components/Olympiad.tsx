"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { medals, type Medal } from "@/lib/content";

const tierColor: Record<Medal["tier"], string> = {
  gold: "#ffd60a",
  silver: "#e2e8f0",
  bronze: "#e0955a",
  honor: "#4cc9f0",
};

export default function Olympiad() {
  const [selected, setSelected] = useState<Medal | null>(null);

  return (
    <section id="olympiad" className="section-shell">
      <header className="mb-10 text-center">
        <span className="eyebrow mx-auto">🏆 Olympiad</span>
        <h2 className="font-display text-3xl font-bold sm:text-5xl">
          The <span className="gradient-text">Space Station</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ice/70">
          Every achievement is a satellite in orbit. The more we accomplish, the
          busier the sky above the station becomes.
        </p>
      </header>

      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Orbiting station */}
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          {/* orbit rings */}
          {[0, 1, 2].map((r) => (
            <div
              key={r}
              className="absolute rounded-full border border-white/10"
              style={{ inset: `${r * 13}%` }}
            />
          ))}

          {/* station core */}
          <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-cosmos to-nebula shadow-[0_0_40px_rgba(76,201,240,0.3)] ring-1 ring-aurora/30">
            <div className="absolute -left-8 top-1/2 h-2 w-8 -translate-y-1/2 bg-aurora/40" />
            <div className="absolute -right-8 top-1/2 h-2 w-8 -translate-y-1/2 bg-aurora/40" />
            <div className="absolute -left-14 top-1/2 h-10 w-6 -translate-y-1/2 rounded bg-plasma/30" />
            <div className="absolute -right-14 top-1/2 h-10 w-6 -translate-y-1/2 rounded bg-plasma/30" />
            <span className="text-2xl">🛰️</span>
          </div>

          {/* medal satellites */}
          {medals.map((m, i) => {
            const radius = 34 + (i % 3) * 11; // percent from center
            const duration = 18 + (i % 3) * 8;
            const delay = -(i * (duration / medals.length));
            return (
              <div
                key={m.id}
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{
                  animation: `spin ${duration}s linear infinite`,
                  animationDelay: `${delay}s`,
                }}
              >
                <button
                  onClick={() => setSelected(m)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125"
                  style={{ left: `${radius * 3.2}px`, top: 0 }}
                  aria-label={`${m.award} — ${m.event}`}
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-black shadow-lg"
                    style={{
                      background: tierColor[m.tier],
                      boxShadow: `0 0 14px 2px ${tierColor[m.tier]}aa`,
                    }}
                  >
                    ★
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Detail / roster */}
        <div>
          <motion.div
            key={selected?.id ?? "hint"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="glass mb-6 rounded-xl p-5"
          >
            {selected ? (
              <>
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ background: tierColor[selected.tier] }}
                  />
                  <span className="font-mono text-xs uppercase tracking-widest text-ice/60">
                    {selected.year}
                  </span>
                </div>
                <p className="font-display text-2xl font-bold">{selected.award}</p>
                <p className="mt-1 text-ice/70">{selected.event}</p>
              </>
            ) : (
              <p className="text-sm text-ice/60">
                Tap a satellite to inspect the achievement it carries.
              </p>
            )}
          </motion.div>

          <ul className="space-y-2">
            {medals.map((m) => (
              <li key={m.id}>
                <button
                  onClick={() => setSelected(m)}
                  className="flex w-full items-center gap-3 rounded-lg border border-white/5 px-3 py-2 text-left text-sm transition hover:border-aurora/30 hover:bg-white/5"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: tierColor[m.tier] }}
                  />
                  <span className="font-medium text-ice">{m.award}</span>
                  <span className="truncate text-ice/50">{m.event}</span>
                  <span className="ml-auto font-mono text-[10px] text-ice/40">
                    {m.year}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
