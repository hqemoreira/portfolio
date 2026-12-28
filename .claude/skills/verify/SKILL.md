---
name: verify
description: >-
  Checks a portfolio change on the hiring path and public copy rules. Use
  before finishing any change to homepage, Work, CV, or public portfolio
  behavior. Skip for docs-only or comment-only edits.
---

# Verify portfolio

Done means a hiring evaluator can complete the 60-second path. Read `PRODUCT.md`, `DESIGN.md`, and `SECURITY.md`.

## Loop

1. Run `npm run build`. If CV output changed, run `npm run build:cv`.
2. Start or preview the site. Walk Home → About → What I bring → Work → GRYPS prototype CTA.
3. Confirm GRYPS is first under Work, then Triangora, then Morea. FORGE is private only, with no public login link.
4. Try to break it: narrow screen, missing route, and CV download.
5. Confirm non-commercial copy. No employer name on the homepage, no SaaS/pricing, no AI-consultant identity.

If the site cannot start or the browser is unavailable, say what stayed unchecked.

## Report

```text
Verify:
- Ran: …
- Proved: …
- Broke / failed: …
- Unchecked: … (or none)
```
