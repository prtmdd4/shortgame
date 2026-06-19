# Short Game Master

Mobile-first chipping and putting decision support for golfers. Built with Next.js for Vercel.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your phone or in mobile DevTools.

## Features

- **Chipping** — Tap-through Dan Grieve 3 Releases flow with club/swing recommendation
- **Putting** — Pace-to-feet calculator with instant reset
- **My Clubs** — Select the clubs you carry, then set carry, rollout, and total for quarter / half / full swings
- **Backup** — Export and import JSON backups named `short-game-master-backup-YYYY-MM-DD.json`

Club data is saved in your browser's local storage on your device. No account required.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Deploy — no environment variables needed.

## Documentation

- [PRD.md](./PRD.md) — Product requirements and technical handoff
- [ACCEPTANCE.md](./ACCEPTANCE.md) — Verification checklist
