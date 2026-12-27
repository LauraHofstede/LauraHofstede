/* ====== CASE-HEADER ======
 * Vult <section class="case-header" data-case-header> automatisch in
 * met de gegevens uit cases.js, op basis van de pagina waar je bent.
 * Daarna (als de case die heeft) de overview-sectie en twee afbeeldingen (duo).
 *
 * Welke case? 1. data-case="..." op de section (als je die zet)
 *             2. anders de bestandsnaam: bva.html → "bva"
 */
(function () {
  const el = document.querySelector('[data-case-header]');
  if (!el) return;

  const fileName = location.pathname.split('/').pop().replace('.html', '');
  const key  = el.dataset.case || fileName;
  const data = CASES[key];

  if (!data) {
    console.warn(`case-header: geen gegevens gevonden voor "${key}" in cases.js`);
    return;
  }

  // de kopjes in de volgorde waarin ze naast elkaar staan
  // leeg of weggelaten in cases.js (bijv. client: '') = kopje wordt niet getoond
  const fields = [
    ['Deliverables', data.deliverables],
    ['Client',       data.client],
    ['Services',     data.services],
  ].filter(([, value]) => value && String(value).trim() !== '');

  el.innerHTML = `
    <h1 class="case-header__title">${data.title}</h1>
    <dl class="case-header__meta">
      ${fields.map(([label, value]) => `
        <div class="case-header__item">
          <dt>${label}</dt>
          <dd>${value}</dd>
        </div>`).join('')}
    </dl>

    <img class="case-header__image" src="${data.hero || data.image}" alt="${data.title}">
  `;

  // overview na de hero: korte uitleg + link naar de live site (als die er is)
  // alleen een knop als er echt een link is (leeg of '#' = geen knop)
  const hasLive = data.live && data.live.trim() !== '' && data.live.trim() !== '#';

  if (data.overview) {
    el.insertAdjacentHTML('afterend', `
      <section class="case-overview">
        <h2 class="case-overview__label">Overview</h2>
        <p class="case-overview__text">${data.overview}</p>
        ${hasLive ? `
          <a class="case-overview__live" href="${data.live}" target="_blank" rel="noopener">
            ${data.liveLabel || 'Visit the live site'}
            <span class="case-overview__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
            </span>
          </a>` : ''}
      </section>
    `);
    readEffect(document.querySelector('.case-overview__text'));
  }

  // twee afbeeldingen naast elkaar, na de overview (duo in cases.js)
  if (data.duo && data.duo.length) {
    const after = document.querySelector('.case-overview') || el;
    after.insertAdjacentHTML('afterend', `
      <section class="case-duo">
        ${data.duo.map(img => {
          // los pad ('img/..png') of { src, alt }
          const src = typeof img === 'string' ? img : img.src;
          const alt = typeof img === 'string' ? data.title : (img.alt || data.title);
          return `<img src="${src}" alt="${alt}" loading="lazy">`;
        }).join('')}
      </section>
    `);
  }

  document.title = `${data.title} | Laura Hofstede`;

  /* ---------- lees-effect ----------
   * Zet elke letter in een <span>. Tijdens het scrollen worden de letters
   * één voor één zwart: begint als de tekst onderin beeld komt (85%),
   * klaar als de onderkant van de tekst halverwege het scherm is. */
  function readEffect(text) {
    if (!text) return;

    // woorden bij elkaar houden zodat ze niet midden in een woord afbreken
    text.innerHTML = text.textContent.trim().split(/\s+/).map(word =>
      `<span class="word">${[...word].map(l => `<span class="letter">${l}</span>`).join('')}</span>`
    ).join(' ');

    const letters = text.querySelectorAll('.letter');
    let shown = 0, ticking = false;

    function update() {
      const r = text.getBoundingClientRect();
      const start = innerHeight * 0.85;        // top van de tekst hier → 0%
      const end   = innerHeight * 0.5;         // onderkant hier → 100%
      const p = Math.min(Math.max((start - r.top) / (start - end + r.height), 0), 1);
      const count = Math.round(p * letters.length);

      // alleen de letters aanpassen die veranderen
      for (let i = Math.min(shown, count); i < Math.max(shown, count); i++) {
        letters[i].classList.toggle('is-read', i < count);
      }
      shown = count;
      ticking = false;
    }

    addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    addEventListener('resize', update);
    update();
  }
})();
