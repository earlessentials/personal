import { readFile, appendFile } from 'node:fs/promises';
let report;
try { report = JSON.parse(await readFile('work/browser-audit/results.json')); }
catch { console.log('Browser report was not generated; inspect the failed verification step.'); process.exit(0); }
const lines = ['## Public discoverability checks', '', `Checked ${report.results.length} public page/viewport combinations; ${report.errors.length} failures.`, '', '| Page | Viewport | Lab LCP (ms) | Lab CLS | JS transfer (KB) | Axe findings |', '|---|---:|---:|---:|---:|---:|'];
for (const r of report.results) lines.push(`| ${r.path} | ${r.viewport.width} | ${Math.round(r.metrics.lcp)} | ${r.metrics.cls.toFixed(3)} | ${Math.round(r.metrics.scriptBytes / 1000)} | ${r.violations.length} |`);
lines.push('', 'Local lab observations are not field Core Web Vitals or a complete accessibility certification. No diagnostic artifact storage or paid monitoring API is used.');
const summary = lines.join('\n') + '\n';
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
