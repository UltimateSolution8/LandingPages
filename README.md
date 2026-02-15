# Sample Landing Page Templates

This repository contains 5 distinct landing page variants for a B2B SaaS product (Userixly/Rixly). Each variant is designed with a minimal, premium aesthetic inspired by Apple and Stripe, featuring whitespace, bold typography, soft gradients, subtle shadows, rounded corners, and micro-interactions. All variants are responsive, accessible (WCAG compliant), and include switchable color themes (default, cool blue, warm teal).

## Variants Overview

- **Variant 1: Hero-first** - Large type with pastel gradient and product card.
- **Variant 2: Data-first** - KPI strip upfront for trust-building.
- **Variant 3: Image-led** - Full-bleed hero with blurred app screenshot.
- **Variant 4: Minimal** - Black text on white, Apple-like premium feel.
- **Variant 5: Agency** - Dark mode with neon accents and case studies.

## Deployment Instructions

Each variant is a standalone React component built with Next.js and Tailwind CSS. To run a template:

1. **Set up Next.js Project**:
   - Create a new Next.js app: `npx create-next-app@latest my-landing-page --typescript --tailwind --eslint --app`
   - Navigate to the project: `cd my-landing-page`

2. **Install Dependencies**:
   - Run `npm install` (or `yarn install`) to install required packages (React, Next.js, Tailwind CSS).

3. **Copy Variant Files**:
   - Copy the contents of the desired variant directory (e.g., `variant1/`) into your Next.js `app/` or `pages/` directory.
   - Update imports and paths as needed for your project structure.

4. **Run Development Server**:
   - Start the dev server: `npm run dev` (or `yarn dev`).
   - Open `http://localhost:3000` in your browser to view the landing page.

5. **Build for Production**:
   - Build the app: `npm run build`
   - Start production server: `npm start`

Note: Ensure Node.js (v16+) and npm/yarn are installed.

## How to Check/Preview Templates

- **Local Preview**: After setting up as above, run the dev server and navigate to the page.
- **Theme Switching**: Each variant includes a theme switcher in the top-right corner to preview default, cool blue, and warm teal themes.
- **Responsive Testing**: Use browser dev tools to simulate mobile/tablet views (breakpoints: 640px, 768px, 1024px, 1280px).
- **Cross-Browser**: Test in Chrome, Firefox, Safari, and Edge for consistency.

## Branding Assets Replacement

To customize with your brand:

- **Logos**: Replace logo images in `nav.jsx` (e.g., update `src` attribute for logo `<img>` tags).
- **Images**: Update hero/product screenshots in `hero.jsx` or relevant components (e.g., in Variant 3, replace background image URL).
- **Colors**: Modify color palettes in `styles-tailwind.config.js` or inline Tailwind classes. Follow 60-30-10 rule: 60% primary, 30% secondary, 10% accent.
- **Typography**: Change fonts in Tailwind config (e.g., from Inter to your brand font). Update font sizes/weights in component classes.
- **Copy**: Edit text in `copy.md` files and corresponding JSX components (e.g., headlines in `hero.jsx`).

Ensure all changes maintain accessibility (contrast ratios) and responsiveness.

## SEO Checklist

- [ ] **Meta Tags**: Add `<title>`, `<meta name="description">`, Open Graph tags (og:title, og:description, og:image) in `app/layout.js` or HTML head.
- [ ] **Structured Data**: Implement JSON-LD schema for organization/product (e.g., Product schema for SaaS features).
- [ ] **Sitemap**: Generate and submit a sitemap.xml to Google Search Console.
- [ ] **Robots.txt**: Create a robots.txt file to guide crawlers.
- [ ] **URL Structure**: Use clean, keyword-rich URLs (e.g., /features).
- [ ] **Mobile-Friendly**: Ensure responsive design and fast mobile load times.
- [ ] **Page Speed**: Optimize images, minify CSS/JS, use lazy loading.

## Analytics Setup

Integrate Google Analytics and Google Tag Manager for tracking:

1. **Google Analytics**:
   - Create a GA4 property at analytics.google.com.
   - Add the GA script to `app/layout.js`:
     ```javascript
     import { GoogleAnalytics } from '@next/third-parties/google';
     <GoogleAnalytics gaId="GA_MEASUREMENT_ID" />
     ```

2. **Google Tag Manager (GTM)**:
   - Set up a GTM container at tagmanager.google.com.
   - Add GTM script to `app/layout.js`:
     ```javascript
     import { GoogleTagManager } from '@next/third-parties/google';
     <GoogleTagManager gtmId="GTM-XXXXXXX" />
     ```
   - Configure tags for events like button clicks, form submissions.

Track key metrics: page views, conversion rates, bounce rate.

## Lighthouse Best Practices

Aim for high scores in Performance, Accessibility, Best Practices, SEO:

- **Performance**: Optimize images (WebP format, lazy load), minify assets, use CDN, enable compression. Target <3s load time.
- **Accessibility**: Ensure WCAG 4.5:1 contrast, alt texts on images, keyboard navigation, semantic HTML (headings, landmarks).
- **Best Practices**: Use HTTPS, avoid deprecated APIs, secure headers.
- **SEO**: As above, plus fast loading and mobile optimization.
- **PWA**: Add service worker and manifest for app-like experience (optional).

Run Lighthouse audits in Chrome DevTools and iterate on feedback.

## A/B Test Ideas

- **Variant 1 (Hero-first)**: Test headline variation - "Transform Your Workflow" vs. "Boost Productivity by 50%".
- **Variant 2 (Data-first)**: Change CTA button text - "Get Started" vs. "Start Free Trial".
- **Variant 3 (Image-led)**: Test hero image - blurred screenshot vs. clean mockup.
- **Variant 4 (Minimal)**: Headline emphasis - bold vs. italic styling.
- **Variant 5 (Agency)**: CTA color - neon green vs. subtle blue.

Use tools like Google Optimize or Optimizely to run tests and measure conversions.