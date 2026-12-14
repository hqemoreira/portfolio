# Phase 8.1 — Final acceptance review

**Date:** 14 December 2026  
**Subject:** Commercial Path portfolio integration (expertise entry + `/work/commercial-path`)  
**Method:** Source inspection + local Vite preview (`127.0.0.1:4173`) at desktop (1280), tablet (768), mobile (390)  
**Constraint:** Review only — no code, copy, design, route or configuration changes in this phase

---

## Overall verdict

**PASS WITH MINOR ISSUES**

The integration meets the corrected Phase 8 intent: Commercial Path reads as professional expertise and methodology, not as a fourth prototype. Homepage hierarchy and case-page editorial boundaries are sound. Responsive layout holds. No Private app or External Edition content is exposed. Remaining findings are **P2** polish items — none block acceptance or require structural redesign.

---

## 1. Homepage narrative assessment

### Intended distinction

| Layer | Expected | Observed |
|-------|----------|----------|
| Professional expertise | Commercial Path as accumulated B2B experience → framework | Present: eyebrow **Commercial Expertise & Methodology**, body cites years of international industrial B2B sales management, CTA to case brief |
| Reskilling / ASI prototypes | GRYPS → Triangora → Morea under Selected projects | Present: unchanged `01` / `02` / `03` cards; subtitle “GRYPS leads. Triangora and Morea follow.” |

### Clarity without excess copy

- Distinction is primarily **structural** (separate section before Selected projects) plus concise expertise copy — appropriate; no lecture-length explanation on the home strip.
- Case page carries the stronger “not a prototype / not consultancy / private offline” language — correct layering.
- Homepage strip does **not** spell the words “not a prototype”; a hurried skim could still treat it as another “project” until Selected projects appears. Structure mitigates this; explicit wording is optional polish only (**P2**).

### What it is not (homepage)

Home strip does not claim consultancy, accreditation, product-for-sale, or a live playbook app. CTA is “Explore Commercial Path →” to an internal brief — acceptable.

---

## 2. Homepage hierarchy

**Implemented document order (verified by DOM tops):**

1. Capabilities (`#capabilities`)  
2. Commercial Expertise & Methodology — Commercial Path (`#commercial-expertise`)  
3. Applied commercial case (`#bid-case`)  
4. Selected projects — GRYPS → Triangora → Morea (`#work`)  

**Assessment**

| Question | Finding |
|----------|---------|
| Natural / coherent? | Yes — foundation (capabilities → expertise) then AI×commercial thinking then prototype collection |
| CP visibility? | Adequate; same pattern weight as BidConcept (eyebrow + title + body + ghost CTA), not buried |
| GRYPS lead prototype? | Yes — ice-bordered `01 · Research prototype`, primary CTAs intact |
| Transition expertise → prototypes? | Clear: CP / bids use amber editorial strips; Work uses numbered prototype cards + “Projects” eyebrow |
| Feels like existing portfolio? | Yes — no new design system; mirrors BidConcept, not a redesign |

**No section move recommended.** Hierarchy matches the approved corrected scope.

**Note (P2):** Primary nav **Work** still targets `#work` (prototypes). Commercial Path is reachable by scroll and footer/CTA, but not by the Work hash. Pre-existing nav model; changing it would be a nav redesign outside “minimum integration.” Optional later: a subtle secondary anchor only if desired.

---

## 3. Commercial Path case-page editorial assessment

**Route:** `/work/commercial-path`  
**Title:** `Commercial Path — Professional expertise · Henrique Moreira`

| Requirement | Result |
|-------------|--------|
| Professional origin / credibility | Pass — lived industrial B2B sales management; systematisation of practice |
| Knowledge areas | Pass — eight areas listed; challenges framed as incomplete-information commercial judgement |
| Five stages | Pass — `UNDERSTAND → ASSESS → VALIDATE → EXECUTE → IMPROVE` in body + telemetry |
| What it demonstrates | Pass — expertise, methodisation, knowledge architecture, private digital environment, private vs educational separation |
| Audiences / purpose | Pass — internal playbook vs possible later curated educational selection; “not published from this case page” |
| Limitations / boundaries | Pass — not consultancy/certification/product; incomplete public release; private app offline and not linked |
| Experience-based (not generic framework kit) | Pass — “real operating conditions,” “lived commercial practice” |
| Does not imply full private app hosted | Pass — telemetry “Offline · not hosted here”; limitations bullet |
| Does not imply complete methodology public | Pass — purpose + limitations |
| No product / accreditation claims | Pass |

**Editorial nuance (P2, non-blocking):** Bullet “stages, disciplines, lessons and practical instruments designed for use” could be misread as public tools; surrounding purpose/limitations correctly constrain this. Optional later softener: “designed for use in the private environment” — not required for PASS.

---

## 4. Desktop / tablet / mobile findings

| Viewport | Home expertise | Case page |
|----------|----------------|-----------|
| **Desktop ~1280** | Clean amber strip; CTA visible; no horizontal overflow | Two-column body + telemetry; readable measure; stages line intact |
| **Tablet ~768** | Same strip pattern stacks well | Single column (`narrow < 900`); telemetry below content; no overflow |
| **Mobile ~390** | Nav compact; strip readable; CTA usable | Single column; stage line wraps without overflow (`scrollWidth === clientWidth`); `← Home` 44px target |

**Design language:** Fraunces / Lora / Syne / JetBrains Mono and amber tokens preserved. Telemetry panel still uses shared `iceBorder` (ice-blue edge) from `TelemetryRail` — slightly GRYPS-coded on an amber case page (**P2** cosmetic; pre-existing component shared with other cases).

**No broken layouts, overflow, or awkward wrapping** observed on CP surfaces at the three widths tested.

---

## 5. Accessibility and regression

### Accessibility (basics)

| Check | Result |
|-------|--------|
| Single `h1` on case page | Pass |
| Headings hierarchy on home | Pass (`h1` hero; section `h2`s including Commercial Path) |
| Primary CTAs / back link hit area | Pass (`← Home` minHeight 44; ghost CTAs consistent with peers) |
| Case footer links | **P2** — text links ~12px tall (same pattern as GRYPS/Morea footers; pre-existing) |
| Contrast | Dark theme amber/ink on near-black: acceptable for body; quiet chrome intentionally muted |
| Focus | Not instrumented with full keyboard audit this pass; no CP-specific regressors found in structure |

### Regression

| Check | Result |
|-------|--------|
| GRYPS / Triangora / Morea cards & CTAs | Pass — labels `01`–`03` and “GRYPS leads…” unchanged; git diff does not alter card bodies |
| Monopati | Pass — still after Morea in Work |
| Nav / existing routes | Pass — `/`, `/work/gryps`, `/work/morea`, `/work/bids`, `/about`, `/cv` intact; new route additive |
| Unrelated redesign | Pass — hero, capabilities content, prototype panels untouched |
| Diff scope | Additive: `CommercialPathCase.jsx`, copy constants, route, expertise section, sitemap/`llms.txt`/footer/FAQ/noscript |

---

## 6. Private / External boundary verification

| Boundary | Result |
|----------|--------|
| No Private Commercial Path app link/host | Pass — explicitly offline; no external CP app URL |
| No CRA / Blueprint / Action Memo / lesson IDs on public pages | Pass — body text scan on home + case page |
| No External Edition articles/exercises published | Pass — no `/commercial-path` reader; case states educational selection “not published from this case page” |
| No export pipeline in this integration | Pass — out of scope and absent |

---

## 7. Issues register

### P0 — none

### P1 — none

### P2 — optional polish (do not fix in this review phase)

| ID | Location | Issue | Recommended correction (later, if approved) |
|----|----------|-------|-----------------------------------------------|
| P2-1 | `TelemetryRail` on `/work/commercial-path` | Panel border uses ice token while page accent is amber | Optional case-specific rail border/accent prop — cosmetic only |
| P2-2 | Primary nav `Work` → `#work` | Skips `#commercial-expertise` | Leave as-is unless owner wants Work to mean “all professional work”; then decide carefully without redesigning nav |
| P2-3 | Homepage CP strip | Does not say “not a prototype” in words | Optional half-sentence only if field testing shows confusion |
| P2-4 | Case “demonstrates” bullet on lessons/instruments | Could skim as public tools | Optional clarify “in the private environment” |
| P2-5 | `CaseShell` footer links | Sub-44px touch height | Pre-existing shared footer; improve globally if ever touching CaseShell a11y |

---

## 8. Files inspected

- `src/pages/Portfolio.jsx` (order, `CommercialExpertise`, FAQ, footer)  
- `src/pages/work/CommercialPathCase.jsx`  
- `src/copy.js` (`COMMERCIAL_PATH_HOME`, `COMMERCIAL_PATH_CASE`)  
- `src/App.jsx`  
- `src/components/CaseShell.jsx`  
- `src/hooks/useBreakpoint.js`  
- `public/sitemap.xml`, `public/llms.txt`, `index.html` (noscript)  
- `docs/PHASE8_COMMERCIAL_PATH_PORTFOLIO_INTEGRATION_REPORT.md` (prior implementation report)  
- Live preview: `/`, `/#commercial-expertise`, `/#work`, `/work/commercial-path`  

---

## 9. Change confirmation

**No code, copy, design, content, routes or configuration were modified during Phase 8.1.**  
This document is the only deliverable of the acceptance review.

**Out of scope confirmed:** no redesign, no feature expansion, no section reordering recommendations that move hierarchy, no External Edition publishing, no deployment.

---

## 10. Stop

Acceptance review complete. Awaiting owner approval (and any decision on optional P2 items).
