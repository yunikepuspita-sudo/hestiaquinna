"use client";

import { motion } from "framer-motion";
import type { JourneyStop } from "@/lib/content";
import CelestialBody from "./CelestialBody";

export default function JourneySection({
  stop,
  index,
}: {
  stop: JourneyStop;
  index: number;
}) {
  const flip = index % 2 === 1;

  return (
    <section id={stop.id} className="section-shell">
      <div
        className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
          flip ? "md:[direction:rtl]" : ""
        }`}
      >
        {/* Celestial body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex items-center justify-center [direction:ltr]"
        >
          <CelestialBody id={stop.id} />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: flip ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="[direction:ltr]"
        >
          <span className="eyebrow">
            <span className="text-base leading-none">{stop.emoji}</span> {stop.label}
          </span>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            {stop.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ice/75">
            {stop.copy}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
