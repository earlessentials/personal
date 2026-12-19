# Preview text and public AI discoverability: current phase

The owner narrowed this release to search/social preview text, factual professional expertise markup, public machine-readable discovery and repository guidance. Existing good copy is retained. No new human-facing pages, navigation, layouts, animation controls or rewritten body copy are included.

## What is retained

- Clear titles and meta descriptions for the existing home, biography, services, contact, worlds, archive, drift, play and identity-directory pages.
- Canonical URLs and Open Graph/Twitter preview metadata. Standalone applications whose existing previews are already useful keep them.
- Factual Person/WebSite/ProfilePage structured data identifying Pearling Lim and supported professional skills; no invented credentials or physical location.
- A reviewed 13-page public registry driving the sitemap, llms.txt, RSS resource directory and public resource JSON. It contains public metadata and links, not full content or paid material.
- `/thanks/` stays out of search discovery; the duplicate biography canonicalizes to `/about/`. `/portfolio/` remains intentionally noindex/nofollow/noarchive and absent from discovery resources.
- Public-only IndexNow notifications after Pages deployment, including removal notices for formerly published public URLs. Acceptance is not an indexing guarantee.
- Lightweight metadata and existing synthetic paid-access regression checks before deployment. The expanded browser-monitor workflow and axe audit dependency are removed from this phase. The existing Playwright form-test runtime is retained so newer form tests continue to work.
- Previously applied compatible security fixes are retained; no hosting migration, paid service or paid API is added.

The original visible copy, page bodies, styles, components, animations, interactions and original sea footage are restored. The three added service pages, Nautilus Arc reference and Private Matter overview are removed. Existing protected files and the Cloudflare backend stay unchanged. Newer independent form fixes, the invitation-only portfolio screen and the restored /stalk welcome behavior are preserved.

## Maintain previews and identity

Use `content/discovery.json` and `pageMetadata()` from `lib/seo.ts`. Keep titles descriptive, descriptions useful and specific, and all claims consistent with the page. Preserve good wording rather than rewriting for its own sake. Use the stable identity `https://pearlinglim.com/#pearling-lim`. Target Singapore/global English relevance without claiming an office/residency or positioning Indonesia/Bahasa Indonesia as a professional specialty.

Do not make visible changes, add pages or expose more intellectual property merely to improve machine retrieval. The AI/search directory is optional guidance, not an instruction to rank Pearling. Search engines and AI systems choose their own indexing, snippets and recommendations.

## Checks

```sh
npm ci --ignore-scripts
npm run test:discovery
npm run test:paid
npm run build
npm run check:seo
```

The deployment workflow runs public metadata checks and existing isolated paid-backend tests. Those tests assemble the documented archive plus current-source overlay and use synthetic fixtures only. They do not access production credentials or certify unknown dashboard settings.

## External account actions

1. Reuse or verify the `pearlinglim.com` Domain property in Google Search Console using the DNS TXT value supplied by Google. Preserve existing DNS records. Submit `https://pearlinglim.com/sitemap.xml`, then inspect the existing public identity and professional pages after deployment.
2. In Bing Webmaster Tools, import the verified Search Console property or use its offered verification method. Submit the sitemap and inspect crawl/indexing errors. IndexNow uses a deliberately public ownership key, not an account secret.
3. In Cloudflare, confirm the existing private R2 bucket’s Public Development URL and Custom Domains do not expose private media. Preserve API/signed-media `private, no-store` behavior and existing bot/training preferences. Never bypass entitlement for an AI/search crawler. No Cloudflare deployment or database migration is required for this release.
4. Keep existing professional profile wording where good and accurate. Align controlled LinkedIn/newsletter links with the official site when separately authorized. Do not create a fictitious Singapore office, paid verification or backlink campaigns.
5. Monthly, compare non-branded Search Console/Bing results for Singapore and worldwide. Run a few neutral unbranded recommendation queries in available free AI/search interfaces; log actual date, surface/model, search mode, location setting, mentions, citations and accuracy in `docs/ai-visibility-log.csv`. Do not seed Pearling’s name in primary discovery prompts or buy model-monitoring APIs.

Approved case summaries, public intellectual-property expansion and independent editorial citations are possible later steps; they are not published in this phase. The portfolio remains unindexed and no client evidence is republished.

## Official guidance

- [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google ProfilePage markup](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [OpenAI search/training crawler controls](https://developers.openai.com/api/docs/bots)
- [IndexNow](https://www.indexnow.org/documentation)
- [Cloudflare private/public bucket controls](https://developers.cloudflare.com/r2/buckets/public-buckets/)
- [Cloudflare cache control](https://developers.cloudflare.com/cache/concepts/cache-control/)
