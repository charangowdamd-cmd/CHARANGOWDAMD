# Charan Gowda M D — Immersive 3D Portfolio

> Software Engineer | Backend Developer | AI/ML Enthusiast

A single-page interactive portfolio built around a procedural 3D **Engineering Core** driven by scroll choreography and cursor physics.

<p align="center">
  <img src="./docs/engineering-core-flow.svg" alt="Engineering Core flowing scroll choreography animation" width="100%" />
</p>

## Live Preview

<p align="center">
  <img src="./docs/preview-hero.png" alt="Hero section featuring the 3D Engineering Core" width="100%" />
</p>

## Architecture & Features

### The Engineering Core (`src/scene/`)
A multi-part procedural Three.js / React Three Fiber sculpture—no static primitives:
- **Nucleus**: Faceted icosahedron crystal with pulsing `#3DF58A` emissive edges.
- **Gimbal Rings**: Four segmented brushed-metal rings rotating on independent axes that align harmonically by the Contact section.
- **Armature Plates**: Eight radial graphite shell segments that separate and tilt open to reveal internal mechanisms.
- **Mechanisms**: Precision toothed encoder disc and struts driven directly by scroll progress.
- **Orbitals & Filaments**: Orbital nodes on thin tracks with travelling light beads along quadratic Bezier filaments.
- **Particles**: Instanced dust specks displaced smoothly by the cursor.

### Scroll Choreography (`src/scroll/`)
- **Lenis** smooth scroll is driven by `gsap.ticker` (`lagSmoothing(0)`) for a single unified animation clock.
- **GSAP ScrollTrigger** writes continuous section progress (`0 → 6`) into a mutable store (`scrollState`), which R3F reads in `useFrame` with zero per-frame React re-renders.
- **Full Reverse & Reduced-Motion Support**: Scrolling up reverses every pose cleanly; `prefers-reduced-motion` switches to native scroll and static per-section poses.

### UI & Motion (`src/sections/`, `src/components/react-bits/`)
- **San Francisco** (`-apple-system`, `SF Pro Display`, `SF Pro Text`) typography with `SF Mono` / `JetBrains Mono` labels.
- **React Bits** components: `SplitText` hero reveal, `SpotlightCard` interactive surfaces, and `CountUp` open-source metrics.
- **Custom Cursor & Magnetism**: Desktop-only dot/ring cursor with contextual labels and magnetic links (disabled on touch devices).

## Tech Stack

- **Core**: React 19, TypeScript, Vite, Tailwind CSS v4
- **3D**: Three.js, React Three Fiber, Drei
- **Motion**: GSAP + ScrollTrigger, Lenis, Motion / Framer Motion, React Bits

## Local Development

```bash
pnpm install
pnpm run dev
```

Build and type-check:

```bash
pnpm run typecheck
pnpm run build
```

## Project Structure

```text
src/
├── components/react-bits/   # SplitText, SpotlightCard, CountUp
├── cursor/                  # CustomCursor and Magnetic wrapper
├── data/                    # Typed portfolio copy, projects, PRs, skills
├── hooks/                   # Environment, reduced-motion, WebGL & DPR detection
├── scene/                   # EngineeringCore, CoreParticles, SceneCanvas, fallback
├── scroll/                  # Keyframes, mutable scrollState, Lenis + ScrollTrigger
└── sections/                # Navbar, Hero, About, Experience, Projects, Open Source, Skills, Contact
```
