// ---------------------------------------------------------------------------
// Central content model for hestiaquinna.com
// ---------------------------------------------------------------------------
//
// 👋 EDITING GUIDE (you don't need to be a programmer)
//
// This single file holds ALL the words and lists that make up the site. Change
// the text here and the page updates itself — you never have to touch the
// components. A few gentle rules:
//
//   • Keep the punctuation. Every line of text sits inside "quotes" and ends
//     with a comma. Leave the quotes and commas exactly where they are and
//     only change the words between the quotes.
//   • To ADD an item (a mission, a medal, a journey stop…), copy one existing
//     { ... } block, paste it right below, and edit the words inside.
//   • To REMOVE an item, delete its whole { ... } block, including the comma.
//   • The little "id" values (like "earth" or "m1") are internal labels — keep
//     each one unique and stick to lowercase letters, numbers, and dashes.
//
// Each section below is marked with a heading so you can find what you need.
// ---------------------------------------------------------------------------

// ------------------------------ Journey ------------------------------------
// The scroll outward from home into deep space. Each stop is one full screen.

export type JourneyStop = {
  id: string;
  emoji: string;
  label: string;
  title: string;
  copy: string;
};

export const journey: JourneyStop[] = [
  {
    id: "earth",
    emoji: "🌍",
    label: "Earth",
    title: "It begins at home.",
    copy: "A pale blue dot suspended in a sunbeam — the only world we have ever known to hold curiosity. Every question I ask starts from this fragile, luminous ground.",
  },
  {
    id: "moon",
    emoji: "🌙",
    label: "Moon",
    title: "Our first step outward.",
    copy: "The Moon taught humanity that the sky is a place, not a ceiling. Tides, eclipses, and libration — my earliest notebooks are full of its quiet arithmetic.",
  },
  {
    id: "solar-system",
    emoji: "☀️",
    label: "Solar System",
    title: "A family of worlds.",
    copy: "Eight planets locked in Kepler's elegant dance. Studying their orbits is where physics stopped being equations on a page and became the machinery of the cosmos.",
  },
  {
    id: "milky-way",
    emoji: "🌌",
    label: "Milky Way",
    title: "Two hundred billion suns.",
    copy: "A barred spiral we live inside and can never photograph from without. Between its arms lie the questions I want to spend a lifetime answering.",
  },
];

// --------------------------- Research planets ------------------------------

export type ResearchPlanet = {
  id: string;
  name: string;
  color: string;
  accent: string;
  summary: string;
  layers: { label: string; detail: string }[];
};

export const researchPlanets: ResearchPlanet[] = [
  {
    id: "mars",
    name: "Mars",
    color: "#c1440e",
    accent: "#ff7043",
    summary: "Modelling dust-storm dynamics and thin-atmosphere heat transfer.",
    layers: [
      {
        label: "Physics Simulation",
        detail:
          "A 1-D radiative–convective model of the Martian boundary layer, exploring how suspended dust reshapes the daytime temperature profile.",
      },
      {
        label: "Python Code",
        detail:
          "NumPy + SciPy integrator with a Monte-Carlo scattering kernel; results plotted against Viking lander telemetry for validation.",
      },
      {
        label: "Paper",
        detail:
          "“Thermal Response of the Martian Lower Atmosphere to Dust Loading” — draft manuscript, methods and figures complete.",
      },
      {
        label: "Notebook",
        detail:
          "Fully reproducible Jupyter notebook: derivation, code, and every figure regenerated from raw data in one run.",
      },
    ],
  },
  {
    id: "jupiter",
    name: "Jupiter",
    color: "#c99039",
    accent: "#f4d58d",
    summary: "Tracking Galilean-moon resonances and orbital period ratios.",
    layers: [
      {
        label: "Physics Simulation",
        detail:
          "An N-body integrator resolving the 4:2:1 Laplace resonance of Io, Europa, and Ganymede over 10⁵ orbits.",
      },
      {
        label: "Python Code",
        detail:
          "Symplectic leapfrog integrator with adaptive energy monitoring to keep long-run drift below one part in 10⁶.",
      },
      {
        label: "Paper",
        detail:
          "Short report on resonance stability under perturbed initial conditions, with phase-space diagrams.",
      },
      {
        label: "Notebook",
        detail:
          "Interactive notebook animating the moons' conjunctions and the tidal heating implications for Io.",
      },
    ],
  },
  {
    id: "saturn",
    name: "Saturn",
    color: "#d8c48a",
    accent: "#ffe8b0",
    summary: "Ring-particle collisions and the physics of the Cassini Division.",
    layers: [
      {
        label: "Physics Simulation",
        detail:
          "A local shearing-box simulation of ring particles, reproducing self-gravity wakes and spacing statistics.",
      },
      {
        label: "Python Code",
        detail:
          "Vectorised collision solver in Python with a spatial hash grid for O(N) neighbour queries.",
      },
      {
        label: "Paper",
        detail:
          "Notes on how orbital resonances with Mimas sculpt the Cassini Division — the cleanest gap in the Solar System.",
      },
      {
        label: "Notebook",
        detail:
          "Notebook rendering the ring density profile and comparing it with Cassini spacecraft occultation data.",
      },
    ],
  },
];

// ------------------------------ Missions -----------------------------------

export type Mission = {
  code: string;
  title: string;
  category: string;
  excerpt: string;
};

export const missions: Mission[] = [
  {
    code: "001",
    title: "Why Stars Shine",
    category: "Astrophysics",
    excerpt:
      "Proton–proton fusion, quantum tunnelling, and the hundred-thousand-year journey a photon takes from the solar core to the surface.",
  },
  {
    code: "002",
    title: "Understanding Gravity",
    category: "Physics",
    excerpt:
      "From Newton's inverse square to Einstein's curved spacetime — how the weakest force ends up shaping the largest structures.",
  },
  {
    code: "003",
    title: "Black Holes",
    category: "Relativity",
    excerpt:
      "Event horizons, Hawking radiation, and why an object with no surface can still be the loudest thing in a galaxy.",
  },
  {
    code: "004",
    title: "The Language of Light",
    category: "Spectroscopy",
    excerpt:
      "Every element signs its name in spectral lines. How we read the temperature, motion, and chemistry of a star we can never touch.",
  },
  {
    code: "005",
    title: "Teaching Machines to See Galaxies",
    category: "AI + Astronomy",
    excerpt:
      "Training a convolutional network to classify galaxy morphology — where artificial intelligence meets the deep sky.",
  },
  {
    code: "006",
    title: "The Shape of an Orbit",
    category: "Celestial Mechanics",
    excerpt:
      "Conic sections, escape velocity, and Kepler's second law — a hands-on derivation of why planets sweep equal areas in equal times.",
  },
];

// ------------------------------- Medals ------------------------------------

export type Medal = {
  id: string;
  award: string;
  event: string;
  year: string;
  tier: "gold" | "silver" | "bronze" | "honor";
};

export const medals: Medal[] = [
  { id: "m1", award: "Gold", event: "Astronomy Olympiad — National", year: "2025", tier: "gold" },
  { id: "m2", award: "Silver", event: "Physics Olympiad — Provincial", year: "2025", tier: "silver" },
  { id: "m3", award: "Bronze", event: "Science Fair — Research Track", year: "2024", tier: "bronze" },
  { id: "m4", award: "Honorable Mention", event: "Mathematics Olympiad", year: "2024", tier: "honor" },
  { id: "m5", award: "Finalist", event: "Young Astronomer Award", year: "2025", tier: "gold" },
  { id: "m6", award: "Merit", event: "AI Innovation Challenge", year: "2025", tier: "silver" },
];

// ------------------------------ Timeline -----------------------------------

export type TimelineStage = {
  year: string;
  title: string;
  detail: string;
};

export const timeline: TimelineStage[] = [
  {
    year: "2026",
    title: "Ignition",
    detail: "Launch of this scientific identity. First research notebooks and the science journal go public.",
  },
  {
    year: "2027",
    title: "Ascent",
    detail: "National olympiad campaigns in physics and astronomy; first peer-reviewed submission drafted.",
  },
  {
    year: "2028",
    title: "IOAA",
    detail: "Target: represent the national team at the International Olympiad on Astronomy and Astrophysics.",
  },
  {
    year: "2030",
    title: "MIT / Caltech",
    detail: "Undergraduate physics & astronomy — the observatory doors open wider.",
  },
  {
    year: "2035+",
    title: "Research",
    detail: "Toward original contributions in astrophysics and AI — the questions I don't yet know how to ask.",
  },
];

// --------------------------- Ask Hestia (AI) -------------------------------
// A lightweight, offline knowledge base. No external API keys required so the
// static site works anywhere; it can later be swapped for a real LLM endpoint.

export type Answer = {
  keywords: string[];
  title: string;
  body: string;
};

export const knowledgeBase: Answer[] = [
  {
    keywords: ["kepler", "law", "orbit", "planetary motion"],
    title: "Kepler's Laws of Planetary Motion",
    body: "1) Planets move in ellipses with the Sun at one focus. 2) A line joining a planet and the Sun sweeps out equal areas in equal times — planets speed up near perihelion. 3) The square of the orbital period is proportional to the cube of the semi-major axis (T² ∝ a³). Together they turned the sky from mystery into mechanics.",
  },
  {
    keywords: ["star", "shine", "fusion", "sun"],
    title: "Why Stars Shine",
    body: "Deep in a star's core, temperatures near 15 million K let hydrogen nuclei fuse into helium via the proton–proton chain. A tiny mass difference (Δm) is released as energy through E = mc². That energy random-walks outward as photons for ~100,000 years before finally escaping as starlight.",
  },
  {
    keywords: ["black hole", "event horizon", "singularity"],
    title: "Black Holes",
    body: "A black hole is a region where gravity is so strong that within the event horizon nothing — not even light — can escape. They form when massive stars collapse. Despite having no surface, infalling matter heats up and blazes across the electromagnetic spectrum, making some of them the brightest sources in the sky.",
  },
  {
    keywords: ["gravity", "einstein", "relativity", "spacetime"],
    title: "Gravity",
    body: "Newton described gravity as a force between masses (F = G·m₁m₂/r²). Einstein went deeper: mass and energy curve spacetime, and objects simply follow the straightest possible paths through that curved geometry. Falling is not being pulled — it is coasting along a geodesic.",
  },
  {
    keywords: ["milky way", "galaxy"],
    title: "The Milky Way",
    body: "Our home galaxy is a barred spiral roughly 100,000 light-years across, holding 100–400 billion stars. The Sun sits about 27,000 light-years from the centre, completing one orbit every ~230 million years — a single galactic year.",
  },
  {
    keywords: ["ai", "artificial intelligence", "machine learning", "neural"],
    title: "AI in Astronomy",
    body: "Modern surveys produce more images than humans can ever inspect. Neural networks — especially convolutional ones — learn to classify galaxies, spot supernovae, and flag exoplanet transits. AI doesn't replace the astronomer; it hands us a bigger telescope for the data.",
  },
  {
    keywords: ["ioaa", "olympiad", "astronomy olympiad"],
    title: "The IOAA",
    body: "The International Olympiad on Astronomy and Astrophysics is an annual competition for secondary-school students, testing theory, data analysis, and observation. Representing a national team there is one of the milestones on my roadmap.",
  },
];

export const suggestedQuestions = [
  "Explain Kepler's Laws",
  "Why do stars shine?",
  "What is a black hole?",
  "How does AI help astronomy?",
];

// ------------------------------ Profile ------------------------------------
// Who Hestia is. The `skills` list becomes the tag pills in the About section —
// add or remove a word and the pills follow.

export const profile = {
  name: "Hestia Quinna",
  tagline: "Exploring Physics, Astronomy and Artificial Intelligence.",
  slogan: "Exploring the Universe, One Question at a Time.",
  domain: "hestiaquinna.com",
  skills: ["Physics", "Astronomy", "Artificial Intelligence", "Python", "Research"],
};

// ---------------------------- Navigation -----------------------------------
// The side-rail dots and the footer links, in one place. The journey stops are
// pulled straight from the `journey` list above, so adding a new stop there
// automatically adds it to the navigation too — no need to repeat yourself.

export type NavSection = {
  id: string; // must match a section's `id` on the page
  label: string;
};

export const navSections: NavSection[] = [
  { id: "hero", label: "Start" },
  ...journey.map((stop) => ({ id: stop.id, label: stop.label })),
  { id: "research", label: "Research" },
  { id: "journal", label: "Science Journal" },
  { id: "olympiad", label: "Olympiad" },
  { id: "timeline", label: "Timeline" },
  { id: "about", label: "About" },
];

// The shorter set of shortcuts shown in the footer.
export const footerLinks: NavSection[] = [
  { id: "hero", label: "Top" },
  { id: "research", label: "Research" },
  { id: "journal", label: "Journal" },
  { id: "timeline", label: "Trajectory" },
];
