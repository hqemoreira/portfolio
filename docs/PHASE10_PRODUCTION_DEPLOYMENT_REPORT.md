# Phase 10 — Production deployment report

**Release:** Commercial Path portfolio integration (Phase 8)  
**Date:** 14 December 2026  
**Authorisation:** Owner-approved controlled production deploy  
**Scope:** Make the reviewed local Phase 8 implementation live — not a redesign

---

## 1. Pre-deployment checks

| Check | Result |
|-------|--------|
| Branch | `main` @ `584d522` → commit `87700d5` |
| Remote | `origin` → `https://github.com/hqemoreira/portfolio.git` |
| Production target | Vercel project `portfolio` → `https://henriquemoreira.eu` |
| Diff vs last deployed | Additive Phase 8 only (see §2) |
| Unrelated work present | **Yes — excluded:** `docs/linkedin-banner/*` (experimental assets; left untracked, not committed, not deployed) |
| Secrets / private CP app / External Edition | None in deploy set |
| ESLint (touched JS) | Pass |
| `npx vite build` | Pass |
| Config changes | None (`vercel.json`, env, domains unchanged) |

**Decision:** Proceeded after isolating approved files. LinkedIn-banner work was reported and kept out of the release.

---

## 2. Exact files included in deployment

Commit `87700d52fb0de83cf95510a156a709a6b5e0bdeb`:

| File | Role |
|------|------|
| `src/pages/work/CommercialPathCase.jsx` | New case page |
| `src/copy.js` | `COMMERCIAL_PATH_HOME` / `COMMERCIAL_PATH_CASE` |
| `src/pages/Portfolio.jsx` | Expertise section + FAQ/footer |
| `src/App.jsx` | Route `/work/commercial-path` |
| `src/components/CaseShell.jsx` | Footer link |
| `public/sitemap.xml` | New URL |
| `public/llms.txt` | Positioning note |
| `index.html` | Noscript mention |
| `docs/PHASE8_COMMERCIAL_PATH_PORTFOLIO_INTEGRATION_REPORT.md` | Release documentation |
| `docs/PHASE8_1_FINAL_ACCEPTANCE_REVIEW.md` | Release documentation |
| `docs/PHASE9_PORTFOLIO_PROFESSIONAL_POSITIONING_REVIEW.md` | Release documentation |

**Excluded:** all `docs/linkedin-banner/**` files.

---

## 3. Build and regression (pre-deploy)

- ESLint on Phase 8 source files: **exit 0**  
- Production Vite build: **exit 0** (44 modules; dist written)  
- Diff review: GRYPS / Triangora / Morea card bodies and `01`–`03` labels unchanged; no hero/nav/token edits  

---

## 4. Deployment record

| Field | Value |
|-------|--------|
| **Method** | `git push origin main` (Git-connected Vercel production) |
| **Commit** | `87700d52fb0de83cf95510a156a709a6b5e0bdeb` |
| **Deployment ID** | `dpl_9ryLcXKQpPCCgvCvnZQ7aX4SvkVX` |
| **Deployment URL** | https://portfolio-e7r04836g-hqemoreira-projects.vercel.app |
| **Production aliases** | https://henriquemoreira.eu · https://www.henriquemoreira.eu · https://portfolio-hqemoreira-projects.vercel.app · https://portfolio-git-main-hqemoreira-projects.vercel.app |
| **Target** | `production` |
| **Status** | **Ready** |
| **Timestamp** | 14 December 2026, **18:20:10 GMT+2** (created ≈ 19s before inspect at 18:20:29 local) |
| **Framework** | Vite · Node 24.x · existing `vercel.json` rewrites |

No domain, env, or hosting-architecture changes.

---

## 5. Live homepage verification

| Check | Result |
|-------|--------|
| Commercial Path entry visible | **Pass** — eyebrow “Commercial Expertise & Methodology” |
| Hierarchy | **Pass** — `capabilities` → `commercial-expertise` → `bid-case` → `work` (DOM tops ascending) |
| CTA | **Pass** — `/work/commercial-path` |
| Hero / headline | **Pass** — unchanged commercial identity + GRYPS primary CTA |
| Selected projects | **Pass** — “GRYPS leads. Triangora and Morea follow.” · `01` GRYPS · `02` Triangora · `03` Morea |
| No fourth prototype card | **Pass** |
| Monopati | **Pass** — still present after prototypes |
| HTTP `/` | **200** |

---

## 6. Live Commercial Path page verification

| Check | Result |
|-------|--------|
| `https://henriquemoreira.eu/work/commercial-path` | **HTTP 200** (was 404 pre-deploy) |
| Title | `Commercial Path — Professional expertise · Henrique Moreira` |
| Content | Origin, knowledge areas, five stages, demonstrates, purpose, limitations — renders |
| Visual identity | CaseShell + portfolio fonts/amber — preserved |
| Navigation | Site nav + `← Home` → `#commercial-expertise` + footer links work |
| Private offline claim | Present in body + telemetry |

---

## 7. Responsive checks (production)

| Viewport | Result |
|----------|--------|
| Desktop (~1280, prior Phase 8.1 + live) | Hierarchy and case page OK |
| Tablet **768** | Expertise CTA present; order OK; no horizontal overflow |
| Mobile **390** | Case page OK; no horizontal overflow |

---

## 8. Regression and privacy

| Check | Result |
|-------|--------|
| GRYPS → Triangora → Morea | Unchanged on live home |
| Monopati | Unchanged |
| `/cv`, `/work/gryps` | HTTP **200** |
| Sitemap contains `/work/commercial-path` | **Pass** |
| Private CP app / External Edition | **Not exposed** — narrative/case only; no lessons, CRA, cards, Blueprint, Memo, export pipeline |
| Console / private-leak scan on home | No CRA/Blueprint/lesson-id leakage in body text |

---

## 9. Outstanding issues

| Item | Severity | Notes |
|------|----------|-------|
| `docs/linkedin-banner/**` still untracked locally | Info | Intentionally **not** deployed |
| Phase 8.1 / 9 P2 polish items | P2 | Telemetry ice border, Work nav → `#work`, optional copy tweaks — **not** addressed in this release (per stop condition) |
| Phase 9 P1-2 CV mention of Commercial Path | Optional follow-up | Out of Phase 10 scope |

---

## 10. Stop confirmation

- Deployment completed and production verified.  
- No additional features, redesign, or follow-on development started.  
- No Private Commercial Path hosting or External Edition publishing.  

Awaiting owner review of this report.
