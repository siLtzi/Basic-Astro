# Basic Astro

Astro website template with Sanity CMS. Designed for spinning up client sites quickly.

## Features

- **Astro 6** with static site generation
- **Sanity CMS** for all content management
- **Tailwind CSS v4** for styling
- **React islands** for interactive bits (mobile nav, cookie banner, contact form, FAQ accordion)
- **TypeScript** throughout
- Full SEO support (meta tags, Open Graph, Twitter Cards, sitemap, robots.txt)
- Cookie consent banner with localStorage
- Privacy policy page template
- EU compliance extras (VAT number, Chamber of Commerce)

### Section types

Pages are built from modular sections, all managed in Sanity:

- Hero
- Text / Rich Text
- Features
- Call-to-Action
- Contact (with form)
- FAQ (accordion)

## Getting started

```bash
pnpm install
```

Create a Sanity project at [sanity.io/manage](https://www.sanity.io/manage), then copy `.env.example` to `.env` and fill in your credentials:

```env
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2024-01-01
PUBLIC_SITE_URL=http://localhost:4321
```

Then start the dev server:

```bash
pnpm dev
```

## Project structure

```
public/                    Static assets
sanity/
  schemaTypes/
    documents/             Page, settings, navigation schemas
    sections/              Section block schemas
  structure.ts             Studio sidebar config
src/
  components/
    layout/                Header, Footer, MobileNav
    sections/              Page section components
    ui/                    Button, CookieNotice, SocialIcon
  layouts/Layout.astro     Root layout with SEO head
  lib/
    fetchers.ts            Sanity GROQ queries
    sanity.ts              Sanity client setup
    utils.ts               cn() helper
  pages/
    index.astro            Homepage
    [slug].astro           Dynamic CMS pages
    privacy-policy.astro   Privacy policy
    404.astro              Not found
    robots.txt.ts          Robots.txt endpoint
  styles/globals.css       Global styles + CSS variables
  types/sanity.ts          TypeScript types
```

## Customization

Colors live in `src/styles/globals.css` as CSS custom properties. Change the `--primary-*` and `--gray-*` scales to match your brand.

To add a new section type:

1. Add the schema in `sanity/schemaTypes/sections/`
2. Register it in `sanity/schemaTypes/index.ts`
3. Add it to the page sections array in `sanity/schemaTypes/documents/page.ts`
4. Create the component in `src/components/sections/`
5. Add a case in `SectionRenderer.astro`

## Deployment

Push to GitHub, import into Vercel or Netlify, set the env vars, done.

## Commands

| Command          | Action                                     |
| :--------------- | :----------------------------------------- |
| `pnpm install`   | Install dependencies                       |
| `pnpm dev`       | Dev server at `localhost:4321`             |
| `pnpm build`     | Production build to `./dist/`              |
| `pnpm preview`   | Preview the build locally                  |

## License

MIT
