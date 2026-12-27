




/* ====== hero en logo zoom + slide naar footer ====== */
const root     = document.documentElement;
const hero     = document.querySelector('.hero');
const footerEl = document.getElementById('footer');
const slot     = document.getElementById('footerLogoSlot');
const logoSvg  = document.querySelector('.bg-svg svg');

const START = 2.5;   // beginschaal in de hero
const END   = 1;     // schaal na de hero

const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), max);
const ease  = (t) => t * t * (3 - 2 * t);   // smoothstep

function updateLogo() {
  // alleen op pagina's met hero + logo (de homepage)
  if (!hero || !footerEl || !slot || !logoSvg) return;

  const vh = window.innerHeight;

  /* 1. hero: zoom 2.5 → 1 */
  const heroProgress = clamp(window.scrollY / hero.offsetHeight);
  let scale = START + (END - START) * heroProgress;
  let y = 0;

  /* 2. footer: slide + groter worden naar de slot */
  const footerTop = footerEl.getBoundingClientRect().top;
  const p = ease(clamp((vh - footerTop) / footerEl.offsetHeight));

  if (p > 0) {
    // breedte van de svg zonder transform (werkt wél voor svg)
    const baseWidth   = parseFloat(getComputedStyle(logoSvg).width);
    const slotWidth   = slot.getBoundingClientRect().width;
    const targetScale = slotWidth / baseWidth;

    // positie van het slot als de footer helemaal onderin beeld staat
    const slotCenterFinal =
      vh - footerEl.offsetHeight + slot.offsetTop + slot.offsetHeight / 2;
    const targetY = slotCenterFinal - vh / 2;

    scale = END + (targetScale - END) * p;
    y     = targetY * p;
  }

  root.style.setProperty('--logo-scale', scale.toFixed(3));
  root.style.setProperty('--logo-y', y.toFixed(1) + 'px');
}

window.addEventListener('scroll', updateLogo, { passive: true });
window.addEventListener('resize', updateLogo);
window.addEventListener('load', updateLogo);
updateLogo();














/* ====== Menu open/dicht ======  */
    (function () {
    const hamburger = document.querySelector('.hamburger');
    const menu      = document.querySelector('.menu');
    const backdrop  = document.querySelector('.backdrop');

    function setMenu(open) {
        document.body.classList.toggle('toonMenu', open);
        hamburger.classList.toggle('kruisje', open);
        hamburger.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-hidden', String(!open));
        menu.inert = !open;   // dicht menu: links niet bereikbaar met Tab
    }

    hamburger.addEventListener('click', () =>
        setMenu(!document.body.classList.contains('toonMenu'))
    );
    backdrop.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setMenu(false);
    });
    menu.querySelectorAll('a').forEach((link) =>
        link.addEventListener('click', () => setMenu(false))
    );
})();











// eigen cursor met pijltje + tekst
// Werkt op elk element met data-cursor="tekst", bijv.
//   homepage: introtekst → "More about me!"
//   work:     projecten  → "Naar case"
const cursor = document.getElementById('cursor');
const cursorAreas = document.querySelectorAll('[data-cursor]');
if (cursor && cursorAreas.length) {
  const cursorText = cursor.querySelector('span');

  // Volg de muis
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  // Tonen binnen een gebied, met de tekst van dat gebied
  cursorAreas.forEach((area) => {
    area.addEventListener('mouseenter', () => {
      cursorText.textContent = area.dataset.cursor;
      cursor.classList.add('active');
    });
    area.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}