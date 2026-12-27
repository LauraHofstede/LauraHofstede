/* ====== CASE-CAPTIONS: bijschrift onder de afbeeldingen ======
 * Zet onder elke grote afbeelding of video (.case-image) een bijschrift: [01 alt-tekst]
 * (bij een video komt de tekst uit aria-label)
 * Het nummer telt vanzelf door (van boven naar beneden),
 * de tekst komt uit de alt van de <img>. Geen alt? Dan geen bijschrift.
 */
(function () {
  const imgs = document.querySelectorAll('.case-image img, .case-image video');
  let nr = 0;

  imgs.forEach(img => {
    const alt = img.getAttribute('alt') || img.getAttribute('aria-label'); // video: aria-label
    if (!alt) return;
    nr++;
    const label = `${String(nr).padStart(2, '0')} ${alt}`;

    // <img> in een <figure> zetten met een <figcaption> eronder
    const figure = document.createElement('figure');
    figure.className = 'case-figure';
    img.replaceWith(figure);
    figure.append(img);
    figure.insertAdjacentHTML('beforeend',
      `<figcaption class="case-caption">[${label}]</figcaption>`);
  });
})();
