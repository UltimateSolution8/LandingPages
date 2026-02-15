# Landing Page Variants Architecture Plan

## Overview
This document outlines the architecture for 5 distinct landing page variants for the Userixly/Rixly B2B SaaS product. Each variant includes the required sections: Top nav, Hero, Why it matters/Snapshot, Features, How it works, Social proof, Pricing, Footer.

All variants follow the general visual style: minimal, premium, Apple/Stripe-like with whitespace, bold typography, soft gradients, subtle shadows, rounded corners, and micro-interactions. They adhere to the 60-30-10 color rule, ensure accessible contrast (WCAG 4.5:1 for normal text), and are responsive with breakpoints at 640px, 768px, 1024px, 1280px.

Principles from the reference materials are incorporated: hierarchy through size/color/position, consistency, whitespace for readability, continuity for smooth flows, and UX laws like Hick's (limit choices), Fitt's (large targets), Jakob's (familiar patterns).

Each variant is production-ready and includes switchable color themes: default, cool blue, and warm teal.

## General Layout Structure
- **Top Nav**: Sticky navigation with logo, menu links, and CTA button.
- **Hero**: Primary conversion section.
- **Why it matters/Snapshot**: Key benefits or stats.
- **Features**: Feature grid or list.
- **How it works**: Step-by-step process.
- **Social proof**: Testimonials, logos, or case studies.
- **Pricing**: Plan comparison.
- **Footer**: Links, contact, social media.

Responsive: Mobile-first, stacking vertically on small screens, grid layouts on larger.

## Variant 1: Hero-first
**Description**: Large type + subtle pastel gradient, right product card, purple accent.

**Layout Structure**:
- Top nav: Centered logo, right-aligned menu.
- Hero: Full-width, gradient background, left: headline (64px) and subtext, right: product card with subtle shadow.
- Sections: Hero > Why it matters (3-column stats) > Features (4-card grid) > How it works (numbered steps) > Social proof (testimonials) > Pricing (3 tiers) > Footer.

**Color Palette**:
- Primary (60%): Pastel purple gradient (#F3E8FF to #E9D5FF)
- Secondary (30%): #FFFFFF
- Accent (10%): #8B5CF6 (purple)

**Typography**: Inter family, H1: 64px bold, H2: 48px, body: 16px, line-height 1.6.

**Unique Features**: Animated product card on hover (scale + glow), micro-interactions on buttons (ripple effect).

**How it Differs**: Emphasizes hero as the main focal point for immediate impact and conversion.

**Switchable Themes**:
- Default: As above.
- Cool Blue: Primary #E0F2FE to #BAE6FD, Accent #0EA5E9.
- Warm Teal: Primary #CCFBF1 to #99F6E4, Accent #14B8A6.

## Variant 2: Data-first
**Description**: Top area shows KPI strip across width, then compact hero. Clean white background, blue accent.

**Layout Structure**:
- Top nav: Standard.
- KPI Strip: Full-width bar with 4 KPIs (e.g., users, revenue).
- Hero: Compact below, headline and CTA.
- Sections: KPI > Hero > Why it matters (snapshot) > Features > How it works > Social proof > Pricing > Footer.

**Color Palette**:
- Primary (60%): #FFFFFF
- Secondary (30%): #F1F5F9
- Accent (10%): #3B82F6 (blue)

**Typography**: Inter, same scales.

**Unique Features**: Animated counters on KPIs, data visualization icons.

**How it Differs**: Builds trust with data upfront, appealing to B2B decision-makers.

**Switchable Themes**:
- Default: As above.
- Cool Blue: Primary #F0F9FF, Accent #0284C7.
- Warm Teal: Primary #F0FDFA, Accent #0D9488.

## Variant 3: Image-led
**Description**: Full-bleed hero with blurred app screenshot and frosted overlay card.

**Layout Structure**:
- Top nav: Overlay on hero.
- Hero: Full-bleed image background (blurred), frosted glass card overlay with text.
- Sections: Hero > Why it matters > Features > How it works > Social proof > Pricing > Footer.

**Color Palette**:
- Primary (60%): Image-dependent, neutral grays.
- Secondary (30%): Semi-transparent white (#FFFFFF80)
- Accent (10%): #6366F1 (indigo, based on image)

**Typography**: Bold sans-serif, same.

**Unique Features**: Parallax scroll on hero, blur effect on load.

**How it Differs**: Visual storytelling through imagery, modern and engaging.

**Switchable Themes**:
- Default: As above.
- Cool Blue: Accent #2563EB.
- Warm Teal: Accent #0891B2.

## Variant 4: Minimal
**Description**: Black text on white, minimal graphic, big CTA, premium feel (Apple-like).

**Layout Structure**:
- Top nav: Minimal, logo only.
- Hero: Centered headline, minimal icon, large CTA.
- Sections: Hero > Why it matters (simple list) > Features (minimal cards) > How it works > Social proof > Pricing > Footer.

**Color Palette**:
- Primary (60%): #FFFFFF
- Secondary (30%): #F8FAFC
- Accent (10%): #000000

**Typography**: SF Pro Display-like, clean and bold.

**Unique Features**: Subtle hover animations, focus on whitespace.

**How it Differs**: Extreme minimalism for premium, sophisticated appeal.

**Switchable Themes**:
- Default: As above.
- Cool Blue: Accent #1E293B.
- Warm Teal: Accent #0F172A.

## Variant 5: Agency
**Description**: Dark mode default, neon accent, case studies prominently featured.

**Layout Structure**:
- Top nav: Dark.
- Hero: Dark background, neon highlights.
- Sections: Hero > Why it matters > Features > How it works > Social proof (case studies) > Pricing > Footer.

**Color Palette**:
- Primary (60%): #000000
- Secondary (30%): #1F2937
- Accent (10%): #00FF88 (neon green)

**Typography**: Bold, modern.

**Unique Features**: Dark/light toggle, neon glow effects on CTAs.

**How it Differs**: Agency-focused with case studies, dark aesthetic for tech appeal.

**Switchable Themes**:
- Default: As above.
- Cool Blue: Primary #0F172A, Accent #00D4FF.
- Warm Teal: Primary #134E4A, Accent #2DD4BF.

## Implementation Notes
- Use CSS Grid/Flexbox for layouts.
- Ensure accessibility: alt texts, keyboard nav, contrast.
- Micro-interactions: Hover states, transitions (0.3s ease).
- Responsive: Media queries at specified breakpoints.
- Themes: CSS custom properties for easy switching.
- Production-ready: Optimized images, semantic HTML, performance best practices.