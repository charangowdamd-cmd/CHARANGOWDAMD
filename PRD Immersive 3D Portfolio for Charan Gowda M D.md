# PRD: Immersive 3D Portfolio for Charan Gowda M D

Owner: Charan Gowda M D · Version 1.0 · 26 December 2026 · Draft

## 1. Overview

A single-page portfolio in which one original 3D object, the **Engineering Core**, is driven by scroll and responds to the cursor. It should feel like a premium, futuristic engineering environment while staying readable and recruiter-friendly.

**Problem:** typical student portfolios look alike and do not show craft or engineering depth.

**Audience:** recruiters and hiring managers (primary), engineers and open-source maintainers, peers and event judges.

**Positioning:** Software Engineer | Backend Developer | AI/ML Enthusiast.

## 2. Goals and success criteria

The numeric targets are proposed and can be adjusted.

| Goal | Measure |
| --- | --- |
| Memorable first impression | A real 3D Core is visible and reacting within the first screen |
| Recruiter speed | Name, role, résumé and projects reachable in under 10 seconds |
| Scroll feels physical | Core state follows scroll position in both directions |
| Performance | 60 fps on a mid-range laptop, at least 30 fps on a mid-range phone, LCP under 2.5 s |
| Accessibility | WCAG 2.1 AA for text and controls, full reduced-motion path |

**Out of scope for v1:** blog, CMS, backend, user accounts, contact form, light theme, sound.

## 3. Design system

| Token | Proposed value | Use |
| --- | --- | --- |
| Background | #0E1012 | Dark charcoal base |
| Surface | #171A1D | Panels |
| Graphite | #2A2F34 | Borders, dark metal |
| Silver | #B8BEC4 | Metal highlights |
| Text | #F2F4F5 | Headings and body |
| Muted | #929AA3 | Secondary text |
| Accent | #3DF58A | Sparing electric green |

- Typography: Space Grotesk for headings, Inter for body, JetBrains Mono for labels. Body text is at least 16 px.
- Minimal borders, elegant lighting, strong depth, generous space.
- Avoid templates, heavy glassmorphism, excess glow or gradients, rounded card grids, random floating icons and over-animated text.

## 4. The Engineering Core

This is the most important feature. A sphere, cube or planet is not acceptable.

| Part | Description | Behaviour |
| --- | --- | --- |
| Nucleus | Faceted geometric crystal with green emissive edges | Slow pulse |
| Gimbal rings | Three or four segmented metal rings on different axes | Independent speeds |
| Armature plates | Graphite architectural shell segments | Separate and reassemble |
| Mechanisms | Fine toothed discs, pins and struts | Rotate with scroll |
| Orbitals | Small nodes on thin tracks | Form a network in Open Source |
| Filaments | Fine connecting lines with travelling light | Appear from Experience onward |
| Particles | Sparse instanced dust | Displaced by the cursor |

- Built procedurally in React Three Fiber where possible, so parts can be animated individually and downloads stay small.
- PBR metal materials, an environment map for reflections, key and rim lights, soft contact shadow.
- Idle rotation is a small offset added on top of the scroll-controlled pose. It never replaces it.

## 5. Scroll choreography

One fixed canvas sits behind the content. Each section owns a keyframe for the Core and camera, and scroll progress interpolates between them. Reversing the scroll reverses the motion.

| Section | Core state | Camera | Content motion |
| --- | --- | --- | --- |
| Hero | Large, centred, assembled; subtle cursor tilt | Front | Headline clipping reveal |
| About | Moves aside, tilts, shell opens to show internals | Closer, slight orbit | Line-by-line text reveal, background parallax |
| Experience | Filaments and particles add complexity | Higher angle | Sticky timeline that draws with scroll |
| Projects | Parts separate, then link up per project | Pulls back | Pinned horizontal showcase |
| Open Source | Reorganises into ordered orbits and nodes | Near top-down | Contribution line with moving indicator |
| Skills and Education | Compact, calm, slightly scaled down | Settles | Kinetic type and hover labels |
| Contact | Rings align, motion slows to a final composition | Front, level | Gentle scale-in, then stillness |

In the hero the Core sits behind or beside the type with a contrast scrim, so text is never obscured.

## 6. Cursor interactions

| Interaction | Specification |
| --- | --- |
| Parallax | Background moves opposite the cursor; layers move at different speeds; movement capped at about 20 px |
| Core tilt | Damped tilt toward the cursor, about 8° at most |
| Magnetic elements | Buttons and nav links pull up to about 8 px within their vicinity |
| Project proximity | Previews tilt and distort on approach and hover |
| Particles | Gentle displacement near the cursor, then ease back |
| Typography | Subtle character movement on large headings only |
| Custom cursor | Small dot and ring; expands on interactive items; shows labels such as “View project” |

Touch devices keep native behaviour with no custom cursor or magnetism. Keyboard focus gets the same visible feedback as hover.

## 7. Content and section requirements

### 7.1 Navigation and hero

- Nav links: About, Experience, Projects, Open Source, Contact.
- Name: **CHARAN GOWDA M D**
- Headline: “Building software beyond the ordinary.”
- Description: “I’m a Computer Science Engineering student passionate about backend systems, AI engineering, open-source software, and building meaningful products.”
- Details: Bengaluru, India. Open to internships and engineering opportunities.
- Actions: Explore My Work, Download Resume, GitHub, LinkedIn.

### 7.2 About (editorial layout)

> I’m a Computer Science Engineering student who enjoys understanding how software works under the hood.
>
> My interests span backend development, artificial intelligence, developer tools, and open-source software.
>
> I enjoy turning ideas into working products, exploring complex technical problems, and contributing to projects that improve the developer ecosystem.
>
> I believe good engineering is not just about writing code, but understanding the problem, designing the right solution, and building something reliable.

### 7.3 Experience

**Software Engineering Intern**, Bharat Electronics Limited (BEL), Bengaluru, July 2026 to August 2026

Project: Offline PDF-Based RAG Assistant

- Developed an offline Retrieval-Augmented Generation assistant for secure, air-gapped naval defence systems.
- Worked on PDF parsing and document chunking.
- Implemented semantic indexing and vector search using FAISS.
- Integrated locally hosted language models using Ollama.
- Explored open-weight embedding and language models for Ubuntu-based hardware.
- Prepared architecture and design documentation.

Technology: Python, FastAPI, React, RAG, FAISS, Ollama.

**Release gate:** confirm that BEL permits publishing these details, especially the defence use case, before the site goes live.

### 7.4 Projects

Each project gets its own visual identity and a large showcase, not a small card. The visual directions are proposals.

| Project | Summary and features | Visual direction | Status and links |
| --- | --- | --- | --- |
| SALAMANDER | Coding practice and interview preparation: Monaco editor, Python and JavaScript execution, AI Socratic hints, company-specific preparation, analytics, individual and admin dashboards | Warm editor panes in layered 3D | [Live](https://salamander-beige.vercel.app/) · [GitHub](https://github.com/charangowdamd-cmd/Salamander) |
| BRAKDOWN | AI coding ROI and engineering analytics: AI development analytics, GitHub integration, review outcomes, test results, retained code metrics, developer performance insights | Data streams assembling into charts | Show “In development” until public |
| CYBERSECURITY LOG PATTERN DETECTOR | Finds suspicious log patterns with automata-based rules: pattern recognition, rule-based detection, automata concepts | State machine lighting up as log lines pass | FastAPI backend marked “planned” |

Motion: pinned horizontal transitions, perspective tilt, masked image reveals, hover distortion, scroll-linked scaling, floating technology labels.

### 7.5 Open source: Apache Maven

- 6 merged pull requests: 4 maintenance, 1 documentation, 1 breaking-change related.
- Emphasise code reviews, debugging and work in a large codebase.
- Each timeline entry links to its pull request. [GitHub profile](https://github.com/charangowdamd-cmd).
- Do not claim or imply committer status.

### 7.6 Skills and education

| Category | Skills |
| --- | --- |
| Programming | Python, Java, C, JavaScript |
| Backend and development | FastAPI, React, REST APIs |
| AI and machine learning | RAG, Ollama, FAISS, Embeddings, LLMs |
| Tools | Git, GitHub, Linux |

No percentage skill bars.

Bachelor of Engineering, Computer Science Engineering, Sai Vidya Institute of Technology. Expected graduation 2028. CGPA 8.25.

### 7.7 Contact

- Heading: “Let’s build something meaningful.”
- Email (placeholder until provided), GitHub, LinkedIn.

## 8. Technical architecture

**Stack:** React, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP with ScrollTrigger, Framer Motion, Lenis. Vite is a proposed choice.

- Lenis drives ScrollTrigger through the GSAP ticker, so there is one animation clock for scrolling.
- ScrollTrigger writes progress to a mutable ref or store. The 3D scene reads it in useFrame and damps toward the target.
- No React state updates on each frame.
- GSAP owns scroll motion. Framer Motion handles only interface enter, exit and hover. They never animate the same property.
- Copy, links and project data live in typed data files.
- The 3D scene is lazy loaded. Text renders first, with a lightweight loader for the Core.

Suggested folders: `scene/` (Core parts, lights, camera), `scroll/` (keyframes, triggers), `sections/`, `cursor/`, `data/`, `hooks/`.

## 9. Responsive, accessibility and performance

| Condition | Behaviour |
| --- | --- |
| Mobile | Simpler Core, fewer particles, vertical project stack, no cursor effects |
| Reduced motion | No smooth scroll, pinning, parallax or idle motion; static poses per section |
| No WebGL or context lost | Still render of the Core; all content remains usable |
| Weak device | Lower pixel ratio and particle count; drop costly effects |
| Hidden tab | Rendering pauses |

- Semantic HTML, keyboard navigation, skip link, visible focus, alt text. The canvas is hidden from screen readers.
- Cap device pixel ratio at 2 on desktop and 1.5 on mobile. Use instancing. Keep initial JavaScript, excluding the 3D chunk, under 200 KB gzipped.
- Basic page title, description and social preview image.

## 10. Delivery plan

| Phase | Deliverable | Exit check |
| --- | --- | --- |
| 1 | Design tokens, type, layout shell | All content readable with no animation |
| 2 | Engineering Core | Looks like a designed sculpture from every keyframe angle |
| 3 | Scroll architecture | Smooth forward and backward through all states |
| 4 | Section content and transitions | Each section has a distinct motion style |
| 5 | Cursor and particles | Works on desktop, disabled on touch |
| 6 | Testing and launch | All acceptance criteria pass; deployed (Vercel proposed) |

## 11. Acceptance criteria

- [ ] The Core is a real multi-part 3D scene and its pose is controlled by scroll.
- [ ] Scrolling up reverses the choreography without jumps, including after refresh mid-page or window resize.
- [ ] Text stays readable over the scene at 360, 768, 1440 and 1920 px widths.
- [ ] Reduced-motion and no-WebGL paths show all content.
- [ ] All links and the résumé download work.
- [ ] Performance targets in section 2 are met on real devices.
- [ ] Tested in current Chrome, Firefox, Safari and Edge.

## 12. Risks

| Risk | Mitigation |
| --- | --- |
| Effects hurt frame rate | Set a performance budget from phase 2; quality tiers |
| Motion hurts readability | Scrims, calm zones around body text, user testing |
| Pinned sections trap or confuse visitors | Short pin lengths; nav jumps work |
| Scope grows | Finish phases 1 to 3 before extra effects |

## 13. Needed before launch

- [ ] Email address
- [x] LinkedIn profile URL
- [x] Résumé PDF
- [ ] Links to the six Maven pull requests
- [ ] Screenshots or recordings of each project
- [ ] Repository links for BRAKDOWN and the log detector, if public
- [x] BEL clearance for the internship description
