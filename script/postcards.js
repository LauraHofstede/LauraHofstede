/* ====== POSTCARDS: foto's schuiven een voor een in beeld ======
 * De sectie is hoger dan het scherm; de inhoud blijft vast staan (sticky)
 * terwijl je scrollt. Elke foto krijgt zijn eigen stukje van die scroll
 * en schuift in dat stukje van rechts naar zijn plek op de stapel.
 * De eerste foto ligt er vanaf het begin al.
 * De tekst leest mee: één zin per foto. De zin bij de bovenste foto is zwart, de rest grijs.
 */
(function () {
  const section = document.querySelector('[data-postcards]');
  if (!section) return;
  const photos = [...section.querySelectorAll('.postcards__stack img')];
  if (!photos.length) return;

  // de eerste foto ligt er al; alleen de rest schuift erbij
  const moving = photos.slice(1);
  photos[0].style.setProperty('--p', 1);
  section.style.setProperty('--n', moving.length);  // voor de hoogte van de sectie (CSS)

  const ease = t => 1 - Math.pow(1 - t, 3);            // snel binnen, zacht landen

  // tekst: elke zin in een <span>; de zin waar je bent is zwart, de rest grijs
  const text = section.querySelector('.postcards__text p');
  let sentences = [];
  if (text) {
    const parts = text.textContent.trim().match(/[^.!?]+[.!?]+/g) || [text.textContent];
    text.innerHTML = parts.map(s => `<span class="sentence">${s.trim()}</span>`).join(' ');
    sentences = [...text.querySelectorAll('.sentence')];
  }

  let ticking = false;
  function update() {
    const r = section.getBoundingClientRect();
    const scrollable = section.offsetHeight - innerHeight;
    const progress = scrollable > 0 ? Math.min(Math.max(-r.top / scrollable, 0), 1) : 1;

    // alle foto's liggen er bij 85%; de laatste 15% blijft de hele stapel even staan
    const done = Math.min(progress / 0.85, 1);

    // foto i beweegt tussen i/n en (i+1)/n van die voortgang
    moving.forEach((img, i) => {
      const p = Math.min(Math.max(done * moving.length - i, 0), 1);
      img.style.setProperty('--p', ease(p).toFixed(3));
    });

    // één zin per foto: de zin hoort bij de foto die bovenop ligt
    // (wisselt zodra een nieuwe foto halverwege is)
    const top = Math.min(Math.floor(done * moving.length + 0.5), photos.length - 1);
    const active = Math.min(top, sentences.length - 1);
    sentences.forEach((s, i) => s.classList.toggle('is-active', i === active));
    ticking = false;
  }

  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();
