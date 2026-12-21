# UYCF Static Astro Integration Plan

## Project
- Project folder: workspace root
- Type: Static Astro + TypeScript
- Run command: `npm run dev`
- Build command: `npm run build`
- Preview command: `npm run preview`
- No backend or health endpoint

## Frontend
- Project folder: `src/`
- Global design: `src/styles/global.css`
- Layout: `src/layouts/BaseLayout.astro`
- Shared components: `src/components/`
- Static content: `src/data/site.ts`
- No mock API or mock client; no live-data wiring is required
- No mock state switcher or preview-only mock components

## Routes
- GET `/` — Home
- GET `/about/` — About
- GET `/programs/` — Programs
- GET `/impact/` — Impact
- GET `/get-involved/` — Get Involved
- GET `/blog/` — Blog
- GET `/blog/{slug}/` — Blog story detail
- GET `/work/` — Our Work
- GET `/stories/` — Stories
- GET `/contact/` — Contact
- GET `/gallery/` — Gallery

## Data
- No database or migration tool
- No seed data
- Content is maintained in project source and rendered at build time

## External actions
- Contact: `mailto:info@uycf.org.ug`
- Donation and support links: `/contact/`
- No form submission, payment integration, authentication or CMS

## Shared assets
- Images: `public/assets/`
- Fonts: `public/fonts/`
- Font licenses: `public/fonts/LICENSES.txt`

## Verification checklist
- Confirm all ten top-level routes and each generated blog story route exist in `dist/`
- Confirm navigation and donation links resolve locally
- Confirm contact actions use `mailto:` only
- Confirm sample impact and blog values remain visibly marked as placeholders
- Confirm no remote font or image dependency is introduced
