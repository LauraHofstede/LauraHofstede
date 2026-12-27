/* ====== CASE-DATA ======
 * Eén plek voor de gegevens van alle cases.
 * De sleutel (bijv. "bva") is de bestandsnaam van de pagina zonder ".html".
 * Nieuwe case? Voeg hier een blok toe en maak een pagina met dezelfde naam.
 *
 * Gebruikt door:
 *  - case-header.js → titel + kopjes bovenaan de case-pagina + overview + duo
 *  - work-list.js   → kaartjes bij "Selected work" op de homepage
 *  - case-more.js   → case-footer (titel, klant, jaar, skills) + meer projecten
 *                     (in dezelfde volgorde als hieronder)
 *
 * Tags: kies uit 'UX/UI Design', 'Web Design', 'Development'
 */
const CASES = {
  bva: {
    title: 'Boeren van Amstel',
    deliverables: 'Figma prototype',
    client: 'Boeren van Amstel & Hogeschool van Amsterdam',
    services: 'Conceptontwikkeling, UX/UI-design, Figma prototype',

    // overview na de hero (live: link naar de live site, leeg = geen knop)
    overview: 'Boeren van Amstel wilde haar netwerk van horecapartners in Amsterdam uitbreiden, maar had onvoldoende inzicht. Hiervoor ontwierp ik een leadplatform waarmee Boeren van Amstel potentiële partners kan beheren en een publiek horecaplatform dat lokale samenwerkingen zichtbaar maakt.  Boeren van Amstel en horecaondernemers samen in één samenhangende oplossing.',
    live: 'https://www.figma.com/proto/j16zdmkS7f0iZbf735KIsq/laurahofstede.nl?node-id=691-8344&t=7XmcgnxKnu0X50Sz-1&scaling=scale-down&content-scaling=fixed&page-id=349%3A638&starting-point-node-id=691%3A8344&show-proto-sidebar=1', // link naar de live site / prototype, leeg = geen knop

    // twee afbeeldingen naast elkaar, na de overview
    // alt = beschrijving van de afbeelding (voor schermlezers)
    duo: [
      { src: 'img/case/bva/blok1.webp', alt: 'Partnerlogo' },
      { src: 'img/case/bva/blok2.webp', alt: 'Horecakaart' },
    ],


    // case-footer (onderaan de case)
    year: 2025,
    skills: ['Research', 'Strategy', 'User Testing', 'Prototyping', 'Concept Development', 'UX/UI', 'Brand Style', 'Web design'],

    // homepage
    image: 'img/case/bva/cover.webp',
    description: 'Nog invullen',
    tags: ['UX/UI Design', 'Web Design'],
  },

  nomnom: {
    title: 'NomNom',
    deliverables: 'Live prototype',             
    services: 'Conceptontwikkeling, UX/UI-design',                     

    // overview na de hero (live: link naar de live site / prototype, leeg = geen knop)
    overview: 'NomNom is een boodschappenapp die je hele week eten samenbrengt: wat je kookt, wat je al in huis hebt en waar je de rest het goedkoopst haalt. Voor één avondeten gebruik je vaak vijf dingen naast elkaar: een folder, een recept, een lijstje, een agenda en je geheugen. NomNom maakt daar één vrolijke app van, met een lachende boodschappentas als gezicht.',
    live: 'https://nomnom-navy.vercel.app/',
   

    // twee afbeeldingen naast elkaar, na de overview
    duo: [
      { src: 'img/case/nomnom/duo1.webp', alt: 'Homepage' },
      { src: 'img/case/nomnom/duo2.webp', alt: 'Nog invullen' },
    ],

    // case-footer (onderaan de case)
    year: 2026,
    skills: ['Ai Development', 'UX/UI Design', 'Brand Style', 'Concept Development'],

    // hero bovenaan de case (breed)
    hero: 'img/case/nomnom/hero.webp',
    // homepage + more projects (vierkant/staand, zelfde formaat als de andere cases)
    image: 'img/case/nomnom/cover.webp',
    description: 'Een app die je weekmenu omzet in een boodschappenlijst en laat zien waar je het goedkoopst uit bent.',
    tags: ['UX/UI Design', 'Development'],
  },

  cmd: {
    title: 'CMD',
    deliverables: 'Figma prototype',
    client: 'Boeren van Amstel & Hogeschool van Amsterdam',
    services: 'Conceptontwikkeling, UX/UI-design, Figma prototype',

    // case-footer (onderaan de case)
    year: 2025,
    skills: ['Research', 'User Testing', 'Prototyping', 'Brand Style', 'Web design'],

    // homepage
    image: 'img/case/bva/cover.webp',
    description: 'Nog invullen',
    tags: ['UX/UI Design', 'Web Design', 'Development'],
  },


  test: {
    title: 'Boeren van Amstel',
    deliverables: 'Figma prototype',
    client: 'Boeren van Amstel & Hogeschool van Amsterdam',
    services: 'Conceptontwikkeling, UX/UI-design, Figma prototype',

    // case-footer (onderaan de case)
    year: 2025,
    skills: ['Research', 'User Testing', 'Prototyping', 'Brand Style', 'Web design'],

    // homepage
    image: 'img/case/bva/cover.webp',
    description: 'Nog invullen',
    tags: ['UX/UI Design', 'Web Design', 'Development'],
  },
  
  testt: {
    title: 'CMD',
    deliverables: 'Figma prototype',
    client: 'Boeren van Amstel & Hogeschool van Amsterdam',
    services: 'Conceptontwikkeling, UX/UI-design, Figma prototype',

    // case-footer (onderaan de case)
    year: 2025,
    skills: ['Research', 'User Testing', 'Prototyping', 'Brand Style', 'Web design'],

    // homepage
    image: 'img/case/bva/cover.webp',
    description: 'Nog invullen',
    tags: ['UX/UI Design', 'Web Design', 'Development'],
  },

};
