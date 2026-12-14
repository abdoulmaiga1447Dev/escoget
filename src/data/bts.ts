/**
 * Contenu des BTS rénovés, d'après la page officielle du ministère (MESRS), consultée le 14/12/2026 :
 * https://inscription.mesrs-ci.net/reformebts2026
 * Réforme adoptée en Conseil des ministres le 25/11/2026, appliquée aux nouveaux entrants à la rentrée 2027-2028.
 *
 * A_CONFIRMER par l'Université : les filières retenues quand le ministère en propose deux pour remplacer l'ancienne
 * (RIT : SISR ou Cyberdéfense ; ELT : Fluides ou Efficacité énergétique ; SEI : Électronique ou Maintenance des systèmes numériques),
 * et l'autorisation d'ouverture de chaque filière rénovée.
 */
export interface FicheBts {
  presentation: string;
  competences: { nom: string; detail: string }[];
  metiers: string[];
}

export const reforme = {
  rentree: '2027-2028',
  source: 'https://inscription.mesrs-ci.net/reformebts2026',
  organisation: [
    'Deux ans d’études, en quatre semestres.',
    'Un stage de validation de 3 à 6 mois en entreprise.',
    'Plus de travaux pratiques, d’études de cas et de projets.',
    'Poursuite possible, sur sélection, en Licence 3 professionnelle ou en Licence 2 de recherche.',
  ],
  questions: [
    { qui: 'Vous entrez en BTS à la rentrée 2027-2028', reponse: 'Vous suivez directement une filière rénovée.' },
    { qui: 'Vous êtes déjà en BTS', reponse: 'Vous terminez votre formation avec l’ancien programme, jusqu’au diplôme.' },
    { qui: 'Vous avez déjà votre BTS', reponse: 'Votre diplôme reste pleinement valable, même si la filière a changé.' },
  ],
};

export const fichesBts: Record<string, FicheBts> = {
  'bts-support-action-manageriale': {
    presentation:
      'Une formation aux fonctions d’appui aux responsables et aux équipes d’encadrement : gestion administrative, organisation, communication professionnelle et suivi du personnel.',
    competences: [
      { nom: 'Processus administratifs', detail: 'comptes rendus, gestion des dossiers, documents administratifs, comptables et juridiques.' },
      { nom: 'Gestion de projet', detail: 'conception, planification, mise en œuvre et évaluation.' },
      { nom: 'Communication et collaboration', detail: 'relations internes et externes, coordination des services, gestion des conflits.' },
      { nom: 'Outils numériques', detail: 'logiciels de gestion, outils collaboratifs, dématérialisation.' },
    ],
    metiers: ['Assistant(e) de direction', 'Assistant(e) administratif(ve)', 'Assistant(e) de manager', 'Chargé(e) de support à l’action managériale'],
  },
  'bts-management-commercial-operationnel': {
    presentation:
      'Une formation aux fonctions commerciales et managériales, en magasin comme en ligne : vente, marketing, gestion et animation d’équipe, dans la distribution, la banque, l’assurance ou les services.',
    competences: [
      { nom: 'Relation client et vente-conseil', detail: 'prospection, vente et suivi de la relation client.' },
      { nom: 'Animation de l’offre commerciale', detail: 'marketing, merchandising et promotions.' },
      { nom: 'Gestion opérationnelle', detail: 'organisation de l’activité, stocks et analyse des performances.' },
      { nom: 'Management de l’équipe commerciale', detail: 'recrutement, motivation et animation de l’équipe de vente.' },
      { nom: 'Culture économique, juridique et managériale', detail: 'cadre réglementaire, enjeux économiques et stratégie d’entreprise.' },
    ],
    metiers: ['Conseiller(ère) de vente', 'Manager de rayon', 'Responsable adjoint(e) de magasin', 'Chargé(e) de clientèle', 'Animateur(trice) des ventes', 'Responsable e-commerce'],
  },
  'bts-comptabilite-gestion': {
    presentation:
      'Une formation aux métiers de la comptabilité, de la gestion financière et de l’analyse de l’information financière, en entreprise, en cabinet d’expertise comptable ou dans l’administration.',
    competences: [
      { nom: 'Comptabilité générale et analytique', detail: 'tenue des comptes, comptabilité analytique et trésorerie.' },
      { nom: 'Gestion financière', detail: 'analyse financière, coûts, investissements et planification.' },
      { nom: 'Droit et fiscalité', detail: 'droit des affaires, fiscalité des entreprises, droit du travail.' },
      { nom: 'Gestion administrative et ressources humaines', detail: 'paie, charges sociales et relations professionnelles.' },
      { nom: 'Systèmes d’information', detail: 'bureautique et logiciels comptables.' },
    ],
    metiers: ['Comptable', 'Assistant(e) comptable', 'Assistant(e) en contrôle de gestion', 'Assistant(e) en gestion financière', 'Chargé(e) de paie', 'Assistant(e) en audit'],
  },
  'bts-gestion-transports-logistique': {
    presentation:
      'Une formation pour organiser, gérer et optimiser les opérations de transport (routier, maritime, aérien, multimodal) et les activités logistiques, en Côte d’Ivoire et à l’international.',
    competences: [
      { nom: 'Gestion des transports', detail: 'modes de transport, transport multimodal, opérations et réglementation.' },
      { nom: 'Gestion logistique', detail: 'flux, stocks et chaîne d’approvisionnement.' },
      { nom: 'Économie, droit et gestion financière', detail: 'droit des transports et des contrats, maîtrise des coûts.' },
      { nom: 'Outils et environnement professionnel', detail: 'systèmes d’information logistique, communication et langues.' },
    ],
    metiers: ['Technicien(ne) d’exploitation transport', 'Agent de transit, déclarant(e) en douane', 'Gestionnaire de stocks ou d’entrepôt', 'Assistant(e) logistique', 'Affréteur(se), avec expérience'],
  },
  'bts-sio-slam': {
    presentation:
      'L’option Solutions logicielles et applications métiers (SLAM) forme au développement, au déploiement et à la maintenance d’applications informatiques et de bases de données.',
    competences: [
      { nom: 'Conception et développement d’applications', detail: 'analyse des besoins, programmation, applications web et mobiles, tests.' },
      { nom: 'Bases de données', detail: 'modélisation, SQL et NoSQL, administration et sécurité des données.' },
      { nom: 'Sécurité et déploiement', detail: 'sécurité applicative, intégration continue et gestion de versions.' },
      { nom: 'Gestion de projet', detail: 'méthodes agiles, documentation technique et communication avec les utilisateurs.' },
    ],
    metiers: ['Développeur(se) d’applications', 'Développeur(se) web et web mobile', 'Analyste programmeur(se)', 'Administrateur(trice) de bases de données', 'Technicien(ne) d’études et de développement, avec expérience'],
  },
  'bts-sio-sisr': {
    presentation:
      'L’option Solutions d’infrastructure, systèmes et réseaux (SISR) forme à la gestion et à la maintenance des infrastructures informatiques, des réseaux et des systèmes d’information.',
    competences: [
      { nom: 'Support et services informatiques', detail: 'installation, configuration et maintenance des systèmes, gestion des accès.' },
      { nom: 'Administration des systèmes et des réseaux', detail: 'supervision, sécurisation, protocoles réseaux et virtualisation.' },
      { nom: 'Cybersécurité des infrastructures', detail: 'protection, surveillance, réponse aux incidents et normes.' },
      { nom: 'Gestion de projet', detail: 'planification, documentation technique et communication avec les utilisateurs.' },
    ],
    metiers: ['Administrateur(trice) systèmes et réseaux', 'Technicien(ne) support informatique', 'Technicien(ne) réseaux', 'Technicien(ne) en sécurité informatique', 'Consultant(e) en infrastructure informatique, avec expérience'],
  },
  'bts-fluides-energies-domotique': {
    presentation:
      'Une formation pour étudier, installer et maintenir les systèmes énergétiques et climatiques des bâtiments (ventilation, climatisation, fluides) et leur gestion automatisée, la domotique.',
    competences: [
      { nom: 'Génie climatique et fluidique', detail: 'thermodynamique, distribution des fluides, énergies renouvelables.' },
      { nom: 'Électricité, automatisme et domotique', detail: 'régulation, domotique et gestion technique du bâtiment.' },
      { nom: 'Étude, installation et maintenance', detail: 'conception, dimensionnement et maintenance des systèmes.' },
      { nom: 'Efficacité énergétique et gestion', detail: 'gestion de l’énergie, gestion de projet et entrepreneuriat.' },
    ],
    metiers: ['Technicien(ne) d’études en génie climatique', 'Technicien(ne) installateur(trice)', 'Technicien(ne) de maintenance énergétique', 'Technicien(ne) en domotique', 'Technicien(ne) en efficacité énergétique, avec expérience'],
  },
  'bts-electronique': {
    presentation:
      'Une formation pour concevoir, réaliser, tester et maintenir des systèmes électroniques, analogiques et numériques, y compris les systèmes embarqués à base de microcontrôleurs.',
    competences: [
      { nom: 'Sciences appliquées et électrotechnique', detail: 'mathématiques, physique, électricité et électrotechnique.' },
      { nom: 'Électronique analogique et numérique', detail: 'composants, circuits et électronique de puissance.' },
      { nom: 'Systèmes embarqués et informatique', detail: 'microcontrôleurs et programmation.' },
      { nom: 'Mesure et maintenance', detail: 'instrumentation, diagnostic et maintenance.' },
    ],
    metiers: ['Technicien(ne) électronicien(ne)', 'Technicien(ne) de maintenance électronique', 'Technicien(ne) en systèmes embarqués', 'Technicien(ne) en mesures et essais', 'Technicien(ne) de bureau d’études, avec expérience'],
  },
  'bts-genie-civil-batiment': {
    presentation:
      'Une formation pour étudier, préparer, conduire et contrôler les travaux de construction de bâtiments, en bureau d’études comme sur chantier.',
    competences: [
      { nom: 'Sciences et techniques de la construction', detail: 'résistance des matériaux, calcul des structures, géotechnique.' },
      { nom: 'Conception et dessin', detail: 'dessin technique, CAO et DAO, lecture de plans, maquette numérique (BIM).' },
      { nom: 'Technologie du bâtiment', detail: 'gros œuvre, second œuvre, équipements, réglementation et normes.' },
      { nom: 'Organisation et gestion de chantier', detail: 'planification, métré, devis, qualité et sécurité.' },
    ],
    metiers: ['Technicien de bureau d’études bâtiment', 'Conducteur de travaux, chef de chantier', 'Métreur, économiste de la construction', 'Dessinateur-projeteur', 'Technicien de contrôle et de la qualité'],
  },
  'bts-gestion-protection-nature': {
    presentation:
      'Une formation pour gérer et protéger les milieux naturels, conduire des actions en faveur de la biodiversité et appuyer les projets environnementaux.',
    competences: [
      { nom: 'Écologie et biodiversité', detail: 'connaissance des milieux et des espèces.' },
      { nom: 'Milieux et aires protégées', detail: 'gestion des habitats, suivi des aires protégées, conservation des espèces.' },
      { nom: 'Ressources naturelles', detail: 'gestion de l’eau, des sols et des forêts, développement durable.' },
      { nom: 'Évaluation, audit et projets', detail: 'études d’impact, audit environnemental, suivi de projets.' },
      { nom: 'Droit, communication et gestion', detail: 'droit de l’environnement, sensibilisation, entrepreneuriat.' },
    ],
    metiers: ['Technicien de gestion des espaces naturels', 'Chargé de sensibilisation environnementale', 'Technicien en bureau d’études environnement', 'Technicien de suivi écologique', 'Chargé de projets environnementaux'],
  },
};
