// This is a simple visual gate, not server-side authentication.
// GitHub Pages serves the underlying portfolio files publicly.
(() => {
  'use strict';
  const sessionKey = 'pearling-portfolio-access-v1';
  const screen = document.getElementById('access-screen');
  const portfolio = document.getElementById('portfolio-content');
  const form = document.getElementById('access-form');
  const input = document.getElementById('access-key');
  const error = document.getElementById('access-error');
  const reveal = document.getElementById('access-reveal');
  const lock = document.getElementById('access-lock-again');
  function unlock(remember) {
    if (remember) { try { sessionStorage.setItem(sessionKey, 'unlocked'); } catch {} }
    input.value = '';
    screen.hidden = true;
    portfolio.hidden = false;
    lock.hidden = false;
    document.body.classList.remove('access-locked');
    const main = document.getElementById('main');
    main.setAttribute('tabindex', '-1');
    main.focus({ preventScroll: true });
    if (location.hash && !location.hash.startsWith('#project/')) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }
  reveal.addEventListener('click', () => {
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    reveal.textContent = visible ? 'Hide' : 'Show';
    reveal.setAttribute('aria-label', visible ? 'Hide access key' : 'Show access key');
    reveal.setAttribute('aria-pressed', String(visible));
  });
  input.addEventListener('input', () => {
    error.textContent = '';
    input.removeAttribute('aria-invalid');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value === 'OFFTHERECORD') {
      error.textContent = '';
      input.removeAttribute('aria-invalid');
      input.type = 'password';
      reveal.textContent = 'Show';
      reveal.setAttribute('aria-label', 'Show access key');
      reveal.setAttribute('aria-pressed', 'false');
      unlock(true);
    } else {
      error.textContent = 'That access key isn’t quite right. Please try again.';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      input.select();
    }
  });
  lock.addEventListener('click', () => {
    try { sessionStorage.removeItem(sessionKey); } catch {}
    location.reload();
  });
  try { if (sessionStorage.getItem(sessionKey) === 'unlocked') unlock(false); } catch {}
})();
