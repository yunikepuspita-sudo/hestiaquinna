"use client";

import { useEffect, useRef } from "react";

// A dependency-free, GPU-friendly starfield rendered on a 2D canvas.
// Three parallax layers drift as you scroll, occasional shooting stars streak
// across, and the whole thing degrades gracefully on low-power devices.

type Star = {
  x: number;
  y: number;
  z: number; // depth layer 0..1 (drives size + parallax)
  r: number;
  tw: number; // twinkle phase
};

type Shooting = {
  x: number;
  y: number;
  len: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
};

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let shooters: Shooting[] = [];
    let raf = 0;
    let frame = 0;
    let scrollY = window.scrollY;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function build() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = width + "px";
      canvas!.style.height = height + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales with area but is capped for performance.
      const count = Math.min(520, Math.floor((width * height) / 2600));
      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height * 1.4,
          z,
          r: z * 1.6 + 0.3,
          tw: Math.random() * Math.PI * 2,
        };
      });
    }

    function spawnShooter() {
      const fromLeft = Math.random() > 0.5;
      const startX = fromLeft ? rand(-100, width * 0.3) : rand(width * 0.7, width + 100);
      shooters.push({
        x: startX,
        y: rand(0, height * 0.5),
        len: rand(80, 180),
        vx: fromLeft ? rand(6, 10) : rand(-10, -6),
        vy: rand(3, 6),
        life: 0,
        max: rand(40, 70),
      });
    }

    function draw() {
      frame++;
      ctx!.clearRect(0, 0, width, height);

      // Parallax: nearer stars (higher z) shift more with scroll.
      for (const s of stars) {
        const parallax = (scrollY * (0.02 + s.z * 0.12)) % (height * 1.4);
        let y = s.y - parallax;
        if (y < 0) y += height * 1.4;

        const twinkle = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(frame * 0.02 + s.tw);
        const alpha = (0.35 + s.z * 0.65) * twinkle;

        ctx!.beginPath();
        ctx!.arc(s.x, y, s.r, 0, Math.PI * 2);
        // Cooler blue-white for far stars, warmer for near ones.
        const tint = s.z > 0.75 ? "255,247,237" : s.z > 0.4 ? "202,240,248" : "150,180,255";
        ctx!.fillStyle = `rgba(${tint},${alpha})`;
        ctx!.fill();

        // A soft glow for the brightest stars.
        if (s.z > 0.85) {
          ctx!.beginPath();
          ctx!.arc(s.x, y, s.r * 3.2, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(${tint},${alpha * 0.12})`;
          ctx!.fill();
        }
      }

      // Shooting stars.
      if (!reduced && Math.random() < 0.004 && shooters.length < 2) spawnShooter();
      shooters = shooters.filter((sh) => sh.life < sh.max);
      for (const sh of shooters) {
        sh.life++;
        sh.x += sh.vx;
        sh.y += sh.vy;
        const p = 1 - sh.life / sh.max;
        const grad = ctx!.createLinearGradient(
          sh.x,
          sh.y,
          sh.x - sh.vx * (sh.len / 10),
          sh.y - sh.vy * (sh.len / 10)
        );
        grad.addColorStop(0, `rgba(202,240,248,${p})`);
        grad.addColorStop(1, "rgba(202,240,248,0)");
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 2;
        ctx!.beginPath();
        ctx!.moveTo(sh.x, sh.y);
        ctx!.lineTo(sh.x - sh.vx * (sh.len / 10), sh.y - sh.vy * (sh.len / 10));
        ctx!.stroke();
      }

      raf = requestAnimationFrame(draw);
    }

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => build();

    build();
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
