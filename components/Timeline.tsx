"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/content";

export default function Timeline() {
  return (
    <section id="timeline" className="section-shell">
      <header className="mb-14 text-center">
        <span className="eyebrow mx-auto">🚀 Trajectory</span>
        <h2 className="font-display text-3xl font-bold sm:text-5xl">
          A <span className="gradient-text">Rocket Launch</span>, not a straight line
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ice/70">
          The plan reads from the ground up — ignition first, deep space last.
        </p>
      </header>

      <div className="relative mx-auto max-w-2xl">
        {/* the flight path */}
        <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-gradient-to-b from-stardust via-plasma to-aurora/40" />
        {/* rocket riding the path */}
        <motion.div
          initial={{ top: "100%" }}
          whileInView={{ top: "-4%" }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
          className="absolute left-1/2 z-10 -translate-x-1/2 text-2xl"
        >
          <span className="inline-block -rotate-0">🚀</span>
        </motion.div>

        <ul className="space-y-12">
          {[...timeline].reverse().map((stage, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={stage.year}
                initial={{ opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex ${left ? "justify-start" : "justify-end"}`}
              >
                <div className={`w-[45%] ${left ? "text-right" : "text-left"}`}>
                  <div className="glass rounded-xl p-5">
                    <p className="font-display text-2xl font-bold gradient-text">
                      {stage.year}
                    </p>
                    <p className="mt-1 font-semibold text-ice">{stage.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ice/65">
                      {stage.detail}
                    </p>
                  </div>
                </div>
                {/* node */}
                <span className="absolute left-1/2 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-void bg-aurora shadow-[0_0_14px_2px_rgba(76,201,240,0.7)]" />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
