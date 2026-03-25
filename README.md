# Braingo Agency Portfolio

> Digital | Software | AI | Data Solutions

A modern agency portfolio built with Next.js App Router, TypeScript, and Tailwind CSS v4.

## Stack

- Next.js 16.2.1
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4
- React Hook Form
- Lucide React
- Framer Motion

## Design System

### Color tokens (`src/app/globals.css`)

- `brand-500`: `#17dba8`
- `brand-600`: `#12b387`
- `brand-700`: `#0d8a68`
- `accent`: `#17dba8`
- `accent-dark`: `#12b387`
- `surface`: `#070b09`
- `surface-1`: `#0b120e`
- `surface-2`: `#101813`
- `surface-3`: `#17221c`

### Typography

- Display: Clash Display
- Body: DM Sans
- Mono: JetBrains Mono

### Core utilities

- `.container-custom`: shared layout container (navbar, hero, and sections)
- `.section-padding`: standard vertical section spacing
- `.gradient-text`: green gradient heading text
- `.hero-gradient`: dark radial hero background
- `.grid-bg`: subtle background grid
- `.glow-border`, `.shadow-glow-*`: accent glow helpers

## Project Structure

```text
src/
  app/                # App Router pages, layout, global styles
  components/
    layout/           # Navbar, Footer
    home/             # Hero, Stats, ServicesPreview, FeaturedProjects, CTA
    services/         # ServicesHero, ServiceCard
    projects/         # ProjectsHero, ProjectFilter
    about/            # AboutHero, Mission, Team
    contact/          # ContactHero, ContactForm, ContactInfo
    ui/               # Button, Badge, SectionHeading
  data/               # services.ts, projects.ts, team.ts
  lib/                # utilities (cn)
  types/              # shared TypeScript types
public/
  logo.svg
  logo-w.svg
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create your local env file:

```bash
cp .env.example .env.local
```

3. Start development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - run ESLint

## Contact and Agency Info

Current public contact email:

- `contact@braingo.net`

Key places to update content:

- `src/data/services.ts`
- `src/data/projects.ts`
- `src/data/team.ts`
- `src/components/layout/Footer.tsx`
- `src/components/contact/ContactInfo.tsx`
- `src/app/layout.tsx` (metadata)

## Contact Form Integration (optional)

The contact form currently uses a mock async submit flow in `ContactForm.tsx`.

To connect real email delivery, add an API route and provider (for example Resend), then post form data to that endpoint.

Example destination email:

- `contact@braingo.net`

## Deployment

Recommended: Vercel.

```bash
npm i -g vercel
vercel
```

Add any required environment variables in your hosting dashboard before production use.

## License

MIT
