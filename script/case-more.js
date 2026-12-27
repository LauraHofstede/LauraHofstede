/* ====== CASE-MORE: case-footer + "meer projecten" onderaan elke case ======
 * Eerst de case-footer: titel, klant, jaar en skills van DEZE case
 * (year en skills in cases.js; geen skills? dan de tags).
 * Daaronder een rij met afbeeldingen van alle ANDERE cases.
 *
 * De rij staat onder de case, net boven de footer. Het midden is het hoogst,
 * naar de zijkanten toe lopen ze af als een boog.
 * Hover: alleen die kaart gaat omhoog en wordt breder.
 *
 * Komt vanzelf op elke pagina met een case-header.
 */
(function () {
  const header = document.querySelector('[data-case-header]');
  const main   = document.querySelector('.page main');
  if (!header || !main || typeof CASES === 'undefined') return;

  const current = header.dataset.case ||
    location.pathname.split('/').pop().replace('.html', '');
  const data   = CASES[current];
  const others = Object.entries(CASES).filter(([key]) => key !== current);

  // case-footer van deze case
  if (data) {
    const skills = data.skills || data.tags || [];
    main.insertAdjacentHTML('beforeend', `
      <section class="case-end">
        <h2 class="case-end__title">${data.title}</h2>
        ${data.client && data.client.trim() ? `<p class="case-end__client">${data.client}</p>` : ''}
        ${data.year ? `<p class="case-end__year">${data.year}</p>` : ''}
        ${skills.length ? `
          <ul class="case-end__skills">
            ${skills.map(s => `<li class="pill">${s}</li>`).join('')}
          </ul>` : ''}
      </section>
    `);
  }

  if (!others.length) return;

  // afstand tot het midden: 0 = midden, 1 = buitenste kaart
  const mid = (others.length - 1) / 2;
  const d = i => (mid === 0 ? 0 : Math.abs(i - mid) / mid).toFixed(2);

  main.insertAdjacentHTML('beforeend', `
    <section class="case-more" aria-label="Meer projecten">
      <ul class="case-more__row">
        ${others.map(([key, c], i) => `
          <li style="--d:${d(i)}">
            <a href="${key}.html">
              <span class="case-more__title">${c.title}</span>
              <img src="${c.image}" alt="${c.title}" loading="lazy">
            </a>
          </li>`).join('')}
      </ul>
    </section>
  `);
})();
