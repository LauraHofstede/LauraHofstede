/* ====== SELECTED WORK ======
 * Maakt op de homepage een kaartje voor elke case uit cases.js
 * en zet die in <ul id="hTrack">, achter de titel "Selected work".
 * Elk kaartje linkt naar de case-pagina: sleutel "bva" → bva.html
 */
(function () {
  const track = document.getElementById('hTrack');
  if (!track) return;

  const cards = Object.entries(CASES).map(([key, c]) => `
    <li>
      <a href="${key}.html">
        <img src="${c.image}" alt="${c.title}">
        <div class="info">
          <h3>${c.title}</h3>
          ${c.description ? `<p>${c.description}</p>` : ''}
          ${c.tags?.length ? `<p class="tags">${c.tags.join(' · ')}</p>` : ''}
        </div>
      </a>
    </li>
  `).join('');

  track.insertAdjacentHTML('beforeend', cards);
})();
