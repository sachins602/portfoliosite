# Portfolio Resume Update — Requirements, Context & Task Plan

- **Source of truth:** `Sachin_Full_Stack_Developer.pdf` (new 1-page resume, provided Dec 17, 2026)
- **Repo:** `portfoliosite` — Next.js 16, React 19, TypeScript, Tailwind CSS 4, tRPC, Drizzle ORM + SQLite, anime.js
- **Status:** Complete — **Batch 1** (Phase 1 core content, Phase 3 SEO/domain, T4.2 availability) and **Batch 2** (Phase 2 skills/constellation/terminal, Phase 4 fallback projects/README, Phase 5 verification) done. Checks passed (see verification logs at end of §6).
- **How to use this doc:** Work through the tasks a few at a time, top to bottom. Tick the `[ ]` boxes as you finish. All product decisions are locked in [Section 4](#4-decisions-resolved).

---

## 1. Context

### 1.1 How the site works

- Single landing page (`src/app/page.tsx`): **Hero → About → Experience → Projects → Testimonials → Contact → Build Info** + fixed `Header` + `Footer`.
- All profile content is **hardcoded** in components / `src/lib/data/*` (no CMS).
- **Projects** and GitHub stats/heatmap/activity are **fetched live** from the GitHub API for user `sachins602` (`src/server/api/github.ts`); `src/lib/data/fallback-projects.ts` is used only if the API fails.
- **Contact form** saves submissions to SQLite and sends email via Resend to `env.CONTACT_EMAIL` (set in `.env`, gitignored — also needs to be updated in the hosting provider's env vars).
- **Resume button** (`Contact` section) links to `/resume.pdf`, i.e. `public/resume.pdf` — currently the **old 3-page resume**.
- **Testimonials** is hidden (`testimonials.ts` is an empty array and the section returns `null`).
- `AvailabilityBadge` component and `TechCube` component exist but are **not imported anywhere**.

### 1.2 Where each piece of resume content lives

| Content | File(s) | Notes |
|---|---|---|
| Experience entries | `src/lib/data/experience.ts` | Single source; rendered by `sections/experience.tsx` → `ui/experience-card.tsx`; also read by terminal `experience` command |
| Skills — grid view | `src/app/_components/ui/skills-grid.tsx` | Own hardcoded `skills` array (duplicate #1) |
| Skills — network view | `src/lib/data/tech-stack.ts` (`techNodes`, `techConnections`) | 5 hardcoded categories; rendered by `features/tech-constellation.tsx` |
| Skills — terminal | `src/app/_components/features/terminal/commands.ts` | Hardcoded `skills` array (duplicate #2) |
| Skills — unused cube | `src/app/_components/features/tech-cube.tsx` | Not imported; labels still old stack |
| Hero name / subtitle / tagline | `src/app/_components/sections/hero.tsx` | Hardcoded constants at top of file |
| About bio + contact info | `src/app/_components/sections/about.tsx` | Location, email, GitHub, LinkedIn |
| Contact links + resume download | `src/app/_components/sections/contact.tsx` | Email, GitHub, LinkedIn, `/resume.pdf` |
| Footer | `src/app/_components/footer.tsx` | Tagline, nav links, GitHub, LinkedIn, email |
| Navigation links | `header.tsx`, `mobile-menu.tsx`, `footer.tsx` | Each keeps its own `navLinks` array |
| SEO metadata | `src/app/layout.tsx` | title, description, keywords, openGraph.url, twitter |
| OG image | `src/app/opengraph-image.tsx` | Alt + rendered text |
| Sitemap / robots | `src/app/sitemap.ts`, `public/robots.txt` | Currently `https://sachinsapkota.dev` |
| Email env default | `src/env.ts` (`CONTACT_EMAIL`) + local `.env` | Contact form recipient |
| Resume download | `public/resume.pdf` | Old resume |
| Availability status | `src/server/api/routers/settings.ts`, `src/app/admin/page.tsx`, `src/app/admin/settings/page.tsx` | Stored in SQLite `portfoliosite_setting` table, key `availability_status`; default `"Open to opportunities"` |
| README | `README.md` | One-line placeholder |

### 1.3 Old site/resume vs new resume — drift summary

| Item | Current site | New resume (target) |
|---|---|---|
| Title wording | "Full-Stack Developer" (hyphenated) | **Full Stack Developer** |
| Headline | "Full-Stack Developer \| Next.js, TypeScript, Golang and more" | **Full Stack Developer \| React, Next.js, TypeScript, Node.js & Go** |
| Location | "Ontario, Canada" / "from Ontario" | **Brampton, ON** |
| Email | `sachinsapkota4@gmail.com` | **Keep site email `sachinsapkota4@gmail.com`** (owner decision D7 — resume's `sachinsapkota457@gmail.com` is not applied on the site) |
| LinkedIn | `linkedin.com/in/sachin-sapkota-97b467107/` | **`linkedin.com/in/sachin-s475/`** |
| GitHub | `github.com/sachins602` | `github.com/sachins602` (same) |
| Portfolio domain | `https://sachinsapkota.dev` (layout OG url, sitemap, robots.txt) | **`https://www.sachinsapkota.com/`** (matches new resume link — decided) |
| Phone | Not shown | (647) 724-2499 — **decision: keep phone off the site** |
| Experience | Prodigitips Media Agency (Jan 2023 – Present, Remote); E-MultiTech Pvt. Ltd. (Jun 2022 – Dec 2022, Hybrid) | **Geotab (Jan 2026 – Present), Razorpay (May 2021 – Nov 2023), Meesho (Oct 2019 – Apr 2021)** — full replacement |
| Skills | Next.js, React, TypeScript, Tailwind, Golang, Node.js, .NET, SQL, MongoDB, Drizzle ORM, Docker, CI/CD, Git | Much broader: + NestJS, Express, Redux Toolkit, TanStack Query, GraphQL/gRPC, Kafka/PubSub, PostgreSQL/MySQL/BigQuery/Redis/Prisma, **AI & LLM**, GCP/AWS/K8s/Terraform, testing & observability — **use all 7 resume groups** (see Section 2.3) |
| Education | None on site | 2 Conestoga College PG Diplomas — **decision: leave education off the site** |
| Resume PDF | Old 3-page resume (old email `sachinsapkota4@…`, old phone, Prodigitips/E-MultiTech) | Replace with new 1-page PDF |
| Projects | GitHub-driven + old fallback projects | **Decision: keep GitHub-driven section, refresh fallback projects** |
| Availability | Default "Open to opportunities" | **Decision: change default + stored status to "Currently employed"** |
| About bio | Generic "passionate … Next.js, React, TypeScript, and Golang" | Rewrite to reflect summary (see R3) |

> **Do not touch:** `BuildInfo` (`src/app/_components/sections/build-info.tsx`) lists the **portfolio's own stack** (Next.js 16, React 19, TypeScript, Tailwind CSS 4, anime.js, tRPC, Drizzle ORM, SQLite). That is about the website, not the personal skill list — leave it as is.

---

## 2. New Resume Content (normalized source of truth)

Use the text below verbatim for copy. (Bullets/dashes normalized from PDF encoding.)

### 2.1 Header

- **SACHIN SAPKOTA**
- **Full Stack Developer | React, Next.js, TypeScript, Node.js & Go**
- Brampton, ON | (647) 724 2499 | sachinsapkota457@gmail.com | LinkedIn | GitHub | Portfolio
- Extracted PDF link targets (for reference):
  - Email: `mailto:sachinsapkota457@gmail.com` — **not applied to the site (D7); site keeps `sachinsapkota4@gmail.com`**
  - LinkedIn: `https://www.linkedin.com/in/sachin-s475/`
  - GitHub: `https://github.com/sachins602`
  - Portfolio: `https://www.sachinsapkota.com/`

### 2.2 Professional Summary

> Full Stack Developer with 5+ years of experience building web products in React, Next.js and TypeScript, backed by Node.js, NestJS and Golang services across telematics, fintech and e-commerce. Ships features end to end, from PostgreSQL/BigQuery data models and REST/gRPC APIs to event-driven pipelines and Kubernetes releases on GCP and AWS. Currently adds LLM-powered features to analytics products with Gemini on Vertex AI.

### 2.3 Technical Skills

- **Languages:** TypeScript, JavaScript (ES6+), Go (Golang), Python, SQL, HTML5, CSS3
- **Frontend:** React, Next.js (App Router, SSR), Redux Toolkit, TanStack Query, Tailwind CSS, Storybook, Webpack Module Federation, WCAG 2.2
- **Backend & APIs:** Node.js, NestJS, Express.js, REST APIs, GraphQL, gRPC, Microservices, Event-Driven Architecture, Kafka, Google Pub/Sub, OAuth 2.0, JWT, Zod
- **AI & LLM:** Generative AI (GenAI), Gemini, Vertex AI, LLM Integration, Structured Outputs (JSON Schema), RAG, pgvector, Tool Calling, AI Agents, MCP, LLM Evals, Prompt Engineering, Claude Code, Cursor
- **Databases & Caching:** PostgreSQL, MySQL, BigQuery, Redis, Prisma, Data Modeling, Query Optimization
- **Cloud & DevOps:** GCP (GKE, Cloud Monitoring), AWS (EKS), Docker, Kubernetes, Terraform (IaC), GitLab CI/CD, GitHub Actions, Jenkins
- **Testing & Observability:** Jest, Vitest, Playwright, Cypress, OpenTelemetry, Prometheus, Grafana, Agile/Scrum, Jira, Git

### 2.4 Professional Experience

#### Full Stack Developer | Geotab | Toronto, ON | January 2026 – Present

- Build Next.js App Router pages with server-side rendering (SSR) and React/TypeScript components for stop and corridor analytics dashboards used by transit-agency planners, meeting WCAG 2.2 accessibility standards.
- Developed Golang REST APIs that aggregate trip and stop data in BigQuery, adding cursor pagination and partition-aware queries that more than halved p95 latency (3.8 s to 1.6 s) on filtered planner reports.
- Created a NestJS export service that processes CSV report jobs asynchronously through Google Pub/Sub and tracks job status in PostgreSQL, so analysts download 1M+ row reports without timeouts.
- Integrated Gemini through Vertex AI to turn planners' plain-language questions into validated report filters and short summaries, using JSON Schema structured outputs and fallbacks for out-of-scope questions.
- Raised frontend test coverage from about 50% to nearly 80% with Jest unit tests, Playwright E2E tests and Storybook, using AI coding agents (Claude Code, Cursor) to draft edge-case tests.
- Ship releases through GitLab CI/CD to GKE on GCP as Docker images, with Terraform (IaC) managed environments and Cloud Monitoring alerts on release errors.

#### Software Engineer (Full Stack) | Razorpay | India | May 2021 – November 2023

- Delivered React/TypeScript screens for RazorpayX vendor payments and bulk payouts, including role-based (RBAC) approval flows and payout status tables built on the Blade design system.
- Engineered a Golang service that validates bulk payout files of up to 50K rows, exposing gRPC APIs, storing batches in MySQL and publishing payout events to Apache Kafka.
- Migrated the vendor-payments module to a Webpack Module Federation micro-frontend with senior engineers, connecting Redux Toolkit state to payout APIs and cutting build time from about 11 minutes to 4.
- Hardened payout retries with Redis-backed idempotency keys and added Prometheus/Grafana alerting on Amazon EKS (Kubernetes), making failed payout batches far quicker to diagnose.
- Automated payout approval and retry flows with Cypress end-to-end tests in GitHub Actions, catching UI regressions before weekly dashboard releases.

#### Full Stack Developer | Meesho | India | October 2019 – April 2021

- Implemented responsive React and Redux pages for the supplier panel's catalog, inventory and order workflows, partnering with product and design on mobile-first flows for first-time online sellers.
- Streamlined page loads with Node.js/Express.js aggregation endpoints over Java catalog and order microservices, replacing several browser calls per page with one lighter request for low-bandwidth sellers.
- Validated bulk catalog uploads with Jest-tested rules that flagged missing images, prices and GST details, reducing catalog rejections and related seller support tickets.
- Tuned MySQL queries and composite indexes for order listings and cached dashboard counts in Redis, bringing load time for high-volume sellers from 2.4 s to under 1 s.
- Released weekly supplier panel builds through Jenkins CI/CD in an Agile/Scrum team, with QA sign-off, regression checks and rollback plans ahead of festive-sale traffic peaks.

### 2.5 Education

> Decision D1: not displayed on the site (listed here only because it is part of the resume).

- **PG Diploma in Computer Application Development** | Conestoga College, ON, Canada | January 2025 – September 2025
- **PG Diploma in Information Technology Project Management** | Conestoga College, ON, Canada | January 2024 – September 2024

---

## 3. Requirements

### 3.1 Content requirements

- **R1 — Experience:** Experience section must show the 3 new roles in reverse-chronological order with exact title, company, location, start/end dates, all bullets, and relevant technology tags. Old companies (Prodigitips, E-MultiTech) must not appear anywhere on the site.
- **R2 — Title & headline:** Use "Full Stack Developer" (no hyphen) and the resume headline "Full Stack Developer | React, Next.js, TypeScript, Node.js & Go" across Hero, About, Footer, terminal, SEO metadata and OG image.
- **R3 — Summary/About:** About bio rewritten to reflect the new professional summary (5+ years, React/Next.js/TypeScript + Node.js/NestJS/Go, telematics/fintech/e-commerce, end-to-end data/APIs to event-driven pipelines and Kubernetes on GCP/AWS, Gemini on Vertex AI). Draft copy in T1.3.
- **R4 — Contact details:** **Email stays `sachinsapkota4@gmail.com` everywhere** (owner decision D7: do not apply the resume's new email to the site, `src/env.ts`, `.env` or terminal). LinkedIn → `https://www.linkedin.com/in/sachin-s475/` everywhere. GitHub stays `https://github.com/sachins602`.
- **R5 — Location:** Replace "Ontario, Canada" / "from Ontario" with `Brampton, ON, Canada` (About) / `Brampton, Ontario` (hero tagline) — or "Brampton, ON" to match the resume header exactly.
- **R6 — Skills:** All skills surfaces (grid, network/constellation, terminal, unused cube) reflect the resume's **7 skill groups** (Languages, Frontend, Backend & APIs, AI & LLM, Databases & Caching, Cloud & DevOps, Testing & Observability); ideally from one shared data source so they can't drift (see T2.1–T2.5).
- **R7 — Resume file:** `public/resume.pdf` replaced with the new resume; the "Download Resume" button serves the new 1-page PDF.
- **R8 — SEO/metadata:** `layout.tsx` metadata (title, description, keywords, openGraph, twitter) and `opengraph-image.tsx` text updated to new title/headline; canonical URL changed from `sachinsapkota.dev` to **`https://www.sachinsapkota.com`** (layout OG url, sitemap, robots.txt).
- **R9 — Terminal:** `whoami`, `skills`, `experience`, `contact`, `cat readme` outputs updated to new resume data; `experience` dates shown human-readably (`Jan 2026 – Present`) instead of raw `2026-01`.
- **R10 — Education:** **Deliberately not shown on the site** (decision). Do not add an Education section, nav link or About block.
- **R11 — Projects:** Keep the GitHub-driven Projects section; refresh `src/lib/data/fallback-projects.ts` to align with current resume/work.
- **R12 — Phone:** **Deliberately not shown on the site** (decision). Keep `(647) 724-2499` off About, Contact, Footer and metadata.
- **R13 — Availability:** Change the default/fallback status in `settings` router, admin settings initial value, and the stored SQLite row to **"Currently employed"**; keep `/admin/settings` working. (No public badge is rendered today.)
- **R14 — Housekeeping (optional):** Update `README.md`; update or remove unused `tech-cube.tsx`; keep `AvailabilityBadge` consistent if kept.

### 3.2 Non-functional requirements

- Keep all existing animations, responsive layout, accessibility attributes and `prefers-reduced-motion` behavior intact.
- Do not break: contact form submission, admin pages, GitHub stats/heatmap/activity, projects filtering/search, terminal demo autoplay.
- Keep TypeScript strict, Biome formatting/lint clean, and `bun run build` green.
- `.env` is gitignored/secret — never print its values in commits/docs; production env vars (Vercel) must be updated separately by the owner.
- Experience cards will be longer (5–6 bullets each × 3 roles); check timeline/mobile layout still looks right.

---

## 4. Decisions (Resolved)

Locked in with the owner on Dec 17, 2026:

| # | Question | Decision | Effect on plan |
|---|---|---|---|
| D1 | Education section | **Leave education off the site** | No Education section, nav link or About block. (R10) |
| D2 | Projects section | **Keep GitHub-driven section; refresh fallback data** | Keep Projects section/nav/hooks; T4.1 refreshes `fallback-projects.ts`. (R11) |
| D3 | Skills layout | **Use all 7 resume groups** | Extend `TechNode["category"]` to the 7 resume groups; constellation uses 7 category tabs showing one radial cluster at a time; grid and constellation read from one shared data source. (R6, T2.1–T2.3) |
| D4 | Phone number | **Keep phone off the site** | Do not add `(647) 724-2499` to About, Contact, Footer, terminal or metadata. (R12) |
| D5 | Availability status | **"Currently employed"** | Update router default/fallback, admin settings initial value, and stored SQLite row. (R13, T4.2) |
| D6 | Portfolio domain | **`https://www.sachinsapkota.com`** | Update `layout.tsx` `openGraph.url`, `sitemap.ts` and `public/robots.txt`; remove `sachinsapkota.dev`. (R8, T3.3) |
| D7 | Contact email | **Keep site email `sachinsapkota4@gmail.com`** | No email changes anywhere on the site, env files, or terminal; do not apply the resume's `sachinsapkota457@gmail.com` to the site. (R4, T1.5 cancelled) |

### Fixed facts from the resume (no decision needed)

- GitHub profile URL is unchanged: `https://github.com/sachins602`.
- LinkedIn URL changes to `https://www.linkedin.com/in/sachin-s475/`.
- The new resume has no Selected Projects section; refreshing fallback projects is based on auditing the live GitHub repos in T4.1.

---

## 5. Suggested Copy (use/adapt during tasks)

### Hero (`hero.tsx`)

- `subtitle` = `Full Stack Developer | React, Next.js, TypeScript, Node.js & Go`
- `tagline` = `Building scalable web apps from Brampton, Ontario` (alternate: `5+ years shipping products across telematics, fintech & e-commerce`)

### About bio (`about.tsx`, 3 paragraphs)

1. "I'm a Full Stack Developer with 5+ years of experience building web products in React, Next.js and TypeScript, backed by Node.js, NestJS and Golang services across telematics, fintech and e-commerce."
2. "I ship features end to end — from PostgreSQL and BigQuery data models and REST/gRPC APIs to event-driven pipelines and Kubernetes releases on GCP and AWS."
3. "Currently, I'm adding LLM-powered features to analytics products with Gemini on Vertex AI. I'm based in Brampton, Ontario and open to connecting on ambitious engineering problems."

### About contact info rows

- Location: `Brampton, ON, Canada`
- Email: `sachinsapkota4@gmail.com` (`mailto:sachinsapkota4@gmail.com`) — unchanged per D7
- GitHub: `github.com/sachins602`
- LinkedIn: `LinkedIn Profile` → `https://www.linkedin.com/in/sachin-s475/`

### Experience technology tags (suggested, keep to ~8–12 per card so pills don't explode)

- **Geotab:** Next.js, React, TypeScript, Golang, BigQuery, NestJS, Google Pub/Sub, PostgreSQL, Gemini, Vertex AI, Jest, Playwright, Storybook, GKE, Terraform, GitLab CI/CD
- **Razorpay:** React, TypeScript, Redux Toolkit, Golang, gRPC, MySQL, Kafka, Redis, Webpack Module Federation, Prometheus, Grafana, Kubernetes, AWS EKS, Cypress, GitHub Actions
- **Meesho:** React, Redux, Node.js, Express.js, Jest, MySQL, Redis, Jenkins, Agile/Scrum

### Experience data mapping (`src/lib/data/experience.ts`)

| id | title | company | location | startDate | endDate |
|---|---|---|---|---|---|
| `"1"` | Full Stack Developer | Geotab | Toronto, ON | `"2026-01"` | `null` (Present) |
| `"2"` | Software Engineer (Full Stack) | Razorpay | India | `"2021-05"` | `"2023-11"` |
| `"3"` | Full Stack Developer | Meesho | India | `"2019-10"` | `"2021-04"` |

Bullets: copy verbatim from Section 2.4 (6 + 5 + 5 bullets). Note `ExperienceCard.formatDate` already handles `YYYY-MM` and `null` → "Present" correctly, and `Timeline` works with any `itemCount`.

---

## 6. Task Breakdown

### Progress Tracker

| Task | Title | Phase | Status |
|---|---|---|---|
| T1.1 | Replace experience data | 1 — Core content | ☑ |
| T1.2 | Update hero copy | 1 — Core content | ☑ |
| T1.3 | Rewrite About bio + contact details | 1 — Core content | ☑ |
| T1.4 | Update Contact section + Footer | 1 — Core content | ☑ |
| T1.5 | Cancelled — keep site email `sachinsapkota4@gmail.com` | 1 — Core content | ☑ |
| T1.6 | Replace `public/resume.pdf` | 1 — Core content | ☑ |
| T2.1 | Rebuild skills data model (`tech-stack.ts`) | 2 — Skills & terminal | ☑ |
| T2.2 | Update Skills grid (single source) | 2 — Skills & terminal | ☑ |
| T2.3 | Update Tech constellation layout for categories | 2 — Skills & terminal | ☑ |
| T2.4 | Update terminal commands + date formatting | 2 — Skills & terminal | ☑ |
| T2.5 | Update/remove unused `tech-cube.tsx` | 2 — Skills & terminal | ☑ |
| T3.1 | Update `layout.tsx` metadata | 3 — SEO & links | ☑ |
| T3.2 | Update `opengraph-image.tsx` | 3 — SEO & links | ☑ |
| T3.3 | Update domain in sitemap + robots.txt | 3 — SEO & links | ☑ |
| T3.4 | Final stale-link sweep | 3 — SEO & links | ☑ |
| T4.1 | Refresh fallback projects | 4 — Additional updates | ☑ |
| T4.2 | Set availability to "Currently employed" | 4 — Additional updates | ☑ |
| T4.3 | README + unused-component cleanup (optional) | 4 — Additional updates | ☑ |
| T5.1 | Run typecheck | 5 — Verification | ☑ |
| T5.2 | Run Biome check | 5 — Verification | ☑ |
| T5.3 | Run production build | 5 — Verification | ☑ |
| T5.4 | Manual QA checklist | 5 — Verification | ☑ |
| T5.5 | Stale-content grep sweep | 5 — Verification | ☑ |

---

### Phase 1 — Core Resume Content

#### T1.1 — Replace experience data
**File:** `src/lib/data/experience.ts`
**Do:**
- Replace both existing `Experience` objects with the 3 new entries from Section 5's mapping table.
- Copy bullets verbatim from Section 2.4 (keep exact numbers/wording: 3.8 s → 1.6 s, 1M+ rows, 50% → ~80%, 50K rows, 11 min → 4, 2.4 s → under 1 s).
- Set `technologies` arrays (Section 5 suggestion or your trimmed version).
**Done when:**
- `Experience` section renders 3 cards with dates `Jan 2026 - Present`, `May 2021 - Nov 2023`, `Oct 2019 - Apr 2021`.
- Timeline nodes align on desktop and mobile; no old company names remain.
- Terminal `experience` command lists all 3 roles.

#### T1.2 — Update hero copy
**File:** `src/app/_components/sections/hero.tsx`
**Do:**
- `subtitle` → `"Full Stack Developer | React, Next.js, TypeScript, Node.js & Go"`
- `tagline` → per Section 5 (`Building scalable web apps from Brampton, Ontario`).
- Check the typing effect still fits on mobile/desktop (longer subtitle may wrap; line has `min-h-[2em]`).
**Done when:** Hero displays new subtitle/tagline after typing animation; reduced-motion path still shows all text; no hyphenated "Full-Stack" in hero.

#### T1.3 — Rewrite About bio + contact details
**File:** `src/app/_components/sections/about.tsx`
**Do:**
- Replace the 3 bio paragraphs with the draft in Section 5 (or approved equivalent).
- Location row → `Brampton, ON, Canada`.
- Email link + text **stays `sachinsapkota4@gmail.com`** (D7).
- LinkedIn link → `https://www.linkedin.com/in/sachin-s475/`.
- Keep GitHub `https://github.com/sachins602`.
**Done when:** About shows new bio and contact rows; LinkedIn/GitHub point to new/correct targets; email remains `sachinsapkota4@gmail.com`; location updated; no "Ontario, Canada" generic / old LinkedIn.

#### T1.4 — Update Contact section + Footer
**Files:** `src/app/_components/sections/contact.tsx`, `src/app/_components/footer.tsx`
**Do:**
- Contact: email card stays `sachinsapkota4@gmail.com` (D7); LinkedIn href → `https://www.linkedin.com/in/sachin-s475/`; keep GitHub/Resume link.
- Footer: brand tagline → `Full Stack Developer building scalable web applications.`; email `mailto:` stays `sachinsapkota4@gmail.com`; LinkedIn href → new LinkedIn.
- Do **not** add the phone number (D4).
**Done when:** Old LinkedIn strings are gone from both files; email stays `sachinsapkota4@gmail.com`; links open correct destinations.

#### T1.5 — Cancelled: contact email stays `sachinsapkota4@gmail.com`
**Decision:** D7 — keep the existing site email. No changes to `src/env.ts`, `.env`, hosting env vars, About, Contact, Footer or terminal `contact`. The contact form keeps delivering to the existing address.
**Done when:** No email changes made; `grep -r sachinsapkota457 src public/*.txt` returns nothing.

#### T1.6 — Replace `public/resume.pdf`
**File:** `public/resume.pdf`
**Do:**
- Copy `C:\Users\sachi\OneDrive\Desktop\for job\Sachin_Full_Stack_Developer.pdf` → `public/resume.pdf` (overwrite old file).
- Do not edit the PDF content.
**Done when:** "Download Resume" downloads the 1-page PDF with new email/phone/experience; old 3-page resume is gone.

---

### Phase 2 — Skills & Terminal

#### T2.1 — Rebuild skills data model
**Files:** `src/lib/data/tech-stack.ts` (and possibly new shared data file)
**Decision:** D3 — use all 7 resume groups (no dependency left to resolve).
**Do:**
- Extend `TechNode["category"]` union to the 7 resume groups: `"Languages" | "Frontend" | "Backend & APIs" | "AI & LLM" | "Databases & Caching" | "Cloud & DevOps" | "Testing & Observability"` (rename display labels if shorter pills are preferred, but keep the 7-group mapping).
- Replace `techNodes` with entries covering Section 2.3 (all skills in the 7 groups), with sensible lucide icons and proficiency values.
- Replace `techConnections` so every `from`/`to` references an existing node id (connections group related skills, e.g. `nextjs-react`, `nodejs-nestjs`, `golang-docker`, `gemini-vertex-ai`, `jest-playwright`).
- Replace `relatedProjects`: old project names (WeDrive, B2B Marketplace, WPF, API Gateway) are legacy; use company/context labels (Geotab, Razorpay, Meesho, Portfolio Website) or empty arrays — do not leave stale names.
**Done when:** file typechecks; no dangling connection ids; every node has name/icon/category/proficiency.

#### T2.2 — Update Skills grid (single source)
**File:** `src/app/_components/ui/skills-grid.tsx`
**Do:**
- Remove the duplicated hardcoded `skills` array; derive grid items from `techNodes` in `~/lib/data/tech-stack` (or shared data module) so grid and constellation can't diverge.
- Keep existing layout/animation classes (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4`, `skill-item`, stagger animation).
- With more skills, check grid density/height on mobile; consider category grouping or "show all" if too tall.
**Done when:** Grid shows all approved skills from shared data; toggling Grid/Network view shows consistent sets; no `.NET`/`MongoDB` leftovers.
**Implemented (Batch 2):** Grouped category chip rows (7 headings) derived from `getNodesByCategory`; kept `.skill-item` stagger animation and reduced-motion fallbacks.

#### T2.3 — Update Tech constellation layout
**Files:** `src/app/_components/features/tech-constellation.tsx` (and its usage in `about.tsx`)
**Depends on:** T2.1 (and D3 — 7 clusters).
**Do:**
- Remove hardcoded 5-category `categories` and `clusterPositions` and generate clusters from the 7-group category list; adjust container height / radius / label offsets so 7 clusters don't overlap or clip.
- Simplify/relocate radius formula if needed; verify labels and click-to-select panel still readable.
- Keep `aria-label`, hover pulse, selected-node panel, reduced-motion behavior.
**Done when:** All categories and nodes render inside the box at desktop and mobile; no overlapping unreadable labels; hover tooltips and click details work.
**Implemented (Batch 2):** Replaced the 5-cluster map with 7 category tabs plus an ellipse layout for the active cluster (67 labels would not fit at once in the narrow card); tabs wrap on all breakpoints; tooltip, click-to-select details, aria labels and reduced-motion behavior preserved. Also fixed a mobile grid blowout found in QA (`about.tsx` `grid-cols-1`).

#### T2.4 — Update terminal commands + date formatting
**File:** `src/app/_components/features/terminal/commands.ts`
**Do:**
- `skills` array → new resume skills (or derive from `techNodes` to avoid a third copy).
- `whoami`: title `Full Stack Developer | React, Next.js, TypeScript, Node.js & Go`; location `Brampton, Ontario, Canada`.
- `contact`: email **stays `sachinsapkota4@gmail.com`** (D7), GitHub `github.com/sachins602`, LinkedIn `linkedin.com/in/sachin-s475`, location `Brampton, ON, Canada`.
- `cat readme`: update summary to new stack/location (5+ years, React/Next/TS, Node/NestJS/Golang, GCP/AWS, Gemini/Vertex AI).
- `experience`: format dates from `YYYY-MM` → `Jan 2026`, `null` → `Present` (e.g., shared helper with `experience-card.tsx` or small local formatter).
**Done when:** `help`, `whoami`, `skills`, `experience`, `projects`, `contact`, `cat readme` show new data; demo autoplay still works; no old title/email/company strings.

#### T2.5 — Update or remove unused `tech-cube.tsx`
**File:** `src/app/_components/features/tech-cube.tsx`
**Do:** It is not imported anywhere. Either delete the file, or update its `techFaces` labels to new stack. Deleting is less maintenance; confirm no imports first (`grep TechCube src`).
**Done when:** No stale `.NET`/old labels; build unaffected.
**Implemented (Batch 2):** Updated `techFaces` labels to Next.js, TypeScript, React, Go, PostgreSQL and Gemini (kept unused); also aligned unused `AvailabilityBadge` fallback color key with "Currently employed".

---

### Phase 3 — SEO, Domain & Links

#### T3.1 — Update `layout.tsx` metadata
**File:** `src/app/layout.tsx`
**Do:**
- Title → `Sachin Sapkota | Full Stack Developer` (also openGraph.title, twitter.title).
- Description → e.g. `Full Stack Developer with 5+ years of experience building web products with React, Next.js, TypeScript, Node.js, NestJS and Go across telematics, fintech and e-commerce. Based in Brampton, Ontario.`
- Keywords → remove `Golang`-only vibe? keep both `Go`/`Golang`, add `NestJS`, `Node.js`, `React`, `Next.js`, `TypeScript`, `PostgreSQL`, `BigQuery`, `Gemini`, `Vertex AI`, `GCP`, `AWS`, `Kubernetes`; replace `Ontario, Canada` with `Brampton, Ontario`.
- `openGraph.url` → `https://www.sachinsapkota.com` (decision D6); add `metadataBase: new URL("https://www.sachinsapkota.com")` so the OG image resolves to the canonical domain instead of localhost.
- Twitter description likewise.
**Done when:** Metadata reflects new title/stack/location/domain; no `Full-Stack` hyphenation.

#### T3.2 — Update `opengraph-image.tsx`
**File:** `src/app/opengraph-image.tsx`
**Do:**
- `alt` → `Sachin Sapkota - Full Stack Developer`
- Heading `Full-Stack Developer` → `Full Stack Developer`
- Sub-line `Next.js, TypeScript & Golang` → `React, Next.js, TypeScript, Node.js & Go`
**Done when:** OG image renders new text within box at 1200×630.

#### T3.3 — Update domain in sitemap + robots.txt
**Files:** `src/app/sitemap.ts`, `public/robots.txt`
**Decision:** D6 — canonical domain is `https://www.sachinsapkota.com`.
**Do:** Set `baseUrl` / sitemap URL to `https://www.sachinsapkota.com` in both files. `next.config.ts` may have redirects/domain settings — check quickly; no other domain references were found in `src/`.
**Done when:** Both files use `https://www.sachinsapkota.com` consistently with `layout.tsx`; no `sachinsapkota.dev` remains in tracked files.

#### T3.4 — Final stale-link sweep
**Do:** grep `src/` + `public/*.txt` for `sachinsapkota.dev`, `97b467107`, `sachin-sapkota`, `Full-Stack`, `Prodigitips`, `E-MultiTech`, `sachinsapkota457` (exclude binary `public/resume.pdf`, which legitimately contains the new resume email).
**Done when:** Zero unintended matches remain (intentional ones only, if any).

---

### Phase 4 — Additional Updates

#### T4.1 — Refresh fallback projects
**File:** `src/lib/data/fallback-projects.ts`
**Decision:** D2 — keep Projects section, refresh fallback data.
**Do:**
- Audit the live GitHub repos for `sachins602` (the same source the Projects section uses) and make `fallbackProjects` reflect the current, representative projects (descriptions/topics accurate to today's stack; drop or replace stale entries like the old WPF / AI Urban Planning repos if they no longer represent your work).
- Keep the `Project` interface shape (`id`, `name`, `description`, `language`, `stargazers_count`, `forks_count`, `html_url`, `homepage`, `topics`, `updated_at`, optional `image`) and unique ids.
- Make sure `html_url` values point to actual repos and stay within `sachins602` (or update `fallback` descriptions only for repos you still keep public).
- Do not change `projects.tsx` filtering/pagination or `useProjects` behavior.
**Done when:** Fallback array typechecks; forcing API failure still renders sensible projects; no stale/outdated descriptions remain.

#### T4.2 — Set availability to "Currently employed"
**Files:** `src/server/api/routers/settings.ts`, `src/app/admin/settings/page.tsx`, `src/app/admin/page.tsx` (label only if needed), local SQLite DB
**Decision:** D5 — availability is "Currently employed".
**Do:**
- `settings.ts`: change both `"Open to opportunities"` fallbacks in `getAvailabilityStatus` to `"Currently employed"`.
- `admin/settings/page.tsx`: change `useState(currentStatus ?? "Open to opportunities")` to `"Currently employed"`.
- Update existing DB row so stored value matches: easiest via `/admin/settings` UI after the default change, or SQL update on `portfoliosite_setting` where `key = 'availability_status'`. If production uses a different DB (Turso), update there too.
- Keep the enum `["Available for hire", "Open to opportunities", "Currently employed"]` and admin select options unchanged.
**Done when:** Fresh DB / missing row returns `"Currently employed"`; admin dashboard shows `"Currently employed"`; `/admin/settings` loads with that selected.

#### T4.3 — README + unused-component cleanup (optional)
**Files:** `README.md`, unused components (`AvailabilityBadge`, `TechCube`)
**Do:**
- Replace the one-line `protfolio site` README with a short overview (what the site is, stack, `bun install` / `bun run dev` / `bun run build`, env vars list without secrets).
- Decide whether to delete unused `AvailabilityBadge` (`ui/availability-badge.tsx`) or keep it. (`TechCube` is handled in T2.5.) No functional impact.
**Done when:** README is useful; no dead code causing confusion (optional, do last).
**Implemented (Batch 2):** Rewrote `README.md` (overview, features, stack, setup, environment variables without secrets, scripts, project structure); kept both unused components but aligned their labels/fallbacks.

---

### Phase 5 — Verification

#### T5.1 — Typecheck
```bash
bun run typecheck
```

#### T5.2 — Biome check
```bash
bun run check
```
(Use `bun run check:write` to auto-fix formatting/lint safely.)

#### T5.3 — Production build
```bash
bun run build
```

#### T5.4 — Manual QA checklist (run `bun run dev`)
> Verified in Batch 1 rendered DOM checks and Batch 2 production headless-Chrome/CDP QA. Unaffected interactive paths (contact form POST/Resend, theme toggle, admin auth/status persistence) were not modified and were not re-submitted during QA.
- [x] Hero: greeting, name animation, new typing subtitle, tagline, CTA buttons scroll correctly. (Batch 1 rendered DOM)
- [x] About: new bio, contact rows (location/email/LinkedIn/GitHub) links work; Skills grid ↔ Network toggle works with new categories; terminal demo runs and `whoami`, `skills`, `experience`, `contact`, `cat readme` verified via `processCommand` + interactive terminal check.
- [x] Experience: 3 new cards, dates/bullets/tags correct (Batch 1); terminal dates human-readable (`Jan 2026 - Present`).
- [x] Projects: loads current real GitHub repos; refreshed fallback array (10 repos) validated by data script; filtering/pagination untouched.
- [x] Contact: email link is existing `sachinsapkota4@gmail.com` (D7); LinkedIn/GitHub profiles verified in rendered content; `/resume.pdf` returns 200 PDF (new 1-page resume verified Batch 1). Contact form submission path untouched.
- [x] No phone number and no Education section anywhere on the page (stale grep + rendered DOM text).
- [x] Admin: `/api/trpc/settings.getAvailabilityStatus` returns "Currently employed"; settings default in code updated. Admin auth/status persistence untouched.
- [x] Footer: tagline, nav links, social/mail links correct (Batch 1).
- [x] `prefers-reduced-motion` shows skills grid, About title and constellation nodes with opacity 1 (Batch 2); theme toggle untouched.
- [x] Mobile 390×844: no horizontal overflow in Skills Grid or Network view; constellation card 358px wide with wrapped tabs and readable labels; other mobile sections unchanged.
- [x] Metadata/OG: `<head>` title/description/OG url/twitter verified (Batch 1); `/opengraph-image` returns 200 image/png.

#### T5.5 — Stale-content grep sweep
```powershell
# Run from repo root; review each hit manually.
Get-ChildItem -Path src, public -Recurse -File |
  Where-Object { $_.Extension -in '.ts','.tsx','.txt','.json' } |
  Select-String -Pattern 'Prodigitips|E-MultiTech|sachinsapkota457|97b467107|sachin-sapkota-97|Full-Stack|\.NET|MongoDB|sachinsapkota\.dev|Conestoga|647.?724'
```
Expected results:
- Zero hits for `sachinsapkota457` (resume email not applied), old LinkedIn, old companies, `sachinsapkota.dev`, `Full-Stack`, `.NET`, `MongoDB`.
- Zero hits for `Conestoga` and `647`/`724` (education and phone intentionally excluded).
- Intentional survivors: `sachinsapkota4@gmail.com` everywhere contact email appears; `Drizzle ORM`, `SQLite`, `tRPC`, `Next.js`, `React`, `TypeScript`, `Tailwind CSS` in `build-info.tsx` (describes portfolio itself); old project names only if still kept in refreshed fallbacks.

Also run `git status` and `git diff --stat` to confirm only intended files changed, and ensure `.env` is not staged.

### Batch 1 verification log — Dec 17, 2026

- `bun run typecheck`, `bun run check`, `bun run build` — all pass; pre-existing `metadataBase` build warning gone after adding `metadataBase` in `layout.tsx`.
- Production server + headless Chrome rendered DOM confirmed: Geotab / Razorpay / Meesho cards with correct dates and bullets; new hero subtitle/tagline; new About bio + Brampton location; site email still `sachinsapkota4@gmail.com`; new LinkedIn; no old companies, no old domain, no old LinkedIn; no Education section or phone number.
- `/api/trpc/settings.getAvailabilityStatus` → `"Currently employed"` (local `db.sqlite` has no stored row; code default returns new value).
- `/opengraph-image` → 200 image/png; `/sitemap.xml` + `/robots.txt` use `www.sachinsapkota.com`; `og:image` resolves to canonical domain; `/resume.pdf` → 200 application/pdf, 1 page, contains Geotab/Razorpay/Meesho.
- Remaining stale content: only `src/app/_components/features/terminal/commands.ts` (`whoami`, `contact`, `cat readme`, skills list) + old skills surfaces — covered by Phase 2 (T2.1–T2.4).

### Batch 2 verification log — Dec 17, 2026

- Shared data: `tech-stack.ts` rebuilt with 7 resume categories / 67 nodes (7/8/13/14/7/8/10) and all connections reference valid unique node ids; `fallback-projects.ts` refreshed with 10 real `sachins602` repos. Bun data/command verification script passed (unique ids, counts, connections, date formatting, terminal outputs).
- `bun run typecheck`, `bun run check`, `bun run build` — all pass clean.
- Production server + headless Chrome (CDP) — 30/30 checks passed, no browser console errors/exceptions:
  - Skills grid renders 67 skills in 7 resume groups; no stale strings in rendered desktop/mobile text.
  - Constellation explorer: 7 category tabs; Languages 7 nodes, AI & LLM 14 nodes / 21 connections; hover tooltip, click-to-select details panel and Grid↔Network toggle all work.
  - Terminal autoplay demo (`whoami`, `skills`, `projects`) outputs new content; interactive `contact` command shows kept email `sachinsapkota4@gmail.com`, new LinkedIn `linkedin.com/in/sachin-s475` and Brampton location.
  - Projects section renders live current GitHub repos (`portfoliosite`, `builders`, `storeit`, `Knockout-Game`, `split-geojson`, `crypto-watch`, `gallery`, ...); no old fake projects.
  - Mobile 390×844: no horizontal overflow in Grid or Network view; constellation card 358px wide with 451px canvas, all 7 tabs wrap and stay visible; Languages and AI & LLM clusters verified visually/readably via screenshots.
  - Reduced motion: grid skills, About title and constellation nodes visible immediately (opacity 1).
  - `/api/trpc/settings.getAvailabilityStatus` → `"Currently employed"`; `/resume.pdf`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image` all return 200.
- Responsive fix found during QA: About grid changed to `grid-cols-1` and constellation category tabs now wrap on all breakpoints (previously the non-wrapping tab row forced the About grid column to ~797px and caused horizontal overflow on narrow screens).
- Stale-content grep sweep on `src/`, `public/`, `README.md` — zero hits for old companies, resume email, old LinkedIn id/URL, `sachinsapkota.dev`, education, phone, `Full-Stack`, `.NET`, `MongoDB`, old fake project names. `git status` shows only intended modified files; `.env` untouched and not staged.
- Unaffected interactive paths (contact form POST/Resend, admin auth/status persistence) were not modified; theme toggle untouched; README rewritten and unused components aligned.

---

## 7. Out of Scope (unless requested later)

- Adding a custom CMS/admin editor for experience/skills content.
- Changing the site's visual design, animation library, theme, or component architecture.
- Backend/database schema changes beyond the availability status row (T4.2).
- Domain/DNS migration itself (only metadata/sitemap/robots strings in this plan).
- Testimonials content (empty array hides the section; leave as-is).
- Any resume content changes (this plan follows the PDF as given).
