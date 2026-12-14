/**
 * Informations sur l'établissement, consolidées à partir des documents fournis par l'Université.
 * Les valeurs marquées « A_CONFIRMER » viennent de documents contradictoires :
 * elles s'affichent sur le site local mais doivent être validées avant la mise en ligne.
 */

export const A_CONFIRMER = true;

export const etablissement = {
  nom: 'Université ESCOGET',
  nomComplet: 'Université École Supérieure de Commerce, de Gestion et de Technologie',
  creation: 1986,
  autorisation: 'Autorisation d’ouverture N° 547 METFP/DFPIC/KKB', // affichée dans le pied de page
  // Dates confirmées par l'Université le 14/12/2026.
  reconnaissance: [
    { annee: '1987', texte: 'Reconnu par l’État le 7 mai' },
    { annee: '2024', texte: 'Devenu université le 24 septembre' },
  ],
  credo:
    'Pour réussir, il faut avoir de meilleures idées que les autres et ces idées, les mettre en pratique en travaillant plus et mieux que les autres.',

  vision:
    'Construire une institution d’enseignement supérieur privée de qualité, capable de rivaliser avec les meilleures business schools.',
  mission:
    'Donner aux étudiants une solide formation débouchant sur l’emploi et l’entrepreneuriat, afin de contribuer au développement économique et social.',
  valeurs: [
    'L’amour du travail bien fait',
    'Le goût de la réussite par l’effort permanent',
    'Le professionnalisme et l’innovation',
    'La rigueur, la discipline et l’éthique',
  ],

  atouts: [
    {
      titre: 'Des formations professionnelles',
      texte:
        'Des programmes conçus avec le monde de l’entreprise, du BTS au Master, pour être opérationnel dès la sortie.',
    },
    {
      titre: 'Des stages à chaque étape',
      texte:
        'Au moins deux mois de stage en entreprise en 1re et 2e année de Licence, puis quatre mois en dernière année, conclus par un mémoire.',
    },
    {
      titre: 'Un accompagnement vers l’emploi',
      texte:
        'Le CFCP prépare les étudiants au recrutement (CV, entretiens) et met en relation diplômés et entreprises.',
    },
    {
      titre: 'Un cadre propice aux études',
      texte:
        'Salles informatiques connectées, bibliothèque physique et numérique, Wi-Fi sur le campus, salles de conférence.',
    },
  ],

  president: {
    nom: 'Dr ELETE AKA',
    titre: 'Président-directeur général',
    // Extrait affiché sur l'accueil (2e paragraphe du mot du Président).
    extrait:
      'Un enseignement de base solide est fondamental : il doit permettre à nos jeunes d’apprendre tout au long de leur carrière, grâce à la formation permanente, afin de mieux s’adapter à des métiers qui changent.',
    // Texte du document « Site université ESCOGET », orthographe corrigée.
    mot: [
      'Nous avons toujours pensé que l’évolution accélérée de la société africaine fait qu’aujourd’hui formation et vie professionnelle sont de moins en moins des étapes successives de l’existence : elles se juxtaposent et même s’imbriquent.',
      'C’est pourquoi un enseignement de base solide est fondamental : il doit permettre à nos jeunes d’apprendre tout au long de leur carrière, grâce à la formation permanente, afin de mieux s’adapter à des métiers qui changent.',
      'S’appuyant sur un corps professoral de haut niveau ayant l’expérience de plusieurs univers de référence et sur ses liens privilégiés avec le monde des affaires, l’Université ESCOGET a su créer les programmes de formation que son marché lui demandait.',
      'L’ambition de l’Université ESCOGET, former des hommes et des femmes, jeunes ou adultes, qui contribuent à faire gagner leur entreprise, ainsi que son ouverture sur l’international, font qu’elle est devenue aujourd’hui la base d’un centre de management, de gestion et de technologie qui rivalise avec les meilleurs.',
    ],
  },

  // Texte « Formation » du document de présentation, orthographe corrigée.
  presentation: [
    'Depuis sa création, l’Université ESCOGET s’attache à former des hommes et des femmes de haut niveau, parce que nous restons persuadés que l’homme constitue la ressource et la richesse premières d’une entreprise ou de toute autre organisation.',
    'La mission d’enseignement de l’Université ESCOGET est donc avant tout professionnelle. À l’écoute de l’économie et de son évolution, l’Université renouvelle sans cesse ses programmes pour préparer les jeunes, et un nombre croissant d’adultes à travers la formation continue, aux compétences et qualifications nécessaires pour être de bons professionnels de leur temps.',
    'Face à l’impératif de faire reconnaître nos diplômes au plus haut niveau, notre politique éducative s’inspire des grands défis que les entreprises doivent relever pour demeurer dans la compétition internationale.',
  ],

  // Titres confirmés le 14/12/2026.
  direction: [
    { photo: 'DIR-01', grade: 'Dr', nom: 'ELETE AKA', fonction: 'Président-directeur général' },
    { photo: 'DIR-02', grade: 'Pr', nom: 'ASSANDE Adom', fonction: 'Recteur de l’Université' },
  ],

  // Texte fourni par l'Université le 14/12/2026, orthographe corrigée.
  conventions: {
    intro: 'L’Université ESCOGET a signé de nombreuses conventions avec le monde professionnel, pour :',
    buts: [
      { debut: 'D’une part', suite: 'adapter constamment le contenu de ses programmes de formation au monde professionnel.' },
      { debut: 'D’autre part', suite: 'permettre à ses étudiants d’effectuer des stages d’immersion dans le milieu professionnel.' },
    ],
  },

  visitesEntreprises: ['SIR', 'Fraternité Matin', 'RTI', 'Port Autonome d’Abidjan', 'Nestlé'],

  historique: [
    { annee: '1986', texte: 'Création de l’École Supérieure de Vente, de Marketing et de Management (ESVM), le 16 juin.' },
    { annee: '1987', texte: 'Reconnaissance par l’État, le 7 mai.' },
    { annee: '1994', texte: 'Ouverture des filières de gestion : l’école devient l’ESCGE et délocalise des diplômes de troisième cycle avec l’Université Clermont-Ferrand 1.' },
    { annee: '2012', texte: 'Ouverture des filières techniques et industrielles : naissance du Groupe ESCOGET et de l’IHET.' },
    { annee: '2024', texte: 'L’établissement devient l’Université ESCOGET, le 24 septembre.' },
  ],

  // Les trois UFR (voir domaines dans formations.ts). Textes à compléter quand l'Université précisera ses UFR.
  ufr: [
    {
      domaine: 'gestion',
      image: { id: 'ACC-02', sujet: 'Cours en salle, au tableau' },
      texte:
        'Forme des cadres et des dirigeants aux métiers de l’économie, du commerce, du management, du marketing, de la communication, de la comptabilité, de la finance, des ressources humaines et de l’entrepreneuriat.',
      pointsForts: [
        'Héritière de l’École Supérieure de Vente, de Marketing et de Management, fondée en 1986',
        'Des cas d’entreprise, des jeux de rôles et des stages chaque année',
        'Un centre de recherche en marketing et entrepreneuriat (CREME)',
      ],
    },
    {
      domaine: 'droit',
      image: { id: 'DRO-01', sujet: 'Étudiants à la bibliothèque autour d’un ouvrage' },
      texte:
        'Forme aux métiers du droit et de l’administration, en Licence et en Master : droit privé, droit public, droit des affaires et fiscalité, droit international et humanitaire, droit maritime et portuaire, droit bancaire.',
      pointsForts: [] as string[],
    },
    {
      domaine: 'technologie',
      image: { id: 'ACC-03', sujet: 'Travaux pratiques en salle informatique' },
      texte:
        'Forme des cadres et des dirigeants dans les filières technologiques et industrielles : informatique, réseaux et télécoms, électrotechnique, génie civil, environnement.',
      pointsForts: [
        'Des salles spécialisées : télécommunications, bâtiment, électrotechnique, multimédia',
        'Deux salles informatiques d’environ soixante postes connectés',
        'Un centre de recherche en innovation technologique (CRIT)',
      ],
    },
  ] as const,

  // Spot de l'accueil. Le carton de fin du film d'origine (anciens numéros) a été refait avec les coordonnées actuelles.
  spot: {
    surtitre: 'Notre spot en vidéo',
    titre: '« Où avez-vous fait vos études ? »',
    texte: 'Ils mènent une réunion, dirigent une équipe, prennent la parole. Leur point commun tient en une réponse.',
    description: 'Spot de l’Université ESCOGET : de jeunes professionnels au travail',
    duree: '1 minute, avec le son',
    video: '/videos/spot-escoget', // deux fichiers : .mp4 et .webm
    couverture: '/videos/spot-escoget.jpg',
  },

  // Le CFCP n'est pas une UFR : il assure la formation continue et la relation avec les entreprises.
  cfcp: {
    sigle: 'CFCP',
    nom: 'Cabinet de Formation, de Conseils et de Placement',
    texte:
      'Formation continue des salariés (stages inter-entreprises et sur mesure), études et conseil aux entreprises, recrutement et placement des diplômés.',
    lien: '/formation-continue',
    responsable: { nom: 'M. OCHOU Marius Pacôme', fonction: 'Directeur' },
    pointsForts: [
      'Agréé par le FNR depuis 1986 et par le FDFP depuis 1992',
      'Des consultants de haut niveau, issus de plusieurs univers professionnels',
      'Recrutement et placement des diplômés depuis 2012',
    ],
  },

  campus: [
    {
      nom: 'Campus de la Riviera Palmeraie',
      adresse: [
        'Riviera Palmeraie, près de la Cité Sipim 3',
        'En face des Cours Notre-Dame de la Paix',
        'Abidjan, Cocody',
      ],
    },
  ],

  boitePostale: '01 BP 1368 Abidjan 01, Côte d’Ivoire',
  // Seuls numéros à utiliser (communiqués par l'Université). Ne pas en ajouter d'autres.
  telephones: ['+225 07 87 05 89 94', '+225 01 41 68 23 12', '+225 05 46 91 14 62'],
  email: 'infos@universiteescoget.com',

  vieEtudiante: {
    bureau: 'ESCOFEDERATION',
    associations: [
      { nom: 'ESCO-COM', texte: 'Communication, journal ESCO-NEWS, reportages' },
      { nom: 'ESCO-MANAGEMENT', texte: 'Management et entrepreneuriat' },
      { nom: 'ESCO-ENGLISH', texte: 'Club d’anglais' },
      { nom: 'ESCO-TIC', texte: 'Informatique et numérique' },
      { nom: 'ESCO-BAT', texte: 'Bâtiment, AutoCAD, ArchiBat' },
      { nom: 'ESCO-FOOT', texte: 'Tournoi Maracana inter-filières' },
      { nom: 'L’ESCO’ART', texte: 'Arts et culture' },
      { nom: 'ESCO-ENVIRONNEMENT', texte: 'Actions humanitaires et environnement' },
    ],
    evenements: [
      { nom: 'ESCO-LLENCE DAYS', texte: 'Les journées de l’excellence et du mérite, qui récompensent les meilleurs étudiants.' },
      { nom: 'Global Management Challenge', texte: 'Compétition de stratégie et de gestion d’entreprise par équipes.' },
      { nom: 'Sika Invest Challenge', texte: 'Concours autour de l’investissement et de la finance.' },
      { nom: 'Journées culturelles', texte: 'Fêtes, tournois de scrabble et d’échecs, tournoi de football Maracana inter-filières.' },
    ],
    // Campagnes de santé menées sur le campus (photos des 23 octobre et 27 novembre 2026).
    campagnes: [
      {
        nom: 'Octobre rose',
        ton: 'rose',
        texte: 'Tee-shirts roses, ballons et affiches faites main : les étudiants se mobilisent contre le cancer du sein et appellent au dépistage.',
        photo: 'SOL-01',
        portrait: 'SOL-02',
      },
      {
        nom: 'Novembre bleu',
        ton: 'bleu',
        texte: 'Ruban bleu à la boutonnière, tout le campus s’habille en bleu pour parler du cancer de la prostate et du dépistage.',
        photo: 'SOL-03',
        portrait: 'SOL-05',
      },
    ],
    // Journée culturelle : textes tirés des photos de la 4e édition (2023). La première activité a la grande photo.
    journeeCulturelle: {
      nom: 'La Journée culturelle',
      texte: 'Le temps d’une journée, les étudiants font vivre leurs cultures devant un jury et tout le campus.',
      edition: 'Photos de la 4ᵉ édition, en 2023',
      activites: [
        { nom: 'Le défilé', texte: 'Pagnes tissés, perles, feuilles et fibres végétales : les tenues passent une à une sur le tapis rouge.', photo: 'CUL-01' },
        { nom: 'Les danses', texte: 'Chaque groupe présente sa chorégraphie, en tenue.', photo: 'CUL-02' },
        { nom: 'Les chants', texte: 'Des voix, des tambours et des maracas.', photo: 'CUL-03' },
        { nom: 'Les scènes jouées', texte: 'La cour d’un roi, reconstituée par les étudiants.', photo: 'CUL-04' },
        { nom: 'La cuisine', texte: 'Des plats préparés puis servis au jury.', photo: 'CUL-05' },
      ],
    },
    services: [
      { nom: 'Bibliothèque', texte: 'Bibliothèque physique et bibliothèque numérique, avec postes connectés.' },
      { nom: 'Salles informatiques', texte: 'Deux salles d’environ soixante ordinateurs connectés à Internet, Wi-Fi sur le campus.' },
      { nom: 'Restauration et infirmerie', texte: 'Un restaurant et une infirmerie sur le campus.' },
      { nom: 'Lieux de prière', texte: 'Des espaces pour les étudiants chrétiens et musulmans.' },
    ],
    accompagnement: [
      { nom: 'Tutorat et parrainage', texte: 'Chaque étudiant peut être suivi par un tuteur et parrainé par un aîné.' },
      { nom: 'Préparation à l’emploi', texte: 'Le CFCP aide à rédiger CV et lettres de motivation, prépare aux entretiens et aux tests.' },
      { nom: 'Centre incubateur', texte: 'Un accompagnement pour les étudiants qui veulent créer leur entreprise.' },
      { nom: 'Agence Emploi Jeunes', texte: 'Chaque étudiant s’inscrit sur la plateforme de l’agence pour accéder aux offres.' },
    ],
  },

  chiffres: [
    { valeur: '1986', libelle: 'Année de création' },
    { valeur: '35', libelle: 'Formations, du BTS au Master' },
    { valeur: '1 470', libelle: 'Places sur le campus' }, // A_CONFIRMER : capacité du campus de la Riviera Palmeraie selon les dossiers d’homologation
    { valeur: '1987', libelle: 'Reconnu par l’État' },
  ],
};
