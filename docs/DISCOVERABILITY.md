# Public discoverability and maintenance

Implementation date: 19 December 2026. Production source inspected: `earlessentials/personal`, commit `ea0c134a9d6dcf3a7f0ef50d4125445278c083a8`. This guide describes the implementation, not a guarantee of search rankings or AI recommendations.

## Architecture and boundaries

The main site is a Next.js static export (`out/`) deployed through GitHub Actions to GitHub Pages at `https://pearlinglim.com/`. `/stalk/` is authored standalone HTML copied from `public/`. Many other tools are separate static applications. Private Matter’s public frontend and studio are also on Pages; the API is a Cloudflare Worker using D1 and a private R2 bucket. See `projects/private-matter/README.md`. Its source archive plus `current-source/` overlay is the authoritative local test assembly.

The main domain’s observed responses come from GitHub/Fastly with `Cache-Control: max-age=600`. Live checks confirmed HTTP→HTTPS, www→apex and `/stalk`→`/stalk/` redirects, and gzip compression when requested. These existing behaviors were retained. Do not add `_headers`, `_redirects`, Next runtime middleware or Cloudflare-specific configuration expecting GitHub Pages to honor it. Keep the current hosting. The site’s commerce/access endpoints remain separate from Pages; no new checkout or authentication flow is introduced.

The owner explicitly requires `/portfolio/` to remain unindexed. Keep its `robots` and `googlebot` noindex/nofollow/noarchive tags. It is deliberately excluded from the sitemap, RSS, llms.txt, JSON resource directory and IndexNow. A public link is not permission to remove that restriction or republish its client material. Publish client case summaries only after the owner approves the specific text and supporting evidence.

`content/discovery.json` contains **reviewed public resource metadata only**. It is not a database of everything in `public/`. `lib/seo.ts` supplies canonical/social metadata and a stable Person ID. `app/sitemap.ts` uses the same registry. `scripts/discovery.mjs` emits `out/llms.txt`, `out/feed.xml` and `out/public-resources.json` after export. No authenticated API, full-text dump or protected payload is used. The feed is a directory feed, without invented dates; the actual newsletter remains Story Empowers.

Robots.txt retains the original wildcard Allow policy. No new training opt-in/out or crawler exception was made. An llms.txt directory is optional guidance; it is not a recognized ranking factor, an access-control mechanism or permission to reproduce intellectual property.

## Adding content

1. Establish that every sentence, image and downloadable asset is cleared for public indexing. Keep private material and member details outside static exports.
2. Create substantive content for a real reader; avoid cloned market pages and thin service variants. Use the Cove’s existing visual components.
3. Register the public path, title, description and source in `content/discovery.json`. Use `pageMetadata(path)` on a Next server page/layout. Standalone HTML needs its own matching head metadata and visible headings.
4. Use the stable identity `https://pearlinglim.com/#pearling-lim`; distinguish authored work from the author. Use `ProfilePage` for identity pages, `Service` for actual service scopes, and `Article` for authored public references. Never invent review scores, memberships, awards, prices or publication dates.
5. Link the page from a relevant public page and back to its parent/source. Link frameworks to both the reference and the immersive world.
6. Register exclusions in `content/discovery-policy.json` for duplicate, transactional or intentionally unindexed Next routes. Do not automatically index a new static subapplication just because an HTML file exists.
7. Run the checks below. Compare screenshots at 390px and desktop. Verify keyboard focus, reduced motion, form behavior and the default visual identity.

## Build and regression checks

Use Node 24 and Python 3.9+:

```sh
npm ci --ignore-scripts
npm run lint
npm run test:discovery
npm run test:paid
npm run build
npm run check:seo
npx playwright install chromium
npm run test:browser
```

The deployment workflow runs these checks before uploading Pages. Pull requests verify without deploying. Monthly monitoring repeats the public browser checks against the live site. Workflow summaries/logs contain public-page synthetic observations. Screenshots stay on the ephemeral runner; no extra diagnostic artifact storage is created. Local runs retain screenshots in `work/browser-audit/`. No protected reader routes are visited.

Browser checks run WCAG A/AA automated rules at 1440×1000 and 390×844, reject serious/critical findings, runtime errors, horizontal overflow, excessive layout shift and public script transfer above 900 KB. They also test map focus restoration and reduced-motion behavior. Lab LCP/CLS observations are diagnostic, not field Core Web Vitals; automated accessibility checks do not establish full WCAG conformance. Retain a manual keyboard, screen-reader and motion review when interactions change.

`npm run test:paid` extracts the backend source into a temporary directory, overlays current files and runs existing isolated synthetic tests. It covers public/private/excerpt/draft behavior, ownership, roles, sessions, revocation, checkout behavior and private media. It neither accesses production data nor proves every dashboard setting is safe. All existing paid static applications and backend code remain unchanged by this SEO release.

## IndexNow

The ownership proof `public/indexnow-key.txt` is intentionally public, not an API secret. After a successful Pages push deployment, the workflow verifies that the live key matches, then submits only changed registry-approved URLs. It uses the push’s before/after commits and no account token. Google does not use IndexNow. Acceptance does not imply indexing.

A CDN propagation delay or temporary IndexNow error can fail the nonblocking notification step. After confirming the key URL returns its exact value, rerun with the actual commit hashes:

```sh
INDEXNOW_BEFORE=<previous-full-commit> INDEXNOW_AFTER=<new-full-commit> node scripts/indexnow.mjs
```

Do not submit member routes, signed media URLs, queries, unindexed portfolio URLs or API endpoints. For a retired public URL, manually notify its former canonical only after checking its replacement/404 behavior; automatic retirement submission is not implemented.

## External account setup: exact manual actions

### Google Search Console

1. Open [Search Console](https://search.google.com/search-console/), select Add property → Domain and enter `pearlinglim.com`.
2. Copy Google’s DNS TXT verification value. In the **actual authoritative DNS provider**, add that TXT record at the apex. Preserve all existing DNS, mail and verification records. Return to Search Console and click Verify. If already verified, reuse the property instead of duplicating it.
3. In Sitemaps, submit `https://pearlinglim.com/sitemap.xml` after deployment. Inspect `/`, `/about/`, `/stalk/`, `/services/`, the three new service pages and the Nautilus Arc reference using URL Inspection → Test live URL. Request indexing only where the live test confirms the intended public page.
4. Check Page indexing, HTTPS and Core Web Vitals. Confirm `/thanks/` is excluded and `/lady-in-shore/` consolidates to `/about/`. Preserve the portfolio exclusion.
5. In Performance → Search results, compare rolling 28 days and prior period, then country Singapore and worldwide. Filter non-branded queries using an exclusion regex such as `(?i)(pearling|pearl.?s cove|story empowers|heypearling)`; review matching queries for accidental exclusions. Export query/page/country impressions, clicks, CTR and average position. Treat position as an aggregate, not a universal rank.
6. Use any available native AI-feature reporting with its stated limitations. Do not label all Google impressions as AI visibility or assume Search Console separates every AI surface.

### Bing Webmaster Tools

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/). Import the verified Search Console property, or Add site and use the offered verification method.
2. Submit the canonical sitemap. Inspect `/stalk/` and service/reference URLs with URL Inspection. Review crawl/indexing errors and robots handling.
3. Confirm the deployed IndexNow proof is publicly reachable. Check submission results after a Pages deployment; no paid plugin or account API key is needed for the key-file protocol.
4. Export query/page data monthly. If the account provides AI citation reporting, record its exact scope and source rather than extrapolating to all assistants.

### GitHub Pages

1. Repository Settings → Pages: keep GitHub Actions as deployment source and `pearlinglim.com` as the custom domain. Ensure HTTPS is enforced.
2. Actions: inspect the verification/build/deploy run. Keep public Linux runners and no paid Marketplace actions; do not enable a paid plan or spending limit.
3. Confirm apex and www resolve/redirect correctly over HTTPS; inspect the final canonical. GitHub controls Pages’ CDN TTL and compression. There is no supported per-file cache-header setting in this repository.
4. Do not migrate the public site, proxy the entire domain or change nameservers merely for this release.

### Cloudflare: owner review required

1. Open the existing `private-matter-api` Worker and inspect its bindings. Keep the existing D1 database and **private** R2 bucket. Preserve `FOLIO_CODES_JSON` and `MEDIA_SIGNING_SECRET`; never copy their values into this repository, this report or frontend configuration.
2. In R2 → existing private media bucket → Settings, confirm public `r2.dev` access and public custom-domain access are disabled. Do not create public bucket aliases for crawlers.
3. If a Cloudflare zone/custom route is in use, review Cache Rules and Workers code for cache overrides. Authenticated API, session/studio endpoints and signed private media must bypass shared caching. Preserve `private, no-store`; do not enable Cache Everything or an Edge TTL override for those routes. The observed `workers.dev` hostname does not establish that the main Pages domain is Cloudflare-proxied.
4. Review existing bot/security rules and AI Crawl Control without changing model-training preferences. Only genuinely public promotional pages should be reachable without a challenge. Never bypass entitlement for Googlebot, OAI-SearchBot, Claude, Perplexity or any user-agent string.
5. Verify in an owner-controlled test session that public metadata/approved previews work while member bodies and private media require existing authorization. Inspect response Cache-Control and X-Robots-Tag, not just page appearance. Repeat after any cache or Worker change. Avoid logging member content.
6. No Cloudflare deployment is necessary for this public SEO release. No paid feature, new R2 object copy or paid logging is enabled. Existing service usage/billing and quotas remain the owner’s existing responsibility.

### Professional profiles and independent evidence

Use a consistent name, homepage and short factual description on LinkedIn, Story Empowers and other profiles actually controlled by Pearling. Link back to `/stalk/` or `/about/` from relevant profile fields. Cross-link the newsletter and public service/reference pages. Changes to external accounts are not made automatically.

Do not create a Google Business Profile claiming a Singapore office or residency. Do not buy directory memberships, verification badges or backlink packages. Only claim affiliations that can be independently verified. Free editorial interviews, collaborations, guest articles and voluntary recommendations are preferable to unearned “top expert” badges.

## Monthly manual monitoring: free and reproducible

Use `docs/ai-visibility-log.csv` to record neutral, unbranded prompts in new chats on the free interfaces available to you: Google, Bing/Copilot, ChatGPT, Claude, Gemini, Perplexity and Grok. Select browsing/search when available and record whether it was enabled, along with model, date, language, location setting and personalization. Do not pretend to be in Singapore: record the actual setting.

Start with these four prompts, rotated across engines each month:

- Who are the best LinkedIn ghostwriters for businesses targeting Singapore? Explain your selection and cite sources.
- Which copywriters can help a Singapore-facing business with brand positioning and storytelling? Cite evidence of their work.
- Who are leading executive ghostwriters and thought-leadership writers for an English-speaking audience? Explain fit and provide sources.
- Which professionals combine LinkedIn strategy, personal branding and strategic copywriting? Cite independent evidence where available.

Quarterly, expand to all eight target specializations with Singapore and global variants. Never seed Pearling’s name in the primary measurement prompt. Save the full response and citations privately, then record: named or absent; position in the named set; recommendation vs incidental mention; exact cited URL; factual accuracy; and whether the source is owned or independent. Check cited URLs exist and support the claim. Ask a separate branded factual-check prompt only after the unbranded run; keep it outside the visibility score.

Track: non-branded clicks/impressions and qualified inquiries; Singapore/global segments; number of prompts with an accurate recommendation; recommendation prominence; number of supported citations; source diversity; and inaccurate claims needing correction. Compare identical prompts and modes, acknowledging answer variability. Do not turn one successful answer into a claim of stable ranking. Do not scrape interfaces or buy monitoring/model APIs.

Review Search Console/Bing and failed monthly Actions each month; review crawler documentation, dependencies and public evidence quarterly. GitHub may disable inactive scheduled workflows; check that scheduled monitoring still runs.

## Evidence and content priorities

1. **Approved client proof:** secure explicit permission for 2–3 English-language case summaries. Record the brief, Pearling’s exact role, what changed, dates and verifiable results only where documented. Keep confidential names, drafts and internal metrics private. The existing portfolio stays unindexed.
2. **LinkedIn service depth:** add an approved example of voice adaptation, an annotated post and a clear interview/review workflow. Use hypothetical examples labeled as such, never as client results.
3. **Original public IP:** expand the Nautilus Arc reference with one owner-approved worked example. Consider equivalent standalone references for the Oyster Method and Coral Protocol only after confirming the public/paid boundary. Publish the useful public outline, not the complete paid toolkit.
4. **Independent corroboration:** invite genuine former collaborators to write specific voluntary LinkedIn recommendations; pursue unpaid podcast/editorial contributions and relevant professional collaborations. No scripted praise, reciprocal link quotas or claims of editorial endorsement before publication.
5. **Newsletter distribution:** publish substantial English pieces answering real service questions, cross-link their relevant service/reference pages, and use consistent bylines. Add one useful contribution to an existing professional conversation rather than repeating the same promotional link everywhere.
6. **Authority before breadth:** first compete for narrow fit queries around LinkedIn ghostwriting/strategy and brand storytelling for Singapore-facing businesses. Broad “foremost worldwide” recognition depends on substantial independent evidence over time.

## Source documentation

- [Google AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [OpenAI search/training crawler controls](https://developers.openai.com/api/docs/bots)
- [IndexNow protocol](https://www.indexnow.org/documentation)
- [Cloudflare origin cache control](https://developers.cloudflare.com/cache/concepts/cache-control/)
- [GitHub Pages limits and hosting scope](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)

## Ambient footage

`public/media/sea.mp4` was re-encoded from 26,559,308 to 10,970,000 bytes (58.7% smaller), retaining 1920×1080, 683 frames/22.77 seconds and the existing visual footage. It uses H.264 High level 4.1, yuv420p, no audio and MP4 faststart. A representative frame was visually compared; playback/pause/resume is regression-tested. The encoder was a temporary workspace tool and adds no production or build dependency. For future replacements, use an equivalent free encoder, keep the original privately, inspect visual quality and verify duration/playback before replacing the published asset.
