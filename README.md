# StarkSip

A Web3 “Buy me a coffee” for Starknet. Creators can sign in with email, auto-create an embedded wallet, receive small crypto tips, and get verifiable on-chain receipts (MVP).

> For a hands-on start, see `QUICK_START.md` (Chinese). This README summarizes the project in English.

## Features

- Email authentication and session via `@supabase/ssr` + Supabase Auth.
- Embedded wallet creation with `@chipi-stack/nextjs` (first-time users).
- Creator public page at `/@username` with profile, stats, and recent tips.
- One-click tipping with preset/custom amounts, message, and anonymous option.
- Receipt page with amount, token, tx hash, timestamp, and sharing link.
- Dashboard with stats, recent tips, profile shortcuts, and share link.
- Modern UI: Next.js 15 (App Router) + TailwindCSS + shadcn/ui.

MVP simplification: payment flow uses mocked on-chain transactions. Real Chipi Express Pay integration is planned next.

## Tech Stack

- Next.js 15, TypeScript, App Router, Middleware (`middleware.ts`)
- UI: TailwindCSS, shadcn/ui, Lucide icons
- Auth/DB: Supabase (PostgreSQL)
- Wallet/Payment: Chipi SDK (real integration planned)

## Project Structure

```
starksip/
├── app/
│   ├── [username]/               # Creator public page
│   ├── api/
│   │   ├── users/                # profile/username check APIs
│   │   └── tips/                 # tipping APIs
│   ├── dashboard/                # Creator dashboard
│   ├── profile/{setup,edit}/     # first-time setup / profile edit
│   ├── receipt/[id]/             # receipt page
│   └── page.tsx                  # landing page
├── components/                   # UI components (incl. tip-form)
├── lib/
│   ├── database/{users,tips,receipts}.ts
│   ├── types/database.ts
│   └── utils.ts
├── middleware.ts
└── ...
```

See `SETUP.md` and `MVP_SUMMARY.md` for deeper details (Chinese).

## Quick Start

1) Prepare a Supabase project and create three tables: `users`, `tips`, `receipts`.

2) Create `.env.local` with:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

3) Install and run:

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 and follow the flow: sign-in → create wallet → set username and profile.

## NPM Scripts (`package.json`)

- `pnpm dev`: start dev server
- `pnpm build`: build
- `pnpm start`: run in production
- `pnpm lint`: lint code

## Primary Routes

- `/`: home
- `/auth/login`, `/auth/sign-up`: login/sign-up
- `/profile/setup`, `/profile/edit`: first-time setup / edit profile (auth required)
- `/dashboard`: creator dashboard (auth required)
- `/@username`: creator public page
- `/receipt/[id]`: receipt details

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

# Site
NEXT_PUBLIC_SITE_URL=

# (Optional) Chipi SDK environment
NEXT_PUBLIC_CHIPI_ENV=production  # or development
```

Note: This repo uses Supabase's new publishable key; legacy anon keys also work.

## Documentation Index (Chinese)

- `QUICK_START.md`: 5-minute quick start and test checklist
- `SETUP.md`: tech stack, schema, user flows, roadmap
- `MVP_SUMMARY.md`: feature checklist, file structure, testing and deployment notes
- `PRD.md`: product requirements, flows, and data model
- `DEBUG_GUIDE.md`: troubleshooting and logs

## Roadmap (excerpt)

- Phase 2: Real Chipi Express Pay integration, tx status tracking and retry
- Phase 3: Multi-token, custom amount, receipt PDF/verification, refunds (demo)
- Phase 4: Avatar upload, sharing, email notifications, analytics charts
- Phase 5: Cairo contracts and testnet deployment

## License

MIT
