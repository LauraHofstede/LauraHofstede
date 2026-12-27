/* ====== HORIZONTAAL SCROLLEN ======
 * Verticaal scrollen schuift een rij horizontaal op.
 * Werkt voor elke sectie op de pagina met deze opbouw:
 *
 *   <section data-hscroll>
 *     <div data-hscroll-sticky>        ← blijft vastgeplakt in beeld
 *       <div data-hscroll-track>…</div> ← schuift naar links
 *     </div>
 *   </section>
 *
 * Gebruikt op: index.html (Selected work) en archive.html.
 */
(function () {
  document.querySelectorAll('[data-hscroll]').forEach((section) => {
    const sticky = section.querySelector('[data-hscroll-sticky]');
    const track  = section.querySelector('[data-hscroll-track]');
    if (!sticky || !track) return;

    // hoe ver de track naar links moet schuiven
    const distance = () => Math.max(track.scrollWidth - sticky.clientWidth, 0);

    function setup() {
      // sectiehoogte = hoogte van het beeld + afstand die de track moet opschuiven
      section.style.height = `${distance() + sticky.offsetHeight}px`;
      update();
    }

    function update() {
      const scrollable = section.offsetHeight - sticky.offsetHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(Math.max(-section.getBoundingClientRect().top / scrollable, 0), 1);
      track.style.transform = `translate3d(${-progress * distance()}px, 0, 0)`;
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', setup);
    window.addEventListener('load', setup);
    new ResizeObserver(setup).observe(track);   // opnieuw rekenen als afbeeldingen laden
  });
})();
