import { readFile, writeFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = 'https://pearlinglim.com';
export const pages = JSON.parse(await readFile(new URL('../content/discovery.json', import.meta.url)));
export const forbidden = /\/(?:privatematter|studio|admin|access|reading-room|read|api|checkout|thanks)(?:\/|$)|[?#]|(?:workers\.dev|supabase)|(?:signature|token|expires)=/i;
export function validatePages(entries) {
  const paths = new Set();
  for (const page of entries) {
    if (!/^\/(?:[a-z0-9-]+\/)*$/.test(page.path) || forbidden.test(page.path)) throw new Error(`Unreviewed or private discovery path: ${page.path}`);
    if (paths.has(page.path)) throw new Error(`Duplicate path: ${page.path}`);
    if (!page.title || !page.description || !page.source) throw new Error(`Missing public metadata: ${page.path}`);
    if (page.title.length > 95 || page.description.length > 200) throw new Error(`Overlong metadata: ${page.path}`);
    paths.add(page.path);
  }
}
export const xml = (s) => s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
export async function generate(output = 'out') {
  validatePages(pages);
  for (const page of pages) {
    await access(resolve(page.source));
    // Deliberately never crawl APIs, glob public HTML or serialize article bodies.
    await access(resolve(output, `.${page.path}`, 'index.html'));
  }
  const llms = `# Pearling Lim\n\n> Official public directory for Pearling Lim, brand strategist, copywriter and ghostwriter; creator of Pearl’s Cove and Story Empowers.\n\nThis directory describes public resources. It does not grant reproduction rights or change crawler/model-training permissions.\n\n## Professional identity and public resources\n\n${pages.map((p) => `- [${p.title}](${root}${p.path}): ${p.description}`).join('\n')}\n\n## Elsewhere\n\n- [LinkedIn](https://www.linkedin.com/in/pearlinglim/): Professional profile.\n- [Story Empowers](https://www.storyempowers.com/): Independent newsletter.\n`;
  await writeFile(resolve(output, 'llms.txt'), llms);
  await writeFile(resolve(output, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Pearling Lim — Public writing and resources</title><link>${root}/</link><description>A directory feed of public resources by Pearling Lim. Not a chronological newsletter or member-content feed.</description><language>en</language><atom:link href="${root}/feed.xml" rel="self" type="application/rss+xml"/>${pages.map((p) => `<item><title>${xml(p.title)}</title><link>${root}${p.path}</link><guid isPermaLink="true">${root}${p.path}</guid><description>${xml(p.description)}</description></item>`).join('')}</channel></rss>\n`);
  await writeFile(resolve(output, 'public-resources.json'), JSON.stringify({ name: 'Pearling Lim', url: `${root}/`, resources: pages.map(({ path, title, description }) => ({ url: `${root}${path}`, title, description })) }, null, 2) + '\n');
  console.log(`Generated public-only llms.txt, RSS and resource directory for ${pages.length} reviewed pages.`);
}
if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) await generate();
