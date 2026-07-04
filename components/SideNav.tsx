"use client";

import { useEffect, useState } from "react";

const stops = [
  { id: "hero", label: "Start" },
  { id: "earth", label: "Earth" },
  { id: "moon", label: "Moon" },
  { id: "solar-system", label: "Solar System" },
  { id: "milky-way", label: "Milky Way" },
  { id: "research", label: "Research" },
  { id: "journal", label: "Science Journal" },
  { id: "olympiad", label: "Olympiad" },
  { id: "timeline", label: "Timeline" },
  { id: "about", label: "About" },
];

export default function SideNav() {
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    stops.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Top progress meter */}
      <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-aurora via-plasma to-stardust transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Vertical dot rail */}
      <nav
        aria-label="Section navigation"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex"
      >
        {stops.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex items-center gap-2"
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={`whitespace-nowrap text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? "text-aurora opacity-100"
                    : "text-ice/50 opacity-0 group-hover:opacity-100"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`block rounded-full border transition-all duration-300 ${
                  isActive
                    ? "h-3 w-3 border-aurora bg-aurora shadow-[0_0_12px_2px_rgba(76,201,240,0.6)]"
                    : "h-2 w-2 border-ice/40 bg-transparent group-hover:border-aurora"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
