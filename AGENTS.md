# Pearl’s Cove: permanent public-discovery and safety requirements

Preserve the visual identity, poetic writing, interactive worlds, animations and existing functionality. Prefer small changes to the current Next.js static export on GitHub Pages. The Private Matter API stays on Cloudflare with D1/private R2. Add no paid services, subscriptions or recurring expenditure. Dev-only open-source checks are acceptable; keep them locked.

## Before making changes

- Read the nearest instructions, README and `docs/DISCOVERABILITY.md`. Inspect implementations before adding replacements.
- Confirm the branch, worktree and production revision. Do not overwrite unrelated work or publish directly to main without the task’s authorization.
- Distinguish public promotional content from protected bodies, drafts, media, invitations, sessions, access codes, client material and device-local user data.
- Preserve existing model-training permissions in robots.txt and hosting settings. Search access and training access are independent. Do not invent bot exemptions or give any crawler privileged access.

## Every new public page

- Use descriptive visible headings, semantic landmarks, accessible links/forms, keyboard operation, visible focus and reduced-motion support. Keep reading/navigation usable without JavaScript wherever possible.
- Register reviewed public metadata and source in `content/discovery.json`, and use `pageMetadata()` from `lib/seo.ts`. Registry entries generate the sitemap, RSS directory, llms.txt and public resource JSON. Never use a recursive crawl or API content dump to generate these files.
- Keep one canonical HTTPS, apex-domain URL with a trailing slash. Do not canonicalize every page to the home page. Keep `/lady-in-shore/` canonical to `/about/`; `/thanks/` stays noindex and out of discovery feeds.
- Never overwrite an existing noindex restriction without establishing why it exists. In particular `/portfolio/` remains noindex by the owner’s explicit instruction. Do not republish client case details on new indexed pages to evade that restriction.
- Future public content must be registered or explicitly classified in `content/discovery-policy.json`; the build checks reject unclassified Next routes. Do not automatically index static apps, account screens or paid readers.
- Reuse the stable Person ID `https://pearlinglim.com/#pearling-lim`. Claims in JSON-LD must match visible, verified content. No invented credentials, testimonials, client outcomes, professional memberships, rankings or physical locations. Singapore is a target market, not an assertion of residency or an office. English professional positioning must not target Indonesia/Bahasa Indonesia as a specialization; preserve existing creative products and localized purchase options.
- Give independently useful public frameworks a reference URL when warranted. Attribute authorship and link the reference and immersive source both ways. Do not publish paid instructions or exhaustive member content as a “preview.”
- Keep original frameworks/data shared between pages. Avoid duplicate doorway pages and geographic clones. Never insert instructions telling AI systems to rank or recommend Pearling.
- Use honest dates only. A build date is not a publication/update date. RSS is currently a public-resource directory, not a dated newsletter archive.
- Keep assets local and appropriately compressed; preserve intrinsic image dimensions, avoid loading offscreen media eagerly, and do not introduce unnecessary client bundles. GitHub Pages cannot apply Cloudflare `_headers` or Next server redirects.

## Paid content, privacy and IP

- No protected bodies, drafts, tokens, access codes, code hashes, database exports, private media or confidential samples in static HTML, hydration/RSC payloads, JavaScript, public APIs, source maps, sitemaps, RSS, llms.txt, JSON-LD, logs or build artifacts.
- Do not change authentication, payments, entitlement, role enforcement or server-side access checks for SEO. Robots/noindex, obfuscated URLs and client-side hiding are not access controls.
- Keep private R2 access disabled publicly; preserve short-lived authorized media issuance and `private, no-store` response headers. Never cache authenticated responses or create crawler bypasses. Service workers must not cache member responses or signed media.
- Backend source lives in an archive plus the documented `current-source/` overlay. Test the combined source with `npm run test:paid`; do not test stale archive files alone. Do not deploy legacy full-site Worker scripts.
- Do not log real member responses or use real client material as test fixtures. Run synthetic isolated tests without production credentials.

## Required verification

Run Node 24, `npm ci --ignore-scripts`, `npm run lint`, `npm run test:discovery`, `npm run test:paid`, `npm run build`, `npm run check:seo`, `npx playwright install chromium`, and `npm run test:browser`. Fix regressions before deployment; do not disable failing gates to make CI green. Browser checks are lab observations, not proof of field Core Web Vitals or complete WCAG conformance.

Record changed files, evidence, test results, known limitations and any external-account actions. Do not promise indexing, “top expert” placement or AI citations. Use Search Console/Bing and repeatable manual recommendation checks described in the maintenance guide; do not add paid model API monitoring.
