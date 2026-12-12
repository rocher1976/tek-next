// All project content, in both languages, lives in this one file.
// Only real TEK projects are listed. The fictional sample projects used
// for the first mock-up were removed; they are in this file's git history
// if their layouts (metrics, progress bar) are needed again. Replace with real projects (and real photos) before going live.
//
// To add a project, copy one entry and change it:
//   slug      the address: /projets/<slug> and /en/projects/<slug>
//   status    "live" | "completed" | "in-progress" | "upcoming"
//   sector    "education" | "mining" | "energy" | "technology"
//   start/end "YYYY-MM" (leave end empty while the project is running)
//   cover     main photo, used on the card and as the page's hero
//   logo      optional product logo: { mark, hero: { fr, en }, heroMobile: { fr, en } }
//             mark sits beside the name on the card; hero replaces the page
//             title (heroMobile is used on narrow screens)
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
    slug: "atlas-ace",
    status: "live",
    // Atlas ACE logo pack v2.1: "dark" variants are made for dark backgrounds
    // such as the hero photo; the light mark suits the white card.
    logo: {
      mark: "/images/atlas-ace/mark-light.svg",
      hero: {
        fr: "/images/atlas-ace/horizontal-tagline-fr-dark.svg",
        en: "/images/atlas-ace/horizontal-tagline-en-dark.svg",
      },
      heroMobile: {
        fr: "/images/atlas-ace/stacked-tagline-fr-dark.svg",
        en: "/images/atlas-ace/stacked-tagline-en-dark.svg",
      },
    },
    sector: "education",
    cover: pexels(11025019),
    platformUrl: "https://atlas.kabeyainternational.co.uk", // temporary address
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
      { name: "Mukhtar Shuaib Mukhtar", url: "https://www.pexels.com/photo/close-up-shot-of-a-boy-with-woven-hat-holding-a-smartphone-6376209/" },
      { name: "Constantin Amani", url: "https://www.pexels.com/photo/african-classroom-with-engaged-students-39523813/" },
      { name: "Constantin Amani", url: "https://www.pexels.com/photo/39523812/" }, // closing image; name inferred from the same upload batch, check
      { name: "Umar Aliyu", url: "https://www.pexels.com/photo/educational-globe-geography-class-in-nigeria-40538777/" },
      { name: "Tosin Olowoleni", url: "https://www.pexels.com/photo/african-school-students-engaged-in-classroom-activity-34211750/" },
      { name: "Şeyhmus Kino", url: "https://www.pexels.com/photo/engaged-student-writing-in-classroom-setting-28646079/" },
      { name: "Oladipupo Ajisegiri", url: "https://www.pexels.com/photo/schoolgirls-and-schoolboys-playing-together-18449719/" },
      { name: "Lagos Food Bank Initiative", url: "https://www.pexels.com/photo/three-students-studying-their-lesson-9090818/" },
    ],
    results: null,
    fr: {
      name: "Atlas ACE",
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
            "C’est de cette conviction qu’est né Atlas ACE, autour d’un principe fondamental :",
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
            "Atlas ACE est une application web éducative bilingue conçue pour rendre l’apprentissage des notions fondamentales de la géographie africaine accessible, interactif et stimulant.",
            "À travers des cartes numériques, des quiz interactifs et des activités pédagogiques, les enfants sont invités à explorer leur continent, à enrichir leurs connaissances géographiques et à consolider leurs acquis à leur propre rythme.",
            "Disponible en français et en anglais, la plateforme encourage la curiosité, l’autonomie dans l’apprentissage et une meilleure connaissance de l’Afrique.",
          ],
          chips: ["Cartes numériques", "Quiz interactifs", "Activités pédagogiques", "FR · EN"],
        },
        {
          type: "features",
          eyebrow: "Accessibilité",
          title: "Une technologie pensée pour les réalités africaines",
          image: { src: pexels(6376209), alt: "Un jeune garçon avec un smartphone" },
          paragraphs: [
            "Innover ne consiste pas toujours à rendre la technologie plus sophistiquée. C’est aussi savoir la rendre accessible là où son utilisation semblait jusque-là difficile.",
            "Dès sa conception, Atlas ACE a été développé en tenant compte de la diversité des réalités technologiques et des infrastructures de connectivité sur le continent africain.",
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
            "En plaçant l’accessibilité au cœur de ses choix technologiques, Atlas ACE entend élargir les possibilités d’apprentissage numérique au-delà des grands centres urbains, notamment dans les communautés où l’accès aux ressources éducatives demeure limité.",
        },
        {
          type: "roles",
          eyebrow: "Pour les écoles",
          title: "Un partenaire numérique au service des établissements scolaires",
          image: { src: pexels(39523813), alt: "Une salle de classe attentive" },
          paragraphs: [
            "La technologie prend tout son sens dans l’éducation lorsqu’elle vient renforcer le travail de celles et ceux qui enseignent.",
            "Atlas ACE a été conçu comme un outil pédagogique complémentaire, permettant aux établissements scolaires d’intégrer le numérique dans leurs pratiques éducatives tout en préservant le rôle essentiel de l’enseignant.",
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
            "La protection de la vie privée a ainsi été intégrée dès la conception d’Atlas ACE. Notre objectif est de proposer une expérience d’apprentissage enrichissante sans exposer inutilement les informations personnelles des enfants.",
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
            "Atlas ACE traduit concrètement l’engagement de TEK Communication en faveur de l’éducation, de l’inclusion numérique et du développement humain durable.",
            "À travers cette initiative, nous souhaitons contribuer à la réduction de la fracture numérique et faire en sorte que les avancées technologiques profitent non seulement à ceux qui y ont déjà accès, mais également à ceux qui risquent d’en rester en marge.",
            "À nos yeux, la valeur d’une innovation ne se mesure pas uniquement à ses performances technologiques, mais aussi aux possibilités de progrès qu’elle offre à chacun.",
          ],
          closing:
            "Parce que l’Afrique de demain se construit aussi à travers ce que ses enfants ont la possibilité d’apprendre aujourd’hui.",
        },
      ],
      cta: {
        title: "Découvrez Atlas ACE",
        text: "Un continent à explorer. Des connaissances à acquérir. Des horizons à élargir.",
        button: "Accéder à la plateforme",
        note: "Une initiative éducative développée par TEK Communication.",
        image: pexels(39523812),
      },
    },
    en: {
      name: "Atlas ACE",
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
            "Atlas ACE was born from this conviction, around one fundamental principle:",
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
            "Atlas ACE is a bilingual educational web application designed to make learning the fundamentals of African geography accessible, interactive and engaging.",
            "Through digital maps, interactive quizzes and learning activities, children are invited to explore their continent, broaden their geographical knowledge and consolidate what they have learned at their own pace.",
            "Available in French and English, the platform encourages curiosity, independent learning and a better knowledge of Africa.",
          ],
          chips: ["Digital maps", "Interactive quizzes", "Learning activities", "FR · EN"],
        },
        {
          type: "features",
          eyebrow: "Accessibility",
          title: "Technology designed for African realities",
          image: { src: pexels(6376209), alt: "A young boy with a smartphone" },
          paragraphs: [
            "Innovation does not always mean making technology more sophisticated. It also means making it accessible where using it once seemed difficult.",
            "From the outset, Atlas ACE was developed with the diversity of technological realities and connectivity infrastructure across the African continent in mind.",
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
            "By putting accessibility at the heart of its technology choices, Atlas ACE aims to extend digital learning beyond the major cities, particularly to communities where access to educational resources remains limited.",
        },
        {
          type: "roles",
          eyebrow: "For schools",
          title: "A digital partner for schools",
          image: { src: pexels(39523813), alt: "An attentive classroom" },
          paragraphs: [
            "Technology truly comes into its own in education when it strengthens the work of those who teach.",
            "Atlas ACE was designed as a complementary teaching tool, helping schools bring digital tools into their teaching while preserving the essential role of the teacher.",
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
            "Privacy protection was therefore built into Atlas ACE from the start. Our goal is to offer an enriching learning experience without needlessly exposing children’s personal information.",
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
            "Atlas ACE is a concrete expression of TEK Communication’s commitment to education, digital inclusion and sustainable human development.",
            "Through this initiative, we want to help narrow the digital divide and ensure that technological progress benefits not only those who already have access to it, but also those at risk of being left behind.",
            "In our view, the value of an innovation is measured not only by its technical performance, but also by the opportunities for progress it offers everyone.",
          ],
          closing:
            "Because the Africa of tomorrow is also built on what its children have the chance to learn today.",
        },
      ],
      cta: {
        title: "Discover Atlas ACE",
        text: "A continent to explore. Knowledge to gain. Horizons to broaden.",
        button: "Go to the platform",
        note: "An educational initiative developed by TEK Communication.",
        image: pexels(39523812),
      },
    },
  },
  {
    // REAL CONTENT (text supplied by TEK, adapted for the web; French
    // translation by Claude). Photos: free Pexels images, see credits.
    slug: "mabanga-2",
    status: "in-progress",
    sector: "mining",
    cover: pexels(36224103),
    platformUrl: null, // the closing button goes to the contact page
    gallery: [
      { src: pexels(31137163), alt: { fr: "Un mineur artisanal au travail", en: "An artisanal miner at work" } },
      { src: pexels(37924965), alt: { fr: "Malachite, un minerai de cuivre", en: "Malachite, a copper ore" } },
      { src: pexels(31137172), alt: { fr: "Concassage manuel du minerai", en: "Breaking ore by hand" } },
      { src: pexels(33357663), alt: { fr: "Échantillon de terre entre deux mains", en: "A soil sample held in two hands" } },
      { src: pexels(4579061), alt: { fr: "Minerai trié dans un panier", en: "Sorted ore in a basket" } },
    ],
    credits: [
      { name: "LekePOV", url: "https://www.pexels.com/photo/aerial-view-of-quarry-in-kaduna-nigeria-36224103/" },
      { name: "Ganshyam Ramchandanni", url: "https://www.pexels.com/photo/a-construction-truck-in-a-barren-landscape-5125104/" },
      { name: "Chris wade NTEZICIMPA", url: "https://www.pexels.com/photo/31137172/" }, // gallery; name inferred from the same upload batch, check
      { name: "Chris wade NTEZICIMPA", url: "https://www.pexels.com/photo/31137175/" }, // closing image; name inferred, check
      { name: "Chris wade NTEZICIMPA", url: "https://www.pexels.com/photo/african-miner-working-in-quarry-31137163/" },
      { name: "Mr. Pugo", url: "https://www.pexels.com/photo/vibrant-green-malachite-mineral-on-white-background-37924965/" },
      { name: "Garba Bakura", url: "https://www.pexels.com/photo/close-up-of-hands-holding-wet-soil-in-calabar-33357663/" },
      { name: "ArtHouse Studio", url: "https://www.pexels.com/photo/stones-on-ground-and-in-basket-4579061/" },
    ],
    results: null,
    fr: {
      name: "Mabanga 2",
      tagline:
        "Développement minier artisanal et appui opérationnel : renforcer les capacités minières locales grâce à des solutions techniques, logistiques et commerciales intégrées.",
      pillars: ["Mines", "Cuivre et cobalt"],
      client: "Coopérative minière",
      location: "Kambove, Haut-Katanga",
      services: ["Appui technique", "Logistique", "Appui commercial"],
      summary:
        "Partenariat de services avec une coopérative minière pour développer et structurer ses activités artisanales de cuivre et de cobalt.",
      facts: [
        { label: "Site", value: "Mabanga 2, territoire de Kambove, Haut-Katanga" },
        { label: "Évaluations techniques", value: "Approuvées par le ministère des Mines" },
        { label: "Secteur", value: "Mines · cuivre et cobalt" },
        { label: "Engagement", value: "Partenariat de services miniers" },
      ],
      intro:
        "TEK Communication accompagne une coopérative minière congolaise dans le développement et l’organisation opérationnelle de ses activités artisanales de cuivre et de cobalt.",
      introMore:
        "Ce projet illustre notre engagement à renforcer les capacités des acteurs miniers locaux, en leur facilitant l’accès à l’expertise technique, aux ressources opérationnelles et aux débouchés commerciaux. Les évaluations techniques du site ont été réalisées et approuvées par le ministère des Mines.",
      story: [
        {
          type: "conviction",
          eyebrow: "Les enjeux",
          title: "Comprendre les défis",
          paragraphs: [
            "Les coopératives minières artisanales occupent une place importante dans l’économie minière congolaise. Leur potentiel de développement reste pourtant souvent limité par un accès restreint au capital, à l’expertise technique, aux équipements, aux infrastructures et à des réseaux commerciaux structurés.",
          ],
          quote:
            "Relever ces défis exige plus que la fourniture d’équipements ou de consommables : il faut une approche coordonnée, qui réunit toutes les ressources nécessaires à une exploitation viable, efficace et responsable.",
        },
        {
          type: "split",
          eyebrow: "Notre rôle",
          title: "Un partenaire de services miniers intégré",
          image: { src: pexels(5125104), alt: "Un camion de transport sur un site minier" },
          paragraphs: [
            "TEK Communication accompagne la coopérative à chaque étape du développement du projet et de l’activité opérationnelle.",
            "Notre approche associe coordination technique, achats, logistique, mobilisation des ressources et appui commercial, dans un cadre structuré et adapté aux besoins du client.",
            "Grâce à son réseau de partenaires spécialisés et à sa connaissance du contexte minier local, TEK Communication donne accès à des capacités que la coopérative aurait du mal à mobiliser seule.",
          ],
          chips: ["Coordination technique", "Achats", "Logistique", "Ressources", "Appui commercial"],
        },
        {
          type: "scope",
          eyebrow: "Périmètre",
          title: "Nos domaines d’intervention",
          lead: "Le partenariat couvre plusieurs domaines complémentaires :",
          items: [
            { icon: "survey", text: "Évaluations techniques (réalisées et approuvées par le ministère des Mines) et accompagnement du développement du projet" },
            { icon: "sample", text: "Coordination des études géologiques, de l’échantillonnage et des analyses minéralogiques" },
            { icon: "truck", text: "Achat et mobilisation d’équipements et de consommables miniers" },
            { icon: "plan", text: "Planification opérationnelle et appui logistique" },
            { icon: "finance", text: "Facilitation du financement du projet et mobilisation des ressources" },
            { icon: "trade", text: "Développement commercial et accès aux circuits d’achat de minerais agréés" },
            { icon: "shield", text: "Appui à la sécurité des opérations, à la traçabilité et à la conformité réglementaire" },
          ],
          summary: "Un cadre structuré, adapté aux besoins de la coopérative.",
        },
        {
          type: "privacy",
          eyebrow: "Notre approche",
          title: "Un partenariat fondé sur les capacités locales",
          paragraphs: [
            "La coopérative conserve son identité institutionnelle et ses responsabilités. TEK Communication apporte des services et une expertise complémentaires, conçus pour renforcer ses capacités opérationnelles.",
            "Ce modèle collaboratif reconnaît l’importance de la participation locale, du transfert de connaissances et de la professionnalisation progressive de l’activité minière artisanale.",
          ],
          items: [
            { icon: "pupil", text: "Participation locale" },
            { icon: "content", text: "Transfert de connaissances" },
            { icon: "signal", text: "Professionnalisation progressive" },
          ],
          quote:
            "Notre approche consiste à renforcer les structures locales existantes, pas à les remplacer.",
        },
        { type: "gallery" },
        {
          type: "commitment",
          eyebrow: "Impact",
          title: "Créer une valeur durable",
          paragraphs: [
            "Au-delà des besoins opérationnels immédiats, le partenariat vise à contribuer à un écosystème minier artisanal plus structuré, plus productif et commercialement durable.",
            "Par un accompagnement intégré et des pratiques commerciales responsables, TEK Communication veut aider à transformer le potentiel minier local en opportunités économiques durables.",
          ],
          closing:
            "Des opportunités durables pour les coopératives, leurs membres et les communautés où elles opèrent.",
        },
      ],
      cta: {
        title: "Vous développez un projet minier ?",
        text: "Expertise technique, logistique, financement, débouchés commerciaux : parlons de vos besoins.",
        button: "Nous contacter",
        note: "Un partenariat de services miniers de TEK Communication.",
        image: pexels(31137175),
      },
    },
    en: {
      name: "Mabanga 2",
      tagline:
        "Artisanal mining development and operational support: strengthening local mining capabilities through integrated technical, logistical and commercial solutions.",
      pillars: ["Mining", "Copper & cobalt"],
      client: "Mining cooperative",
      location: "Kambove, Haut-Katanga",
      services: ["Technical support", "Logistics", "Commercial support"],
      summary:
        "A services partnership with a mining cooperative to develop and organise its artisanal copper and cobalt mining.",
      facts: [
        { label: "Site", value: "Mabanga 2, Kambove territory, Haut-Katanga" },
        { label: "Technical assessments", value: "Approved by the Ministry of Mines" },
        { label: "Sector", value: "Mining · copper & cobalt" },
        { label: "Engagement", value: "Mining support services partnership" },
      ],
      intro:
        "TEK Communication supports a Congolese mining cooperative in developing and organising its artisanal copper and cobalt mining activities.",
      introMore:
        "The project reflects our commitment to strengthening local mining stakeholders by opening up access to technical expertise, operational resources and commercial opportunities. Technical assessments of the site have been completed and approved by the Ministry of Mines.",
      story: [
        {
          type: "conviction",
          eyebrow: "The challenge",
          title: "Understanding the challenges",
          paragraphs: [
            "Artisanal mining cooperatives play an important role in the Congolese mining economy. However, their development potential is often constrained by limited access to capital, technical expertise, equipment, infrastructure and structured commercial networks.",
          ],
          quote:
            "Addressing these challenges takes more than supplying equipment or consumables. It takes a coordinated approach that brings together everything needed for a viable, efficient and responsible mining operation.",
        },
        {
          type: "split",
          eyebrow: "Our role",
          title: "An integrated mining services partner",
          image: { src: pexels(5125104), alt: "A haul truck on a mining site" },
          paragraphs: [
            "TEK Communication supports the cooperative through every stage of project development and operational activity.",
            "Our approach combines technical coordination, procurement, logistics, resource mobilisation and commercial support within a structured framework tailored to the client’s needs.",
            "Drawing on its network of specialised partners and its understanding of the local mining environment, TEK Communication opens up capabilities that the cooperative would find hard to mobilise on its own.",
          ],
          chips: ["Technical coordination", "Procurement", "Logistics", "Resources", "Commercial support"],
        },
        {
          type: "scope",
          eyebrow: "Scope",
          title: "Scope of services",
          lead: "The partnership covers several complementary areas:",
          items: [
            { icon: "survey", text: "Technical assessments (completed and approved by the Ministry of Mines) and project development support" },
            { icon: "sample", text: "Coordination of geological investigations, sampling and mineral analysis" },
            { icon: "truck", text: "Procurement and mobilisation of equipment and mining consumables" },
            { icon: "plan", text: "Operational planning and logistical support" },
            { icon: "finance", text: "Facilitation of project financing and resource mobilisation" },
            { icon: "trade", text: "Commercial development and access to authorised mineral purchasing channels" },
            { icon: "shield", text: "Support for operational safety, traceability and regulatory compliance" },
          ],
          summary: "A structured framework, tailored to the cooperative’s needs.",
        },
        {
          type: "privacy",
          eyebrow: "Our approach",
          title: "A partnership built around local capabilities",
          paragraphs: [
            "The cooperative retains its institutional identity and responsibilities, while TEK Communication provides complementary services and expertise designed to enhance its operational capabilities.",
            "This collaborative model recognises the importance of local participation, knowledge transfer and the progressive professionalisation of artisanal mining.",
          ],
          items: [
            { icon: "pupil", text: "Local participation" },
            { icon: "content", text: "Knowledge transfer" },
            { icon: "signal", text: "Progressive professionalisation" },
          ],
          quote:
            "Our approach is to strengthen existing local structures, not to replace them.",
        },
        { type: "gallery" },
        {
          type: "commitment",
          eyebrow: "Impact",
          title: "Creating sustainable value",
          paragraphs: [
            "Beyond immediate operational needs, the partnership aims to contribute to a more structured, productive and commercially sustainable artisanal mining ecosystem.",
            "Through integrated support and responsible business practices, TEK Communication seeks to help turn local mining potential into lasting economic opportunities.",
          ],
          closing:
            "Lasting opportunities for cooperatives, their members and the communities in which they operate.",
        },
      ],
      cta: {
        title: "Developing a mining project?",
        text: "Technical expertise, logistics, financing, market access: tell us what you need.",
        button: "Contact us",
        note: "A mining support services partnership by TEK Communication.",
        image: pexels(31137175),
      },
    },
  },
  {
    // REAL PROJECT (same TEK role as Mabanga 2; text adapted from the
    // Mabanga 2 content for an earlier stage, French by Claude).
    // Photos: free Pexels images, see credits.
    slug: "mutembwe-2",
    status: "upcoming",
    sector: "mining",
    cover: pexels(7910062),
    platformUrl: null, // the closing button goes to the contact page
    gallery: [
      { src: pexels(14840752), alt: { fr: "Forage de prélèvement dans le sol", en: "Drilling to collect soil samples" } },
      { src: pexels(8851254), alt: { fr: "Échantillons préparés pour l’analyse", en: "Samples prepared for analysis" } },
      { src: pexels(8851400), alt: { fr: "Analyse en laboratoire", en: "Laboratory analysis" } },
      { src: pexels(29560008), alt: { fr: "Relevé topographique sur le terrain", en: "Topographic survey in the field" } },
      { src: pexels(31137170), alt: { fr: "Un mineur artisanal sur le terrain", en: "An artisanal miner in the field" } },
    ],
    credits: [
      { name: "Павел Хлыстунов", url: "https://www.pexels.com/photo/heavy-machinery-power-shovel-on-a-site-7910062/" },
      { name: "Miguel Santos", url: "https://www.pexels.com/photo/natural-pumice-pebbles-on-the-palm-20258496/" },
      { name: "Mark Stebnicki", url: "https://www.pexels.com/photo/man-holding-rock-17146230/" },
      { name: "IslandHopper X", url: "https://www.pexels.com/photo/drilling-machine-on-soil-14840752/" },
      { name: "Mikhail Nilov", url: "https://www.pexels.com/photo/hands-in-gloves-holding-petri-dish-8851254/" },
      { name: "Mikhail Nilov", url: "https://www.pexels.com/photo/8851400/" }, // gallery; name inferred from the neighbouring photo, check
      { name: "Ferhat Kocakaya", url: "https://www.pexels.com/photo/surveyor-with-theodolite-in-mountainous-terrain-29560008/" },
      { name: "Chris wade NTEZICIMPA", url: "https://www.pexels.com/photo/a-miner-working-in-a-rocky-outdoor-setting-31137170/" },
      { name: "Margarita", url: "https://www.pexels.com/photo/rich-vibrant-textured-red-clay-surface-40701182/" },
    ],
    results: null,
    fr: {
      name: "Mutembwe 2",
      tagline:
        "Développement minier artisanal : les travaux d’échantillonnage démarrent prochainement pour mieux connaître le potentiel du site.",
      pillars: ["Mines", "Cuivre et cobalt", "Échantillonnage"],
      client: "Coopérative minière",
      location: "Haut-Katanga, RDC",
      services: ["Échantillonnage", "Études géologiques", "Logistique"],
      summary:
        "Partenariat de services avec une coopérative minière : les travaux d’échantillonnage et les études géologiques démarrent prochainement.",
      facts: [
        { label: "Site", value: "Mutembwe 2, Haut-Katanga, RDC" },
        { label: "Évaluations techniques", value: "Approuvées par le ministère des Mines" },
        { label: "Étape", value: "Échantillonnage : démarrage prochain" },
        { label: "Engagement", value: "Partenariat de services miniers" },
      ],
      intro:
        "Sur le site de Mutembwe 2, TEK Communication accompagne une coopérative minière dans le développement de ses activités artisanales de cuivre et de cobalt.",
      introMore:
        "Les évaluations techniques du site ont été réalisées et approuvées par le ministère des Mines : les travaux d’échantillonnage commenceront prochainement. Comme à Mabanga 2, TEK Communication intervient en tant que partenaire de services miniers intégré.",
      story: [
        {
          type: "split",
          eyebrow: "Première étape",
          title: "Connaître le gisement avant d’investir",
          image: { src: pexels(20258496), alt: "Échantillons de minerai dans la paume d’une main" },
          paragraphs: [
            "Les coopératives minières artisanales jouent un rôle important dans l’économie minière congolaise, mais leur développement est souvent freiné par un accès limité au capital, à l’expertise technique, aux équipements et aux réseaux commerciaux.",
            "Avant toute décision d’équipement ou d’investissement, il faut une connaissance fiable du site. Les évaluations techniques, déjà approuvées par le ministère des Mines, ont posé les bases ; l’échantillonnage et les analyses minéralogiques permettent d’évaluer le potentiel de Mutembwe 2 et de bâtir un projet viable, efficace et responsable.",
          ],
          chips: ["Échantillonnage", "Études géologiques", "Analyses minéralogiques"],
        },
        {
          type: "split",
          eyebrow: "Notre rôle",
          title: "Un partenaire de services miniers intégré",
          image: { src: pexels(17146230), alt: "Un géologue examine un échantillon de roche" },
          paragraphs: [
            "TEK Communication accompagne la coopérative à chaque étape, du démarrage des travaux d’échantillonnage jusqu’à l’activité opérationnelle.",
            "Notre approche associe coordination technique, achats, logistique, mobilisation des ressources et appui commercial, dans un cadre structuré et adapté aux besoins du client.",
            "Grâce à son réseau de partenaires spécialisés et à sa connaissance du contexte minier local, TEK Communication donne accès à des capacités que la coopérative aurait du mal à mobiliser seule.",
          ],
        },
        {
          type: "scope",
          eyebrow: "Phase en préparation",
          title: "Échantillonnage et études géologiques",
          lead: "Pour cette première phase, TEK Communication coordonne :",
          items: [
            { icon: "survey", text: "La préparation de la campagne d’échantillonnage, sur la base des évaluations techniques approuvées" },
            { icon: "sample", text: "Les études géologiques et le prélèvement des échantillons" },
            { icon: "content", text: "Les analyses minéralogiques et l’interprétation des résultats" },
            { icon: "truck", text: "La mobilisation des équipements, des consommables et de la logistique" },
            { icon: "shield", text: "La sécurité des opérations, la traçabilité des échantillons et la conformité réglementaire" },
          ],
          summary: "Les résultats orienteront les prochaines étapes du projet.",
        },
        {
          type: "roadmap",
          eyebrow: "Feuille de route",
          title: "Les étapes du projet",
          items: [
            { done: true, tag: "Réalisé", label: "Évaluations techniques, approuvées par le ministère des Mines" },
            { current: true, tag: "Prochainement", label: "Échantillonnage et études géologiques" },
            { tag: "Ensuite", label: "Analyse des résultats et planification opérationnelle" },
            { tag: "À terme", label: "Équipements, financement, développement commercial et accès aux circuits d’achat agréés" },
          ],
        },
        {
          type: "privacy",
          eyebrow: "Notre approche",
          title: "Un partenariat fondé sur les capacités locales",
          paragraphs: [
            "La coopérative conserve son identité institutionnelle et ses responsabilités. TEK Communication apporte des services et une expertise complémentaires, conçus pour renforcer ses capacités opérationnelles.",
            "Ce modèle collaboratif repose sur la participation locale, le transfert de connaissances et la professionnalisation progressive de l’activité minière artisanale.",
          ],
          items: [
            { icon: "pupil", text: "Participation locale" },
            { icon: "content", text: "Transfert de connaissances" },
            { icon: "signal", text: "Professionnalisation progressive" },
          ],
          quote:
            "Notre approche consiste à renforcer les structures locales existantes, pas à les remplacer.",
        },
        { type: "gallery" },
        {
          type: "commitment",
          eyebrow: "Impact",
          title: "Préparer une valeur durable",
          paragraphs: [
            "En posant dès le départ des bases techniques solides, le partenariat vise à contribuer à un écosystème minier artisanal plus structuré, plus productif et commercialement durable.",
            "Par un accompagnement intégré et des pratiques commerciales responsables, TEK Communication veut aider à transformer le potentiel minier local en opportunités économiques durables.",
          ],
          closing:
            "Des opportunités durables pour les coopératives, leurs membres et les communautés où elles opèrent.",
        },
      ],
      cta: {
        title: "Vous préparez un projet minier ?",
        text: "Échantillonnage, études géologiques, logistique, financement : parlons de vos besoins.",
        button: "Nous contacter",
        note: "Un partenariat de services miniers de TEK Communication.",
        image: pexels(40701182),
      },
    },
    en: {
      name: "Mutembwe 2",
      tagline:
        "Artisanal mining development: sampling work starts shortly to establish the site’s potential.",
      pillars: ["Mining", "Copper & cobalt", "Sampling"],
      client: "Mining cooperative",
      location: "Haut-Katanga, DRC",
      services: ["Sampling", "Geological studies", "Logistics"],
      summary:
        "A services partnership with a mining cooperative: sampling work and geological studies start shortly.",
      facts: [
        { label: "Site", value: "Mutembwe 2, Haut-Katanga, DRC" },
        { label: "Technical assessments", value: "Approved by the Ministry of Mines" },
        { label: "Stage", value: "Sampling: starting shortly" },
        { label: "Engagement", value: "Mining support services partnership" },
      ],
      intro:
        "At the Mutembwe 2 site, TEK Communication supports a mining cooperative in developing its artisanal copper and cobalt mining activities.",
      introMore:
        "Technical assessments of the site have been completed and approved by the Ministry of Mines, and sampling work will begin shortly. As at Mabanga 2, TEK Communication acts as an integrated mining services partner.",
      story: [
        {
          type: "split",
          eyebrow: "First step",
          title: "Knowing the deposit before investing",
          image: { src: pexels(20258496), alt: "Ore samples in the palm of a hand" },
          paragraphs: [
            "Artisanal mining cooperatives play an important role in the Congolese mining economy, but their development is often held back by limited access to capital, technical expertise, equipment and commercial networks.",
            "Before any decision on equipment or investment, the site has to be properly understood. The technical assessments, already approved by the Ministry of Mines, have laid the groundwork; sampling and mineral analysis establish the potential of Mutembwe 2 and lay the ground for a viable, efficient and responsible operation.",
          ],
          chips: ["Sampling", "Geological studies", "Mineral analysis"],
        },
        {
          type: "split",
          eyebrow: "Our role",
          title: "An integrated mining services partner",
          image: { src: pexels(17146230), alt: "A geologist examining a rock sample" },
          paragraphs: [
            "TEK Communication supports the cooperative at every stage, from the start of sampling through to operational activity.",
            "Our approach combines technical coordination, procurement, logistics, resource mobilisation and commercial support within a structured framework tailored to the client’s needs.",
            "Drawing on its network of specialised partners and its understanding of the local mining environment, TEK Communication opens up capabilities that the cooperative would find hard to mobilise on its own.",
          ],
        },
        {
          type: "scope",
          eyebrow: "Phase in preparation",
          title: "Sampling and geological studies",
          lead: "For this first phase, TEK Communication coordinates:",
          items: [
            { icon: "survey", text: "Preparation of the sampling campaign, building on the approved technical assessments" },
            { icon: "sample", text: "Geological investigations and sample collection" },
            { icon: "content", text: "Mineral analysis and interpretation of the results" },
            { icon: "truck", text: "Mobilisation of equipment, consumables and logistics" },
            { icon: "shield", text: "Operational safety, sample traceability and regulatory compliance" },
          ],
          summary: "The results will shape the next stages of the project.",
        },
        {
          type: "roadmap",
          eyebrow: "Roadmap",
          title: "Project stages",
          items: [
            { done: true, tag: "Completed", label: "Technical assessments, approved by the Ministry of Mines" },
            { current: true, tag: "Starting shortly", label: "Sampling and geological studies" },
            { tag: "Next", label: "Analysis of results and operational planning" },
            { tag: "Later", label: "Equipment, financing, commercial development and access to authorised buying channels" },
          ],
        },
        {
          type: "privacy",
          eyebrow: "Our approach",
          title: "A partnership built around local capabilities",
          paragraphs: [
            "The cooperative retains its institutional identity and responsibilities, while TEK Communication provides complementary services and expertise designed to enhance its operational capabilities.",
            "This collaborative model rests on local participation, knowledge transfer and the progressive professionalisation of artisanal mining.",
          ],
          items: [
            { icon: "pupil", text: "Local participation" },
            { icon: "content", text: "Knowledge transfer" },
            { icon: "signal", text: "Progressive professionalisation" },
          ],
          quote:
            "Our approach is to strengthen existing local structures, not to replace them.",
        },
        { type: "gallery" },
        {
          type: "commitment",
          eyebrow: "Impact",
          title: "Laying the ground for lasting value",
          paragraphs: [
            "By building solid technical foundations from the outset, the partnership aims to contribute to a more structured, productive and commercially sustainable artisanal mining ecosystem.",
            "Through integrated support and responsible business practices, TEK Communication seeks to help turn local mining potential into lasting economic opportunities.",
          ],
          closing:
            "Lasting opportunities for cooperatives, their members and the communities in which they operate.",
        },
      ],
      cta: {
        title: "Preparing a mining project?",
        text: "Sampling, geological studies, logistics, financing: tell us what you need.",
        button: "Contact us",
        note: "A mining support services partnership by TEK Communication.",
        image: pexels(40701182),
      },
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
