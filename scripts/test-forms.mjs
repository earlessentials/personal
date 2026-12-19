import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

// Every external request is intercepted: these tests never send real mail.
const base = 'http://127.0.0.1:4174';
const server = spawn('python3', ['-m', 'http.server', '4174', '--bind', '127.0.0.1', '--directory', 'out'], { stdio: 'ignore' });
let browser;
try {
  for (let attempt = 0; attempt < 100; attempt++) {
    try { if ((await fetch(base + '/contact/')).ok) break; } catch { /* Server startup. */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  browser = await chromium.launch({ headless: true });
  for (const width of [390, 1440]) {
    for (const path of ['/contact/', '/services/']) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      let submission;
      await context.route('**/*', async (route) => {
        const request = route.request();
        if (new URL(request.url()).origin === base) return route.continue();
        assert.equal(request.url(), 'https://formsubmit.co/pearling@storyempowers.com');
        assert.equal(request.method(), 'POST');
        submission = new URLSearchParams(request.postData());
        return route.fulfill({ contentType: 'text/html', body: '<h1>Mock provider verification</h1>' });
      });
      const page = await context.newPage();
      await page.goto(base + path);
      const form = page.locator(path === '/contact/' ? '.bottle-form' : '.collab-form');
      await form.locator('button[type=submit]').click();
      await form.locator('.field-error').first().waitFor();
      assert.equal(submission, undefined, 'Invalid forms must not send');
      await form.locator('[name=name]').fill('Synthetic form test');
      await form.locator('[name=email]').fill('test@example.com');
      if (path === '/contact/') {
        await form.locator('[name=intent]').selectOption('Just saying hello');
        await form.locator('[name=message]').fill('Synthetic test, intercepted locally.');
      } else {
        for (const name of ['project', 'whyMe', 'collaboration']) {
          await form.locator(`[name=${name}]`).fill('Synthetic test, intercepted locally.');
        }
      }
      await page.evaluate(() => {
        const nativeSubmit = HTMLFormElement.prototype.submit;
        HTMLFormElement.prototype.submit = function () {
          if (!this.isConnected) throw new Error('Form detached before submission');
          if (document.querySelector('.sent-message, .collab-sent')) throw new Error('Premature success');
          nativeSubmit.call(this);
        };
      });
      await form.locator('button[type=submit]').click();
      await page.getByRole('heading', { name: 'Mock provider verification' }).waitFor();
      assert.equal(submission.get('email'), 'test@example.com');
      assert.equal(submission.get('_replyto'), 'test@example.com');
      assert.equal(submission.get('_next'), 'https://pearlinglim.com/thanks/');
      assert.match(submission.get('_subject'), /Synthetic form test/);
      assert.notEqual(submission.get('_captcha'), 'false', 'Keep provider spam protection');
      console.log(`PASS ${path} at ${width}px: validation, connected POST, payload, redirect, no premature success`);
      await context.close();
    }
  }
  const context = await browser.newContext();
  await context.route('**/*', (route) => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  const page = await context.newPage();
  await page.addInitScript(() => { HTMLFormElement.prototype.submit = () => { throw new Error('Synthetic failure'); }; });
  await page.goto(base + '/contact/');
  const form = page.locator('.bottle-form');
  await form.locator('button[type=submit]').click();
  await form.locator('.field-error').first().waitFor();
  await form.locator('[name=name]').fill('Synthetic form test');
  await form.locator('[name=email]').fill('test@example.com');
  await form.locator('[name=intent]').selectOption('Just saying hello');
  await form.locator('[name=message]').fill('Retain this letter after failure.');
  await form.locator('button[type=submit]').click();
  await form.getByRole('alert').waitFor();
  assert.equal(await form.locator('[name=message]').inputValue(), 'Retain this letter after failure.');
  console.log('PASS local submission failure: accessible error and message retained');
  await context.close();

  const portfolio = await readFile('out/portfolio/index.html', 'utf8');
  const brief = portfolio.match(/<form[^>]*id="brief-form"[\s\S]*?<\/form>/)[0];
  assert.match(brief, /action="https:\/\/formsubmit.co\/pearling@storyempowers.com"/);
  assert.match(brief, /name="_next" value="https:\/\/pearlinglim.com\/thanks\/"/);
  assert.match(brief, /name="_template" value="table"/);
  assert.match(brief, /name="email" type="email"/);
  assert.doesNotMatch(brief, /name="_captcha" value="false"/);
  console.log('PASS portfolio: native form target, return URL, reply email and spam protection');
} finally {
  await browser?.close();
  server.kill();
}
