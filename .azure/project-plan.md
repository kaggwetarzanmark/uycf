# Uganda Youth & Children Foundation Website — Project Plan

**Status**: Approved
**Created**: 2026-12-19
**Mode**: User-guided

## 1. Project Overview

Create a static, accessible, content-focused website for Uganda Youth & Children Foundation (UYCF) using Astro and TypeScript. Use `design too.html` as the canonical visual reference and the bundled design assets as the content/media source, while making the eight requested destinations independently addressable routes:

- Home (`/`)
- About (`/about/`)
- Programs (`/programs/`)
- Impact (`/impact/`)
- Get Involved (`/get-involved/`)
- News (`/news/`)
- Contact (`/contact/`)
- Gallery (`/gallery/`)

No backend, CMS, form submission service, authentication, datastore, or Azure deployment is in scope. All site content is maintained as project content and rendered at build time.

## 2. Goals and Requirements

- Carry the mockup's UYCF identity and content across distinct, navigable pages.
- Use the supplied copy as-is in intent; don't present sample impact figures or sample news stories/dates as verified facts. Mark these visibly as placeholders pending organizational confirmation.
- Reuse the bundled images and fonts in `designsys/assets/` and `designsys/vendor/google-fonts/`; do not rely on remote image/font URLs.
- Contact actions use a `mailto:` link (the mockup's `info@uycf.org.ug` address, pending final organizational verification). Do not build a form or imply that messages are submitted by the site.
- All Donate/donation actions lead to `/contact/`; do not invent or embed a payment destination.
- The site has no user accounts or application data store.

## 3. Services and Architecture

| Service | Type | Technology | Responsibility |
|---|---|---|---|
| UYCF Website | Frontend | Astro, TypeScript, semantic HTML and CSS | Render the eight static routes, shared navigation/footer, content sections, and local media. |

Use Astro file-based routing for the pages, a shared base layout for document metadata and global styles, and reusable `.astro` components for common UI. Keep pages static and avoid client-side JavaScript unless a small progressive-enhancement need (such as mobile navigation) is established. Navigation, email, and donation-to-contact links work as standard anchors.

## 4. Data and Content

- **Data stores**: No datastore required.
- **Authentication**: None.
- Maintain page copy and any repeatable news, program, impact, and gallery items as local source data/content.
- Keep sample impact metrics from the mockup explicitly identified as placeholders (for example, “Sample figures — pending verification”) wherever shown.
- Keep mockup news headlines, dates, and descriptions explicitly marked as sample/placeholders until UYCF verifies or replaces them. Do not frame placeholder content as published reporting.
- Avoid adding unprovided organizational claims, contact channels, donation URLs, or event details.
- Check that supplied photographs are approved for public website use and that image descriptions are accurate before launch.

## 5. Routes and Page Scope

| Route | Planned content |
|---|---|
| `/` | Mockup-led landing page: hero statement and image, focus-area strip, concise program/about highlights, impact preview with placeholder notice, gallery preview, involvement prompt, sample-news preview, and contact CTA. |
| `/about/` | UYCF introduction, youth-led mission and work with children and young people, using supplied mockup copy. |
| `/programs/` | Health; Tech, Skills & Innovation; Advocacy, Inclusion & Policy; and the skilling, outreach, and community initiatives represented in the mockup. |
| `/impact/` | Impact narrative and mockup metrics, clearly labeled as unverified sample figures/placeholders. |
| `/get-involved/` | Volunteer, Partner, and Donate calls to action. Each donation link routes to `/contact/`. |
| `/news/` | Mockup sample news cards with clear placeholder labels on each item and date until verified. |
| `/contact/` | Contact copy, the mockup email as a `mailto:` link pending verification, and Kampala, Uganda only if retained from the supplied copy. No form. Donation actions also point here. |
| `/gallery/` | Gallery using the supplied local image assets, with meaningful alt text and responsive image presentation. |

## 6. Design System & UI

**Styling**: Project-owned global CSS and reusable Astro components; no third-party component library.

**Visual direction**: Follow `design too.html`: a sticky translucent navy header, split hero with oversized Manrope typography and a framed image, yellow focus strip, spacious section layouts, blue gradient impact panel, light gallery section, colored involvement cards, image-led news cards, and a deep navy footer. Recreate the design with maintainable Astro components and shared CSS rather than copying the standalone HTML.

**Global design tokens**:

| Token | Value / use |
|---|---|
| Navy background | `#071B35` — primary page and hero background |
| Secondary navy | `#0C2748` — section and card surfaces |
| Blue | `#28A9E8` — emphasis and interactive accents |
| Dark blue | `#1167B5` — gallery links and impact gradient |
| Green | `#8BD15F` — positive/action accent |
| Yellow | `#FFB51B` — buttons and focus strip |
| Ink | `#10243B` — text on light surfaces |
| Muted text | `#AEBED0` — supporting text on dark surfaces |
| Heading font | Manrope, bundled locally |
| Body font | DM Sans, bundled locally |
| Content width | Approximately `1160px`, centered |
| Surface shape | `18px` shared card radius, with `10px` buttons and `24px` hero imagery |

Create shared components such as `SiteHeader`, `SiteFooter`, `ButtonLink`, `PageHero`, `SectionHeading`, `ProgramCard`, `ImpactMetric`, `NewsCard`, `GalleryGrid`, and `CallToAction`. Use Astro props for reusable content rather than duplicating page markup. The shared header includes the local logo and navigation to all eight routes; the footer provides consistent quick links and organization/contact details from supplied copy.

**Local media and fonts**: Use supplied images from `designsys/assets/` and locally stored Uganda photos from Creative Commons BY sources; keep attribution, source, and license links in the shared footer and avoid remote image dependencies. Bundle licensed DM Sans and Manrope font files locally; retain their license notices and verify font-face paths in the built site. Provide intrinsic dimensions or suitable aspect-ratio styling, responsive sizing, and appropriate object-fit behavior to reduce layout shift.

## 7. Accessibility and Responsive Behavior

- Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a logical heading hierarchy, descriptive page titles, and one clear page-level heading per route.
- Ensure every route and action is keyboard-accessible with visible focus indicators, sufficient color contrast, descriptive link text, and a skip-to-content link.
- Give meaningful photos concise, context-appropriate alt text; use empty alt text for decorative imagery. Do not treat a mockup's alt text as verified if it misdescribes the actual asset.
- Make mobile navigation usable by keyboard and assistive technology if it collapses; expose its state and provide a non-JavaScript-friendly fallback where practical.
- Use fluid typography and spacing, flexible card grids, and mobile-first breakpoints. Prevent horizontal overflow and ensure comfortable touch targets on small screens.
- Honor `prefers-reduced-motion`; keep any hover/focus transitions subtle and nonessential.
- Mark sample metrics and sample news as text, not color-only signals, so placeholder status is clear to all users.

## 8. Quality, Delivery, and Constraints

- Verify all eight routes build and render as static pages; check internal navigation, mailto behavior, donation destinations, local asset/font loading, and page-specific metadata.
- Test responsive layouts at narrow mobile, tablet, and desktop widths; run an accessibility review for keyboard access, contrast, semantics, and image alternatives.
- Confirm placeholder labels remain visible on every page presenting sample figures or news.
- No backend/API, database migration, authentication, contact-form processing, payment integration, or Azure infrastructure/deployment is planned.
- Scaffold and implementation are not authorized until the user explicitly approves this plan.
