# Portfolio — Codebook

> Personal portfolio — person-first hero; Work: GRYPS → Triangora → Morea; mission briefs; quieter archives; Privacy/Terms; dark/Arctic-day theme.
> Stack: Vite + React + React Router · Inline styles + minimal `src/index.css` · Canvas constellation · Vercel Analytics · Vercel

---

## Public posture

- **Indexed:** this site + GRYPS (+ mission briefs). Earlier prototypes are linked with `rel="nofollow noreferrer"` and stay noindex on their own hosts. FORGE is private ops (noindex) — listed without a public login link.
- **Hierarchy:** Person-first hero → Work: GRYPS → Triangora → Morea → archives telemetry. No Grantemia PT. Signature instrument only under GRYPS Work block.
- **CTAs:** **Generate a Resilience Signature** / **Open prototype** — not Try/Buy/Visit. Prototypes are not a storefront.
- **SignatureInstrument:** Path A whitelist loop (`src/components/SignatureInstrument.jsx`; `GrypsDemo.jsx` re-exports) — Score 47 · Grade D; hero ~15s / full ~17s; reduced-motion static. Lazy-loaded.
- **Routes:** `/`, `/about`, `/work/gryps`, `/work/morea`, `/privacy`, `/terms`, 404.
- **Audience for GRYPS:** OT security / connectivity skill demonstration for hiring conversations, not a SaaS pitch deck.
- **Hiring spear:** CTA deep-links `https://gryps.vercel.app/#advisor` — name the **Resilience Signature** as the result. Morea is secondary educational context.
- **Systems over stamps:** Story credentials lead with systems practice + GRYPS build proof; SAP/Power BI/CRM/BW remain as Corporate Tools (secondary, no employer named). Loop copy: assess → score → rank → document; no email for initial Signature.
- **GitHub front door:** public `README.md` (posture + stack + how to run); architecture stays in this codebook. Proprietary `LICENSE` harmonized with sibling portfolio repos.
- **Stack honesty:** footer and README claim only technologies this repo uses (Vite · React · React Router · Vercel). Do not list Next.js / Neon / Resend / Cloudflare / GroqCloud unless they land in this tree.

### Changelog — 2026-11

- **2026-11-06:** Portfolio-first hero (no Signature in first viewport); Work order GRYPS → Triangora → Morea; Triangora live link only (GitHub private); HIRING_PROOF secondary updated.
- **2026-11-05 (maintain polish):** Locked hiring one-liner + 60s path in `src/copy.js`; Story/About/Contact synced; PRODUCT maintain rules (no stack wall; stack on case only); light-theme + phone theme-toggle polish.
- **2026-11-05:** Resilience Instrument redesign — hero brand + Signature instrument; constellation field; `/work/gryps` + `/work/morea` mission briefs; archives accordion; Arctic-day light tokens; theme persistence (`localStorage`); nav Work/About/Contact; then phone/tablet responsive pass.
- **2026-11-03 (Forge s26 / portfolio-s15):** Public copy uses **Morea**; earlier-prototypes hierarchy aligned with Forge registry. Hub stays skill-demo / no storefront.

### Changelog — 2026-10

- **2026-10-30:** Systems-over-stamps hiring sprint — Story credentials reframed; GRYPS Work loop + no-email note; About/`llms.txt` aligned.
- **2026-10-16 (Forge s25 / portfolio-s14):** Citation page `/about` (posture, preferred sources, non-commercial limits) + sitemap/`llms.txt` links.
- **2026-10-16 (Forge s24 / portfolio-s13):** AEO — `public/llms.txt` + homepage FAQPage JSON-LD (with existing Person) for answer-engine / rich-result readiness. Driven by Forge SEO/AEO control plane.

### Changelog — 2026-09

- **2026-09-18 (Forge s22 / portfolio-s11):** Professional cleanup journaled in Forge; Contact GitHub profile link; nav logo scrolls to top on home. Hub remains skill-demo (no storefront).
- **2026-09-18 (professional cleanup):** Removed Vite scaffold assets, unused Gryps video/PNG, unused `icons.svg`, unmounted `LycaonDemo`, and unused `api/gemini.js`. CTAs → Open prototype. GrypsDemo Score 47 · Grade D synced. Photo compressed (WebP/JPEG + lazy). Dependabot commit prefix fixed (`chore` + scope → `chore(deps):`). Privacy/Terms: no live AI API on this deployment; GrypsDemo disclosed as illustrative motion.
- **2026-09-18 (Forge s21):** GitHub owner URLs → `hqemoreira`. Hub remains under Forge `seo-geo-digest`; clicks ≠ visitors posture unchanged.
- **2026-09-18 (Forge s20):** CODEBOOK synced with Forge journals. Hub copy aligned to AI product / systems roles; GRYPS Live + Open prototype framing; Forge `seo-geo-digest` + clicks≠visitors clarity.
- Public README shipped as GitHub front door (posture + stack + how to run); architecture stays in this codebook.
- Proprietary LICENSE harmonized across the portfolio (same wording family as sibling repos).
- Active/indexed: Portfolio + GRYPS only. FORGE is private ops (noindex).
- Skill-demo framing; GrypsDemo Path A; Grantemia PT retired from public hierarchy.

---

## Stack decisions

| Concern | Choice | Why |
|---|---|---|
| Framework | Vite + React | Fast HMR, no build complexity |
| Routing | React Router | `/`, `/about`, `/work/gryps`, `/work/morea`, `/privacy`, `/terms`, 404 |
| Styling | Inline styles + minimal `index.css` (no Tailwind) | Tokens in `src/theme.js`; theme via prop drilling |
| Theme | `localStorage` key `hm-theme` + prop-drilled `theme` | Dark theater default; Arctic-day light |
| Canvas | RAF loop `useParticles` inside `Portfolio.jsx` | Shared visual language with LYCAON/GRYPS |
| Projects | GRYPS featured Live card; earlier prototypes in grid | Gryps owns Live; others are context |
| Legal | `/privacy` + `/terms` (EN) | EU AI Act + GDPR disclosures; footer-linked |
| Deployment | Vercel — `henriquemoreira.eu` | Auto-deploy from GitHub push |
| Analytics | `@vercel/analytics` | Cookieless |

---

## Theme system

No CSS variables. Theme state lives in `App.jsx` as `useState('dark')`. Every component receives `theme` as a prop. Colors are computed inline.

```jsx
// App.jsx
const [theme, setTheme] = useState('dark')
const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

return (
  <BrowserRouter>
    <Nav theme={theme} onToggleTheme={toggleTheme} />
    <Routes>
      <Route path="/" element={<Portfolio theme={theme} />} />
      <Route path="/privacy" element={<Privacy theme={theme} />} />
      <Route path="/terms" element={<Terms theme={theme} />} />
      <Route path="*" element={<NotFound theme={theme} />} />
    </Routes>
  </BrowserRouter>
)
```

---

## Copy house rules

- **UI language:** English only (spoken-languages section is biography, not UI locale).
- **Dashes:** em dash (—) for sentence breaks; middle dot (·) for coords/meta lists; hyphen for compounds.
- **Product names:** Showcase = GRYPS → Triangora → Morea. Shelved = Velu · Grantemia · Iraun · Lycaon · DisclAI. FORGE private. Oso not public (parked idea only).
- **FORGE:** personal/internal projects dashboard only — not a public product. Show `forge.henriquemoreira.eu (private — no public access)`; do not deep-link visitors to login.
- **Unmounted demos:** do not keep dead demo components in-tree; remove rather than leave for “maybe later.”

---

## Legal (Privacy + Terms)

Required public pages: **Privacy** and **Terms**, linked from the footer.

Must stay accurate (not legal advice):

- Maintainer framing: private individual / maintained by Henrique Moreira · Espoo, Finland · contact `hqe.moreira@gmail.com` (avoid “sole operator”)
- This deployment: **no live AI API route**. GrypsDemo is illustrative Path A motion (Score 47 · Grade D), not a live API call
- Classification: **limited-risk** under Regulation (EU) 2024/1689 — **not** minimal-risk
- Article 50: AI disclosed at the point of exposure; human oversight; no prohibited/high-risk claims; no automated decisions with legal or similarly significant effects
- Do **not** use a living “Last updated: …” date in legal chrome
- GDPR: categories, processors (Vercel, Analytics, Google Fonts), retention, rights
- Copyright footer: `© {year} Henrique Moreira · All rights reserved`

**When adding or changing AI surfaces (demos, API routes, labels), keep Privacy + Terms processor claims accurate in the same PR.**

Shared layout: `src/components/LegalShell.jsx`. Pages: `src/pages/Privacy.jsx`, `src/pages/Terms.jsx`.

---

## Particle canvas (`useParticles` in `Portfolio.jsx`)

70 particles in 3 tiers (6 alpha / 18 beta / 46 omega). Amber/teal colour split (`i % 8 === 0 ? 'teal' : 'amber'`). Connection lines drawn between alpha↔alpha and alpha↔beta within distance thresholds. Respects `prefers-reduced-motion` (static frame when reduced).

---

## Nav (`Nav.jsx`)

Fixed header with backdrop blur. HM symbol SVG logo on the left. Dark/light toggle button on the right (`aria-label` for theme).

---

## HMSymbol (`HMSymbol.jsx`)

SVG monogram — keep path data and brand colours unchanged unless explicitly redesigning the mark.

---

## Environment variables

| Variable | Where | Notes |
|---|---|---|
| *(none required)* | — | Local `npm run dev` needs no secrets. |
| `GROQ_API_KEY` | — | **Not used** by this repo (no AI route). Do not store unused provider keys in Vercel for this project. |

Theme and portfolio page itself need no client env vars.

---

## Ops scripts (optional)

`scripts/setup-product-domain.cjs` + `config/email.json` / `config/products.json` are Cloudflare Email Routing helpers for product domains. They read `CLOUDFLARE_API_TOKEN` from the environment only — never commit tokens. Not required to run the portfolio site.

---

## Cookies & ePrivacy

**Banner required: No.** No first-party cookies or localStorage. Theme is in-memory only. Vercel Analytics is cookieless. No consent banner.

| Key | Type | Class |
|---|---|---|
| *(none)* | — | — |
| Vercel Analytics (`@vercel/analytics/react`) | — | Cookieless |

No advertising trackers. Google Fonts load from Google CDN (IP visible to Google) — disclosed on `/privacy`. Vercel Analytics disclosed there as well.
