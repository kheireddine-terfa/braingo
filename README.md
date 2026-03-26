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

## Collaborator Setup

### Prerequisites

- Node.js `20+` (LTS recommended)
- npm `10+`
- Git

Check versions:

```bash
node -v
npm -v
git --version
```

### 1) Clone and install

```bash
git clone <your-repo-url>
cd braingo
npm ci
```

Use `npm install` if you are adding/updating dependencies. For normal onboarding, `npm ci` is preferred for consistent installs.

### 2) Environment variables

Create a local env file from the example:

macOS/Linux:

```bash
cp .env.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Note: `.env.example` is committed to Git on purpose for team onboarding.  
If no variables are listed yet, keep the file as a placeholder and add new keys there whenever new env vars are introduced.

### 3) Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev`: Start the Next.js development server
- `npm run build`: Build for production
- `npm run start`: Start the production server (after `build`)
- `npm run lint`: Run ESLint

## Collaboration Workflow

1. Create a branch from `main`:

```bash
git checkout -b feat/short-description
```

2. Make changes and verify locally:

```bash
npm run lint
npm run build
```

3. Commit with a clear message and open a PR.

4. Keep your branch up to date:

```bash
git fetch origin
git rebase origin/main
```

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

The contact form is integrated via `POST /api/contact` in:

- `src/app/api/contact/route.ts`

Provider used: Nodemailer (`nodemailer` package) over SMTP.

Required environment variables:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
CONTACT_FROM_EMAIL=contact@braingo.net
CONTACT_TO_EMAIL=contact@braingo.net
```

Behavior:

- Client form submits to `/api/contact`
- API route validates input and sends email through your SMTP server
- User sees success/error feedback directly in the form UI

## Deployment

Recommended: Vercel.

```bash
npm i -g vercel
vercel
```

Add any required environment variables in your hosting dashboard before production use.

## License

MIT
