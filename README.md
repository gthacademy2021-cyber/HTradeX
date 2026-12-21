# HTradeX

Premium trading journal built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Supabase and Framer Motion.

Phase 1 covers the core app: authentication, the executive dashboard, trade journal (create, edit, duplicate, favourite, delete, search, sort, pagination, screenshots) and goal targets with progress.

## Setup

1. Create a Supabase project.
2. In the Supabase SQL editor, run `supabase/schema.sql`. It creates the `trades` and `goals` tables, row-level security policies, and a private `screenshots` bucket.
3. In Supabase Authentication > Providers, enable Email, and enable Google if you want Google sign-in (add your Google OAuth client ID and secret).
4. In Supabase Authentication > URL Configuration, set the Site URL and add `http://localhost:3000/auth/callback` and your production callback URL to the redirect list.
5. Copy `.env.example` to `.env.local` and fill in the values.
6. Install and run:

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Import the repository in Vercel.
2. Add the three variables from `.env.example` under Project Settings > Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
3. Deploy. Add the production `/auth/callback` URL to the Supabase redirect list.

## Structure

```
src/
  app/
    (auth)/        login, signup, forgot and reset password
    (app)/         protected app shell: dashboard and trades
    auth/callback  email verification, reset links and OAuth return
  components/
    app/           sidebar and mobile navigation
    dashboard/     stat cards, win rate ring, period charts, goals
    trades/        journal table, trade form, screenshot field
    ui/            buttons, fields, logo
  lib/
    stats.ts       win rate, streaks, profit factor, period buckets
    validation.ts  zod schemas for trades and goals
    supabase/      browser, server and middleware clients
public/brand/      logo assets
supabase/schema.sql
```

## Notes

- Row-level security restricts every table and storage object to its owner.
- Screenshots are private and served through short-lived signed URLs.
- Win rate excludes breakeven trades. Profit factor and risk reward are shown as a dash when there is not enough data.
