# Short Game Master — Developer Handoff (PRD)

## 1. Product Overview

**Short Game Master** is a mobile-first, on-course utility web app that gives golfers instant decision support for shots around the green. It codifies the Dan Grieve **3 Releases** chipping system and provides a rapid pace-to-distance putting calculator.

**Core philosophy:** *Use it until you don't need it.* Interaction time should stay under 5 seconds per shot. The UI must be readable in direct
sunlight with oversized touch targets.

## 2. Deployment Decision

| Path | When to use |
|------|-------------|
| **Next.js on Vercel (chosen)** | Durable product you set up once and leave running. Better mobile UX, PWA install, local persistence, JSON backup/restore. |
| Streamlit Community Cloud / Render | Fastest path for the original Python prototype only. Not chosen for production. |

This repository is the **Next.js/Vercel** implementation.

## 3. User Experience Requirements

- **Mobile-first:** No horizontal scrolling. Tabs stack content vertically.
- **High contrast:** Light background, bold dark text, large numeric displays.
- **Frictionless inputs:** Primary on-course decisions use oversized buttons and sliders. Dropdowns are reserved for quick edits after the recommendation is shown.
- **Persistence:** Club yardages persist in browser `localStorage` on the device.
- **Fast reset:** Putting paces reset instantly and do not affect saved club data.

## 4. Feature Specifications

### Tab: Chipping

**Situation Analyzer** — button-based step-through flow:

| Input | Options |
|-------|---------|
| Lie | Tight / Fairway, Standard Rough, Buried / Hardpan |
| Green Runway | Short-Sided, Medium, Plenty of Green |
| Slope | Flat / Uphill, Downhill |

**Release logic** (matches Streamlit prototype):

1. **Release 3 — The Flop** if lie is Buried / Hardpan, OR lie is Standard Rough AND green is Short-Sided.
2. **Release 2 — Hinge & Hold** else if lie is Standard Rough, OR green is Short-Sided, OR slope is Downhill.
3. **Release 1 — The Brush** otherwise.

**Shot Recommendation** — after lie, green, slope, and target distance are set, recommend the closest saved club and swing from only the clubs the user carries. Release 3 compares target against carry; Release 1 and 2 compare target against carry plus saved rollout. Quick-edit dropdowns remain below the result for changing any answer without restarting.

### Tab: Putting

- Slider for paces (0–40).
- Total distance = paces × 2 feet.
- Large centered feet display.
- **Reset for Next Hole** snaps paces to zero.

### Tab: My Clubs

The user selects only the clubs they carry, then edits the matrix for those clubs:

- **Available clubs:** Pitching Wedge, 48°, 50°, 52°, 54°, 56°, 58°, 60°, 62°.
- **Default selected clubs:** Pitching Wedge, 54° Wedge, 58° Wedge.

For each swing size, user enters:

- **Carry** (yards in the air)
- **Rollout** (yards after landing)
- **Total** (computed: carry + rollout, with choked-up modifier applied to carry only)

**Grip modifier:** Choked Up subtracts 4 yards from carry calculations.

### Tab: Backup

- **Export Backup** downloads JSON.
- **Import Backup** restores from JSON.
- Expected filename pattern: `short-game-master-backup-YYYY-MM-DD.json`
- UI copy tells users: *Your backup was probably named `short-game-master-backup-YYYY-MM-DD.json`.*

## 5. Data & Storage

### Browser storage

- Key: `short-game-master-data`
- Engine: `localStorage`
- Persists until the user clears site data, uses private browsing, or the browser evicts storage under pressure.

### Backup file schema

```json
{
  "app": "short-game-master",
  "version": 1,
  "exportedAt": "2026-06-19T12:00:00.000Z",
  "data": {
    "version": 1,
    "clubs": [
      {
        "id": "lob-60",
        "name": "58° Wedge",
        "loft": 58,
        "swings": {
          "quarter": { "carry": 10, "rollout": 0 },
          "half": { "carry": 20, "rollout": 0 },
          "full": { "carry": 35, "rollout": 0 }
        }
      }
    ],
    "preferences": { "chokedUp": false }
  }
}
```

Import validates `app`, `version`, and club structure before replacing stored data.

## 6. Technical Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Hosting:** Vercel
- **Persistence:** Client-side `localStorage` (no backend, no login)

## 7. Project Structure

```
short-game-master/
├── src/
│   ├── app/              # Layout, page, global styles
│   ├── components/       # Chipping, Putting, My Clubs/YardageMatrix, BackupControls
│   ├── hooks/            # useAppStorage
│   └── lib/              # types, chipping logic, storage, backup
├── public/               # PWA manifest, icon
├── PRD.md                # This document
└── ACCEPTANCE.md         # Verification checklist
```

## 8. Deploy to Vercel

```bash
cd short-game-master
npm install
npm run build
```

Connect the repo to Vercel, or deploy with:

```bash
npx vercel
```

No environment variables are required for the current feature set.

## 9. Future Enhancements (out of scope)

- Cloud sync with user accounts
- Custom club names beyond the current common wedge list
- Shareable read-only yardage cards
- Analytics
