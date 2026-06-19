# Short Game Master — Acceptance Checklist

Use this checklist to verify the app before calling the build complete. Test on a real phone browser or Chrome DevTools mobile emulation (375px width).

## Mobile UX

- [ ] App loads without horizontal scrolling at 375px width
- [ ] Tab bar fits on one row (Chipping, Putting, My Clubs, Backup)
- [ ] Touch targets are at least ~44px tall on buttons and tabs
- [ ] Large numbers are readable at arm's length (putting feet, yardage totals)
- [ ] High-contrast light theme renders correctly in bright conditions

## Chipping Engine

- [ ] Lie, Green Runway, and Slope primary choices use large tap buttons
- [ ] Buried / Hardpan → Release 3 (The Flop)
- [ ] Standard Rough + Short-Sided → Release 3 (The Flop)
- [ ] Standard Rough (other greens) → Release 2 (Hinge & Hold)
- [ ] Short-Sided (tight lie) → Release 2 (Hinge & Hold)
- [ ] Downhill → Release 2 (Hinge & Hold)
- [ ] Tight / Fairway + Medium/Plenty + Flat/Uphill → Release 1 (The Brush)
- [ ] Recommendation chooses the closest saved club and swing from selected clubs
- [ ] Quick Adjust dropdowns can change lie, green, and slope after the result
- [ ] Choked-up grip subtracts 4 yards from carry in the recommendation

## My Clubs / Yardage Matrix

- [ ] Default selected clubs are Pitching Wedge, 54° Wedge, and 58° Wedge
- [ ] User can add/remove common wedges with tap buttons
- [ ] Chipping recommendations only use selected clubs
- [ ] Each club shows Quarter, Half, and Full swing rows
- [ ] Carry and Rollout fields accept numeric input
- [ ] Total column equals adjusted carry + rollout
- [ ] Standard Full / Choked Up toggle affects displayed carry totals
- [ ] Changes auto-save without a separate Save button

## Local Persistence

- [ ] Enter custom carry/rollout values on My Clubs tab
- [ ] Close browser tab completely
- [ ] Reopen app — custom values are still present
- [ ] Putting paces do NOT persist after refresh (session-only by design)

## Putting Calculator

- [ ] Slider moves from 0 to 40 paces
- [ ] Display shows paces × 2 feet
- [ ] Reset for Next Hole sets paces back to 0 immediately
- [ ] Reset does not change saved club yardages

## Backup Export / Import

- [ ] Export Backup downloads a `.json` file
- [ ] Filename matches pattern `short-game-master-backup-YYYY-MM-DD.json`
- [ ] Exported file contains `"app": "short-game-master"`
- [ ] Import Backup restores club carry and rollout values from a valid file
- [ ] Import shows a clear error for invalid JSON
- [ ] Import shows a clear error for JSON that is not a Short Game Master backup
- [ ] Backup tab displays helper text about the expected filename

## Build & Deploy

- [ ] `npm run build` completes without errors
- [ ] `npm run lint` passes
- [ ] App deploys to Vercel and loads on production URL
- [ ] PWA manifest is served at `/manifest.webmanifest`

## Sign-off

| Role | Name | Date | Pass/Fail |
|------|------|------|-----------|
| Developer | | | |
| Product owner | | | |
