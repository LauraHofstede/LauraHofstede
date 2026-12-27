/* ====== WORK-PAGINA ======
 * Bouwt de work-pagina op uit cases.js:
 *  - filterknoppen (All + de tags)
 *  - de genummerde lijst links
 *  - de projecten rechts
 *
 * Tijdens het scrollen wordt het project in het midden van het scherm
 * "actief": groot in beeld, met de titel links bold en groot.
 */
(function () {
  const filtersEl  = document.getElementById('workFilters');
  const listEl     = document.getElementById('workList');
  const projectsEl = document.getElementById('workProjects');
  if (!filtersEl || !listEl || !projectsEl) return;

  /* ---------- filters: moeten precies zo heten als de tags in cases.js ---------- */
  const FILTERS = ['All', 'UX/UI Design', 'Web Design', 'Development'];

  const cases = Object.entries(CASES).map(([key, c], i) => ({ key, nr: i + 1, ...c }));

  /* ---------- HTML maken ---------- */
  filtersEl.innerHTML = FILTERS.map((f, i) => `
    <button class="pill${i === 0 ? ' is-active' : ''}" type="button"
      data-filter="${f}" aria-pressed="${i === 0}">${f === 'All' ? 'All' : f}</button>
  `).join('');

  listEl.innerHTML = cases.map((c) => `
    <li data-key="${c.key}">
      <a href="${c.key}.html">(${c.nr}) ${c.title}</a>
    </li>
  `).join('');

  projectsEl.innerHTML = cases.map((c) => `
    <a class="work-project" href="${c.key}.html" data-key="${c.key}" data-cursor="Naar case">
      <img class="work-base" src="${c.image}" alt="${c.title}">
      <!-- hover: kleinere kopie in het midden -->
      <div class="work-hover" aria-hidden="true">
        <img class="work-dupe" src="${c.image}" alt="">
      </div>
      <ul class="work-tags">
        ${(c.tags || []).map((t) => `<li class="pill">${t}</li>`).join('')}
      </ul>
    </a>
  `).join('');

  const listItems = [...listEl.children];
  const projects  = [...projectsEl.children];

  /* ---------- actief project ---------- */
  let activeKey = null;

  function setActive(key) {
    if (key === activeKey) return;
    activeKey = key;
    projects.forEach((p)  => p.classList.toggle('is-active', p.dataset.key === key));
    listItems.forEach((li) => li.classList.toggle('is-active', li.dataset.key === key));
  }

  // het zichtbare project dat het dichtst bij het midden van het scherm staat
  const distToMiddle = (p) => {
    const r = p.getBoundingClientRect();
    return Math.abs(r.top + r.height / 2 - window.innerHeight / 2);
  };

  function updateActive() {
    let best = null;
    let bestDist = Infinity;
    projects.forEach((p) => {
      if (p.hidden) return;
      const dist = distToMiddle(p);
      if (dist < bestDist) { bestDist = dist; best = p; }
    });
    if (!best) return;

    // pas wisselen als het nieuwe project duidelijk dichterbij is
    // (voorkomt heen-en-weer flikkeren rond het omslagpunt)
    const current = projects.find((p) => p.dataset.key === activeKey && !p.hidden);
    const margin  = window.innerHeight * 0.08;
    if (current && current !== best && distToMiddle(current) - bestDist < margin) return;

    setActive(best.dataset.key);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateActive(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', updateActive);

  /* ---------- hover: kopie beweegt licht mee met de muis ---------- */
  projects.forEach((p) => {
    p.addEventListener('mousemove', (e) => {
      const r = p.getBoundingClientRect();
      // -1 (links/boven) tot 1 (rechts/onder)
      p.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 2 - 1).toFixed(3));
      p.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 2 - 1).toFixed(3));
    });
    p.addEventListener('mouseleave', () => {
      p.style.setProperty('--mx', 0);
      p.style.setProperty('--my', 0);
    });
  });

  /* ---------- klik op een titel links → project in beeld ---------- */
  listItems.forEach((li) => {
    li.querySelector('a').addEventListener('click', (e) => {
      const project = projects.find((p) => p.dataset.key === li.dataset.key);
      // eerste klik: naar het project scrollen. Is het al actief? Dan gewoon de case openen.
      if (li.classList.contains('is-active')) return;
      e.preventDefault();
      project.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  /* ---------- filteren ---------- */
  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const filter = btn.dataset.filter;

    filtersEl.querySelectorAll('[data-filter]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    cases.forEach((c, i) => {
      const show = filter === 'All' || (c.tags || []).includes(filter);
      projects[i].hidden  = !show;
      listItems[i].hidden = !show;
    });

    // terug naar boven: het eerste zichtbare project wordt actief
    activeKey = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const first = projects.find((p) => !p.hidden);
    if (first) setActive(first.dataset.key);
  });

  /* ---------- start: eerste project actief ---------- */
  if (projects[0]) setActive(projects[0].dataset.key);
})();
