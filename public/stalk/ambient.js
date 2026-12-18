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

const bookingDialog = document.getElementById('booking-dialog');
const bookingTrigger = document.querySelector('.booking-trigger');
if (bookingDialog && bookingTrigger) {
  bookingTrigger.addEventListener('click', event => { event.preventDefault(); bookingDialog.showModal(); });
  bookingDialog.querySelectorAll('.booking-choice').forEach(link => {
    link.addEventListener('click', () => bookingDialog.close());
  });
  bookingDialog.addEventListener('click', event => {
    const bounds = bookingDialog.getBoundingClientRect();
    if (event.target === bookingDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) bookingDialog.close();
  });
}
