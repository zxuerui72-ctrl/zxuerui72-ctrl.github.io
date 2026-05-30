---
name: Celestial Precision
colors:
  surface: '#121319'
  surface-dim: '#121319'
  surface-bright: '#393840'
  surface-container-lowest: '#0d0e14'
  surface-container-low: '#1b1b22'
  surface-container: '#1f1f26'
  surface-container-high: '#292930'
  surface-container-highest: '#34343b'
  on-surface: '#e4e1eb'
  on-surface-variant: '#c6c5d5'
  inverse-surface: '#e4e1eb'
  inverse-on-surface: '#303037'
  outline: '#908f9e'
  outline-variant: '#454652'
  surface-tint: '#bdc2ff'
  primary: '#bdc2ff'
  on-primary: '#121f8b'
  primary-container: '#5e6ad2'
  on-primary-container: '#fdfaff'
  inverse-primary: '#4854bb'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#c7c6c6'
  on-tertiary: '#2f3131'
  tertiary-container: '#737474'
  on-tertiary-container: '#fcfbfb'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000965'
  on-primary-fixed-variant: '#2e3aa2'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#121319'
  on-background: '#e4e1eb'
  surface-variant: '#34343b'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 80px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max-width: 1200px
  gutter: 24px
  margin: 40px
  bento-gap: 16px
---

## Brand & Style

This design system is built for a personal portfolio that demands a high-end, technical, and cinematic presence. The aesthetic is heavily influenced by modern SaaS "Linear" styles, characterized by dark modes, subtle glows, and ultra-precise geometry. It aims to evoke a sense of professional mastery and futuristic innovation.

The visual language combines **Minimalism** with **Glassmorphism**, using deep space backgrounds layered with atmospheric indigo lighting. Key attributes include:
*   **Technical Minimalism:** Every pixel serves a purpose; information density is balanced with purposeful whitespace.
*   **Cinematic Depth:** Use of radial gradients and animated noise to create a sense of vast, digital space.
*   **Precision Interactions:** Micro-interactions that feel "snappy" yet smooth, utilizing expo-out easing to simulate physical inertia.

## Colors

The palette is anchored in a near-black "Deep Space" base, allowing the indigo accent and white typography to pop with high contrast.

*   **Background:** The foundational hex is `#050506`. Apply a subtle grain/noise texture at 2-3% opacity over this layer to prevent banding in gradients.
*   **Indigo Accent (#5E6AD2):** Used for primary actions, focus states, and atmospheric glows. This color should be treated as a light source.
*   **Neutral Palette:** High-purity whites and grays. Use `#FFFFFF` for primary text and `#ADADAD` for secondary descriptions.
*   **Borders:** All container borders use a 6% white opacity (`rgba(255, 255, 255, 0.06)`) to create structural definition without visual clutter.

## Typography

Geist Sans is the primary typeface, chosen for its monospaced-inspired precision and clean, geometric terminals. 

**Special Text Effects:**
*   **Headline Gradients:** Large headlines (`headline-xl` and `headline-lg`) must feature a vertical linear gradient mask. The gradient starts at 100% white (`#FFFFFF`) at the top and transitions to 40% white opacity at the bottom.
*   **Labels:** Technical labels and eyebrow text should use `label-md` with tracking increased to emphasize the "utility" feel of the interface.

## Layout & Spacing

The layout utilizes a **Fixed Grid** approach for desktop content to ensure the "Bento Box" components remain perfectly aligned and legible.

*   **Bento Grid:** The core content structure. Use a 12-column grid system with a `16px` gap between cards. Elements should span varying column widths (e.g., a hero card spanning 8 columns and a sidebar spanning 4).
*   **Rhythm:** Use an 8px base unit for all internal padding and margins.
*   **Safe Areas:** Desktop margins are set to `40px` to allow the background animated blobs to be visible in the periphery.

## Elevation & Depth

Depth is conveyed through light and transparency rather than traditional shadows.

*   **Top-Edge Highlights:** Every card or container must have a 1px solid highlight on the top border. Use a linear gradient for this border: `rgba(255, 255, 255, 0.2)` at the center, tapering to `rgba(255, 255, 255, 0.05)` at the edges.
*   **Mouse-Tracking Spotlight:** On hover, a radial gradient (Indigo, 15% opacity, 300px radius) should follow the user's cursor behind the bento grid cards, creating a "torch" effect.
*   **Atmospheric Layers:** 
    *   *Layer 0:* Deep Space background.
    *   *Layer 1:* Animated floating blobs (blurred, low-opacity Indigo).
    *   *Layer 2:* Glassmorphic cards with backdrop-blur (12px).

## Shapes

The design system uses a **Rounded** shape language to soften the technical edges, making the UI feel approachable yet modern.

*   **Cards & Containers:** Default to `0.5rem` (8px). 
*   **Interactive Elements:** Buttons and tags use `rounded-lg` (16px) or full pills for specific CTA roles.
*   **Borders:** Always 1px. Never use thick borders.

## Components

### Buttons
*   **Primary:** Solid background (Indigo), white text. Include an outer glow (`box-shadow`) using the primary color at 30% opacity. Add a "shine" sweep animation that triggers once on page load or on hover.
*   **Secondary/Ghost:** Border only (`rgba(255,255,255,0.06)`), 12px backdrop blur. Text transitions to white on hover.

### Bento Cards
*   The primary layout unit. Background: `rgba(255, 255, 255, 0.03)`. 
*   **Interaction:** On hover, the card should lift `4px` on the Y-axis and the border opacity should increase from 6% to 15%. Use `cubic-bezier(0.16, 1, 0.3, 1)` (Expo-Out) for all transforms.

### Input Fields
*   Minimalist style. Only a bottom border (1px, 6% white). On focus, the bottom border transitions to Indigo and a subtle radial glow appears behind the text.

### Navigation Bar
*   Floating, centered at the top. Use a pill shape with a heavy backdrop blur (`20px`) and the standard 6% white border. Navigation links should be `label-md`.

### Spotlight Cursor
*   A custom cursor implementation. A small 4px white dot at the exact coordinates, surrounded by a 40px circle with a thin 1px white border at 10% opacity.