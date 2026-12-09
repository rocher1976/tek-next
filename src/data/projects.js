// All project content, in both languages, lives in this one file.
// PREVIEW: every project below is FICTIONAL sample data used to show the
// layout. Replace with real projects (and real photos) before going live.
//
// To add a project, copy one entry and change it:
//   slug      the address: /projets/<slug> and /en/projects/<slug>
//   status    "completed" | "in-progress" | "upcoming"
//   sector    "mining" | "energy" | "technology"
//   start/end "YYYY-MM" (leave end empty while the project is running)
//   cover     main photo, used on the card and as the page's hero
//   gallery   extra photos shown on the project page
//   results   either { type: "metrics", items } or { type: "progress", percent, milestones }

const img = (name) => `/images/${name}`;

export const projects = [
  {
    slug: "numerisation-archives-geologiques",
    status: "completed",
    sector: "technology",
    start: "2025-03",
    end: "2025-09",
    cover: img("library-7408106_1280.jpg"),
    gallery: [
      { src: img("library-7408106_1280.jpg"), alt: { fr: "Salle d'archives avant numérisation", en: "Archive room before digitisation" } },
      { src: img("matrix-2953869_1280.jpg"), alt: { fr: "Base documentaire en ligne", en: "Online document database" } },
      { src: img("analysis-1841158_1280.jpg"), alt: { fr: "Tableau de bord de suivi des dossiers", en: "File tracking dashboard" } },
      { src: img("boardroom-table-5585970_1280.jpg"), alt: { fr: "Formation des équipes du client", en: "Training the client's teams" } },
    ],
    results: {
      type: "metrics",
      items: [
        { value: "48 000", label: { fr: "pages numérisées et indexées", en: "pages scanned and indexed" } },
        { value: "< 5 s", label: { fr: "pour retrouver un rapport, contre plusieurs jours", en: "to find a report, down from several days" } },
        { value: "100 %", label: { fr: "des archives sauvegardées hors site", en: "of archives backed up off-site" } },
      ],
    },
    fr: {
      name: "Numérisation des archives géologiques",
      client: "Nkulu Mining SARL",
      location: "Kolwezi, Lualaba",
      services: ["Numérisation", "Développement web"],
      summary:
        "Quarante ans de rapports de forage et de cartes papier numérisés, indexés et consultables en quelques secondes par les géologues du site.",
      context:
        "Les rapports de forage, cartes et études de faisabilité du client étaient conservés sur papier dans une salle d'archives à Kolwezi. Chaque recherche prenait plusieurs jours et certains documents se dégradaient.",
      goal:
        "Rendre l'ensemble des archives consultables en ligne, en toute sécurité, par les équipes techniques à Kolwezi et au siège de Lubumbashi.",
      work: [
        "Inventaire et tri de plus de 1 200 classeurs avec les géologues du client",
        "Numérisation haute résolution et reconnaissance de texte (OCR) sur site",
        "Application web de recherche par permis, zone et date",
        "Droits d'accès par profil et sauvegarde chiffrée hors site",
      ],
    },
    en: {
      name: "Digitising geological archives",
      client: "Nkulu Mining SARL",
      location: "Kolwezi, Lualaba",
      services: ["Digitalisation", "Web development"],
      summary:
        "Forty years of paper drilling reports and maps scanned, indexed and searchable in seconds by the site's geologists.",
      context:
        "The client's drilling reports, maps and feasibility studies were kept on paper in an archive room in Kolwezi. Every search took several days and some documents were deteriorating.",
      goal:
        "Make the whole archive securely searchable online by technical teams in Kolwezi and at the Lubumbashi head office.",
      work: [
        "Inventory and sorting of over 1,200 binders with the client's geologists",
        "High-resolution scanning and text recognition (OCR) on site",
        "Web application to search by permit, area and date",
        "Role-based access and encrypted off-site backup",
      ],
    },
  },
  {
    slug: "evacuation-steriles-likasi",
    status: "in-progress",
    sector: "mining",
    start: "2026-02",
    end: "",
    cover: img("excavator-7703097_1280.jpg"),
    gallery: [
      { src: img("excavator-7703097_1280.jpg"), alt: { fr: "Pelle hydraulique sur le site", en: "Hydraulic excavator on site" } },
      { src: img("dragline-195440_1280.jpg"), alt: { fr: "Zone de stockage des stériles", en: "Waste rock storage area" } },
      { src: img("mining-equipments-440743_1280.jpg"), alt: { fr: "Engins de transport", en: "Haulage equipment" } },
      { src: img("excavator-5069835_1280.jpg"), alt: { fr: "Chargement des camions", en: "Loading the trucks" } },
    ],
    results: {
      type: "progress",
      percent: 62,
      milestones: [
        { done: true, label: { fr: "Mobilisation des engins et des équipes", en: "Equipment and crews mobilised" } },
        { done: true, label: { fr: "Évacuation de la zone nord (180 000 t)", en: "North area cleared (180,000 t)" } },
        { done: false, label: { fr: "Évacuation de la zone sud", en: "South area clearance" } },
        { done: false, label: { fr: "Remise en état et réception", en: "Site restoration and handover" } },
      ],
    },
    fr: {
      name: "Évacuation des stériles miniers",
      client: "Malachite Resources SA",
      location: "Likasi, Haut-Katanga",
      services: ["Sous-traitance", "Location d'engins", "Logistique"],
      summary:
        "Évacuation de 300 000 tonnes de stériles pour libérer une nouvelle zone d'extraction, avec nos engins et nos équipes sur place.",
      context:
        "Le client préparait l'ouverture d'une nouvelle fosse, mais d'anciens dépôts de stériles occupaient la zone et bloquaient l'accès.",
      goal:
        "Libérer la zone en moins de douze mois, sans interrompre la production des fosses voisines et dans le respect des normes de sécurité.",
      work: [
        "Plan de terrassement et de circulation validé avec le client",
        "Mise à disposition de pelles, chargeuses et camions bennes",
        "Équipes de conduite et de maintenance basées sur le site",
        "Suivi hebdomadaire des volumes et rapport de sécurité",
      ],
    },
    en: {
      name: "Mining waste rock removal",
      client: "Malachite Resources SA",
      location: "Likasi, Haut-Katanga",
      services: ["Subcontracting", "Equipment rental", "Logistics"],
      summary:
        "Removing 300,000 tonnes of waste rock to open up a new extraction area, with our own equipment and crews on site.",
      context:
        "The client was preparing to open a new pit, but old waste rock dumps covered the area and blocked access.",
      goal:
        "Clear the area in under twelve months, without stopping production at the neighbouring pits and to full safety standards.",
      work: [
        "Earthworks and traffic plan agreed with the client",
        "Excavators, loaders and dump trucks provided",
        "Operating and maintenance crews based on site",
        "Weekly volume tracking and safety reporting",
      ],
    },
  },
  {
    slug: "controle-acces-site-minier",
    status: "completed",
    sector: "mining",
    start: "2024-06",
    end: "2024-11",
    cover: img("albert-stoynov-dyUp7WPu5q4-unsplash.jpg"),
    gallery: [
      { src: img("albert-stoynov-dyUp7WPu5q4-unsplash.jpg"), alt: { fr: "Poste de contrôle d'accès", en: "Access control station" } },
      { src: img("matrix-2953869_1280.jpg"), alt: { fr: "Console de supervision", en: "Monitoring console" } },
      { src: img("mining-equipments-440743_1280.jpg"), alt: { fr: "Zone d'exploitation sécurisée", en: "Secured operating area" } },
    ],
    results: {
      type: "metrics",
      items: [
        { value: "1 400", label: { fr: "badges et profils d'accès configurés", en: "badges and access profiles set up" } },
        { value: "6", label: { fr: "zones sensibles sous contrôle", en: "sensitive zones under control" } },
        { value: "0", label: { fr: "incident d'accès non autorisé depuis la mise en service", en: "unauthorised access incidents since go-live" } },
      ],
    },
    fr: {
      name: "Contrôle d'accès d'un site minier",
      client: "Luano Copper SARL",
      location: "Lubumbashi, Haut-Katanga",
      services: ["Cybersécurité", "Contrôle d'accès (RBAC)"],
      summary:
        "Badges, profils d'accès par rôle et supervision centralisée pour 1 400 employés et sous-traitants sur un site de traitement de cuivre.",
      context:
        "Le site utilisait des registres papier et des badges sans contrôle des zones. Le client ne pouvait pas savoir qui se trouvait dans les zones sensibles.",
      goal:
        "Contrôler l'accès à chaque zone selon le rôle de chacun et disposer d'un historique fiable pour les audits.",
      work: [
        "Cartographie des zones et des rôles avec la direction sécurité",
        "Installation des lecteurs de badges et des tourniquets",
        "Plateforme de gestion des droits par rôle (RBAC)",
        "Formation des agents et procédures d'urgence",
      ],
    },
    en: {
      name: "Access control for a mining site",
      client: "Luano Copper SARL",
      location: "Lubumbashi, Haut-Katanga",
      services: ["Cybersecurity", "Access control (RBAC)"],
      summary:
        "Badges, role-based access profiles and central monitoring for 1,400 staff and contractors at a copper processing site.",
      context:
        "The site relied on paper logbooks and badges with no zone control. The client could not tell who was inside sensitive areas.",
      goal:
        "Control access to each zone based on each person's role, with a reliable history for audits.",
      work: [
        "Mapping zones and roles with the security team",
        "Installing badge readers and turnstiles",
        "Role-based access management platform (RBAC)",
        "Guard training and emergency procedures",
      ],
    },
  },
  {
    slug: "partenariat-mini-reseau-solaire",
    status: "in-progress",
    sector: "energy",
    start: "2025-10",
    end: "",
    cover: img("business-handshake-7768170_1280.jpg"),
    gallery: [
      { src: img("business-handshake-7768170_1280.jpg"), alt: { fr: "Signature du protocole d'accord", en: "Signing the memorandum of understanding" } },
      { src: img("boardroom-table-5585970_1280.jpg"), alt: { fr: "Réunion avec les investisseurs à Londres", en: "Meeting with investors in London" } },
      { src: img("signature-962359_1280.jpg"), alt: { fr: "Structuration de l'accord", en: "Structuring the agreement" } },
    ],
    results: {
      type: "progress",
      percent: 40,
      milestones: [
        { done: true, label: { fr: "Étude d'opportunité et choix du site", en: "Opportunity study and site selection" } },
        { done: true, label: { fr: "Protocole d'accord signé", en: "Memorandum of understanding signed" } },
        { done: false, label: { fr: "Autorisations et financement", en: "Permits and financing" } },
        { done: false, label: { fr: "Construction et mise en service", en: "Construction and commissioning" } },
      ],
    },
    fr: {
      name: "Partenariat pour un mini-réseau solaire",
      client: "Cuprum Partners Ltd (Londres)",
      location: "Kasumbalesa, Haut-Katanga",
      services: ["Conseil", "Structuration de partenariat"],
      summary:
        "Mise en relation d'un investisseur britannique et d'un opérateur local pour alimenter une zone commerciale en énergie solaire.",
      context:
        "La zone frontalière de Kasumbalesa subit des coupures fréquentes. Un investisseur britannique cherchait un projet énergétique fiable en RDC, avec un partenaire local de confiance.",
      goal:
        "Structurer un partenariat équilibré et préparer un mini-réseau solaire de 2 MW pour les commerces et entrepôts de la zone.",
      work: [
        "Identification et évaluation du site et des partenaires locaux",
        "Analyse du cadre réglementaire et des autorisations",
        "Négociation et rédaction du protocole d'accord",
        "Accompagnement de l'investisseur lors des visites sur place",
      ],
    },
    en: {
      name: "Solar mini-grid partnership",
      client: "Cuprum Partners Ltd (London)",
      location: "Kasumbalesa, Haut-Katanga",
      services: ["Consulting", "Partnership structuring"],
      summary:
        "Bringing a British investor and a local operator together to power a commercial area with solar energy.",
      context:
        "The Kasumbalesa border area suffers frequent power cuts. A British investor was looking for a reliable energy project in the DRC, with a trusted local partner.",
      goal:
        "Structure a balanced partnership and prepare a 2 MW solar mini-grid for the area's shops and warehouses.",
      work: [
        "Identifying and assessing the site and local partners",
        "Reviewing the regulatory framework and permits",
        "Negotiating and drafting the memorandum of understanding",
        "Accompanying the investor on site visits",
      ],
    },
  },
  {
    slug: "portail-fournisseurs-saas",
    status: "completed",
    sector: "technology",
    start: "2025-01",
    end: "2025-05",
    cover: img("analysis-1841158_1280.jpg"),
    gallery: [
      { src: img("analysis-1841158_1280.jpg"), alt: { fr: "Tableau de bord fournisseurs", en: "Supplier dashboard" } },
      { src: img("contact-us-2993000_1280.jpg"), alt: { fr: "Portail accessible sur mobile", en: "Portal on mobile" } },
      { src: img("peggy-anke-MPnn435Dr9w-unsplash.jpg"), alt: { fr: "Atelier avec les équipes achats", en: "Workshop with the purchasing team" } },
    ],
    results: {
      type: "metrics",
      items: [
        { value: "320", label: { fr: "fournisseurs inscrits en ligne", en: "suppliers registered online" } },
        { value: "-60 %", label: { fr: "de délai de traitement des factures", en: "invoice processing time" } },
        { value: "4 mois", label: { fr: "de l'atelier de cadrage à la mise en ligne", en: "from scoping workshop to launch" } },
      ],
    },
    fr: {
      name: "Portail fournisseurs en ligne",
      client: "Katanga Logistics Group",
      location: "Lubumbashi, Haut-Katanga",
      services: ["Solution SaaS", "Développement web"],
      summary:
        "Un portail en ligne où les fournisseurs s'inscrivent, déposent leurs documents et suivent le paiement de leurs factures.",
      context:
        "Le service achats recevait les dossiers fournisseurs et les factures par email et sur papier, ce qui créait des retards et des pertes de documents.",
      goal:
        "Centraliser l'inscription des fournisseurs et le suivi des factures sur une seule plateforme, sans serveur à gérer pour le client.",
      work: [
        "Ateliers avec les équipes achats et comptabilité",
        "Portail hébergé en SaaS, en français et en anglais",
        "Validation des documents et circuit d'approbation des factures",
        "Accompagnement des 50 premiers fournisseurs",
      ],
    },
    en: {
      name: "Online supplier portal",
      client: "Katanga Logistics Group",
      location: "Lubumbashi, Haut-Katanga",
      services: ["SaaS solution", "Web development"],
      summary:
        "An online portal where suppliers register, upload their documents and track payment of their invoices.",
      context:
        "The purchasing team received supplier files and invoices by email and on paper, causing delays and lost documents.",
      goal:
        "Bring supplier registration and invoice tracking onto a single platform, with no servers for the client to manage.",
      work: [
        "Workshops with the purchasing and accounting teams",
        "Hosted SaaS portal, in French and English",
        "Document checks and invoice approval workflow",
        "Onboarding support for the first 50 suppliers",
      ],
    },
  },
  {
    slug: "terrassement-kipushi",
    status: "upcoming",
    sector: "mining",
    start: "2027-03",
    end: "",
    cover: img("dragline-195440_1280.jpg"),
    gallery: [
      { src: img("dragline-195440_1280.jpg"), alt: { fr: "Site avant les travaux", en: "Site before works" } },
      { src: img("excavator-5069835_1280.jpg"), alt: { fr: "Engins de terrassement", en: "Earthmoving equipment" } },
      { src: img("mining-equipments-440743_1280.jpg"), alt: { fr: "Parc d'engins", en: "Equipment fleet" } },
    ],
    results: null,
    fr: {
      name: "Terrassement d'une plateforme de traitement",
      client: "Mwanza Copper SARL",
      location: "Kipushi, Haut-Katanga",
      services: ["Sous-traitance", "Terrassement"],
      summary:
        "Préparation d'une plateforme de 12 hectares pour une future usine de traitement de minerai, à partir de mars 2027.",
      context:
        "Le client prévoit une nouvelle usine de traitement près de Kipushi et doit préparer le terrain avant l'arrivée des équipements.",
      goal:
        "Livrer une plateforme nivelée et drainée, prête pour les fondations, dans un délai de six mois.",
      work: [
        "Étude topographique et plan de terrassement",
        "Défrichage, déblais et remblais compactés",
        "Réseau de drainage des eaux de pluie",
        "Contrôle qualité des couches avec un laboratoire agréé",
      ],
    },
    en: {
      name: "Earthworks for a processing platform",
      client: "Mwanza Copper SARL",
      location: "Kipushi, Haut-Katanga",
      services: ["Subcontracting", "Earthworks"],
      summary:
        "Preparing a 12-hectare platform for a future ore processing plant, starting in March 2027.",
      context:
        "The client is planning a new processing plant near Kipushi and needs the ground prepared before the equipment arrives.",
      goal:
        "Deliver a levelled, drained platform ready for foundations within six months.",
      work: [
        "Topographic survey and earthworks plan",
        "Clearing, cut and compacted fill",
        "Rainwater drainage network",
        "Layer quality checks with an accredited laboratory",
      ],
    },
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

// Previous and next projects, wrapping around the list.
export const neighbours = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    prev: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
};
