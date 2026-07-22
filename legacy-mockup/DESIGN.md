---
name: High-End Flight Intelligence System
colors:
  surface: '#07122a'
  surface-dim: '#07122a'
  surface-bright: '#2f3952'
  surface-container-lowest: '#030d25'
  surface-container-low: '#101b33'
  surface-container: '#151f37'
  surface-container-high: '#1f2942'
  surface-container-highest: '#2a344e'
  on-surface: '#d9e2ff'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#d9e2ff'
  inverse-on-surface: '#263049'
  outline: '#8f9097'
  outline-variant: '#44474d'
  surface-tint: '#b9c7e4'
  primary: '#b9c7e4'
  on-primary: '#233148'
  primary-container: '#0a192f'
  on-primary-container: '#74829d'
  inverse-primary: '#515f78'
  secondary: '#a5e7ff'
  on-secondary: '#003543'
  secondary-container: '#00d2ff'
  on-secondary-container: '#00566a'
  tertiary: '#e9c400'
  on-tertiary: '#3a3000'
  tertiary-container: '#c9a900'
  on-tertiary-container: '#4c3f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b9c7e4'
  on-primary-fixed: '#0d1c32'
  on-primary-fixed-variant: '#39475f'
  secondary-fixed: '#b6ebff'
  secondary-fixed-dim: '#47d6ff'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e60'
  tertiary-fixed: '#ffe16d'
  tertiary-fixed-dim: '#e9c400'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#544600'
  background: '#07122a'
  on-background: '#d9e2ff'
  surface-variant: '#2a344e'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is engineered to evoke the precision of a high-frequency trading platform merged with the exclusivity of a private aviation lounge. It targets "travel hackers," high-net-worth individuals, and API-driven power users who require data-rich environments that remain aesthetically seductive and professional.

The visual direction utilizes a **Refined Glassmorphism** style. It balances deep, layered backgrounds with translucent, high-contrast foreground elements. The aesthetic prioritizes "Density with Clarity," ensuring that complex flight data—latencies, price fluctuations, and routing logistics—feels manageable and premium rather than overwhelming. 

Key attributes:
- **Professional:** Heavy reliance on systematic grids and technical precision.
- **Seductive:** Use of vibrant accents against "Premium Night" backgrounds to create a glowing, high-tech allure.
- **Reliable:** Stable layouts and clear status indicators that instill confidence in the data.

## Colors

The palette is optimized for long-session monitoring in dark environments, reducing eye strain while highlighting critical data points.

- **Base (Premium Night):** `#0A192F` serves as the structural foundation. Secondary surfaces use a slightly lighter slate (`#112240`) to create depth.
- **Pulse (Electric Blue):** `#00D2FF` is the primary action and "active state" color. It represents live data flow and connectivity.
- **Target (Gold):** `#FFD700` is reserved strictly for high-value triggers, such as target price hits or premium deal alerts. Use sparingly to maintain its significance.
- **Text & UI Neutral:** Primary text is off-white (`#E6F1FF`), secondary text uses Slate Gray (`#8892B0`) to establish a clear information hierarchy.

## Typography

This design system utilizes **Inter** for its neutral, highly legible character at varying scales, ensuring that flight numbers and terminal codes are unmistakable. For technical metadata and API-related strings, **Geist** provides a monospaced feel that reinforces the "API-first" narrative.

- **High Contrast:** Use Bold (700) for price points and Semi-Bold (600) for headlines against Regular (400) body text.
- **Micro-Copy:** Label styles use increased letter spacing and uppercase styling for "Pulse" metrics (e.g., "ESTIMATED ARRIVAL").
- **Numerical Data:** Always use tabular figures for price charts and time displays to ensure vertical alignment in data tables.

## Layout & Spacing

The layout follows a **Rigid 12-Column Fluid Grid** for desktop and a **Single Column Stack** for mobile. 

- **Spacing Rhythm:** Based on an 8px base unit. Consistent 24px gutters create a structured "dashboard" feel.
- **Whitespace:** Generous padding within cards (24px to 32px) prevents the data-heavy interface from feeling cramped.
- **Safe Areas:** On mobile, margins reduce to 16px to maximize screen real estate for charts.
- **Adaptive Reflow:** Flight cards transition from a multi-column row on desktop (Price | Airline | Route | Status) to a vertical "Ticket Stub" stack on mobile.

## Elevation & Depth

Depth is established through **Glassmorphism and Tonal Layering** rather than traditional black shadows.

- **Level 0 (Background):** Solid `#0A192F`.
- **Level 1 (Cards/Containers):** Semi-transparent `#112240` at 70% opacity with a 12px Backdrop Blur. A 1px subtle border (`#233554`) defines the edge.
- **Level 2 (Modals/Popovers):** Higher transparency with a 20px blur and a subtle "Pulse Blue" outer glow (0px 4px 20px rgba(0, 210, 255, 0.15)).
- **Inner Depth:** Input fields use a slight inset shadow to feel "etched" into the glass surface.

## Shapes

The system uses a "Rounded" geometry to soften the technical nature of the data.

- **Standard Elements:** 0.5rem (8px) for buttons, inputs, and small cards.
- **Large Containers:** 1rem (16px) for main flight list containers and chart backgrounds.
- **Interactive Triggers:** Status chips (e.g., "On Time") use the `rounded-xl` (24px) setting to create a pill shape, distinguishing them from structural components.

## Components

- **Flight Cards:** Utilize a glass surface with a left-accent border colored by status (Blue for Active, Gold for Price Hit). Flight paths should be rendered as a thin, glowing gradient line.
- **Buttons:** 
    - *Primary:* Solid Electric Blue with white text. 
    - *Secondary:* Ghost style with Electric Blue border and 10% fill on hover.
- **Price Charts:** Use SVG-based area charts. The fill should be a gradient from Electric Blue (20% opacity) to Transparent. Points for "Lowest Price" are marked with a Gold dot.
- **Chips:** Small, high-contrast pills for "Non-stop," "Business Class," or "API Live."
- **Input Fields:** Dark background (`#020C1B`) with a "Pulse Blue" focus ring. Use monospaced font for date and time inputs.
- **Data Tables:** Borderless rows with hover-states that increase the backdrop blur and brightness of the row background.
- **Status Indicators:** Pulsing dot animation for live API connections in the header.