/* ====== LAYOUT: menu + footer op elke pagina ======
 * Zet de hamburgerknop, het menu en de footer op de pagina,
 * zodat je ze maar op één plek hoeft aan te passen.
 *
 * Nodig in de HTML: <div class="page"> … </div> rond de inhoud.
 * Laad dit script vóór script/script.js.
 */
(function () {
  const page = document.querySelector('.page');
  if (!page) {
    console.warn('layout.js: geen <div class="page"> gevonden');
    return;
  }

  /* ---------- links: hier aanpassen ---------- */
  const menuLinks = [
    { href: 'index.html',         label: 'Home' },
    { href: 'work.html',          label: 'Work' },
    { href: 'archive.html',       label: 'Archive' },
    { href: 'about.html',         label: 'About me' },
    { href: 'contact.html', label: 'Contact' },
  ];
  const footerLinks = [
    { href: 'work.html',            label: 'Projects' },
    { href: 'about.html',           label: 'About' },
    { href: 'mailto:l.laurahofstede@gmail.com', label: 'Contact' },
  ];
  const socialLinks = [
    { href: 'https://www.linkedin.com/in/laura-hofstede-76ab05325', label: 'LinkedIn' },
    { href: 'https://github.com/LauraHofstede',      label: 'Github' },
    { href: 'https://www.behance.net/laurahofstede/projects', label: 'Behance' },
  ];

  /* huidige pagina, bijv. "about.html" */
  const current = location.pathname.split('/').pop() || 'index.html';
  const isCurrent = (href) => (href === current ? ' aria-current="page"' : '');

  const linkList = (links, external = false) => links.map(({ href, label }) =>
    `<li><a href="${href}"${isCurrent(href)}${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a></li>`
  ).join('');

  /* ---------- hamburgerknop ---------- */
  document.body.insertAdjacentHTML('afterbegin', `
    <header>
      <nav>
        <button class="hamburger" id="hamburger"
          aria-label="Menu" aria-expanded="false" aria-controls="menu">
          <span></span><span></span><span></span>
        </button>
      </nav>
    </header>
  `);

  /* ---------- logo bovenaan (niet op de homepage) ----------
   * Staat er een <div data-site-logo> op de pagina, dan komt het logo daar
   * (zoals op archive). Anders bovenaan de pagina, gecentreerd.
   *
   * Het logo staat vast bovenin beeld:
   *  - naar beneden scrollen → logo schuift weg naar boven
   *  - een stukje omhoog scrollen → logo komt terug
   *  - <body data-logo-stay> → logo blijft altijd staan (zoals op archive)
   * .site-logo-space houdt de ruimte vrij waar het logo bovenaan staat. */
  const isHome = document.querySelector('.bg-svg') !== null;
  const noSiteLogo = document.querySelector('[data-no-site-logo]') !== null;   // pagina met eigen logo (work)
  if (!isHome && !noSiteLogo) {
    // lege ruimte op de plek van het logo
    const space = '<div class="site-logo-space"></div>';
    const logoSlot = document.querySelector('[data-site-logo]');
    if (logoSlot) logoSlot.outerHTML = space;
    else page.insertAdjacentHTML('afterbegin', space);

    // het logo zelf direct in <body>, zodat het overal vast bovenin kan staan
    document.body.insertAdjacentHTML('afterbegin', `
      <a class="site-logo" href="index.html" aria-label="Naar de homepage">
        <img src="img/brand.svg" alt="Laura">
      </a>`);

    const logoEl = document.querySelector('.site-logo');
    let lastY = window.scrollY;

    // <body data-logo-stay>: logo blijft altijd staan, verdwijnt niet bij scrollen (archive)
    const logoStays = document.body.hasAttribute('data-logo-stay');

    if (!logoStays) window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 5) return;           // kleine trillingen negeren
      const goingDown = y > lastY;
      const pastTop   = y > logoEl.offsetHeight * 2;  // bovenaan altijd zichtbaar
      logoEl.classList.toggle('is-hidden', goingDown && pastTop);
      lastY = y;
    }, { passive: true });
  }

  /* ---------- footer ----------
   * Op de homepage schuift het grote logo zelf de footer in (script.js),
   * dus blijft het vak daar leeg. Op andere pagina's staat het logo er gewoon in. */
  const logo = isHome ? '' : '<img class="footer-logo" src="img/brand.svg" alt="">';

  page.insertAdjacentHTML('beforeend', `
    <footer class="footer" id="footer">
      <div class="footer-top">
        <p class="footer-title">UX, UI Web Designer<br>and Developer</p>
        <nav class="footer-nav" aria-label="Footer">
          <ul>${linkList(footerLinks)}</ul>
          <ul>${linkList(socialLinks, true)}</ul>
        </nav>
      </div>
      <div class="footer-logo-slot" id="footerLogoSlot" aria-hidden="true">${logo}</div>
      <div class="footer-bottom">
        <p>Designed and Created by Laura Hofstede</p>
      </div>
    </footer>
  `);

  /* ---------- menu (overlay) ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <div class="backdrop" id="backdrop"></div>
    <aside class="menu" id="menu" aria-hidden="true" inert>
      <nav aria-label="Hoofdmenu">
        <ul>${linkList(menuLinks)}</ul>
      </nav>
    </aside>
  `);
})();
