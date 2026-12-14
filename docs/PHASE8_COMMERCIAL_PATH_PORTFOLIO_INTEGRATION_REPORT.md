# Phase 8 — Commercial Path portfolio integration report

**Date:** 14 December 2026  
**Scope:** Professional-expertise entry + `/work/commercial-path` case page only  
**Deploy:** Not performed — awaiting owner review  

---

## Summary

Commercial Path is presented as **professional expertise and methodology**, not as a fourth applied-AI prototype. Homepage order is now: Capabilities → **Commercial Path** → Applied commercial case (bids) → Selected projects (GRYPS → Triangora → Morea) → Monopati / archives. GRYPS remains the lead prototype under Selected projects. No External Edition export, no Private app hosting, no `/commercial-path` public reader.

---

## Files changed

| File | Change |
|------|--------|
| `src/copy.js` | Added `COMMERCIAL_PATH_HOME` and `COMMERCIAL_PATH_CASE` |
| `src/pages/work/CommercialPathCase.jsx` | **New** case page |
| `src/App.jsx` | Route `/work/commercial-path` |
| `src/pages/Portfolio.jsx` | `CommercialExpertise` section; homepage order; FAQ + footer link |
| `src/components/CaseShell.jsx` | Footer link to Commercial Path |
| `public/sitemap.xml` | Added `/work/commercial-path` |
| `public/llms.txt` | Positioning + preferred source |
| `index.html` | Noscript project list mention |

**Unchanged (verified):** GRYPS / Triangora / Morea card copy, labels `01`–`03`, “GRYPS leads…” line, Monopati block, hero, nav, design tokens, BidConcept content (position only: still after expertise, before Work).

---

## Design decisions

1. **Not a prototype card** — Expertise entry mirrors `BidConcept` (eyebrow + Fraunces title + Lora body + ghost CTA), not the ice/teal/amber bordered project panels.
2. **Placement** — Inserted after Capabilities and **before** BidConcept and Selected projects so foundation precedes reskilling/ASI work.
3. **Case page** — Reuses `CaseShell`, `CaseSection`, `TelemetryRail`, `useBreakpoint`; amber accent like Morea/bids (not GRYPS ice).
4. **Boundaries** — Copy states private app is offline/not hosted; no External Edition links or exported articles/exercises.
5. **Discoverability** — Minimal: case footer, home footer, sitemap, `llms.txt`, FAQ schema, noscript — no new nav items.

---

## Verification

| Check | Result |
|-------|--------|
| ESLint (`npx eslint .`) | Pass (exit 0) |
| Production build (`npx vite build`) | Pass (exit 0) |
| Route registered | `/work/commercial-path` → `CommercialPathCase` |
| Prototype order | 01 GRYPS · 02 Triangora · 03 Morea unchanged |
| No `04` / fourth project card | Confirmed |
| No Private CP app / External export | Confirmed (copy-only boundaries) |
| Responsive patterns | Same Section / CaseShell / breakpoint padding as peers |

Manual browser review on phone/tablet/desktop and production deploy were **not** run (stop after implementation for owner review).

---

## Deviations from earlier proposal

- Earlier draft placed CP as a fourth Work card (`04`). **Corrected:** distinct expertise section; not under Selected projects numbering.
- Publishing pipeline and `/commercial-path` public Edition remain **out of scope** for this step.

---

## Out of scope (unchanged)

- `/commercial-path` public application  
- External content export / Batch B / Theme 3  
- Hosting Private Commercial Path  
- Auth, backend, database  
- Content edits to GRYPS, Triangora, Morea, Monopati  
- Portfolio redesign beyond this distinction  

---

## Stop

Implementation complete locally. **No deploy.** Awaiting review.
