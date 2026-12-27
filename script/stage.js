/* ====== STAGE: blokje trilt als het in het midden van je scherm komt ======
 * De IntersectionObserver kijkt alleen naar een smalle strook in het midden
 * van het scherm. Komt het blok daar, dan krijgt het .is-shaking (animatie in about.css).
 * Scroll je weg en weer terug, dan trilt hij opnieuw.
 */
(function () {
  const box = document.querySelector('.stage__box');
  if (!box || !('IntersectionObserver' in window)) return;

  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) box.classList.add('is-shaking');
      else box.classList.remove('is-shaking');
    });
  }, { rootMargin: '-45% 0px -45% 0px' }).observe(box);   // strook = middelste 10% van het scherm
})();
