// Gentle pointer parallax, confined to the decorative background.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const drifters = [...document.querySelectorAll('.drifter')];
  let queued = false;
  document.addEventListener('pointermove', event => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      const x = event.clientX / innerWidth - .5;
      const y = event.clientY / innerHeight - .5;
      drifters.forEach((el, index) => {
        const depth = 10 + index * 3;
        el.style.setProperty('--dx', `${x * depth}px`);
        el.style.setProperty('--dy', `${y * depth}px`);
      });
      queued = false;
    });
  }, {passive: true});
}
