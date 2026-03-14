# HustleCheck.io

Business model simulation platform for solopreneurs and early-stage founders. Stress-test your business model before you build it.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Charts:** Recharts
- **Analytics:** PostHog
- **Payments:** LemonSqueezy (Pro upgrade)
- **Hosting:** Vercel

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_POSTHOG_KEY` — PostHog project API key (optional)
- `NEXT_PUBLIC_POSTHOG_HOST` — PostHog host (default: https://app.posthog.com)
- `NEXT_PUBLIC_LEMONSQUEEZY_CHECKOUT_URL` — LemonSqueezy checkout URL for Pro upgrade

## Deploy on Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

## Project Structure

- `app/` — Next.js App Router pages
- `components/` — React components (marketing, quiz, results, simulators)
- `lib/` — Utilities, simulations, SEO, analytics, billing
- `lib/content/models.ts` — Vertical definitions and quiz questions
- `lib/simulations/` — Client-side calculation engines

## Routes

- `/` — Homepage
- `/quiz/[vertical]` — Quiz (saas, agency, ecommerce, info-products, newsletter)
- `/results/[vertical]` — Results dashboard (shareable via query params)
- `/simulators` — Simulator hub
- `/simulators/[vertical]` — Pro simulators
- `/legal/*` — Privacy, Terms, Affiliate Disclosure
