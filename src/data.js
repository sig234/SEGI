// Tout le contenu du site est ici (source : segi.ma). Images : /public/images (voir README).

export const contact = {
  address: "46 Bd Zerktouni, 5ème étage N° 17, Casablanca, Maroc",
  phones: ["(+212) 701 303 031", "(+212) 520 153 035"],
  email: "info@segi.ma",
  hours: ["Lundi – Vendredi : 9h00 – 17h30", "Samedi : 9h00 – 13h00"],
  support: "Support disponible 24h/24, 7j/7",
  mapSrc: "https://maps.google.com/maps?q=46%20bd%20zerktouni%20ETG%205%20appt%2017%20&t=m&z=14&output=embed&iwloc=near",
  // Renseignez les liens que vous voulez afficher (vides = icône masquée)
  social: {
    linkedin: "https://www.linkedin.com/in/segi-soci%C3%A9t%C3%A9-d-%C3%A9tude-geomatic-et-infotechnologies-647132217/",
    facebook: "",
    youtube: "",
    instagram: "",
  },
};

// Formulaire de contact : collez ici l'URL de votre service (ex. https://formspree.io/f/xxxx).
// Vide = le formulaire ouvre le client mail du visiteur avec un message pré-rempli.
export const formEndpoint = "";

/* ---------------- Accueil ---------------- */
export const heroSlides = ["slide-side4.png", "slide-side3.png"];
export const heroWords = ["territoire intelligent", "agriculture de précision", "ressource en eau"];

// Sections de la page d'accueil (id → libellé) : navigation latérale + liens du pied de page
export const homeSections = [
  ["top", "Accueil"],
  ["offres", "Nos offres"],
  ["apropos", "À propos"],
  ["expertises", "Expertises"],
  ["secteurs", "Secteurs"],
  ["materiel", "Matériel"],
  ["partenaires", "Partenaires"],
];

export const intro = [
  "SEGI est une société marocaine qui œuvre dans les domaines de l’informatique décisionnelle, du système d’information géographique, de la télédétection et des technologies de l’information. Ses principales activités : l’infotechnologie, l’informatique et la transformation digitale, la télédétection spatiale, la mise en œuvre de systèmes de gestion de bases de données spatiales, la cartographie et la digitalisation, ainsi que la mise en place de solutions SIG et informatiques adaptées aux besoins de ses clients.",
  "Le succès de SEGI dans tous ses projets est le fruit des efforts d’une équipe d’ingénieurs-conseils et de techniciens dynamiques, forts d’une large expérience dans leur spécialité. SEGI opère essentiellement au Maroc, avec la volonté de s’ouvrir sur l’Afrique et le Moyen-Orient.",
];

export const pillars = [
  { icon: "Map", title: "SI et Consulting", text: "Solutions SIG métiers, systèmes d’information, bases de données spatiales, cartographie et digitalisation." },
  { icon: "Ruler", title: "Étude et Ingénierie", text: "Prestations de maîtrise d’œuvre et d’assistance à maîtrise d’ouvrage." },
  { icon: "GraduationCap", title: "Formation", text: "Formation, communication et coaching en géomatique et infotechnologie." },
];

export const expertises = [
  { icon: "Sun", title: "Énergie renouvelable", image: "serv-energie.jpg", to: "/contact", text: "Étude de faisabilité énergétique, dimensionnement et installation de systèmes solaires thermiques et photovoltaïques, optimisation et mise en place des techniques d’efficacité énergétique." },
  { icon: "HardHat", title: "Génie civil", image: "serv-genie-civil.jpg", to: "/secteurs/bati", text: "Suivi périodique et régulier de l’exécution des travaux de terrassement, assainissement, eau potable, réseaux divers et voiries par drone." },
  { icon: "Leaf", title: "Environnement", image: "serv-environnement.jpg", to: "/contact", text: "Étude d’impact sur l’environnement, diagnostics, identification et maîtrise des sources de pollution de l’eau et du sol, impacts des activités anthropiques." },
  { icon: "Droplets", title: "Ressources en eau", image: "serv-eau.jpg", to: "/secteurs/hydrologique", text: "Prospection des eaux souterraines (profondeur des nappes, niveau piézométrique, salinité, éléments physico-chimiques) et cartographie hydrologique par cartes thématiques." },
  { icon: "Satellite", title: "Cartographie SIG, télédétection", image: "serv-sig.jpg", to: "/a-propos", text: "Conception, modélisation et mise en place de solutions SIG métiers à la demande, traitement de l’imagerie satellitaire et extraction de l’information géographique." },
  { icon: "Code2", title: "Développement informatique", image: "serv-dev.jpg", to: "/secteurs/informatique-et-developpement", text: "Informatique décisionnelle et technologies de l’information." },
];

/* ---------------- Secteurs ----------------
   images : [couverture, ...galerie] — side : image affichée à côté de la liste (optionnelle)
   services : "Titre" ou ["Titre", "Détail"] */
export const sectors = [
  {
    slug: "agricole", icon: "Wheat", name: "Secteur agricole",
    intro: "Agriculture de précision : drone, imagerie et SIG au service des cultures.",
    images: ["secteur-agricole-1.jpg", "secteur-agricole-2.png", "secteur-agricole-3.jpg"], side: "secteur-agricole-side.jpg",
    services: [
      "Agriculture de précision",
      ["Détection de stress", "Présence de champignons, de parasites et de maladies."],
      "Estimation de la couverture végétale ou indice de végétation, caractérisation du couvert végétal et de la biomasse",
      "Cartographie des terrains agricoles",
      ["Pilotage de la fertilisation", "Détection des dégâts, modulation du semis, gestion des zones de fertilisation."],
      "Détermination des quantités d’eau d’irrigation",
      "Détermination des paramètres météorologiques pour une meilleure production agricole",
    ],
  },
  {
    slug: "bati", icon: "Building2", name: "Secteur bâti",
    intro: "Génie civil, topographie et suivi de chantier par drone.",
    images: ["secteur-bati-1.jpg", "secteur-bati-2.jpg", "secteur-bati-3.jpg"], side: "secteur-bati-side.jpeg",
    services: [
      "Suivi de l’expansion urbaine par drone",
      "Délimitation des lotissements",
      "Digitalisation de l’information",
      ["Levés urbanistiques", "Plan de l’existant, plan d’intérieur, plan d’alignement, plan de récolement."],
      "Modélisation 3D",
      "BIM et maquette",
      "Création de cartes thématiques",
      "Photogrammétrie",
      "Cartographie de l’occupation des sols",
    ],
  },
  {
    slug: "hydrologique", icon: "Droplets", name: "Secteur hydrologique",
    intro: "Prospection des eaux souterraines et cartographie hydrologique.",
    images: ["secteur-hydrologique-1.png", "secteur-hydrologique-2.jpg", "secteur-hydrologique-3.jpg"],
    services: [
      ["Prospection des eaux souterraines", "Profondeur des nappes, niveau piézométrique, salinité, éléments physico-chimiques des eaux."],
      ["Cartographie hydrologique", "Élaboration de cartes thématiques."],
      "Détection des infiltrations d’eaux salées",
      "Extraction des réseaux hydrographiques",
      "Délimitation des bassins versants",
      "Création de cartes de vulnérabilité à la pollution des eaux souterraines",
      "Repérage des points d’eau potable",
      "Gestion et suivi des réseaux d’assainissement",
      "Évaluation des impacts et surveillance des nappes",
    ],
  },
  {
    slug: "minier", icon: "Pickaxe", name: "Secteur minier",
    intro: "Cartographie, topographie par drone et surveillance des sites miniers.",
    images: ["secteur-minier-1.jpg", "secteur-minier-2.jpg", "secteur-minier-3.jpg"],
    services: [
      "Cartographie et localisation des sites miniers",
      "Télédétection spatiale",
      "Étude géologique",
      "Étude d’impact environnemental",
      "Réhabilitation des carrières",
      "Modélisation 3D",
      "Topographie des mines à ciel ouvert par drone",
      "Surveillance des sites par drone",
    ],
  },
  {
    slug: "industriel", icon: "Factory", name: "Secteur industriel",
    intro: "Détection des réseaux enterrés, géoréférencement et exploitation des sites.",
    images: ["secteur-industriel-1.jpg", "secteur-industriel-2.jpg", "secteur-industriel-3.jpg"], side: "secteur-industriel-side.jpg",
    services: [
      ["Géo-détection des réseaux enterrés et géoréférencement", "Géoréférencement précis des réseaux enterrés : électricité, éclairage public, feux tricolores et télécom."],
      "Réalisation des réseaux de canalisation des eaux de pluie",
      ["Gestion et exploitation du secteur minier", "Prospection minérale pour une surface donnée, modèle d’exploitation 3D."],
      ["Étude de la qualité des roches", "Identification des fractures dans les couches de marbre ou d’argile dans le calcaire."],
    ],
  },
  {
    slug: "informatique-et-developpement", icon: "Monitor", name: "Informatique et développement",
    intro: "Sites web, applications web et mobiles, géoportails et hébergement.",
    images: ["secteur-informatique-1.jpg", "secteur-informatique-2.jpg", "secteur-informatique-3.jpg"], side: "secteur-informatique-side.jpg",
    services: [
      "Rédaction de cahier des charges et du contenu",
      "Conception et développement de site web dynamique",
      "Conception et développement de site web e-commerce",
      "Conception et développement d’application web",
      "Conception et développement d’application mobile",
      "Développement de géoportail web et mobile",
      "Référencement web et community management",
      "Hébergement web",
    ],
  },
];

export const equipment = [
  { icon: "Plane", name: "Drone DJI Phantom RTK", image: "materiel-drone.jpg", text: "Appareil photo amélioré avec capteur 1 pouce de 20 mégapixels, capable de filmer en 4K à 60 i/s et de prendre des photos en rafale à 14 i/s." },
  { icon: "Radar", name: "GPR – Géoradar", image: "materiel-gpr.jpg", text: "Radar à pénétration de sol : appareil géophysique qui utilise des micro-ondes pour étudier la composition et la structure du sous-sol." },
  { icon: "Waves", name: "PQWT-S500.500M – Détecteur d’eau", image: "materiel-pqwt.png", text: "Basé sur le champ électromagnétique terrestre et les différences de conductivité des structures géologiques pour localiser les eaux souterraines ; les changements de structure s’affichent en temps réel sous forme de courbes." },
];

export const partners = [
  { name: "Metashape", image: "partenaire-metashape.png" },
  { name: "Kaspersky", image: "partenaire-kaspersky.jpg" },
  { name: "HydroMagic", image: "partenaire-hydromagic.png" },
  { name: "Sky-Drones", image: "partenaire-skydrones.jpg" },
  { name: "Partenaire SEGI", image: "partenaire-5.png" },
];

/* ---------------- À propos ---------------- */
export const about = {
  text: "Créée en 2020, SEGI est une société d’ingénierie pluridisciplinaire intervenant dans les projets d’informatique décisionnelle et de transformation digitale, de systèmes d’information et d’infotechnologie, de géomatique et de leurs applications dans divers secteurs socio-économiques : environnement, agriculture, bâtiment et travaux publics, mines, transport et hydraulique. Avec l’ambition de devenir un leader de la géomatique et de l’infotechnologie, SEGI dispose d’une équipe pluridisciplinaire soudée.",
};

export const prestations = [
  { icon: "Ruler", title: "Prestations de maîtrise d’œuvre", text: "Études techniques, économiques et environnementales et suivi des travaux de réalisation dans les secteurs et domaines de compétences de SEGI ; ordonnancement, pilotage et coordination (OPC) ; management de la qualité ; assistance à l’exploitation des nouvelles technologies de l’information et au transfert de compétences dans la géomatique et l’infotechnologie." },
  { icon: "Compass", title: "Prestations d’assistance à maîtrise d’ouvrage", text: "Montage et planification des projets à dimension digitale et technologique par l’informatique et la géomatique, selon les règles de l’art ; préparation de termes de référence adaptés à chaque situation ; assistance à l’évaluation des offres et à la sélection des prestataires ; suivi et pilotage des études et des investigations ; accompagnement des collaborateurs et partenaires sur tous les plans." },
];

export const skills = [
  "Informatique décisionnelle et transformation digitale",
  "Systèmes d’information et sécurité informatique",
  "Développement web et mobile",
  "Système d’information géographique",
  "Télédétection spatiale et radar",
  "Photogrammétrie",
  "Cartographie thématique 2D & 3D et webmapping",
  "Systèmes de gestion de bases de données spatiales et SGBD",
  "Géoinformation",
  "Géolocalisation",
  "Gestion de flottes",
  "Services drone",
  "Assistance technique et accompagnement",
  "Formation, communication et coaching",
];

// Chiffres clés ("from" = valeur de départ de l'animation)
export const stats = [
  { value: 2020, from: 2000, label: "Année de création" },
  { value: sectors.length, label: "Secteurs couverts" },
  { value: skills.length, label: "Domaines de compétences" },
  { value: 24, suffix: "h/24", label: "Support, 7j/7" },
];
