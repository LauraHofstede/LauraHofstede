/* ====== CASE-PROGRESS: verticale scroll-voortgang rechts ======
 * Een dunne lijn rechts in beeld met een bolletje dat meeschuift
 * naarmate je verder op de pagina scrollt.
 * Komt vanzelf op elke pagina met een case-header.
 */
(function () {
  if (!document.querySelector('[data-case-header]')) return;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="case-progress" aria-hidden="true">
      <span class="case-progress__line"></span>
      <span class="case-progress__dot"></span>
      <span class="case-progress__line"></span>
    </div>
  `);
  const bar = document.querySelector('.case-progress');

  let ticking = false;
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
    bar.style.setProperty('--p', p.toFixed(4));
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
})();
