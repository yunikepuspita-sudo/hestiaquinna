"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/lib/content";

// The 3D scene is client-only and heavy, so load it lazily with a graceful
// placeholder. This keeps the initial bundle light and the build static-safe.
const Planet3D = dynamic(() => import("./Planet3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="animate-spin-slow h-24 w-24 rounded-full border-2 border-dashed border-aurora/40" />
    </div>
  ),
});

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Interactive sky */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass relative h-[380px] overflow-hidden rounded-3xl sm:h-[460px]"
        >
          <Planet3D />
          <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-ice/40">
            drag · zoom · rotate
          </span>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <span className="eyebrow">🔭 About</span>
          <h2 className="font-display text-3xl font-bold sm:text-5xl">
            A scientist in the making.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ice/75">
            I&apos;m {profile.name} — a student captivated by the physics of the
            very large and the very small, by the choreography of the planets,
            and by the machines we are teaching to help us see farther.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-ice/65">
            This site is not a blog. It is a{" "}
            <span className="text-aurora">digital scientific identity</span> —
            a growing record of research, olympiads, and questions, meant to
            evolve alongside a career from the classroom to the observatory.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Physics", "Astronomy", "Artificial Intelligence", "Python", "Research"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-ice/80"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
