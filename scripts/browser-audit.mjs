import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const base = process.env.AUDIT_BASE_URL || 'http://127.0.0.1:4173';
const server = process.env.AUDIT_BASE_URL ? null : spawn('python3', ['-m', 'http.server', '4173', '--bind', '127.0.0.1', '--directory', 'out'], { stdio: 'ignore' });
await mkdir('work/browser-audit', { recursive: true });
const results = [], errors = [];
let browser;
try {
  for (let attempt = 0; attempt < 100; attempt++) {
    try { if ((await fetch(base)).ok) break; } catch { /* Wait for the local static server. */ }
    await new Promise((r) => setTimeout(r, 100));
  }
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  const pages = JSON.parse(await readFile('content/discovery.json'));
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
    await context.route('**/*', (route) => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    for (const { path } of pages) {
      const page = await context.newPage();
      const runtimeErrors = [];
      page.on('pageerror', (e) => runtimeErrors.push(e.message));
      await page.addInitScript(() => {
        window.__audit = { lcp: 0, cls: 0 };
        new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__audit.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__audit.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      });
      const response = await page.goto(base + path, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const metrics = await page.evaluate(() => ({ ...window.__audit, domInteractive: performance.getEntriesByType('navigation')[0].domInteractive, overflow: document.documentElement.scrollWidth > innerWidth + 1, scriptBytes: performance.getEntriesByType('resource').filter((e) => e.initiatorType === 'script').reduce((n, e) => n + e.transferSize, 0) }));
      const violations = audit.violations.map(({ id, impact, description, nodes }) => ({ id, impact, description, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) }));
      const serious = violations.filter((v) => ['serious', 'critical'].includes(v.impact));
      if (response.status() !== 200 || runtimeErrors.length || serious.length || metrics.overflow || metrics.cls > 0.1 || metrics.scriptBytes > 900_000) errors.push({ path, viewport: viewport.width, runtimeErrors, serious: serious.map((v) => v.id), metrics });
      results.push({ path, viewport, metrics, violations, runtimeErrors });
      if (['/stalk/', '/services/linkedin-ghostwriting/'].includes(path)) await page.screenshot({ path: `work/browser-audit/${path.split('/').filter(Boolean).join('-')}-${viewport.width}.png`, fullPage: true });
      await page.close();
    }
    const page = await context.newPage();
    await page.goto(base + '/');
    const trigger = page.getByRole('button', { name: 'Open map and accessibility navigation' });
    await trigger.click();
    await page.keyboard.press('Escape');
    if (!(await trigger.evaluate((e) => document.activeElement === e))) errors.push({ focusRestoration: false });
    if (!(await page.locator('html').getAttribute('data-motion') === 'paused')) errors.push({ reducedMotion: false });
    await page.close();
    await context.close();
    const animatedContext = await browser.newContext({ viewport, reducedMotion: 'no-preference' });
    const animatedPage = await animatedContext.newPage();
    await animatedPage.goto(base + '/');
    await animatedPage.waitForFunction(() => {
      const video = document.querySelector('video');
      return video && video.readyState >= 2 && !video.paused;
    });
    await animatedPage.getByRole('button', { name: 'Pause ambient motion', exact: true }).click();
    if (!(await animatedPage.locator('video').evaluate((video) => video.paused))) errors.push({ pauseControl: false });
    await animatedPage.getByRole('button', { name: 'Resume ambient motion', exact: true }).click();
    await animatedPage.waitForFunction(() => !document.querySelector('video').paused);
    if (viewport.width === 1440) await animatedPage.screenshot({ path: 'work/browser-audit/home-default-motion.png' });
    await animatedContext.close();
  }
  await writeFile('work/browser-audit/results.json', JSON.stringify({ results, errors }, null, 2));
  console.log(JSON.stringify({ checked: results.length, errors }, null, 2));
  if (errors.length) process.exitCode = 1;
} finally {
  await browser?.close();
  server?.kill();
}
