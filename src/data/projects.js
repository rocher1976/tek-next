// All project content, in both languages, lives in this one file.
// PREVIEW: apart from Atlas de l'Afrique (real), every project below is
// FICTIONAL sample data used to show the layout. Replace with real projects (and real photos) before going live.
//
// To add a project, copy one entry and change it:
//   slug      the address: /projets/<slug> and /en/projects/<slug>
//   status    "live" | "completed" | "in-progress" | "upcoming"
//   sector    "education" | "mining" | "energy" | "technology"
//   start/end "YYYY-MM" (leave end empty while the project is running)
//   cover     main photo, used on the card and as the page's hero
//   gallery   extra photos shown on the project page
//   results   either { type: "metrics", items } or { type: "progress", percent, milestones }

const img = (name) => `/images/${name}`;
// Free Pexels photo, resized by Pexels' own image service.
const pexels = (id, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const projects = [
  {
    // REAL CONTENT (text supplied by TEK). Photos are free Pexels images,
    // loaded from Pexels for the preview; download them into
    // /public/images before going live.
    slug: "atlas-de-l-afrique",
    status: "live",
    sector: "education",
    cover: pexels(11025019),
    platformUrl: "", // TODO: address of the Atlas de l'Afrique platform
    gallery: [
      { src: pexels(40538777), alt: { fr: "Un globe tenu pendant un cours de géographie", en: "A globe held up during a geography lesson" } },
      { src: pexels(34211750), alt: { fr: "Élèves travaillant ensemble en classe", en: "Pupils working together in class" } },
      { src: pexels(28646079), alt: { fr: "Une élève concentrée sur son exercice", en: "A pupil focused on her exercise" } },
      { src: pexels(18449719), alt: { fr: "Écoliers souriants dans la cour", en: "Smiling schoolchildren in the playground" } },
      { src: pexels(9090818), alt: { fr: "Trois élèves étudiant leur leçon", en: "Three pupils studying their lesson" } },
    ],
    credits: [
      { name: "ROMAN ODINTSOV", url: "https://www.pexels.com/photo/young-boys-using-laptop-in-the-classroom-11025019/" },
      { name: "Yan Krukau", url: "https://www.pexels.com/photo/a-person-in-a-blazer-pointing-at-a-map-of-the-world-8617950/" },
      { name: "Gpop NL", url: "https://www.pexels.com/photo/a-boy-wearing-a-traditional-gown-and-cap-sitting-outside-and-using-a-smartphone-17581118/" },
      { name: "Constantin Amani", url: "https://www.pexels.com/photo/african-classroom-with-engaged-students-39523813/" },
      { name: "Umar Aliyu", url: "https://www.pexels.com/photo/educational-globe-geography-class-in-nigeria-40538777/" },
      { name: "Tosin Olowoleni", url: "https://www.pexels.com/photo/african-school-students-engaged-in-classroom-activity-34211750/" },
      { name: "Şeyhmus Kino", url: "https://www.pexels.com/photo/engaged-student-writing-in-classroom-setting-28646079/" },
      { name: "Oladipupo Ajisegiri", url: "https://www.pexels.com/photo/schoolgirls-and-schoolboys-playing-together-18449719/" },
      { name: "Lagos Food Bank Initiative", url: "https://www.pexels.com/photo/three-students-studying-their-lesson-9090818/" },
    ],
    results: null,
    fr: {
      name: "Atlas de l’Afrique",
      tagline: "Mettre le savoir à la portée de chaque enfant.",
      pillars: ["Éducation", "Inclusion numérique", "Innovation responsable"],
      client: "Initiative TEK Communication",
      location: "Afrique · en ligne",
      services: ["Plateforme éducative", "Développement web"],
      summary:
        "Une plateforme éducative interactive pour démocratiser l’accès aux connaissances géographiques et éveiller la curiosité des jeunes générations africaines.",
      facts: [
        { label: "Porteur", value: "Initiative TEK Communication" },
        { label: "Public", value: "Établissements, enseignants et élèves" },
        { label: "Langues", value: "Français · Anglais" },
        { label: "Accès", value: "Ordinateur, tablette et smartphone" },
      ],
      intro:
        "Une plateforme éducative interactive développée par TEK Communication pour démocratiser l’accès aux connaissances géographiques, éveiller la curiosité et accompagner le développement des jeunes générations africaines.",
      story: [
        {
          type: "conviction",
          eyebrow: "Notre conviction",
          title: "L’éducation : une conviction qui guide nos actions",
          paragraphs: [
            "Chez TEK Communication, nous considérons l’éducation comme l’un des fondements essentiels du développement humain. L’accès au savoir favorise l’autonomie des individus, renforce les communautés et contribue au progrès durable des sociétés.",
            "Notre responsabilité en tant qu’entreprise ne se limite pas à nos activités commerciales. Nous sommes convaincus que notre expertise, nos ressources et notre capacité d’innovation peuvent également contribuer à apporter des réponses concrètes aux défis de notre continent.",
            "C’est de cette conviction qu’est né Atlas de l’Afrique, autour d’un principe fondamental :",
          ],
          quote:
            "L’accès au savoir ne devrait dépendre ni de l’appareil dont dispose un enfant, ni de la qualité de sa connexion Internet, ni de son lieu de résidence.",
        },
        {
          type: "split",
          eyebrow: "La plateforme",
          title: "Découvrir l’Afrique pour mieux la connaître",
          image: { src: pexels(8617950), alt: "Une enseignante montre l’Afrique sur une carte du monde" },
          paragraphs: [
            "Atlas de l’Afrique est une application web éducative bilingue conçue pour rendre l’apprentissage des notions fondamentales de la géographie africaine accessible, interactif et stimulant.",
            "À travers des cartes numériques, des quiz interactifs et des activités pédagogiques, les enfants sont invités à explorer leur continent, à enrichir leurs connaissances géographiques et à consolider leurs acquis à leur propre rythme.",
            "Disponible en français et en anglais, la plateforme encourage la curiosité, l’autonomie dans l’apprentissage et une meilleure connaissance de l’Afrique.",
          ],
          chips: ["Cartes numériques", "Quiz interactifs", "Activités pédagogiques", "FR · EN"],
        },
        {
          type: "features",
          eyebrow: "Accessibilité",
          title: "Une technologie pensée pour les réalités africaines",
          image: { src: pexels(17581118), alt: "Un jeune garçon utilise un smartphone en plein air" },
          paragraphs: [
            "Innover ne consiste pas toujours à rendre la technologie plus sophistiquée. C’est aussi savoir la rendre accessible là où son utilisation semblait jusque-là difficile.",
            "Dès sa conception, Atlas de l’Afrique a été développé en tenant compte de la diversité des réalités technologiques et des infrastructures de connectivité sur le continent africain.",
          ],
          lead: "La plateforme associe :",
          items: [
            { icon: "devices", text: "Une compatibilité avec une large gamme d’appareils, des ordinateurs et tablettes les plus performants aux smartphones d’entrée de gamme." },
            { icon: "signal", text: "Un fonctionnement optimisé pour les connexions Internet à faible débit." },
            { icon: "data", text: "Une consommation réduite de données mobiles." },
            { icon: "interface", text: "Une interface légère, intuitive et facile à prendre en main." },
            { icon: "content", text: "Des contenus pédagogiques accessibles et interactifs." },
          ],
          outro:
            "En plaçant l’accessibilité au cœur de ses choix technologiques, Atlas de l’Afrique entend élargir les possibilités d’apprentissage numérique au-delà des grands centres urbains, notamment dans les communautés où l’accès aux ressources éducatives demeure limité.",
        },
        {
          type: "roles",
          eyebrow: "Pour les écoles",
          title: "Un partenaire numérique au service des établissements scolaires",
          image: { src: pexels(39523813), alt: "Une salle de classe attentive" },
          paragraphs: [
            "La technologie prend tout son sens dans l’éducation lorsqu’elle vient renforcer le travail de celles et ceux qui enseignent.",
            "Atlas de l’Afrique a été conçu comme un outil pédagogique complémentaire, permettant aux établissements scolaires d’intégrer le numérique dans leurs pratiques éducatives tout en préservant le rôle essentiel de l’enseignant.",
          ],
          lead: "La plateforme propose un environnement structuré autour de trois catégories d’utilisateurs.",
          items: [
            { icon: "school", title: "Les responsables d’établissements", text: "Des outils d’administration dédiés permettent aux établissements de gérer leurs équipes pédagogiques et de superviser l’utilisation de la plateforme au sein de leur institution." },
            { icon: "teacher", title: "Les enseignants", text: "Grâce à des tableaux de bord dédiés, les enseignants peuvent créer et gérer leurs classes, organiser leurs groupes d’élèves, leur attribuer des activités et des évaluations, et suivre leur progression." },
            { icon: "pupil", title: "Les élèves", text: "Les enfants disposent d’un environnement d’apprentissage interactif dans lequel ils peuvent explorer les contenus géographiques, réaliser les activités proposées par leurs enseignants et consolider leurs connaissances de manière autonome." },
          ],
          outro:
            "L’ensemble de ces fonctionnalités contribue à créer un environnement pédagogique cohérent, au service de l’enseignement en classe comme de l’apprentissage individuel.",
        },
        {
          type: "privacy",
          eyebrow: "Protection des données",
          title: "Protéger les enfants à l’ère du numérique",
          paragraphs: [
            "Rendre la technologie accessible, c’est aussi veiller à ce que son utilisation soit responsable.",
            "Chez TEK Communication, nous sommes conscients de la responsabilité particulière qui accompagne le développement de solutions numériques destinées aux enfants.",
            "La protection de la vie privée a ainsi été intégrée dès la conception d’Atlas de l’Afrique. Notre objectif est de proposer une expérience d’apprentissage enrichissante sans exposer inutilement les informations personnelles des enfants.",
          ],
          items: [
            { icon: "minimal", text: "Collecte minimale de données" },
            { icon: "mask", text: "Pseudonymes pour les élèves" },
            { icon: "lock", text: "Droits d’accès différenciés selon les responsabilités de chacun" },
          ],
          quote:
            "Nous sommes convaincus que le droit à l’éducation et le respect de la vie privée doivent aller de pair.",
        },
        { type: "gallery" },
        {
          type: "commitment",
          eyebrow: "Notre engagement",
          title: "Notre engagement pour un avenir numérique inclusif",
          paragraphs: [
            "Atlas de l’Afrique traduit concrètement l’engagement de TEK Communication en faveur de l’éducation, de l’inclusion numérique et du développement humain durable.",
            "À travers cette initiative, nous souhaitons contribuer à la réduction de la fracture numérique et faire en sorte que les avancées technologiques profitent non seulement à ceux qui y ont déjà accès, mais également à ceux qui risquent d’en rester en marge.",
            "À nos yeux, la valeur d’une innovation ne se mesure pas uniquement à ses performances technologiques, mais aussi aux possibilités de progrès qu’elle offre à chacun.",
          ],
          closing:
            "Parce que l’Afrique de demain se construit aussi à travers ce que ses enfants ont la possibilité d’apprendre aujourd’hui.",
        },
      ],
      cta: {
        title: "Découvrez Atlas de l’Afrique",
        text: "Un continent à explorer. Des connaissances à acquérir. Des horizons à élargir.",
        button: "Accéder à la plateforme",
        note: "Une initiative éducative développée par TEK Communication.",
        image: pexels(39523812),
      },
    },
    en: {
      name: "Atlas of Africa",
      tagline: "Putting knowledge within every child’s reach.",
      pillars: ["Education", "Digital inclusion", "Responsible innovation"],
      client: "A TEK Communication initiative",
      location: "Africa · online",
      services: ["Educational platform", "Web development"],
      summary:
        "An interactive learning platform that opens up geographical knowledge to all and sparks curiosity in Africa’s young generations.",
      facts: [
        { label: "Led by", value: "A TEK Communication initiative" },
        { label: "For", value: "Schools, teachers and pupils" },
        { label: "Languages", value: "French · English" },
        { label: "Access", value: "Computer, tablet and smartphone" },
      ],
      intro:
        "An interactive learning platform developed by TEK Communication to open up access to geographical knowledge, spark curiosity and support the development of Africa’s young generations.",
      story: [
        {
          type: "conviction",
          eyebrow: "Our conviction",
          title: "Education: a conviction that guides what we do",
          paragraphs: [
            "At TEK Communication, we see education as one of the essential foundations of human development. Access to knowledge builds individual independence, strengthens communities and contributes to the lasting progress of societies.",
            "Our responsibility as a company is not limited to our commercial activities. We believe that our expertise, our resources and our capacity for innovation can also help bring practical answers to the challenges facing our continent.",
            "Atlas of Africa was born from this conviction, around one fundamental principle:",
          ],
          quote:
            "Access to knowledge should depend neither on the device a child has, nor on the quality of their Internet connection, nor on where they live.",
        },
        {
          type: "split",
          eyebrow: "The platform",
          title: "Discovering Africa to know it better",
          image: { src: pexels(8617950), alt: "A teacher points to Africa on a world map" },
          paragraphs: [
            "Atlas of Africa is a bilingual educational web application designed to make learning the fundamentals of African geography accessible, interactive and engaging.",
            "Through digital maps, interactive quizzes and learning activities, children are invited to explore their continent, broaden their geographical knowledge and consolidate what they have learned at their own pace.",
            "Available in French and English, the platform encourages curiosity, independent learning and a better knowledge of Africa.",
          ],
          chips: ["Digital maps", "Interactive quizzes", "Learning activities", "FR · EN"],
        },
        {
          type: "features",
          eyebrow: "Accessibility",
          title: "Technology designed for African realities",
          image: { src: pexels(17581118), alt: "A young boy using a smartphone outdoors" },
          paragraphs: [
            "Innovation does not always mean making technology more sophisticated. It also means making it accessible where using it once seemed difficult.",
            "From the outset, Atlas of Africa was developed with the diversity of technological realities and connectivity infrastructure across the African continent in mind.",
          ],
          lead: "The platform combines:",
          items: [
            { icon: "devices", text: "Compatibility with a wide range of devices, from high-end computers and tablets to entry-level smartphones." },
            { icon: "signal", text: "Performance optimised for low-bandwidth Internet connections." },
            { icon: "data", text: "Reduced mobile data usage." },
            { icon: "interface", text: "A light, intuitive interface that is easy to pick up." },
            { icon: "content", text: "Accessible, interactive learning content." },
          ],
          outro:
            "By putting accessibility at the heart of its technology choices, Atlas of Africa aims to extend digital learning beyond the major cities, particularly to communities where access to educational resources remains limited.",
        },
        {
          type: "roles",
          eyebrow: "For schools",
          title: "A digital partner for schools",
          image: { src: pexels(39523813), alt: "An attentive classroom" },
          paragraphs: [
            "Technology truly comes into its own in education when it strengthens the work of those who teach.",
            "Atlas of Africa was designed as a complementary teaching tool, helping schools bring digital tools into their teaching while preserving the essential role of the teacher.",
          ],
          lead: "The platform offers an environment built around three types of user.",
          items: [
            { icon: "school", title: "School leaders", text: "Dedicated administration tools let schools manage their teaching staff and oversee how the platform is used across their institution." },
            { icon: "teacher", title: "Teachers", text: "With dedicated dashboards, teachers can create and manage their classes, organise pupil groups, assign activities and assessments, and track progress." },
            { icon: "pupil", title: "Pupils", text: "Children have an interactive learning environment where they can explore geographical content, complete the activities their teachers set and consolidate their knowledge independently." },
          ],
          outro:
            "Together, these features create a coherent learning environment that serves both classroom teaching and individual learning.",
        },
        {
          type: "privacy",
          eyebrow: "Data protection",
          title: "Protecting children in the digital age",
          paragraphs: [
            "Making technology accessible also means making sure it is used responsibly.",
            "At TEK Communication, we are aware of the particular responsibility that comes with developing digital solutions for children.",
            "Privacy protection was therefore built into Atlas of Africa from the start. Our goal is to offer an enriching learning experience without needlessly exposing children’s personal information.",
          ],
          items: [
            { icon: "minimal", text: "Minimal data collection" },
            { icon: "mask", text: "Pseudonyms for pupils" },
            { icon: "lock", text: "Access rights tailored to each user’s responsibilities" },
          ],
          quote:
            "We believe that the right to education and respect for privacy must go hand in hand.",
        },
        { type: "gallery" },
        {
          type: "commitment",
          eyebrow: "Our commitment",
          title: "Our commitment to an inclusive digital future",
          paragraphs: [
            "Atlas of Africa is a concrete expression of TEK Communication’s commitment to education, digital inclusion and sustainable human development.",
            "Through this initiative, we want to help narrow the digital divide and ensure that technological progress benefits not only those who already have access to it, but also those at risk of being left behind.",
            "In our view, the value of an innovation is measured not only by its technical performance, but also by the opportunities for progress it offers everyone.",
          ],
          closing:
            "Because the Africa of tomorrow is also built on what its children have the chance to learn today.",
        },
      ],
      cta: {
        title: "Discover Atlas of Africa",
        text: "A continent to explore. Knowledge to gain. Horizons to broaden.",
        button: "Go to the platform",
        note: "An educational initiative developed by TEK Communication.",
        image: pexels(39523812),
      },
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
