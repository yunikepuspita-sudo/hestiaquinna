"use client";

// Pure CSS/SVG celestial bodies — no textures to download, crisp at any size,
// and each one animated. Kept deliberately lightweight so the journey scrolls
// at 60fps even on modest hardware.

export default function CelestialBody({ id }: { id: string }) {
  switch (id) {
    case "earth":
      return <Earth />;
    case "moon":
      return <Moon />;
    case "solar-system":
      return <SolarSystem />;
    case "milky-way":
      return <MilkyWay />;
    default:
      return null;
  }
}

function Earth() {
  return (
    <div className="relative h-64 w-64 animate-float sm:h-72 sm:w-72">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_30%,#7fd0ff,#1f6fd6_45%,#0a3a7a_80%,#04203f)] shadow-[0_0_70px_10px_rgba(76,201,240,0.35),inset_-24px_-18px_60px_rgba(0,0,0,0.6)]" />
      {/* continents */}
      <div className="absolute inset-0 overflow-hidden rounded-full opacity-80">
        <div className="animate-spin-slower absolute inset-0">
          <span className="absolute left-[22%] top-[30%] h-14 w-16 rounded-[45%] bg-emerald-500/70 blur-[1px]" />
          <span className="absolute left-[55%] top-[24%] h-10 w-12 rounded-[50%] bg-emerald-600/70 blur-[1px]" />
          <span className="absolute left-[40%] top-[58%] h-16 w-14 rounded-[48%] bg-green-600/60 blur-[1px]" />
          <span className="absolute left-[70%] top-[62%] h-9 w-10 rounded-[50%] bg-emerald-500/60 blur-[1px]" />
        </div>
      </div>
      {/* cloud sheen */}
      <div className="animate-spin-slow absolute inset-0 rounded-full bg-[radial-gradient(circle_at_70%_75%,rgba(255,255,255,0.28),transparent_40%)]" />
      {/* atmosphere ring */}
      <div className="absolute -inset-2 rounded-full ring-1 ring-aurora/30 blur-[1px]" />
    </div>
  );
}

function Moon() {
  return (
    <div className="relative h-56 w-56 animate-float sm:h-64 sm:w-64">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_32%,#f2f0eb,#c9c6bd_55%,#8a887f_85%)] shadow-[0_0_50px_6px_rgba(226,232,240,0.18),inset_-20px_-16px_50px_rgba(0,0,0,0.55)]" />
      {/* craters */}
      <span className="absolute left-[30%] top-[28%] h-8 w-8 rounded-full bg-black/15 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.4)]" />
      <span className="absolute left-[58%] top-[45%] h-5 w-5 rounded-full bg-black/15 shadow-[inset_2px_2px_3px_rgba(0,0,0,0.4)]" />
      <span className="absolute left-[42%] top-[62%] h-6 w-6 rounded-full bg-black/12 shadow-[inset_2px_2px_3px_rgba(0,0,0,0.4)]" />
      <span className="absolute left-[68%] top-[26%] h-3 w-3 rounded-full bg-black/12" />
      <span className="absolute left-[22%] top-[55%] h-4 w-4 rounded-full bg-black/12" />
    </div>
  );
}

function SolarSystem() {
  const planets = [
    { size: 6, orbit: 70, dur: "6s", color: "#b0b0b0" },
    { size: 9, orbit: 96, dur: "10s", color: "#e0a86b" },
    { size: 8, orbit: 122, dur: "14s", color: "#4cc9f0" },
    { size: 7, orbit: 146, dur: "18s", color: "#e06b4c" },
  ];
  return (
    <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
      {/* sun */}
      <div className="animate-pulse-glow absolute h-16 w-16 rounded-full bg-[radial-gradient(circle,#fff3b0,#ffb703_60%,#ff8500)] shadow-[0_0_60px_16px_rgba(255,183,3,0.55)]" />
      {planets.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/10"
          style={{ width: p.orbit * 2, height: p.orbit * 2 }}
        >
          <div
            className="absolute left-1/2 top-0 -translate-x-1/2"
            style={{
              animation: `spin ${p.dur} linear infinite`,
              width: p.orbit * 2,
              height: p.orbit * 2,
              transformOrigin: "center",
              position: "absolute",
              left: 0,
              top: 0,
            }}
          >
            <span
              className="absolute left-1/2 top-0 block -translate-x-1/2 rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: p.color,
                boxShadow: `0 0 10px 1px ${p.color}`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function MilkyWay() {
  return (
    <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
      <div className="animate-spin-slower relative h-full w-full">
        {/* spiral arms via layered conic + radial gradients */}
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(123,47,247,0.35),transparent_25%,rgba(76,201,240,0.35),transparent_50%,rgba(247,37,133,0.3),transparent_75%,rgba(123,47,247,0.35),transparent)] blur-md" />
        <div className="absolute inset-6 rounded-full bg-[conic-gradient(from_90deg,transparent,rgba(202,240,248,0.4),transparent_30%,rgba(123,47,247,0.4),transparent_60%,rgba(76,201,240,0.35),transparent)] blur-sm opacity-80" />
      </div>
      {/* galactic core */}
      <div className="absolute h-14 w-14 rounded-full bg-[radial-gradient(circle,#fff,#ffe8b0_40%,#ffb703_70%,transparent)] shadow-[0_0_50px_18px_rgba(255,232,176,0.5)]" />
    </div>
  );
}
