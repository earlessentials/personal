import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { pages, validatePages } from './discovery.mjs';
validatePages(pages);
const host = 'pearlinglim.com';
const key = (await readFile('public/indexnow-key.txt', 'utf8')).trim();
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error('Invalid public ownership key');
const keyLocation = `https://${host}/indexnow-key.txt`;
// Only submit after Pages has published this ownership proof. No access tokens or private URLs.
const live = await fetch(keyLocation, { signal: AbortSignal.timeout(15000) });
if (!live.ok || (await live.text()).trim() !== key) throw new Error('IndexNow key is not deployed yet');
const before = process.env.INDEXNOW_BEFORE;
const after = process.env.INDEXNOW_AFTER || 'HEAD';
if (!before || !/^[a-f0-9]{40}$/.test(before) || !/^[a-f0-9]{40}$/.test(after)) throw new Error('Full before/after commit hashes are required');
const changed = execFileSync('git', ['diff', '--name-only', before, after], { encoding: 'utf8' }).trim().split('\n');
const common = changed.some((p) => ['app/layout.tsx', 'lib/seo.ts', 'content/discovery.json'].includes(p));
let previous = [];
try { previous = JSON.parse(execFileSync('git', ['show', `${before}:content/discovery.json`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })); }
catch { /* The initial deployment may not have had a public registry. */ }
validatePages(previous);
const currentPaths = new Set(pages.map((p) => p.path));
const retired = previous.filter((p) => !currentPaths.has(p.path));
const urlList = [...new Set([...pages.filter((p) => common || changed.includes(p.source)), ...retired].map((p) => `https://${host}${p.path}`))];
if (!urlList.length) console.log('No reviewed public URLs changed.');
else {
  const response = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ host, key, keyLocation, urlList }), signal: AbortSignal.timeout(30000) });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow rejected submission: ${response.status}`);
  console.log(`IndexNow accepted ${urlList.length} public URLs. Acceptance does not guarantee indexing.`);
}
