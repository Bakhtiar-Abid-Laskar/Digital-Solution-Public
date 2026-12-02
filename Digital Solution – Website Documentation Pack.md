# Digital Solution – Website Documentation Pack

_Smart Solution for a Digital Future · Silchar, Assam · Version 1.0 · December 2026_

## 0. How to Use This Pack

This pack contains every document needed to design, build, test and launch the Digital Solution multipage website. Give the full pack, plus the reference mockup image, to your AI coding tool (Claude Code, Cursor, etc.) together with the Master Prompt in section 15.

**Golden rule:** the Home page must be a pixel-faithful reproduction of the reference mockup (`IMG-20260811-WA0005.jpg`). Save it in the repo as `docs/reference/home-mockup.jpg` and compare against it at every step.

| #   | Document                                          | Purpose                                          |
| --- | ------------------------------------------------- | ------------------------------------------------ |
| 1   | Project Brief                                     | Business context, goals, audience                |
| 2   | Product Requirements (PRD)                        | What to build, user stories, acceptance criteria |
| 3   | Sitemap & Information Architecture                | Pages, navigation, URLs                          |
| 4   | Design System Document                            | Colors, type, spacing, components                |
| 5   | Home Page Specification                           | Section-by-section replica of the mockup         |
| 6   | Tech Stack & Architecture                         | Tools, folder structure, data model              |
| 7   | Content Document                                  | Copy and data for every page                     |
| 8   | Forms & API Specification                         | Quote and contact flows                          |
| 9   | SEO & Analytics Plan                              | Metadata, schema, tracking                       |
| 10  | Responsive, Performance, Accessibility & Security | Non-functional standards                         |
| 11  | Testing & QA Plan                                 | Checklists and visual-match tests                |
| 12  | Deployment & Maintenance                          | Hosting, domains, handover                       |
| 13  | Asset Checklist                                   | Images, icons, fonts needed                      |
| 14  | Roadmap & Task Breakdown                          | Phases and milestones                            |
| 15  | Master Prompt                                     | The prompt that starts the build                 |

---

## 1. Project Brief

**Business:** Digital Solution, an IT products and services company in Rangirkhari, Silchar, Assam. Tagline: _Smart Solution for a Digital Future._

**Offerings:** computer and laptop sales and service, CCTV sales and service, biometric attendance and access control, networking (LAN, WAN, Wi-Fi), IT products and peripherals, AMC and on-site support.

**Goal of the website:** build trust and generate enquiries (calls, WhatsApp, quote requests) from homes, shops, schools, offices and institutions in Silchar and the Barak Valley.

**Target audience:** small and medium business owners, school and office administrators, shop owners needing CCTV or biometric systems, households needing laptop or PC repair, and buyers of IT accessories.

**Brand voice:** professional, reliable, approachable, concise. Plain language over jargon.

**Business proof points (from the mockup):** 8+ years of experience, 1000+ happy customers, 5000+ projects completed, certified engineers, genuine products, quick response.

**Primary conversion actions:**

1. Click-to-call (7002204047 or 7002611748)
2. WhatsApp chat
3. Get a Quote form
4. Contact form

**Success metrics (first 90 days):** Lighthouse scores of 90+ on all four categories, quote form conversion above 3 percent of visitors, 30+ enquiries per month, Google Business Profile linked and indexed pages on Google Search.

**Constraints:** low hosting cost, easy content updates by non-developers, fast on mobile networks common in the region, Home page visually identical to the mockup.

---

## 2. Product Requirements Document (PRD)

### 2.1 Objectives

- Present Digital Solution as a credible, modern IT provider.
- Make every service discoverable in two clicks or fewer.
- Make contacting the business effortless from any page on any device.
- Deliver a Home page that matches the approved mockup exactly.

### 2.2 Non-goals (v1)

- No online payments or full e-commerce cart (Products page is a catalog with enquiry buttons).
- No customer login or order tracking.
- No multi-language support (English only; structure should allow it later).

### 2.3 Personas

| Persona                 | Need                                   | Key action                    |
| ----------------------- | -------------------------------------- | ----------------------------- |
| Shop owner (Ravi)       | Install CCTV in a shop                 | Open CCTV page, request quote |
| School admin (Mrs. Das) | Biometric attendance and network setup | View services, call           |
| Home user (Ankit)       | Laptop not working                     | WhatsApp or call quickly      |
| Office manager (Farhan) | Annual maintenance contract            | Request AMC quote             |

### 2.4 User Stories

- As a visitor, I can see what the company offers within five seconds of landing on Home.
- As a visitor, I can call or WhatsApp from any page in one tap on mobile.
- As a visitor, I can read about each service and see related recent work.
- As a visitor, I can browse products by category and enquire about one.
- As a visitor, I can request a quote by filling a short form.
- As a visitor, I can view the gallery and open images in a lightbox.
- As the owner, I can edit services, products, gallery and contact details without touching code.
- As the owner, I receive every form submission by email.

### 2.5 Functional Requirements

| ID    | Requirement                                                                                                  | Priority |
| ----- | ------------------------------------------------------------------------------------------------------------ | -------- |
| FR-01 | Pages: Home, About, Services (+6 detail pages), Products, Gallery, Contact, Get a Quote, Privacy, Terms, 404 | Must     |
| FR-02 | Home page matches the mockup in layout, content, colors, spacing and imagery                                 | Must     |
| FR-03 | Sticky responsive header with dropdown for Services and mobile drawer menu                                   | Must     |
| FR-04 | Top contact bar with address, email, phones, social icons                                                    | Must     |
| FR-05 | Floating WhatsApp button on every page                                                                       | Must     |
| FR-06 | Get a Quote button opens a quote form (modal on desktop, page on mobile fallback)                            | Must     |
| FR-07 | Contact form with validation, spam protection, email delivery                                                | Must     |
| FR-08 | Services listing and detail pages generated from data                                                        | Must     |
| FR-09 | Products catalog with category filter and Enquire button                                                     | Should   |
| FR-10 | Gallery grid with category filter and lightbox                                                               | Should   |
| FR-11 | Google Map embed on Contact page                                                                             | Should   |
| FR-12 | SEO metadata, Open Graph, sitemap.xml, robots.txt, LocalBusiness schema                                      | Must     |
| FR-13 | Analytics and event tracking for calls, WhatsApp and form submits                                            | Should   |
| FR-14 | Scroll-reveal animations that respect reduced-motion settings                                                | Could    |
| FR-15 | Content editable by the owner (CMS or simple admin)                                                          | Should   |

### 2.6 Non-Functional Requirements

- Fully responsive from 320px to 1920px.
- Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO) on mobile.
- LCP under 2.5s on 4G; CLS under 0.1.
- WCAG 2.1 AA contrast and keyboard navigation.
- Works on latest Chrome, Edge, Safari, Firefox and Samsung Internet; last two major versions.
- HTTPS only, security headers set.

### 2.7 Acceptance Criteria (Home page)

1. Overlaying the mockup at 1024px and 1440px viewport widths shows no visible layout shift in any section.
2. All text, labels, phone numbers, email and address match the mockup character for character.
3. All six service cards, four feature strip items, three stats, six work thumbnails and four footer columns are present.
4. Every button and link has hover, focus and active states.
5. On 375px width, every section stacks cleanly with no horizontal scroll.

### 2.8 Assumptions and Open Questions

- Domain name is not confirmed. Suggested: digitalsolution-silchar.in (to be bought).
- Social profile URLs and Google Maps link must be supplied by the client.
- Real photos of installations should replace placeholders when available.
- The mockup shows the copyright year 2025; the site should render the current year dynamically, unless the client wants 2025 fixed.

---

## 3. Sitemap and Information Architecture

| Page                              | URL                         | Notes                                      |
| --------------------------------- | --------------------------- | ------------------------------------------ |
| Home                              | `/`                         | Replica of mockup                          |
| About Us                          | `/about`                    | Story, mission, team, stats, why choose us |
| Services (overview)               | `/services`                 | Grid of six services                       |
| Computer & Laptop Sales & Service | `/services/computer-laptop` | Detail                                     |
| CCTV Sales & Service              | `/services/cctv`            | Detail                                     |
| Biometric Sales & Service         | `/services/biometric`       | Detail                                     |
| Networking Service                | `/services/networking`      | Detail                                     |
| IT Products Sales & Service       | `/services/it-products`     | Detail                                     |
| AMC & On-site Support             | `/services/amc-support`     | Detail                                     |
| Products                          | `/products`                 | Category filter, enquiry                   |
| Gallery                           | `/gallery`                  | Recent work with lightbox                  |
| Contact Us                        | `/contact`                  | Form, map, hours                           |
| Get a Quote                       | `/quote`                    | Also opened as modal from header button    |
| Privacy Policy                    | `/privacy`                  | Footer only                                |
| Terms                             | `/terms`                    | Footer only                                |
| 404                               | not-found                   | Branded                                    |

**Header navigation (exact order):** Home, About Us, Services (dropdown with the six services), Products, Gallery, Contact Us, then the **Get a Quote** button.

**Footer Quick Links:** Home, About Us, Services, Products, Gallery, Contact Us.

**Footer Our Services:** Computer & Laptop Sales & Service, CCTV Sales & Service, Biometric Sales & Service, Networking Service, IT Products Sales & Service, AMC & On-site Support.

---

## 4. Design System Document

### 4.1 Design Principles

1. **Trustworthy tech:** deep navy and electric blue, clean white cards, restrained use of glow.
2. **Clarity first:** big headings, short copy, obvious calls to action.
3. **Consistency:** the same card, button, section-title and spacing patterns on every page.

### 4.2 Color Tokens

Values are close approximations sampled from the mockup. The builder must eyedrop the mockup and adjust so rendered colors match.

| Token           | Hex                    | Use                                              |
| --------------- | ---------------------- | ------------------------------------------------ |
| `--navy-950`    | `#061A52`              | Footer background                                |
| `--navy-900`    | `#0A1F5C`              | Top bar, hero base, feature strip                |
| `--navy-800`    | `#0B2A7A`              | Hero gradient mid                                |
| `--blue-600`    | `#0A6CFF`              | Primary buttons, active nav, hero highlight word |
| `--blue-500`    | `#1E88FF`              | Hover, icon badges, glow                         |
| `--ink`         | `#0B1B4D`              | Headings on light backgrounds                    |
| `--body`        | `#4B5563`              | Body text                                        |
| `--surface`     | `#FFFFFF`              | Cards, header                                    |
| `--surface-alt` | `#F3F6FB`              | Why Choose section background                    |
| `--border`      | `#E3E8F2`              | Card borders                                     |
| `--whatsapp`    | `#25D366`              | Floating WhatsApp button                         |
| `--white-80`    | `rgba(255,255,255,.8)` | Text on dark backgrounds                         |

Hero background: linear gradient from `--navy-900` (left) through `--navy-800` to `--blue-600` glow at bottom right, with faint circuit-line and light-ray overlays (subtle, 10 to 20 percent opacity).

### 4.3 Typography

- **Headings:** Poppins (700 and 800). Section titles are uppercase with letter spacing.
- **Body and UI:** Inter (400, 500, 600).
- Load via `next/font` with `display: swap`.

| Style               | Desktop          | Mobile | Weight | Notes                                                    |
| ------------------- | ---------------- | ------ | ------ | -------------------------------------------------------- |
| Hero H1 (two lines) | clamp up to 76px | 44px   | 800    | Uppercase, line-height 0.95                              |
| Hero subtitle       | 22px             | 17px   | 700    | Uppercase, white                                         |
| Hero paragraph      | 16px             | 15px   | 400    | White at 90 percent, max 480px wide                      |
| Section title       | 24px             | 20px   | 700    | Uppercase, letter spacing 0.04em, flanked by short lines |
| Section subtitle    | 16px             | 14px   | 500    | Uppercase                                                |
| Card title          | 14px             | 14px   | 700    | Uppercase, ink color                                     |
| Card text           | 12.5px           | 13px   | 400    | Centered, body color                                     |
| Nav link            | 13px             | 16px   | 600    | Uppercase                                                |
| Button              | 13px             | 13px   | 600    | Uppercase                                                |

### 4.4 Spacing, Radius, Shadows

- Container: max-width 1200px, horizontal padding 24px (16px on mobile).
- Vertical section padding: 56px desktop, 40px mobile.
- Grid gap: 16px to 20px for cards.
- Radius: buttons 4px, cards 6px, images 4px, stat card 6px.
- Card shadow: `0 2px 10px rgba(11,27,77,.06)`; hover: `0 10px 24px rgba(11,27,77,.14)` with 4px upward lift.
- Primary button shadow: `0 6px 16px rgba(10,108,255,.35)`.

### 4.5 Core Components

**Buttons**

- _Primary:_ blue-600 fill, white uppercase text, trailing arrow icon, 44px height, 20px horizontal padding. Hover: blue-500 and arrow shifts 3px right.
- _Outline on dark:_ transparent, 1.5px white border, white text. Hover: white fill, navy text.
- _Outline on light:_ white fill, 1.5px blue-600 border, blue text. Hover: blue fill, white text.

**Section title:** centered uppercase text with a short horizontal line on both sides (about 40px, 2px, navy). Subtitle underneath.

**Service card:** white, 1px border, 6px radius, padding 12px. Image (about 16:10) at top. A small blue rounded-square icon badge (28px) is centered on the top edge overlapping the card. Title, then description. Hover lift.

**Icon badge:** 28 to 32px rounded square, blue-600 fill, white line icon.

**Feature strip item:** white line icon (about 36px) in a circle outline, bold title and a lighter subtitle beside it.

**Check list item:** blue filled circle with white check, text in ink color 13px.

**Stat block:** line icon in blue, large number (36px, 700, ink) and a small two-line label to the right.

**Floating WhatsApp:** 48px green circle with white WhatsApp glyph, fixed bottom 20px right 20px, soft shadow, pulse ring every 6s.

### 4.6 Icons

Lucide for UI icons (arrows, check, map pin, phone, mail, clock, menu, close). React Icons (Simple Icons / FontAwesome set) for Facebook, Instagram, WhatsApp. Service badge icons: monitor, CCTV camera, fingerprint, globe, shopping cart, headset or wrench-user.

### 4.7 Imagery Rules

- Hero cluster (PC tower with RGB lighting, laptop, dome and bullet CCTV cameras, biometric device, network switch with blue cables) is one transparent PNG or WebP, right aligned, with a soft blue glow behind it.
- Service card images share the same aspect ratio and crop style.
- All images get descriptive alt text, explicit width and height, and `next/image` optimization.

### 4.8 Motion

- Fade and rise on scroll (20px, 400ms, once).
- Hover transitions 200ms ease.
- Counters on the stats card animate once when visible.
- Everything disabled under `prefers-reduced-motion`.

### 4.9 Breakpoints

| Name | Min width | Layout                                |
| ---- | --------- | ------------------------------------- |
| base | 0         | Single column, drawer menu            |
| sm   | 480px     | Two-column cards                      |
| md   | 768px     | Three-column cards, two-column hero   |
| lg   | 1024px    | Full desktop nav, six-column services |
| xl   | 1280px    | Container at 1200px                   |
| 2xl  | 1536px    | Centered, extra whitespace            |

---

## 5. Home Page Specification (Replica of the Mockup)

Build sections in this exact order. Proportions below come from the mockup (1024px wide reference). At wider viewports, scale spacing within the container; never rearrange sections.

### 5.1 Top Info Bar

- Navy-900 background, height about 34px (40px at xl), white 11 to 12px text, container-aligned.
- Left: map-pin icon + `Rangirkhari Tarani Road, Shop No. 10, Silchar, Assam`.
- Center-right: mail icon + `digitalsolution21@gmail.com`, a thin divider, phone icon + `7002204047 | 7002611748`.
- Far right: three small circular outline icons: Facebook, Instagram, WhatsApp.
- Mobile: show only phone and WhatsApp icon; address and email move to footer and Contact page.

### 5.2 Header

- White background, height about 72px (88px at xl), subtle bottom shadow, sticky on scroll.
- Logo left: DS monogram (blue and navy), wordmark `DIGITAL` (blue, bold) over `SOLUTION` (navy, bold), small tagline `SMART SOLUTION FOR A DIGITAL FUTURE` in navy below.
- Nav center: HOME (blue, 3px blue underline at the bottom when active), ABOUT US, SERVICES with a chevron-down dropdown, PRODUCTS, GALLERY, CONTACT US.
- Right: **GET A QUOTE** primary button.
- Mobile: logo plus hamburger; full-height slide-in drawer with the same links, expandable Services, and Get a Quote and Call buttons at the bottom.

### 5.3 Hero

- Height about 368px at 1024 wide (min-height 480px at xl). Full-bleed navy-to-blue gradient with circuit and light-ray overlays.
- Two columns: text about 45 percent, image about 55 percent.
- Text stack, top to bottom:
  1. Outlined badge `WELCOME TO` (thin white border, letter spacing 0.3em, 11px, small chamfered feel).
  2. `DIGITAL` in white, 800 weight.
  3. `SOLUTION` in bright blue, 800 weight, glowing slightly.
  4. `SMART SOLUTION FOR A DIGITAL FUTURE` white bold uppercase.
  5. Paragraph: _We provide reliable IT solutions including Computer & Laptop Sales & Service, CCTV, Biometric, Networking and all kinds of IT Products Sales & Service._
  6. Buttons side by side: **OUR SERVICES →** (primary) and **CONTACT US →** (outline white).
- Image: the hero product cluster, overlapping the bottom edge area of the hero slightly, with blue cable glow.
- Mobile: text first, centered or left aligned, buttons full width stacked, image below at 100 percent width.

### 5.4 Feature Strip

- Directly under the hero, darker navy (`--navy-900` slightly darker than hero), height about 62px (80px at xl).
- Four equal items, each with a line icon and two lines:
  1. **Professional Team** / Expert & Certified Engineers
  2. **Fast Support** / Quick & Reliable Service
  3. **Best Quality** / Genuine Products
  4. **Customer Satisfaction** / Our Top Priority
- Mobile: 2 x 2 grid; at 360px a single column.

### 5.5 Our Services

- White background. Title `OUR SERVICES` with side lines; subtitle `COMPLETE IT SOLUTIONS FOR YOUR BUSINESS & HOME`.
- Six cards in a row at lg and above. Tablet: 3 x 2. Phone: 2 x 3, then 1 column below 400px.
- Cards (title, description, image subject, badge icon):
  1. **COMPUTER & LAPTOP SALES & SERVICE** – We deal in all kinds of computer & laptop sales, repair, upgrade & maintenance. (laptop + desktop; monitor icon)
  2. **CCTV SALES & SERVICE** – We provide CCTV camera installation and maintenance services. (dome and bullet cameras; camera icon)
  3. **BIOMETRIC SALES & SERVICE** – Biometric attendance & access control system sales, installation & support. (fingerprint terminal; fingerprint icon)
  4. **NETWORKING SERVICE** – LAN, WAN, Wi-Fi setup, router configuration, network maintenance and support. (switch with blue cables; globe icon)
  5. **IT PRODUCTS SALES & SERVICE** – All types of IT products, accessories & peripherals available at best price. (printer, keyboard, mouse, ink; cart icon)
  6. **AMC & ON-SITE SUPPORT** – Annual Maintenance Contract & on-site technical support available. (engineer repairing a PC; headset or support icon)
- Each card links to its detail page.
- Below the grid, centered: outline button **VIEW ALL SERVICES →** linking to `/services`.

### 5.6 Why Choose Digital Solution

- Background `--surface-alt`, top and bottom padding about 24 to 32px, three columns on desktop (about 25 / 40 / 35 percent).
- **Left:** heading `WHY CHOOSE DIGITAL SOLUTION?` (two lines, ink, bold). Five check items:
  - Experienced & Certified Technicians
  - Genuine Products & Best Quality
  - Quick Response & On-time Service
  - Affordable Prices
  - 100% Customer Satisfaction Then primary button **ABOUT US →**.
- **Middle:** white stat card with soft shadow, three rows separated by thin dividers: icon (people), `8+` Years of Experience; icon (person with badge), `1000+` Happy Customers; icon (target or gear circle), `5000+` Projects Completed.
- **Right:** photo of the shop front showing the Digital Solution signboard, 4px radius, thin border.
- Tablet: left column full width, then stats and photo side by side. Mobile: all stacked.

### 5.7 Our Recent Work

- White background. Title `OUR RECENT WORK` with side lines.
- Six thumbnails in a row (3 x 2 on tablet, 2 x 3 on mobile), each with a caption beneath: CCTV Installation, Office Network Setup, Biometric Installation, Server & Data Setup, Computer Repair, Laptop Repair.
- Centered outline button **VIEW GALLERY →** linking to `/gallery`.
- Thumbnails open the gallery page filtered to that category.

### 5.8 Footer

- Navy-950 background, four columns separated by thin vertical lines (desktop):
  1. **Brand:** white-variant logo, tagline, paragraph _We are committed to provide advanced and reliable IT solutions to our customers with the best quality service and support._ Four circular social icons: Facebook, Instagram, WhatsApp, Location pin.
  2. **QUICK LINKS:** list with double-chevron bullets.
  3. **OUR SERVICES:** list with double-chevron bullets.
  4. **CONTACT US:** map pin + `Rangirkhari Tarani Road, Shop No. 10, Silchar, Assam`; phone icon + `7002204047` and `7002611748` (stacked); mail icon + `digitalsolution21@gmail.com`; clock icon + `Mon - Sat: 9:00 AM - 7:00 PM` and `Sunday: Closed`.
- Bottom bar (slightly darker, top border): left `© 2025 Digital Solution. All Rights Reserved.`; right `Designed with ♥ for a Digital Future` (red heart).
- Mobile: columns stack, brand first, accordion optional for lists.

### 5.9 Floating WhatsApp Button

Fixed bottom-right, green circle, opens `https://wa.me/917002204047?text=Hello%20Digital%20Solution`. Present on all pages.

### 5.10 Visual Match Procedure

1. Render the page at 1024px and 1440px viewport width.
2. Overlay the mockup at 50 percent opacity (or use a side-by-side screenshot diff).
3. Adjust spacing, font size, and colors until section heights and text positions align within 4px at 1024px.
4. Repeat at 768px and 375px to confirm graceful stacking.

---

## 6. Tech Stack and Architecture

### 6.1 Stack

| Layer           | Choice                                                                 | Reason                                                  |
| --------------- | ---------------------------------------------------------------------- | ------------------------------------------------------- |
| Framework       | Next.js 15 (App Router) + React 19                                     | SSG, image optimization, SEO, API routes in one project |
| Language        | TypeScript (strict)                                                    | Safe, maintainable data models                          |
| Styling         | Tailwind CSS v4 + CSS variables for design tokens                      | Fast, consistent, easy to match a mockup                |
| UI primitives   | shadcn/ui (Radix)                                                      | Accessible dropdown, dialog, sheet, accordion           |
| Icons           | lucide-react, react-icons (brand icons)                                | Light and consistent                                    |
| Animation       | Framer Motion (LazyMotion, domAnimation)                               | Scroll reveal, counters, drawer                         |
| Forms           | react-hook-form + zod                                                  | Typed validation shared by client and server            |
| Email           | Resend (or SMTP via Nodemailer)                                        | Reliable delivery to digitalsolution21@gmail.com        |
| Spam protection | Honeypot field + Cloudflare Turnstile + simple rate limit              | No annoying captchas                                    |
| Content         | Typed data files in `/content` (v1); optional Sanity or Decap CMS (v2) | Zero cost now, editable later                           |
| Images          | `next/image`, AVIF and WebP                                            | Performance                                             |
| Fonts           | `next/font` (Poppins, Inter)                                           | No layout shift                                         |
| SEO             | `app/sitemap.ts`, `app/robots.ts`, metadata API, JSON-LD               | Local search visibility                                 |
| Analytics       | GA4 + Vercel Analytics (Microsoft Clarity optional)                    | Conversion tracking                                     |
| Tooling         | pnpm, ESLint, Prettier, Husky, lint-staged                             | Code quality                                            |
| Testing         | Vitest, Playwright (including visual snapshots), axe-core              | Functional, visual and a11y checks                      |
| CI/CD           | GitHub Actions                                                         | Lint, type-check, build, test on every push             |
| Hosting         | Vercel (Pro plan for commercial use) or Cloudflare Pages               | Global CDN, preview deployments                         |

Requirements: Node 20 LTS or newer.

### 6.2 Architecture Principles

- Server Components by default; Client Components only for the mobile drawer, services dropdown, quote modal, gallery lightbox, stat counters and floating WhatsApp button.
- All pages statically generated. Service detail pages use `generateStaticParams`.
- All business data (contact details, services, products, gallery, hours) lives in one place so a change updates the whole site.
- API routes (`/api/quote`, `/api/contact`) validate input with the same zod schemas used on the client.
- No secrets in the client bundle; only `NEXT_PUBLIC_` variables are exposed.

### 6.3 Folder Structure

```
digital-solution/
  docs/
    reference/home-mockup.jpg
    (this documentation pack as .md files)
  public/
    images/hero/  images/services/  images/work/  images/shop/
    icons/  og/  favicon files
  content/
    site.ts  services.ts  products.ts  gallery.ts  faqs.ts
  src/
    app/
      layout.tsx  page.tsx  not-found.tsx  sitemap.ts  robots.ts
      about/page.tsx
      services/page.tsx  services/[slug]/page.tsx
      products/page.tsx
      gallery/page.tsx
      contact/page.tsx
      quote/page.tsx
      privacy/page.tsx  terms/page.tsx
      api/quote/route.ts  api/contact/route.ts
    components/
      layout/   TopBar, Header, MobileDrawer, Footer, WhatsAppFloat
      home/     Hero, FeatureStrip, ServicesGrid, WhyChoose, StatsCard, RecentWork
      ui/       Button, SectionTitle, ServiceCard, IconBadge, CheckItem
      forms/    QuoteForm, ContactForm, QuoteModal
      gallery/  GalleryGrid, Lightbox
    lib/        seo.ts, schema.ts, validators.ts, mail.ts, analytics.ts, utils.ts
    styles/     globals.css (tokens)
  tests/        e2e/  visual/  unit/
  .env.example
```

### 6.4 Data Models

```ts
type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  heroImage: string;
  cardImage: string;
  icon: string;
  intro: string;
  offerings: string[];
  faqs?: { q: string; a: string }[];
};
type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  summary: string;
  badge?: string; // e.g. In Stock
};
type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  featuredOnHome?: boolean;
};
type SiteConfig = {
  name: string;
  tagline: string;
  address: string;
  phones: string[];
  email: string;
  whatsapp: string;
  hours: { days: string; time: string }[];
  social: { facebook?: string; instagram?: string; maps?: string };
  stats: { value: string; label: string }[];
};
```

### 6.5 Environment Variables

`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_WHATSAPP_NUMBER`. Commit only `.env.example`.

---

## 7. Content Document

### 7.1 Global Data

- **Name:** Digital Solution · **Tagline:** Smart Solution for a Digital Future
- **Address:** Rangirkhari Tarani Road, Shop No. 10, Silchar, Assam
- **Phones:** 7002204047, 7002611748 · **WhatsApp:** +91 7002204047
- **Email:** digitalsolution21@gmail.com
- **Hours:** Mon – Sat 9:00 AM – 7:00 PM; Sunday closed
- **Stats:** 8+ Years of Experience, 1000+ Happy Customers, 5000+ Projects Completed

### 7.2 About Us (`/about`)

- **Headline:** Your Trusted IT Partner in Silchar
- **Story:** Digital Solution provides reliable IT solutions for homes, shops, schools and offices. For more than eight years we have supplied and serviced computers, laptops, CCTV, biometric systems and networks with a focus on genuine products and fast, honest support.
- **Mission:** Make dependable technology simple and affordable for every customer.
- **Why choose us:** reuse the five Home page check items.
- **Process (4 steps):** Understand your need → Recommend the right solution → Install or repair → Support and maintain.
- Close with stats and a Call / WhatsApp / Get a Quote row.
- _The client must confirm the story wording and supply a founder or team photo._

### 7.3 Service Detail Pages

Each page: hero banner with the service title and short description, intro paragraph, "What we offer" list, related recent work, CTA band (_Need this service? Get a free quote_), and the other five services as cards.

| Service                               | Intro                                                                         | What we offer                                                                                                                                           |
| ------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Computer & Laptop Sales & Service** | New and refurbished computers and laptops, plus expert repair for every make. | New laptop and desktop sales; hardware and software repair; RAM, SSD and HDD upgrades; OS installation and data backup; virus removal; custom-built PCs |
| **CCTV Sales & Service**              | Complete surveillance for shops, homes, schools and offices.                  | Dome and bullet cameras; DVR and NVR systems; site survey and installation; mobile remote viewing setup; repair and annual maintenance                  |
| **Biometric Sales & Service**         | Attendance and access control that is accurate and easy to manage.            | Fingerprint and face attendance devices; door access control; software and report setup; installation and training; support and repair                  |
| **Networking Service**                | Stable, secure networks for business and home.                                | LAN and WAN setup; Wi-Fi planning and installation; router and switch configuration; structured cabling; network maintenance                            |
| **IT Products Sales & Service**       | Genuine IT products and accessories at fair prices.                           | Printers and cartridges; keyboards, mice, monitors; UPS and power backup; storage, memory and cables; warranty support                                  |
| **AMC & On-site Support**             | Annual maintenance contracts so your systems never stop your work.            | Scheduled preventive maintenance; priority on-site visits; multi-device coverage; clear yearly pricing; remote assistance                               |

Add two real FAQs per service once the client confirms warranty, visit charge and response-time policies. Do not invent prices, brands or guarantees.

### 7.4 Products Page

**Categories:** Laptops & Desktops, CCTV & Surveillance, Biometric Devices, Networking, Printers & Ink, Peripherals & Accessories, Storage & Memory, UPS & Power. Each product card has an image, name, short summary and an **Enquire** button that opens the quote form with the product pre-filled. No prices shown ("Call for best price") until the client supplies them.

### 7.5 Gallery

**Categories:** CCTV Installation, Office Network Setup, Biometric Installation, Server & Data Setup, Computer Repair, Laptop Repair. Start with the six images from the Home page; add more when real photos arrive.

### 7.6 Contact Page

- **Headline:** Get in Touch · **Sub:** Call, WhatsApp or send a message and we will reply quickly.
- Left: contact form. Right: address, phones, email, hours, and Google Map embed below.

### 7.7 Microcopy

- Success: _Thank you! Your request has been received. We will contact you shortly._
- Error: _Something went wrong. Please call us on 7002204047._
- 404: _Page not found. Let us get you back on track._ with Home and Contact buttons.
- Legal pages: standard privacy policy and terms suited for an Indian local business (to be reviewed by the owner).

---

## 8. Forms and API Specification

### 8.1 Quote Form

| Field              | Type     | Rules                                  |
| ------------------ | -------- | -------------------------------------- |
| Name               | text     | required, 2 to 60 characters           |
| Phone              | tel      | required, valid 10-digit Indian mobile |
| Email              | email    | optional, valid format                 |
| Service            | select   | required, six services plus Other      |
| Product or details | textarea | optional, up to 800 characters         |
| Preferred contact  | radio    | Call or WhatsApp                       |
| Honeypot           | hidden   | must be empty                          |
| Turnstile token    | hidden   | required                               |

### 8.2 Contact Form

Name (required), Phone (required), Email (optional), Subject (select), Message (required, 10 to 1000 characters), honeypot, Turnstile.

### 8.3 API Behavior

- `POST /api/quote` and `POST /api/contact` accept JSON, validate with zod, verify Turnstile, and rate-limit to five requests per IP per ten minutes.
- On success: send an HTML email to the owner (with a Reply-To of the visitor's email if provided) and return `{ ok: true }`.
- On failure: return `{ ok: false, errors }` with HTTP 400, 429 or 500.
- Forms show inline field errors, a loading state on the button, a success panel, and keep user input on failure.
- Optional: an auto-reply email when the visitor gives an address.

### 8.4 Tracking Events

`click_call`, `click_whatsapp`, `open_quote`, `submit_quote`, `submit_contact`, `click_get_directions`.

---

## 9. SEO and Analytics Plan

| Page     | Title (max 60)                                                    | Description (max 155)                                                                                                  |
| -------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Home     | Digital Solution – Computer, CCTV & Biometric Services in Silchar | Computer and laptop sales and service, CCTV, biometric, networking and IT products in Silchar, Assam. Call 7002204047. |
| About    | About Digital Solution – Trusted IT Partner in Silchar            | 8+ years of experience, certified engineers and genuine products.                                                      |
| Services | IT Services in Silchar – Digital Solution                         | Laptop repair, CCTV installation, biometric systems, networking and AMC.                                               |
| CCTV     | CCTV Camera Installation in Silchar – Digital Solution            | CCTV sales, installation and maintenance for shops, homes and offices.                                                 |
| Contact  | Contact Digital Solution – Silchar, Assam                         | Visit us at Rangirkhari Tarani Road or call 7002204047 / 7002611748.                                                   |

Other pages follow the same pattern: service name + "in Silchar" + brand.

- **Local keywords:** laptop repair Silchar, CCTV installation Silchar, biometric attendance machine Silchar, computer shop Rangirkhari, networking services Barak Valley, AMC for computers Silchar.
- **Structured data:** `LocalBusiness` (ComputerStore) with address, geo coordinates, phones, hours, `sameAs` links, and `Service` schema on detail pages.
- **Technical:** canonical URLs, Open Graph and Twitter images (1200 x 630), `sitemap.xml`, `robots.txt`, one H1 per page, descriptive alt text, clean slugs.
- **Off-site:** claim and complete the Google Business Profile, add the site link, collect reviews, submit sitemap to Google Search Console.

---

## 10. Responsive, Performance, Accessibility and Security Standards

### 10.1 Responsive Rules

- Mobile-first CSS; test at 320, 360, 375, 414, 768, 1024, 1280, 1440 and 1920 widths.
- No horizontal scrolling at any width.
- Tap targets at least 44px; body text at least 15px on mobile.
- Header collapses to logo + hamburger below 1024px; services dropdown becomes an accordion in the drawer.
- Images use `sizes` so mobile never downloads desktop-size files.

### 10.2 Performance Budget

- LCP under 2.5s, CLS under 0.1, INP under 200ms.
- Hero image under 150KB (WebP or AVIF) and preloaded; all other images lazy loaded.
- JavaScript per page under 150KB gzipped; third-party scripts loaded after interaction.

### 10.3 Accessibility

- WCAG 2.1 AA: contrast of at least 4.5:1 (check white text over the hero gradient and light-gray card text).
- Semantic landmarks, skip-to-content link, visible focus rings, keyboard-operable menu, dialog focus trap, aria labels on icon-only links.
- Reduced-motion support and no content hidden behind hover only.

### 10.4 Security

- HTTPS and HSTS; headers: Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame protection.
- Server-side validation and sanitization; no secrets in the client; dependency audit in CI.

---

## 11. Testing and QA Plan

**Automated:** type-check and lint on every push; unit tests for validators; Playwright end-to-end tests for navigation, quote submit (mocked mail), contact submit, gallery lightbox and mobile menu; axe accessibility scan on every page; Playwright visual snapshots of the Home page at 1440, 1024, 768 and 375 widths, compared against approved baselines.

**Manual checklist before launch:**

- Home page overlay check against the mockup (section 5.10) signed off.
- All links, phone and WhatsApp links work on a real phone.
- Forms deliver email to the owner; failure state tested.
- Lighthouse 90+ on mobile for Home, Services and Contact.
- Tested on Chrome, Safari (iOS), Firefox, Edge and Samsung Internet.
- Spelling and phone/email values verified against section 7.1.
- 404 page, sitemap, robots and favicons verified.

---

## 12. Deployment and Maintenance

1. Create a GitHub repository and connect it to Vercel (or Cloudflare Pages).
2. Add environment variables per section 6.5 for Preview and Production.
3. Buy the domain, point DNS, enable HTTPS and redirect `www` to the root domain (or the reverse, consistently).
4. Verify the sender domain for email (SPF, DKIM) so messages do not land in spam.
5. Add Google Search Console and GA4; submit the sitemap.
6. Create a handover guide: how to edit `/content` files, add gallery images, and update phone numbers.
7. Monthly: dependency updates, uptime check, form test, backup of repository and content.

---

## 13. Asset Checklist

| Asset                            | Spec                               | Status                                          |
| -------------------------------- | ---------------------------------- | ----------------------------------------------- |
| Logo (full color)                | SVG, transparent                   | Extract or redraw from the mockup               |
| Logo (white version for footer)  | SVG                                | Needed                                          |
| Favicon set and app icons        | 32, 180, 512 px                    | Generate from DS monogram                       |
| Hero product cluster             | Transparent WebP, about 1100 x 760 | Needed (crop from the mockup or recreate)       |
| Hero background overlays         | Circuit pattern SVG, light rays    | Create as CSS or SVG                            |
| Service card images (6)          | 640 x 400, same crop style         | Needed                                          |
| Shop front photo                 | 800 x 600                          | Needed                                          |
| Recent work images (6+)          | 800 x 600                          | Needed; replace with real photos when available |
| Open Graph image                 | 1200 x 630                         | Create                                          |
| Social URLs and Google Maps link | Text                               | Client to supply                                |

If the mockup is the only source of imagery, crop each element from it as temporary placeholders and flag them clearly for replacement. Never ship low-resolution crops as final assets without telling the client.

---

## 14. Roadmap and Task Breakdown

| Phase                                 | Tasks                                                                                                                            | Output              |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| 0. Setup (0.5 day)                    | Repo, Next.js, Tailwind tokens, fonts, lint, CI, `.env.example`, content data files                                              | Running skeleton    |
| 1. Home page (2 to 3 days)            | TopBar, Header, Hero, FeatureStrip, ServicesGrid, WhyChoose, RecentWork, Footer, WhatsApp button; responsive; visual diff passes | Home matches mockup |
| 2. Core pages (2 days)                | Services overview and 6 detail pages, About, Contact                                                                             | Pages complete      |
| 3. Products and Gallery (1 to 2 days) | Catalog with filter, gallery with lightbox                                                                                       | Pages complete      |
| 4. Forms and integrations (1 day)     | Quote modal, forms, API routes, email, Turnstile                                                                                 | Working enquiries   |
| 5. SEO, analytics, a11y (1 day)       | Metadata, schema, sitemap, GA4, axe fixes                                                                                        | Search ready        |
| 6. QA and launch (1 day)              | Full checklist, Lighthouse, domain, DNS, handover                                                                                | Live site           |

**Definition of done:** every acceptance criterion in section 2.7 passes, QA checklist in section 11 is complete, and the owner can update content without a developer.

---

## 15. Master Prompt

Copy everything in the block below into your AI coding tool. Attach the mockup image and place this documentation pack in the `docs/` folder first.

```
You are a senior front-end engineer and UI implementer. Build the complete, production-ready, responsive multipage website for "Digital Solution" (Smart Solution for a Digital Future), an IT products and services business in Silchar, Assam.

INPUTS
1. Reference mockup image of the Home page: docs/reference/home-mockup.jpg (attached).
2. The Documentation Pack (sections 1 to 14), saved in docs/. Treat it as the source of truth in this order: Home Page Specification (5) > Design System (4) > PRD (2) > Sitemap (3) > Content (7) > Tech Stack (6) > Forms/API (8) > SEO (9) > Standards (10) > QA (11) > Deployment (12) > Assets (13) > Roadmap (14).

NON-NEGOTIABLE REQUIREMENT
The Home page must look EXACTLY like the mockup: same section order, layout, proportions, colors, typography, icons, imagery style, text, phone numbers, email, address and button labels. Do not redesign, reinterpret, add or remove sections. Where the doc and the mockup disagree, the mockup wins. Verify by rendering at 1440px, 1024px, 768px and 375px, comparing against the mockup, and fixing differences before moving on.

TECH STACK
Next.js 15 (App Router) + React 19 + TypeScript strict, Tailwind CSS v4 with design tokens as CSS variables, shadcn/ui (Radix) for dropdown/dialog/sheet/accordion, lucide-react and react-icons, Framer Motion (LazyMotion), react-hook-form + zod, Resend for email, Cloudflare Turnstile + honeypot, pnpm, ESLint/Prettier, Vitest, Playwright (with visual snapshots), axe-core, GitHub Actions. Use next/font for Poppins (headings) and Inter (body).

PAGES
Home, About, Services overview, six service detail pages (/services/[slug]), Products, Gallery, Contact, Get a Quote (page and modal), Privacy, Terms, 404, plus sitemap.xml and robots.txt. Use the exact URLs, navigation and footer links from the Sitemap section.

BUILD RULES
- Store all business data (contact details, services, products, gallery, hours, stats, social links) in /content typed files; components read from there. No hard-coded duplicates.
- Server Components by default; Client Components only where interaction requires it.
- Fully responsive from 320px to 1920px, mobile-first, no horizontal scroll, 44px tap targets, mobile drawer menu, sticky header, floating WhatsApp button on every page.
- Reusable components: Button (primary, outline-dark, outline-light), SectionTitle (with side lines), ServiceCard (with overlapping icon badge), CheckItem, StatBlock, IconBadge, QuoteModal.
- Accessibility to WCAG 2.1 AA; keyboard navigation; skip link; visible focus; reduced-motion support.
- Performance: next/image with width/height and sizes, preload hero image, lazy-load the rest, Lighthouse 90+ on mobile.
- SEO: metadata per page, Open Graph, canonical, LocalBusiness and Service JSON-LD, sitemap.
- Forms: zod validation shared client/server, API routes /api/quote and /api/contact, rate limiting, honeypot, Turnstile, inline errors, success and failure states, analytics events as specified.
- Do NOT invent prices, brands, guarantees, testimonials or statistics beyond those in the docs. Mark any placeholder image or text clearly with a TODO comment and list them at the end.
- Render the copyright year dynamically unless told otherwise.

ASSETS
If final images are missing, crop temporary placeholders from the mockup or use neutral placeholders, keep the same aspect ratios, and list every asset that must be replaced. Recreate the hero background with CSS/SVG (gradient, circuit lines, glow).

WORKFLOW
Work in the phases defined in the Roadmap. After each phase: run type-check, lint and build; show what was built; list open questions; then continue. Do Phase 1 (Home page) first and stop for my visual approval before building the other pages. If any required information is missing (domain, social URLs, Maps link, API keys), use clearly named placeholders and ask me at the end rather than guessing.

DELIVERABLES
A working repository with README (setup, scripts, env vars, how to edit content), .env.example, passing tests, a Playwright visual baseline for the Home page, and a final checklist mapping each PRD requirement (FR-01 to FR-15) to its implementation status.

Begin now: read all docs, summarize your understanding in ten lines, then start Phase 0 and Phase 1.
```
