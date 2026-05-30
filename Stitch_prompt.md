# Stitch Prompt — Personal Website Prototype for zhangxuerui

Use this prompt to generate a **high-fidelity UI prototype** (wireframe-level layout + visual design) for a personal portfolio website. **Do not include real photos, profile images, or decorative image assets.** Use placeholders, icons, initials, or abstract shapes instead.

---

## Project Overview

Design a **single-page personal website** for **zhangxuerui**. The site should feel like a premium developer portfolio: fast, cinematic, and technically refined. Primary goals:

- Introduce the owner on the homepage
- Showcase work / invite contact
- Provide an About section and a Contact section

Target output: a **clickable prototype** with clear page structure, navigation, and interaction states — **no embedded photos or avatar images**.

---

## Page Structure

Build the site as a **single-page layout** with anchor-based sections and smooth scroll navigation.

### 1. Header / Navigation

- **Logo:** Text logo **"AI"** (capital letters), placed on the left or integrated into a centered nav bar
- **Navigation:** **Centered** horizontal nav bar
- **Nav items (suggested):**
  - Home
  - About
  - Contact
- **Behavior:**
  - Sticky or fixed header on scroll
  - Active section highlight in nav
  - On mobile: hamburger menu with slide-down panel
- **Style:** Minimal, glass-like surface over dark background; subtle border and glow on hover

### 2. Homepage / Hero Section

- **Primary headline:** **"HI zhangxuerui"**
  - Large display typography
  - Optional gradient text treatment (white-to-muted vertical gradient)
- **Supporting line (optional):** Short subtitle such as “Developer / Creator / AI Enthusiast” — keep generic if no copy is provided
- **Primary CTA button:** **"Contact Me"**
  - Prominent accent button below the hero text
  - On click: smooth scroll to Contact section
- **Secondary CTA (optional):** “View Work” — can scroll to a future Projects area or remain as a ghost button placeholder
- **Background:** Layered dark ambient lighting (see Design System below)
- **Interaction notes for prototype:**
  - Hero content supports scroll-linked fade/scale parallax
  - Subtle floating gradient blobs in background
  - Mouse-tracking spotlight on hero container (indicated in prototype annotations if needed)

### 3. About Me Section

- **Section label:** “About Me” / “关于我”
- **Content:** One or more **paragraph blocks** of placeholder body text
  - Use lorem-style or generic professional bio copy
  - No portrait photo — if a visual anchor is needed, use a **geometric placeholder block** or initials badge (e.g. “ZX”), not a person photo
- **Layout suggestions:**
  - Two-column on desktop: text + abstract placeholder panel
  - Single column on mobile
- **Optional:** Small metadata row (location, role, interests) as muted labels

### 4. Contact Me Section

- **Section label:** “Contact Me” / “联系我”
- **Layout:**
  - **Avatar placeholder:** Circular or rounded-square **empty frame** with icon or initials — **no real headshot**
  - **Contact details:**
    - **Phone:** label + placeholder number (e.g. `+86 XXX XXXX XXXX`)
    - **WeChat:** label + placeholder ID (e.g. `wechat_id_placeholder`)
  - Optional: simple contact form (Name, Email, Message) as secondary pattern — fields only, no backend
- **CTA:** Repeat “Contact Me” or “Send Message” button with accent glow
- **Social links (optional):** Icon-only placeholders for GitHub, Email, etc.

### 5. Footer

- Minimal footer with copyright: `© 2026 zhangxuerui`
- Optional “Back to top” control
- Deepest background layer (`#020203`)

---

## Navigation & Transitions

Design and annotate the following interaction patterns:

| Pattern | Description |
|:--------|:------------|
| **Section jump** | Nav items scroll smoothly to `#home`, `#about`, `#contact` |
| **Page transition feel** | Even on a single page, section changes should feel like soft transitions (fade/slide), not hard cuts |
| **Scroll effects** | Sections reveal on scroll with fade-up + slight stagger; hero parallax on scroll |
| **Mouse / hover effects** | Cards and buttons respond with spotlight glow, border brighten, 4–8px lift max |
| **Loading state** | Optional initial page load: brief logo/text fade-in or skeleton shimmer (respect reduced motion) |

---

## Visual Style & Design System

Apply the **Linear / Modern** design language: cinematic dark UI with ambient light, precision micro-interactions, and developer-tool aesthetics (Linear, Vercel, Raycast).

### Design Philosophy

- **Precision, depth, fluidity** — nothing flat or arbitrary
- **Vibe:** Cinematic technical minimalism — deep near-blacks, soft indigo light pools, frosted-glass surfaces
- **Differentiation:** Layered ambient lighting, animated blobs, mouse-tracking spotlights, multi-layer shadows, scroll parallax

### Color Tokens

| Token | Value | Usage |
|:------|:------|:------|
| `background-deep` | `#020203` | Footer, deepest layers |
| `background-base` | `#050506` | Primary canvas |
| `background-elevated` | `#0a0a0c` | Elevated surfaces |
| `surface` | `rgba(255,255,255,0.05)` | Cards, containers |
| `surface-hover` | `rgba(255,255,255,0.08)` | Hover states |
| `foreground` | `#EDEDEF` | Primary text |
| `foreground-muted` | `#8A8F98` | Body, metadata |
| `foreground-subtle` | `rgba(255,255,255,0.60)` | Tertiary text |
| `accent` | `#5E6AD2` | Buttons, links, glows |
| `accent-bright` | `#6872D9` | Accent hover |
| `accent-glow` | `rgba(94,106,210,0.3)` | Ambient glow |
| `border-default` | `rgba(255,255,255,0.06)` | Hairline borders |
| `border-hover` | `rgba(255,255,255,0.10)` | Hover borders |
| `border-accent` | `rgba(94,106,210,0.30)` | Emphasis borders |

> **Note:** The original brief mentioned black + yellow + white. For this prototype, prioritize the **indigo-accent dark system above** for a cohesive Linear-style result. Yellow may appear sparingly as a micro-accent only if it improves hierarchy — do not dominate the palette.

### Background System (Required)

Layer these elements — never use a flat solid background:

1. **Base radial gradient:** top-center light falloff (`#0a0a0f` → `#050506` → `#020203`)
2. **Noise texture:** ~1.5% opacity SVG noise
3. **Animated gradient blobs:** 2–3 large blurred shapes (900–1400px), slow float animation (8–10s)
4. **Grid overlay:** 64px grid at ~2% opacity

### Typography

- **Font:** Inter / Geist Sans / system-ui
- **Hero:** Display scale, semibold, tight tracking (`-0.03em`)
- **Section titles:** H1/H2 semibold, tight tracking
- **Body:** Regular weight, relaxed line-height
- **Labels:** Mono, uppercase, wide tracking for section tags
- **Headline treatment:** Vertical gradient text (white → white/70) on hero; optional indigo shimmer on key words

### Components

**Primary button (“Contact Me”):**
- Solid `#5E6AD2`, white text
- Multi-layer shadow + accent glow
- Hover: `#6872D9`, stronger glow
- Active: scale 0.98

**Secondary / ghost buttons:**
- `bg-white/[0.05]`, inset highlight, hover brighten

**Cards / contact panel:**
- Glass gradient: `from-white/[0.08] to-white/[0.02]`
- `rounded-2xl`, 1px border at 6% white
- Optional mouse-tracking radial spotlight (300px, 15% accent opacity)

**Form inputs (if shown):**
- Background `#0F0F12`, border `white/10`
- Focus ring: accent glow

### Layout & Spacing

- **Section padding:** `py-24` to `py-32` desktop; `py-16` mobile
- **Container:** max ~1200px, responsive horizontal padding
- **Section separators:** `border-t border-white/[0.06]` or gradient divider line
- **Responsive:**
  - Mobile `<768px`: single column, hamburger nav
  - Tablet `768px+`: 2-column where appropriate
  - Desktop `1024px+`: full layout with asymmetric bento-style contact/about panels if useful

### Motion & Easing

- Interactions: **200–300ms**, expo-out `[0.16, 1, 0.3, 1]`
- Hover lift: **max 4–8px**, no bounce
- Entrance: fade-up, stagger 80ms between children
- Hero parallax: opacity 1→0, scale 1→0.95, y 0→100px over first 50% scroll
- Respect `prefers-reduced-motion`

---

## Signature Elements (Must Include)

1. Animated ambient gradient blobs
2. Mouse-tracking spotlight on hero and/or contact card
3. Gradient typography on “HI zhangxuerui”
4. Multi-layer shadows on elevated surfaces
5. Scroll-triggered section reveals
6. Precision hover states on nav links and CTAs

---

## Anti-Patterns (Avoid)

- No real photos, avatars, or stock portraits
- No pure black `#000000` or pure white `#FFFFFF` text
- No flat single-color backgrounds
- No large bouncy animations or spring overshoot
- No heavy visible borders (>10% white opacity)
- No uniform boring grids — vary card sizes slightly where applicable
- Do not overuse accent color as decoration

---

## Deliverable Expectations for Stitch

Generate a **desktop-first prototype** (include one mobile frame or responsive variant) showing:

1. **Home / Hero** — logo “AI”, centered nav, “HI zhangxuerui”, “Contact Me” CTA
2. **About Me** — text-only bio area, no photos
3. **Contact Me** — avatar placeholder (icon/initials only), Phone + WeChat fields
4. **Footer** — minimal copyright
5. **Interaction annotations** — scroll, hover, nav jump, loading (optional)
6. **Design system consistency** — tokens, typography, shadows, and spacing aligned with Linear / Modern spec above

The result should look like a **premium dark-mode developer portfolio**, ready to hand off to a React + Vite implementation — visually complete but **image-free**.
