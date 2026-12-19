# Hemasai Vattikuti — Portfolio

Personal portfolio website and engineering case study archive built with **Next.js 15 App Router**, **TypeScript**, and **Tailwind CSS v4**.

Live URL: [hemasai-vattikuti-portfolio.vercel.app](https://hemasai-vattikuti-portfolio.vercel.app)

## Architecture & Directory Structure

```text
├── app/                     # Next.js App Router pages, metadata, sitemap & robots
│   ├── about/page.tsx       # Biography, capabilities & credentials
│   ├── contact/page.tsx     # Interactive Gmail reveal, profiles & current status
│   ├── experience/page.tsx  # Full experience timeline view
│   ├── journal/page.tsx     # Engineering notes & takeaways
│   ├── work/page.tsx        # Work & case studies archive
│   ├── work/[slug]/page.tsx # Case study detail pages (getArole.in, Mithra, Orion, DRDO)
│   ├── globals.css          # Tailwind v4 setup, editorial utilities & scrollbars
│   ├── icon.tsx             # Dynamic brand favicon
│   ├── layout.tsx           # Root font configuration & reduced-motion boundary
│   ├── page.tsx             # Editorial homepage
│   ├── robots.ts            # Search & AI search crawler rules
│   └── sitemap.ts           # Canonical XML sitemap
├── components/
│   ├── architecture/        # SVG/HTML system architecture flows & evidence boundaries
│   ├── motion/              # Motion reveal wrapper respecting prefers-reduced-motion
│   ├── sections/            # Page sections (Hero, Journey, Work, Capabilities, Contact)
│   └── ui/                  # Shared UI primitives (GmailButton, PillButton, SectionEyebrow)
├── content/                 # Single source of truth for profile, experience, projects & types
├── lib/                     # Route config & Schema.org JSON-LD entity graph builders
├── public/                  # Optimized static assets (images, project captures, PDFs, llms.txt)
├── styles/tokens.css        # Core design tokens (palette & hairlines)
└── docs/PORTFOLIO_DATA.md   # Reference index of public content & assets
```

## Development Commands

```bash
npm install
npm run dev        # Start local development server (http://localhost:3000)
npm run typecheck  # Strict TypeScript check with unused locals/parameters enforcement
npm run build      # Optimized production build
npm run start      # Serve production build locally
```
