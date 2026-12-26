import type { NomPlanche } from "./planches";

/* ------------------------------------------------------------------
   Contenu du site Lamarck Group.
   Sources, de la plus récente à la plus ancienne :
   - LinkedIn, pages Lamarck Group, Lamarck - Data & IA et Lamarck Institute (relevé du 23 décembre 2026) :
     organisation, responsables, offres, publications, index Egapro ;
   - registre du commerce (Pappers, novembre 2026) : gérants, capital ;
   - lamarck-group.com : histoire, fondateurs, convictions, partenaires, mentions légales, portraits.
   Les descriptions courtes de chaque expertise sont rédigées pour la maquette : à valider.
------------------------------------------------------------------- */

export const nav = [
  { href: "/groupe", label: "Le Groupe" },
  { href: "/expertises", label: "Expertises" },
  { href: "/references", label: "Références" },
  { href: "/publications", label: "Publications" },
  { href: "/carrieres", label: "Carrières" },
] as const;

export const contactLabel = "Nous contacter";

export const siteUrl = "https://www.lamarck-group.com";

export const contact = {
  email: "contact@lamarck-group.com",
  phone: "06 76 45 16 13",
  address: ["43-45 avenue Kléber", "75116 Paris"],
  linkedin: "https://www.linkedin.com/company/lamarck-group",
  jobsWttj: "https://www.welcometothejungle.com/fr/companies/lamarck-group",
  jobsLinkedin: "https://www.linkedin.com/company/lamarck-group/jobs",
};

export const legal = {
  name: "Lamarck Group",
  form: "SARL",
  // Le site actuel indique 650 000 €, le registre (RNE, Pappers) 637 000 € : à confirmer.
  capital: "637 000 €",
  siren: "819 227 760",
  rcs: "RCS Paris",
  vat: "FR 15 819 227 760",
  director: "Frédéric Paulet",
  // Hébergeur actuel (OVH). À mettre à jour si le nouveau site change d'hébergeur.
  host: {
    name: "OVH SAS",
    detail: "SAS au capital de 10 069 020 €, RCS Lille Métropole 424 761 419",
    address: "2 rue Kellermann, 59100 Roubaix, France",
  },
};

export const facts = {
  founded: "2014",
  people: "plus de 200",
  clients: "52",
  // Dernier chiffre de groupe communiqué (site Keystone by Lamarck). Pas de consolidé 2025 publié.
  revenue: "25 M€",
  revenueYear: "2024",
};

/** Distinctions publiées par le groupe. */
export const distinctions = [
  { nom: "B Corp", valeur: "100,3", detail: "Certifié depuis 2020, score renouvelé" },
  { nom: "Index Egapro", valeur: "98/100", detail: "Égalité entre les femmes et les hommes, 2026" },
  { nom: "Qualiopi", valeur: "Certifié", detail: "Formations de Lamarck Institute" },
];

export const offices = [
  { city: "Paris", detail: "Siège, 43-45 avenue Kléber, 75116" },
  { city: "Lille", detail: "Hauts-de-France" },
  { city: "Nantes", detail: "Pays de la Loire" },
  { city: "Bordeaux", detail: "Nouvelle-Aquitaine" },
];

export const alsoIn = ["Marseille", "Grenoble", "Niort"];

/* ------------------------------------------------------------------
   Pôles
------------------------------------------------------------------- */
export type Pole = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  planche: NomPlanche;
  specimen: NomPlanche;
  lead: { name: string; role: string };
  team?: string;
  expertises: { name: string; text: string }[];
  partners?: string[];
};

export const poles: Pole[] = [
  {
    slug: "banque-finance",
    name: "Banque et finance",
    short: "Front office, risques, ALM, réglementaire et systèmes d'information financiers.",
    intro:
      "Le métier d'origine de Lamarck. Nos consultants connaissent les salles de marché, les fonctions risques et les directions financières de l'intérieur, et mènent les transformations du cadrage à la mise en œuvre.",
    planche: "peignes",
    specimen: "spec-peigne",
    lead: { name: "Gwenola Xantopoulos", role: "Partner, responsable de la Practice Finance" },
    team: "Ligne métier Market Risk : Mounia Drissi, directrice.",
    expertises: [
      {
        name: "Front office et instruments financiers",
        text: "Produits, cycle de vie des opérations et chaînes front-to-back.",
      },
      {
        name: "Risques de marché",
        text: "Mesure, encadrement et reporting des risques de marché. FRTB : approche standard, sensibilités et cohérence entre front office, risques et finance.",
      },
      {
        name: "Risques de crédit et de contrepartie",
        text: "Modèles de notation, octroi, suivi et provisionnement ; expositions, collatéral et ajustements de valorisation.",
      },
      {
        name: "Risques climatiques et ESG",
        text: "Matérialité des risques climatiques dans les risques bancaires, avec le Lab R&D. Mise en œuvre des réglementations ESG.",
      },
      {
        name: "Gestion actif-passif",
        text: "Liquidité, risque de taux du portefeuille bancaire, scénarios et pilotage du bilan.",
      },
      {
        name: "Réglementaire et reporting",
        text: "Préparation aux exigences des superviseurs et grands chantiers de reporting, dont IReF et BCBS 239.",
      },
      {
        name: "Systèmes d'information financiers",
        text: "Cadrage, choix et déploiement des outils des directions financières et des risques.",
      },
    ],
  },
  {
    slug: "data-ia",
    name: "Data et IA",
    short: "Gouvernance des données, conformité AI Act et mise en production de l'IA.",
    intro:
      "Plus de 60 consultants accompagnent banques et entreprises, de la qualité des données jusqu'aux agents en production. Le pôle, né sous le nom d'Ishango, est présent à Paris, Lille et Marseille.",
    planche: "porpite",
    specimen: "spec-porpite",
    lead: { name: "Didier Dumont", role: "Responsable de la Practice Data & IA" },
    team: "Développement : Quentin Roussel.",
    partners: ["Collibra"],
    expertises: [
      {
        name: "Diagnostic AI Act",
        text: "Repérer les systèmes à haut risque et tracer le chemin vers la conformité.",
      },
      {
        name: "Data readiness",
        text: "Vérifier que les données sont prêtes à alimenter les modèles : qualité, traçabilité, contexte métier.",
      },
      {
        name: "Gouvernance des agents",
        text: "Définir qui pilote, contrôle et répond de chaque agent.",
      },
      {
        name: "Processus agentiques",
        text: "Passer d'un cas d'usage isolé à un processus qui tourne en production.",
      },
      {
        name: "Gouvernance de la donnée",
        text: "Rôles, catalogue, lignage et qualité, avec notre partenaire Collibra.",
      },
      {
        name: "Ontologies métier",
        text: "Décrire les notions, leurs liens et leurs règles, pour que les agents s'appuient sur le contexte de l'entreprise.",
      },
    ],
  },
  {
    slug: "blockchain",
    name: "Blockchain et tokenisation",
    short: "De la stratégie aux cas d'usage, pour les banques et les grands groupes.",
    intro:
      "Le pôle, lancé en 2022 sous le nom de Hanzō, aide les institutions à comprendre, cadrer puis piloter leurs projets : tokenisation d'actifs financiers, règlement et collatéral en continu, partage de données.",
    planche: "oscabrions",
    specimen: "spec-oscabrion",
    lead: { name: "Thomas Boidot-Dorémieux", role: "Responsable de la Practice Blockchain" },
    partners: ["SettleMint"],
    expertises: [
      {
        name: "Stratégie et cadrage",
        text: "Identifier les usages utiles, leurs conditions de réussite et leurs impacts sur les métiers.",
      },
      {
        name: "Tokenisation d'actifs financiers",
        text: "Émission, conservation, comptabilisation et conformité des actifs tokenisés.",
      },
      {
        name: "Règlement et collatéral",
        text: "Préparer les opérations à des marchés ouverts en continu : mobilisation du collatéral, repo intrajournalier.",
      },
      {
        name: "Données partagées",
        text: "Collecte et partage de données fiables entre acteurs, par exemple pour les données ESG et carbone.",
      },
    ],
  },
  {
    slug: "institute",
    name: "Lamarck Institute",
    short: "Formation, coaching et accompagnement des organisations.",
    intro:
      "L'institut forme les consultants du groupe et les équipes de ses clients, et accompagne les organisations dans leurs transformations. Il est certifié Qualiopi.",
    planche: "oursins",
    specimen: "spec-oursin",
    lead: { name: "Aymeric Magnan de Bellevue", role: "CEO Lamarck Institute" },
    partners: ["Finance Innovation"],
    expertises: [
      {
        name: "Soft skills",
        text: "Process Com, MBTI, art oratoire et leadership.",
      },
      {
        name: "Gestion de projet",
        text: "Préparation aux certifications PRINCE2, PMP, Scrum et ITIL, et conduite de projets d'IA avec le référentiel CPMAI.",
      },
      {
        name: "Métiers de la finance",
        text: "Finance de marché, risques et outils comme VBA.",
      },
      {
        name: "Coaching",
        text: "Accompagnement individuel de managers et coaching d'organisations.",
      },
      {
        name: "Accueil des personnes en situation de handicap",
        text: "Conseil et adaptation des parcours.",
      },
    ],
  },
];

/** Cabinet du groupe doté de son propre site. */
export const keystone = {
  name: "Keystone by Lamarck",
  short: "Conseil et recrutement pour l'assurance et la gestion d'actifs.",
  lead: "Alexandra Jovic",
  url: "https://www.keystone-lamarck.com/",
};

/* Offre TRUST, présentée par le groupe en novembre 2026. */
export const trust = {
  name: "TRUST",
  deadline: "2 décembre 2027",
  deadlineText:
    "L'AI Act s'appliquera aux systèmes d'IA à haut risque, dont le scoring de crédit, la tarification en assurance vie et santé, et le recrutement.",
};

/* ------------------------------------------------------------------
   Groupe
------------------------------------------------------------------- */
export const leaders = [
  {
    name: "Frédéric Paulet",
    role: "Fondateur, CEO du groupe",
    bio: "Diplômé de Montpellier Business School, il co-fonde Lamarck RH en 2012 puis Lamarck Financial Services en 2014. Il dirige Lamarck Group depuis 2018.",
  },
  {
    name: "Pierre-Yves Etourneau",
    role: "Cofondateur, gérant du groupe",
    bio: "Après des années de développement en finance de marché et en énergie, il lance Lamarck Financial Services en 2014 avec Frédéric Paulet. Il pilote la performance et la stratégie financière du groupe depuis 2020.",
  },
  {
    name: "Laurent Lemarié",
    role: "Cofondateur, gérant du groupe",
    bio: "Après une carrière en France, en Belgique, en Allemagne et en Angleterre, il crée à Londres son premier cabinet, devenu Lamarck Corporate Services en 2016.",
  },
  {
    name: "Élodie Buffeteau",
    role: "Cofondatrice, ressources humaines",
    bio: "Diplômée de la Sorbonne, elle structure les ressources humaines dès 2015 et co-fonde le groupe en 2018. Elle porte l'engagement, la RSE et la qualité de vie au travail.",
  },
  {
    name: "Aymeric Magnan de Bellevue",
    role: "CEO Lamarck Institute",
    bio: "Statisticien passé par la Coface puis par dix-huit ans de conseil, il fonde Lamarck Institute. Il accompagne aujourd'hui les organisations dans leurs projets d'IA.",
  },
];

export const timeline = [
  { year: "2012", text: "Création de Lamarck RH." },
  { year: "2014", text: "Lancement de Lamarck Financial Services, premier cabinet de conseil du groupe." },
  { year: "2016", text: "Lamarck Solutions, Lamarck Corporate Services et Lamarck Institute." },
  { year: "2018", text: "Les cabinets se réunissent au sein de Lamarck Group." },
  { year: "2020", text: "Certification B Corp." },
  { year: "2022", text: "Lancement de Hanzō, filiale dédiée à la blockchain." },
  { year: "2026", text: "Ishango devient Lamarck Data & IA. Le groupe s'organise autour de trois pôles." },
];

export const convictions = [
  { title: "Osez", text: "Soyez audacieux si vous travaillez avec nous." },
  { title: "Élevez les autres", text: "Faites-les progresser, travaillez en confiance. C'est la base de notre ADN." },
  { title: "Faites en sorte que ça marche", text: "Provoquez le succès." },
];

export const partners = [
  {
    name: "Institut Louis Bachelier",
    role: "Recherche sur les risques climatiques",
    url: "https://www.institutlouisbachelier.org",
  },
  { name: "Collibra", role: "Gouvernance des données", url: "https://www.collibra.com" },
  { name: "SettleMint", role: "Plateforme blockchain", url: "https://www.settlemint.com" },
  { name: "Finance Innovation", role: "Formations finance et projet", url: "https://finance-innovation.org" },
  { name: "Bpifrance", role: "Communauté du Coq Vert", url: "https://www.bpifrance.fr" },
];

export const communities = [
  "Risques de crédit",
  "Risques de marché",
  "ALM",
  "Digital",
  "Reporting et finance",
  "Data gouvernance",
  "Project management",
  "Innovation managériale",
];

/* Portraits repris de la page « Collaborateurs-Use cases » du site actuel (prénoms seuls, comme sur le site). */
export const people = [
  {
    name: "Emmanuelle",
    role: "Docteure en mathématiques appliquées, Lab Innovation",
    text: "Après des travaux de recherche chez PSA Peugeot-Citroën puis à l'ONERA sur la simulation d'écoulements complexes, elle applique la modélisation mathématique aux risques climatiques.",
  },
  {
    name: "Ali",
    role: "Chercheur en environnement, Lab Innovation",
    text: "Docteur en géosciences de Sorbonne Université, passé par le BRGM, il évalue les risques physiques liés aux événements climatiques extrêmes pour les institutions financières.",
  },
  {
    name: "Yesica",
    role: "Communauté Risques de crédit",
    text: "Douze ans en banque et en finance, de Citibank et GE Capital au Mexique à la refonte de modèles de notation validés par la BCE.",
  },
  {
    name: "Maxime",
    role: "Communauté ALM",
    text: "Spécialiste du risque de liquidité, il a fondé la ligne métier ESG du groupe et porté un projet de scoring ESG pour les bilans bancaires.",
  },
  {
    name: "Mounia",
    role: "Ligne métier Market Risk",
    text: "Arrivée comme consultante sur les dérivés exotiques de crédit et de taux, elle dirige aujourd'hui la ligne métier Market Risk.",
  },
];

export const hiringSteps = [
  { title: "Candidature", text: "Vous postulez à une offre ou spontanément." },
  { title: "Échange RH", text: "Un premier échange sur votre parcours et vos envies d'évolution." },
  { title: "Entretien métier", text: "Une discussion de fond avec un expert de votre future communauté." },
  { title: "Rencontre avec la direction", text: "Un dernier échange, puis notre proposition." },
];

/* ------------------------------------------------------------------
   Références : missions décrites sur lamarck-group.com (portraits de
   collaborateurs). Le déroulé est reconstitué : à faire valider.
------------------------------------------------------------------- */
export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  pole: string;
  theme: string;
  specimen: NomPlanche;
  summary: string;
  context: string;
  approach: { title: string; text: string }[];
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "refonte-modeles-notation-credit",
    title: "Refonte de trois modèles de notation de crédit validés par la BCE",
    client: "Une banque de financement et d'investissement internationale",
    sector: "Banque",
    pole: "banque-finance",
    theme: "Risques de crédit",
    specimen: "spec-peigne",
    summary:
      "Revue et refonte de trois modèles de notation au sein de l'équipe Méthodologies, jusqu'à leur validation par la BCE.",
    context:
      "Les modèles internes de notation de la banque devaient être revus pour répondre aux attentes du superviseur européen, sans interrompre l'usage quotidien des notations par les équipes de crédit.",
    approach: [
      {
        title: "Diagnostic des méthodologies",
        text: "Revue des modèles existants, des données utilisées et des écarts avec le cadre réglementaire.",
      },
      {
        title: "Refonte des modèles",
        text: "Travail conjoint avec l'équipe Méthodologies de notation sur trois modèles.",
      },
      {
        title: "Documentation et mise en conformité",
        text: "Rédaction de la documentation attendue par le superviseur et préparation des échanges de validation.",
      },
    ],
    results: [
      "Trois modèles de notation validés par la BCE.",
      "Une documentation méthodologique conforme au cadre réglementaire.",
      "Des travaux engagés pour intégrer les critères ESG dans l'évaluation du risque de crédit.",
    ],
  },
  {
    slug: "scoring-esg-bilan-bancaire",
    title: "Projet de données et de scoring ESG du bilan bancaire",
    client: "Une banque française",
    sector: "Banque",
    pole: "banque-finance",
    theme: "Gestion actif-passif",
    specimen: "spec-bivalve",
    summary:
      "Un projet sur deux ans, porté par la communauté ALM, pour noter les postes du bilan selon des critères ESG.",
    context:
      "La banque voulait développer les produits financiers d'un bilan responsable, sans disposer d'une vue consolidée des caractéristiques ESG de ses actifs et passifs.",
    approach: [
      { title: "Collecte des données", text: "Recensement des données ESG disponibles et des lacunes à combler." },
      { title: "Méthode de scoring", text: "Construction d'une notation ESG adaptée aux postes du bilan." },
      {
        title: "Intégration au pilotage",
        text: "Restitution dans les indicateurs suivis par la gestion actif-passif.",
      },
    ],
    results: [
      "Une méthode de notation ESG appliquée aux postes du bilan.",
      "Un plan de fiabilisation des données sur la durée du projet.",
    ],
  },
];

/* Témoignages clients publiés sur keystone-lamarck.com (extraits). */
export const testimonials = [
  {
    quote:
      "Leur capacité à comprendre nos enjeux métiers et à mobiliser des experts adaptés a été déterminante.",
    author: "Salvatore G.",
    role: "Responsable transformation, société de gestion",
  },
  {
    quote:
      "Leur équipe a su allier expertise technique et compréhension fine de nos besoins, notamment sur un projet critique lié à la cybersécurité.",
    author: "Adrienne M.",
    role: "DSI, compagnie d'assurance",
  },
];

/* ------------------------------------------------------------------
   Publications : résumés de vrais posts LinkedIn du groupe (fin 2026).
   Le texte intégral reste sur LinkedIn ; dates au mois près.
------------------------------------------------------------------- */
export type Publication = {
  slug: string;
  title: string;
  theme: "Risques" | "Data et IA" | "Blockchain" | "Réglementaire" | "Ressources humaines";
  date: string;
  author: string;
  authorRole: string;
  excerpt: string;
  specimen: NomPlanche;
  body: { heading?: string; text: string }[];
};

export const publications: Publication[] = [
  {
    slug: "conduire-un-projet-ia",
    title: "Ce qui change quand on conduit un projet d'IA",
    theme: "Data et IA",
    date: "Décembre 2026",
    author: "Aymeric Magnan de Bellevue",
    authorRole: "Lamarck Institute",
    excerpt:
      "Le cadrage et l'alignement des parties prenantes comptent toujours autant. La définition de la fin du projet, la place des données et les risques, eux, changent.",
    specimen: "spec-porpite",
    body: [
      {
        text: "Un projet réussi produit un bénéfice au-delà de son livrable. Sur ce point, un projet d'IA ressemble à tous les autres : les échecs se jouent au cadrage plus qu'à l'exécution, et l'accord des parties prenantes pèse plus que le choix de la méthode.",
      },
      {
        heading: "Trois différences",
        text: "Le référentiel CPMAI du PMI en retient trois. Un projet applicatif se termine quand le code est livré ; un projet d'IA, quand le modèle fonctionne durablement sur des données réelles. Le centre de gravité passe des fonctionnalités aux données, qui concentrent environ 80 % de l'effort. Enfin, un modèle peut réussir en test, échouer en production ou se dégrader avec le temps.",
      },
      {
        heading: "Un cycle itératif",
        text: "CPMAI propose six phases, du besoin métier à la mise en production, avec des retours vers les données quand le modèle déçoit. Pour les équipes qui pratiquent déjà le PMP ou l'agilité, c'est un prolongement. Lamarck Institute commence par un travail sur le leadership, pour impliquer les équipes dès le départ.",
      },
    ],
  },
  {
    slug: "frtb-approche-standard-2027",
    title: "FRTB : l'approche standard devient la priorité de 2027",
    theme: "Risques",
    date: "Décembre 2026",
    author: "Camil Tires",
    authorRole: "Ligne métier Market Risk",
    excerpt:
      "Au 1er janvier 2027, l'approche standard fixe le capital de risque de marché des banques sans modèle interne homologué. Le résultat se joue en amont de la formule.",
    specimen: "spec-peigne",
    body: [
      {
        text: "À partir du 1er janvier 2027, l'approche standard détermine le capital au titre du risque de marché pour toutes les banques européennes et britanniques qui n'ont pas de modèle interne homologué.",
      },
      {
        heading: "Un résultat qui se joue en amont",
        text: "L'affectation des opérations aux facteurs de risque, la cohérence des sensibilités d'un desk à l'autre et la curvature décident du chiffre. Sur des portefeuilles multi-classes d'actifs, revoir ces points peut alléger le capital de plusieurs millions d'euros sans modifier une position.",
      },
      {
        heading: "Un même chiffre pour trois directions",
        text: "Le modèle interne reste coûteux malgré les aménagements européens prévus jusqu'à fin 2029. La vraie difficulté consiste à faire signer un même chiffre au front office, aux risques et à la finance.",
      },
    ],
  },
  {
    slug: "marches-ouverts-en-continu",
    title: "Des marchés ouverts en continu, et ce que la blockchain y change",
    theme: "Blockchain",
    date: "Décembre 2026",
    author: "Practice Blockchain",
    authorRole: "D'après un éditorial de Maxime Conigliaro dans The Big Whale",
    excerpt:
      "Les actions américaines s'échangent désormais 23 heures sur 24, cinq jours sur sept. Règlement, collatéral et paiements doivent suivre.",
    specimen: "spec-oscabrion",
    body: [
      {
        text: "Le Nasdaq et NYSE Arca ont ouvert une séance de nuit. Le règlement, le collatéral et les paiements doivent donc eux aussi fonctionner en continu, ce qu'un registre partagé permettrait.",
      },
      {
        heading: "Le collatéral en première ligne",
        text: "Pouvoir le mobiliser à toute heure change la donne pour le repo intrajournalier et le prêt. Le service de tokenisation de DTCC s'y prépare.",
      },
      {
        heading: "Des obstacles réels",
        text: "La liquidité de nuit, le coût d'un fonctionnement continu et la fragmentation des réseaux restent à résoudre. Pour les institutions, il s'agit d'adapter dès maintenant les opérations, la gestion du collatéral et l'organisation des équipes.",
      },
    ],
  },
  {
    slug: "adopt-ai-grand-palais",
    title: "Adopt AI au Grand Palais : l'IA bancaire passe à l'exécution",
    theme: "Data et IA",
    date: "Décembre 2026",
    author: "Didier Dumont",
    authorRole: "Practice Data & IA",
    excerpt:
      "Deux jours d'échanges avec les banques européennes. Peu de cas d'usage arrivent en production, et le frein est d'abord organisationnel.",
    specimen: "spec-cloche",
    body: [
      {
        text: "Selon les échanges du salon, seuls 15 % des cas d'usage d'IA arrivent en production. Les acteurs les plus avancés ont abandonné les pilotes isolés pour quelques transformations de bout en bout, portées par le comité exécutif.",
      },
      {
        heading: "Des gains plus modestes que les promesses",
        text: "Certains fournisseurs annoncent 50 à 60 % de gains ; les acteurs les plus avancés constatent 10 à 15 %. La valeur vient de processus repensés, et de données fiables.",
      },
      {
        heading: "Des agents à gouverner",
        text: "Qui a autorisé l'agent, quelles données a-t-il utilisées, peut-on auditer ses actions et l'arrêter immédiatement ? Ces questions relèvent désormais de la gestion des risques.",
      },
    ],
  },
  {
    slug: "ontologie-contexte-metier",
    title: "L'ontologie, ou comment donner le contexte métier à un agent",
    theme: "Data et IA",
    date: "Novembre 2026",
    author: "Didier Dumont et Quentin Roussel",
    authorRole: "Practice Data & IA",
    excerpt:
      "Sans contexte, un agent lit des colonnes, devine les jointures et invente les règles. Une ontologie décrit les notions, leurs liens et leurs règles.",
    specimen: "spec-asterie",
    body: [
      {
        text: "Un agent d'IA branché directement sur un système d'information ne connaît ni les définitions ni les règles de l'entreprise. Il les devine, avec les erreurs que cela suppose.",
      },
      {
        heading: "Une carte du métier",
        text: "L'ontologie décrit les notions utilisées, leurs relations et leurs règles. Les consultants métier et ceux de la Practice Data & IA la construisent ensemble, chez des clients bancaires comme dans d'autres secteurs.",
      },
    ],
  },
  {
    slug: "iref-bird-quatre-articles",
    title: "IReF et BIRD : ce que la réforme demande aux banques européennes",
    theme: "Réglementaire",
    date: "Juin 2026",
    author: "Ahmad Aniked",
    authorRole: "Lamarck Group",
    excerpt:
      "Une série de quatre articles sur la réforme du reporting statistique européen et sur les chantiers à ouvrir sans attendre.",
    specimen: "spec-oursin",
    body: [
      {
        text: "IReF réorganise en profondeur le reporting statistique des banques européennes. Lamarck lui a consacré quatre articles, du cadre général aux conséquences pour les équipes.",
      },
      {
        heading: "La série complète",
        text: "Les quatre volets sont disponibles sur LinkedIn. Une présentation détaillée peut être organisée sur demande.",
      },
    ],
  },
  {
    slug: "attirer-la-generation-z",
    title: "Ce que 300 jeunes actifs attendent de leur employeur",
    theme: "Ressources humaines",
    date: "Septembre 2026",
    author: "Rhita Zouaoui",
    authorRole: "Lamarck Group",
    excerpt:
      "Rémunération, clarté du poste, évolution, qualité du management : les réponses surprennent moins qu'on ne le croit.",
    specimen: "spec-coquille",
    body: [
      {
        text: "Plus de 300 jeunes actifs et étudiants ont répondu à l'enquête présentée lors d'une conférence en septembre. Ils veulent être bien payés, comprendre ce qu'ils vont faire, évoluer et être bien managés.",
      },
      {
        heading: "Moins de patience, mêmes attentes",
        text: "Leurs demandes ressemblent à celles des générations précédentes. Ils sont simplement moins disposés à attendre. La présentation propose six actions concrètes pour mieux recruter et fidéliser.",
      },
    ],
  },
];
