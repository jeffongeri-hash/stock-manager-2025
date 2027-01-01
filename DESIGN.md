# Profit Pathfinder design directions

Jeff can switch looks on this branch with `?dir=a|b|c`, the `/d/a`, `/d/b`, `/d/c` route prefix, the A/B/C control, or the `VITE_DESIGN_DIR` build flag. Default is A.

Calculator formulas, defaults, and tax assumptions are unchanged. The Coast FIRE homepage estimator reuses `computeCoastFire` from `src/lib/coast-fire.ts`.

## A — Liquid chrome
MediSync icy-blue / silver landing with a GPU-cheap liquid background, navy/steel dark mode, Plus Jakarta Sans + Inter, 16/40 spacing, 12/20/24 radii.

## B — Fernhill desk
Calm light dashboard: off-white canvas, quiet left rail, KPI-style calculator cards, no liquid background.

## C — Editorial ledger
Warm paper canvas, Source Serif headlines, IBM Plex Sans body, ruled surfaces, ink-navy accent.

## Open
- `public/covered-call-calculator-app.html` is still truncated; logic was not rewritten.
- Car Finance script currently parses; keep formula review separate from this visual work.
- Domain/DNS restore is outside this branch.
