# Sachin Sapkota — Portfolio Website

Personal portfolio site for Sachin Sapkota, Full Stack Developer. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, tRPC, Drizzle ORM and anime.js.

## Features

- Animated hero, about, experience timeline and contact sections
- Skills explorer with a grouped grid view and an interactive constellation (network) view
- Interactive terminal that responds to commands like `whoami`, `skills`, `experience`, `projects`, `contact` and `cat readme`
- GitHub-powered projects, stats, contribution heatmap, language chart and activity feed (fetched from the GitHub API with local fallback projects)
- Contact form that stores submissions in SQLite and sends email notifications via Resend
- Admin dashboard (`/admin`) for contact submissions and availability status, plus admin settings (`/admin/settings`)
- SEO metadata, Open Graph image, sitemap and robots.txt

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Animation:** Tailwind CSS 4, anime.js
- **API:** tRPC
- **Database:** Drizzle ORM with SQLite/libSQL
- **Email:** Resend
- **Tooling:** Bun, Biome, Zod

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed

### Setup

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create your environment file by copying `.env.example` to `.env` and fill in the values (see [Environment Variables](#environment-variables)).

3. Push the database schema:

   ```bash
   bun run db:push
   ```

4. Start the development server:

   ```bash
   bun run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

The schema is defined in `src/env.ts`. Never commit your `.env` file.

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | SQLite/libSQL connection URL (e.g. `file:./db.sqlite`) |
| `GITHUB_USERNAME` | Yes | GitHub username whose repos and stats are displayed (e.g. `sachins602`) |
| `GITHUB_TOKEN` | No | GitHub token for higher API rate limits (needed for GitHub GraphQL stats/heatmap/activity) |
| `RESEND_API_KEY` | No | Resend API key used to email contact form submissions |
| `CONTACT_EMAIL` | No | Destination email for contact form submissions (defaults to `sachinsapkota4@gmail.com`) |
| `ADMIN_PASSWORD` | No | Password for the `/admin` routes |

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Next.js dev server |
| `bun run build` | Create a production build |
| `bun run start` | Start the production server |
| `bun run preview` | Build and start the production server |
| `bun run typecheck` | Run TypeScript type checking |
| `bun run check` | Run Biome lint/format checks |
| `bun run check:write` | Auto-fix Biome formatting and lint issues |
| `bun run db:generate` | Generate Drizzle migrations |
| `bun run db:migrate` | Apply Drizzle migrations |
| `bun run db:push` | Push the schema to the database |
| `bun run db:studio` | Open Drizzle Studio |

## Project Structure

```text
src/
├── app/                  # Next.js App Router pages, API routes and components
│   ├── _components/      # Sections, feature components and UI primitives
│   ├── admin/            # Admin dashboard, submissions and settings
│   └── api/              # tRPC and admin auth route handlers
├── hooks/                # Custom React hooks (GitHub data, settings, animations)
├── lib/
│   ├── data/             # Experience, skills, fallback projects and terminal helpers
│   └── animations.ts     # Shared animation helpers and reduced-motion support
├── server/
│   ├── api/              # tRPC routers and GitHub/email integrations
│   └── db/               # Drizzle schema and database client
└── styles/               # Global styles and theme variables
public/                   # Static assets (resume PDF, favicon, robots.txt)
```
