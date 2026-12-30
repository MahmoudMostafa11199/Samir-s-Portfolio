# Samir Mustafa Portfolio Site

A bilingual (English / Arabic) portfolio site for **Samir Mustafa**, an SEO specialist working with e-commerce, services and SaaS companies. The site presents his services, case studies, experience and writing, and routes enquiries to WhatsApp, email and LinkedIn.

**Live:** https://samir-elshahat.vercel.app

## Overview

The site is a single Next.js App Router application with two locale trees (`/en` and `/ar`). Every page is server-rendered or statically generated from data stored in Supabase; the only things that live in the repository are layout, presentation, and UI copy. Editorial content (articles, case studies, testimonials, experience, skills, education, certifications and site settings) is managed directly in the database, so content changes do not require a deploy.

## Tech stack

Versions are taken from `package.json`.

| Area                 | Choice                                         | Version                   |
| -------------------- | ---------------------------------------------- | ------------------------- |
| Framework            | Next.js (App Router, Turbopack)                | 16.4.6                    |
| UI runtime           | React / React DOM                              | 19.3.0                    |
| Language             | TypeScript                                     | ^5                        |
| Styling              | Tailwind CSS (Turbopack plugin)                | 4.3.3                     |
| Internationalization | next-intl                                      | ^4.15.1                   |
| Content backend      | Supabase (`@supabase/supabase-js`)             | ^2.120.0                  |
| Markdown rendering   | react-markdown + remark-gfm + remark-breaks    | ^10.1.0 / ^4.0.1 / ^4.0.0 |
| Carousel             | embla-carousel-react                           | ^8.6.0                    |
| Icons                | lucide-react                                   | ^1.74.0                   |
| Class utilities      | clsx + tailwind-merge                          | ^2.1.1 / ^3.7.0           |
| Compiler             | React Compiler (`babel-plugin-react-compiler`) | 1.0.0                     |
| Linting              | ESLint 9 + eslint-config-next                  | ^9 / 16.4.6               |
| Package manager      | Yarn (pinned via `packageManager`)             | 1.22.22                   |
| Animation            | framer-motion                                  | ^14.14.0                  |

## Features

**Bilingual routing**

- Locale-prefixed routes (`/en/...`, `/ar/...`) via `next-intl`, with `localePrefix: 'always'` and locale detection disabled so the language only changes when the visitor chooses it.
- `dir="rtl"` on the document for Arabic; directional Tailwind utilities (`ps-`, `me-`, `rtl:`) handle mirroring.
- Separate font families per language, loaded with `next/font`: IBM Plex Sans Arabic for Arabic, IBM Plex Sans for English, IBM Plex Mono for numerals and metadata.
- All interface strings live in `messages/en.json` and `messages/ar.json` and are accessed through `next-intl` namespaces.

**Pages**

- **Home**: hero, stats, about, services grid, process, case studies, experience, tools, FAQ, testimonials slider and contact band.
- **Services**: eight pre-rendered pages (`technical-seo`, `on-page-seo`, `link-building`, `analytics-reporting`, `seo-strategy`, `international-seo`, `content-strategy`, `google-ads`), each with an intro, "what's included" list, four-step process and an FAQ accordion. Their copy comes from the `ServicePages` translation namespace, not from the database.
- **Case studies**: a list and a detail page per study, with a metrics band, situation / work / result blocks, screenshots, an optional client quote and a link to the next study. Skeleton loading states are provided for both routes.
- **Blog**: index with category filter and pagination (9 posts per page), category pages, and article pages rendered from Markdown with a reading-progress bar, estimated read time and a next-article link.
- **About**: introduction, experience timeline (the four most recent roles in detail, earlier ones in a compact list), skills and tools, education and certifications. Role tags that overflow the line open in a modal.
- **Contact**: WhatsApp, email, LinkedIn and one additional link, resolved from `site_settings` with hard-coded fallbacks in `src/utils/constants.ts`.
- Custom 404 page, and a catch-all route that maps unknown paths to it.

**Presentation**

- Light and dark themes driven by CSS custom properties in `src/app/globals.css` and a `.dark` class on `<html>`. An inline script in the root layout applies the stored preference before first paint to avoid a flash; the choice is persisted in `localStorage` under `isDarkMode` and defaults to the OS preference.
- Sticky navbar that changes on scroll, mobile menu, language switcher, scroll-to-top control, and a floating WhatsApp button with a pre-filled message.

**SEO**

- Per-route `generateMetadata` built through a shared `buildMetadata` helper: absolute titles, canonical URL, `hreflang` alternates for both locales plus `x-default`, and Open Graph tags (website for static pages, article with `publishedTime` for posts).
- JSON-LD structured data: `Person` on the home page, `ProfilePage` on the about page, `BlogPosting` on articles, `Article` on case studies.
- `app/sitemap.ts` generates entries for all static routes, service pages, case studies and articles, with language alternates; `app/robots.ts` allows crawling and points at the sitemap.
- A dynamic Open Graph image route (`app/[locale]/opengraph-image.tsx`) serves a pre-composed 1200×630 JPEG per locale.

## Project structure

```
.
├── messages/                  en.json, ar.json: all UI copy
├── public/images/             logo, portrait, OG images, placeholders
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx         fonts, theme script, navbar, footer
│   │   │   ├── page.tsx           home
│   │   │   ├── about/
│   │   │   ├── blog/
│   │   │   │   ├── (list)/        index, shared layout, category pages
│   │   │   │   └── [slug]/        article
│   │   │   ├── caseStudies/       list, detail, loading states
│   │   │   ├── contact/
│   │   │   ├── services/[slug]/
│   │   │   ├── opengraph-image.tsx
│   │   │   ├── not-found.tsx
│   │   │   └── [...rest]/         404 catch-all
│   │   ├── globals.css            design tokens, dark theme, utilities
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/            about, blog, case-studies, home, layout, seo, ui
│   ├── hooks/                 ThemeProvider, useOutsideClick
│   ├── i18n/                  routing, request config, navigation helpers
│   ├── libs/                  supabase client and one data module per table
│   ├── types/                 row types and view models
│   ├── utils/                 constants, helpers, JSON-LD builders, metadata builder
│   └── proxy.ts               next-intl middleware (locale negotiation)
├── next.config.ts
├── eslint.config.mjs
└── tsconfig.json
```

Path alias `@/*` maps to `src/*`.

Data access is isolated in `src/libs/`, one module per table (`apiBlogs`, `apiCaseStudies`, `apiSetting`, `apiExperiences`, `apiSkills`, `apiTestimonials`, `apiEducations`, `apiCertifications`). Each module reads rows, picks the localized column for the active locale, and returns a view model from `src/types/`. Components never query Supabase directly.

## Getting started

### Prerequisites

- Node.js 20.9 or later (minimum for Next.js 16)
- Yarn 1.22.22 (the version pinned in `packageManager`)
- A Supabase project with the schema described below

### Install and configure

```bash
git clone https://github.com/MahmoudMostafa11199/Samir-s-Portfolio.git
cd Samir-s-Portfolio
yarn install
```

```bash
cp .env.example .env.local
```

`.env*` is gitignored, but `.env.example` is committed as the template.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<anon-or-publishable-key>
NEXT_PUBLIC_SUPABASE_HOSTNAME=<project-ref>.supabase.co
NEXT_PUBLIC_DOMAIN_URL=http://localhost:3000
```

### Environment variables

| Variable                               | Required | Used for                                                                                                                                                              |
| -------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Yes      | Supabase client URL (`src/libs/supabase.ts`) and the base for public storage URLs (`src/utils/constants.ts`).                                                         |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes      | Read key for the Supabase client. Only public reads are performed; no authenticated or write operations exist in the app.                                             |
| `NEXT_PUBLIC_SUPABASE_HOSTNAME`        | Yes      | Hostname only, without protocol. Allowed in `next.config.ts` under `images.remotePatterns` so `next/image` can optimize images served from the public storage bucket. |
| `NEXT_PUBLIC_DOMAIN_URL`               | No       | Canonical origin used for metadata, sitemap and JSON-LD. Defaults to `https://samir-elshahat.vercel.app`.                                                             |

### Run

```bash
yarn dev        # development server on http://localhost:3000
yarn build      # production build
yarn start      # serve the production build
yarn lint       # ESLint
```

## Content model

All content is stored in Supabase and read with the public key. Localized text uses paired `_en` / `_ar` columns throughout; the data layer selects the column for the current locale and falls back to English when the Arabic value is empty.

| Table            | Holds                                                                 | Notable columns                                                                                                                                                                                                                                                      |
| ---------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site_settings`  | Site-wide identity and contact details, as a single row with `id = 1` | `name`, `headline`, `tagline`, `summary`, `about_short`, `about_long`, `industries`, `stats`, `whatsapp`, `email`, `linkedin`, `other`, `phone`, `photo_url`                                                                                                         |
| `articles`       | Blog posts                                                            | `slug`, `category_id`, `title`, `excerpt`, `content` (Markdown), `cover_url`, `is_published`, `published_at`                                                                                                                                                         |
| `categories`     | Blog categories                                                       | `name`, `slug`                                                                                                                                                                                                                                                       |
| `case_studies`   | Case studies                                                          | `slug`, `title`, `client`, `industry`, `role`, `summary`, `context`, `result`, `headline`, `period`, `images[]`, `metrics` (JSON array of `{value,label}`), `source_tool`, `testimonial_quote`, `testimonial_author`, `attribution_check`, `sort_order`, `published` |
| `testimonials`   | Client quotes                                                         | `quote`, `author`, `role`, `company`, `sort_order`, `published`                                                                                                                                                                                                      |
| `experiences`    | Work history                                                          | `role`, `company`, `location`, `achievment[]`, `tag[]`, `start_date`, `end_date`, `sort_order`, `published`                                                                                                                                                          |
| `skills`         | Skills and tools                                                      | `name`, `kind` (`tool` for tools, anything else is treated as a skill), `published`                                                                                                                                                                                  |
| `education`      | Degrees                                                               | `degree`, `field`, `institution`, `start_year`, `end_year`, `sort_order`                                                                                                                                                                                             |
| `certifications` | Certifications                                                        | `name`, `issuer`, `image`, `year`, `sort_order`, `published`                                                                                                                                                                                                         |

Two content conventions matter when editing data:

- **Publishing.** `articles`, `case_studies`, `testimonials`, `experiences`, `skills` and `certifications` are filtered on their `published` / `is_published` flag, so an unpublished row simply does not appear.
- **Ordering.** Lists that are ordered by an explicit field use `sort_order` ascending; articles use `published_at` descending (and ascending on category pages).

**Images.** Uploads live in the public Supabase Storage bucket named `images`. Rows store either a path relative to that bucket or an absolute URL; `getImageUrl` in `src/utils/helpers.ts` resolves relative paths to `<SUPABASE_URL>/storage/v1/object/public/images/...`. Site chrome (logo, portrait, Open Graph images, placeholders) is committed under `public/images/`.

**Markdown.** Article bodies are stored as Markdown in `articles.content_*` and rendered by `react-markdown` with GFM and hard line breaks enabled. `ArticleContent` also converts a `## الخلاصة` (summary) section into a highlighted blockquote, and opens external links in a new tab.

## Rendering and caching

Most routes are statically generated and revalidated on an interval. Values are declared per route with `export const revalidate`:

| Route                                             | Revalidate                          |
| ------------------------------------------------- | ----------------------------------- |
| `/`, `/about`                                     | 6 hours (21600)                     |
| `/caseStudies`, `/caseStudies/[slug]`, `/contact` | 12 hours (43200)                    |
| `/blog`, `/blog/category/[slug]`                  | 12 hours (43200)                    |
| `/blog/[slug]`                                    | 24 hours (86400)                    |
| `/sitemap.xml`                                    | 12 hours (43200)                    |
| `/services/[slug]`                                | Static, generated from translations |

Case study detail and category pages enumerate their slugs at build time with `generateStaticParams`, reading them from Supabase.

The blog list and category pages read `searchParams` for pagination, so they render on demand rather than being served from the static cache. If that matters for traffic, moving pagination to path segments or a client-side query restores static output.

## Internationalization

- Locales and defaults: `src/i18n/routing.ts` (`en`, `ar`, default `en`).
- Request-scoped messages: `src/i18n/request.ts`.
- Locale-aware navigation wrappers (`Link`, `usePathname`, `useRouter`, `redirect`): `src/i18n/navigation.ts`.
- Middleware: `src/proxy.ts` runs the `next-intl` middleware, excluding API routes, static assets and files with an extension.

The blog is currently Arabic-only. `BLOG_LOCALES` in `src/utils/constants.ts` lists `ar` alone, the blog layout redirects other locales to `/en`, and the blog link is hidden from the navigation outside Arabic. Adding English articles means adding `en` to `BLOG_LOCALES` and translating the `Blog` namespace.

## Deployment

The live site runs on Vercel. The repository carries no deployment configuration of its own (no `vercel.json`, no CI workflow), so the default Next.js preset applies and the build command is `yarn build`.

To deploy your own copy:

1. Import the repository into Vercel.
2. Add the four environment variables listed above to the project settings. They are needed at build time, not only at runtime, because static generation and `generateStaticParams` fetch content from Supabase during the build.
3. Deploy. Vercel produces the `/en` and `/ar` trees, the sitemap and the robots file automatically.

Any host that runs Next.js works the same way, provided the environment variables are available during the build. Set `NEXT_PUBLIC_DOMAIN_URL` to the production origin so canonical URLs, `hreflang` alternates and the sitemap point at the right domain.

## Notes

- The Supabase key used here is the public anon key. All reads are constrained by the table queries in `src/libs/` and, in production, by row-level security on the Supabase side.
- Navigation and footer links for WhatsApp, email and LinkedIn come from `site_settings` when those columns are filled, and from `src/utils/constants.ts` otherwise.
- `src/utils/constants.ts` also contains leftover placeholder data (`placeholderCases`, `placeholderPosts`, static role lists) from an earlier iteration. It is not used by any page; the live pages read from Supabase.
