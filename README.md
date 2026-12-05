# Digital Solution Website

**Smart Solution for a Digital Future** — Official multipage website for Digital Solution, an IT products and services business in Rangirkhari, Silchar, Assam.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 with CSS design tokens (`src/styles/globals.css`)
- **UI & Motion:** Radix UI primitives (`dialog`, `dropdown-menu`, `accordion`), `lucide-react`, `react-icons`, Framer Motion (`LazyMotion`)
- **Forms & Validation:** `react-hook-form` + `zod` (shared client/server schemas)
- **Testing & Quality:** Vitest, Playwright (visual snapshots + E2E), `@axe-core/playwright`, ESLint, Prettier

## Local Setup

1. Install dependencies (Node 20 LTS+ and pnpm 9+ required):
   ```bash
   pnpm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script                 | Description                                         |
| ---------------------- | --------------------------------------------------- |
| `pnpm dev`             | Run Next.js dev server with Turbopack               |
| `pnpm build`           | Build production bundle                             |
| `pnpm start`           | Start production server                             |
| `pnpm type-check`      | Run TypeScript compiler check (`tsc --noEmit`)      |
| `pnpm lint`            | Run ESLint across the repository                    |
| `pnpm format:check`    | Verify Prettier formatting                          |
| `pnpm test`            | Run Vitest unit tests                               |
| `pnpm test:e2e`        | Run Playwright visual, accessibility, and E2E tests |
| `pnpm test:e2e:update` | Update Playwright visual baseline screenshots       |

## Environment Variables

See `.env.example` for the full list:

- `RESEND_API_KEY`: Resend API key for form emails
- `CONTACT_TO_EMAIL`: Recipient inbox (`digitalsolutionsilchar@gmail.com`)
- `CONTACT_FROM_EMAIL`: Verified sender email address
- `NEXT_PUBLIC_SITE_URL`: Production canonical URL (`https://digitalsolution.cc`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number with country code (`917002204047`)
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile keys

## How to Edit Business Content

All business content is centralized in typed files under `content/`:

- `content/site.ts` — Business name, tagline, address, phone numbers, email, hours, social links, stats, hero copy, and navigation links
- `content/services.ts` — The six core IT services, descriptions, offerings, and images
- `content/products.ts` — Product catalog items and categories
- `content/gallery.ts` — Recent work / gallery items and categories
- `content/faqs.ts` — Service FAQs

After editing a file in `content/` or adding images under `public/images/`, run `pnpm type-check && pnpm build` to verify before deploying.
