# hestiaquinna.com — Cosmic Journey

> **Exploring the Universe, One Question at a Time.**

The **digital scientific identity** of Hestia Quinna — an immersive,
single-page scrollytelling experience that carries the visitor on a journey
outward through the cosmos while telling the story of a young scientist in
physics, astronomy, and artificial intelligence.

This is not a blog. It is a living record designed to grow over 10–15 years
into a science journal, a research repository, an olympiad portfolio, and
eventually the official site of Hestia Quinna as a researcher.

---

## ✨ The experience

One continuous scroll — no page changes, one universe:

| Section | What happens |
| --- | --- |
| **Hero** | Night sky, a telescope raising toward the stars, ambient sound you can switch on. |
| **Earth → Moon → Solar System → Milky Way** | Parallax journey outward, each stop a hand-crafted CSS/SVG celestial body. |
| **Research** | Choose a planet (Mars, Jupiter, Saturn) and unfold its layers: simulation → Python code → paper → notebook. |
| **Science Journal** | A NASA-style **Mission Log** instead of blog posts. |
| **Olympiad** | A **space station** whose medals orbit as satellites — the more achievements, the busier the sky. |
| **Trajectory** | A timeline drawn as a **rocket launch**, ground-up to deep space. |
| **About** | A real, draggable **3D interactive sky** (drag · zoom · rotate). |
| **Ask Hestia** | A built-in assistant that explains physics & astronomy — Kepler's laws, why stars shine, black holes… |

Extras: animated starfield with shooting stars, scroll-progress meter,
section rail navigation, reduced-motion support, and full SEO/social metadata.

## 🛠 Tech stack

- **[Next.js 14](https://nextjs.org/)** (App Router, static export)
- **React 18** + **TypeScript**
- **[Three.js](https://threejs.org/)** via **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber)** + **drei** — the 3D interactive sky
- **[Framer Motion](https://www.framer.com/motion/)** & **[GSAP](https://gsap.com/)** — animation
- **[Tailwind CSS](https://tailwindcss.com/)** — styling
- Custom **Canvas 2D** starfield (no assets, 60fps)
- Web Audio API ambient pad (synthesised — nothing to download)

## 🚀 Local development

```bash
npm install       # first time (Node 18+)
npm run dev        # http://localhost:3000
```

## 📦 Production build

```bash
npm run build      # generates a fully static site in ./out
```

## 🌐 Deploy to Netlify

This repo is Netlify-ready via [`netlify.toml`](./netlify.toml):

- **Build command:** `npm run build`
- **Publish directory:** `out`

**One-time setup:**

1. Push this branch to GitHub (already configured).
2. In Netlify → **Add new site → Import an existing project** → pick this repo.
   Netlify reads `netlify.toml` automatically, so no manual config is needed.
3. **Domain settings → Add custom domain →** `hestiaquinna.com`, then point
   your registrar's DNS at Netlify (or use Netlify DNS). Enable HTTPS.

Every push to the deploy branch triggers an automatic rebuild.

## 🧩 Editing content

All copy lives in [`lib/content.ts`](./lib/content.ts) — journey text,
research planets, missions, medals, the timeline, the "Ask Hestia"
knowledge base, the profile, and even the navigation and footer links.
The file opens with a short, plain-language editing guide, so you don't
need to be a programmer to update it: change the words between the quotes,
copy a block to add an item, delete a block to remove one. Add a mission,
a medal, or a journey stop and the UI (including the side-rail navigation)
updates itself — no component changes required.

## 🔭 Roadmap

- Swap the offline "Ask Hestia" knowledge base for a live LLM endpoint.
- Add MDX-powered long-form journal entries.
- Real star-map data (drag/zoom sky using an actual catalogue).
- Spline / glTF 3D avatar in the About section.
