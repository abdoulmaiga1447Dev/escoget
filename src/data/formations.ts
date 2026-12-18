/**
 * Catalogue des formations : liste officielle du document « Site université ESCOGET ».
 * - fiche « detaillee » : un programme a été reçu (dossier d'homologation ou maquette),
 *   la fiche complète sera rédigée en semaine 3.
 * - fiche « courte » : aucune source ; la page affiche l'essentiel et propose de demander le programme.
 * Chaque formation est rattachée à une UFR par son domaine (voir « domaines »).
 */

export type Niveau = 'BTS' | 'Licence' | 'Master';
export type Domaine = 'gestion' | 'droit' | 'technologie';

export interface Formation {
  slug: string;
  intitule: string;
  sigle?: string;
  niveau: Niveau;
  domaine: Domaine;
  fiche: 'detaillee' | 'courte';
  ancien?: { intitule: string; sigle: string }; // BTS : nom avant la réforme de 2026
}

/** Page où l'on trouve les formations d'un niveau : les BTS dans « Autres formations », Licences et Masters dans les UFR. */
export const lienNiveau = (n: Niveau) => (n === 'BTS' ? '/autres-formations#bts' : '/ufr');

export const niveaux: Record<Niveau, { libelle: string; duree: string; acces: string }> = {
  BTS: { libelle: 'BTS', duree: '2 ans', acces: 'Après le baccalauréat' },
  Licence: { libelle: 'Licence', duree: '3 ans · 180 crédits', acces: 'Après le baccalauréat ou un BTS' },
  Master: { libelle: 'Master', duree: '2 ans · 120 crédits', acces: 'Après une Licence' },
};

// Les trois UFR (unités de formation et de recherche) de l'Université, d'après le document de présentation.
export const domaines: Record<Domaine, { libelle: string; ufr: string; slug: string }> = {
  gestion: { libelle: 'Économie, commerce et gestion', ufr: 'UFR de science économique et de gestion', slug: 'science-economique-gestion' },
  droit: { libelle: 'Droit et sciences politiques', ufr: 'UFR de droit, de science administrative et politique', slug: 'droit-science-administrative-politique' },
  technologie: { libelle: 'Sciences et technologies', ufr: 'UFR de science et de technologie', slug: 'science-technologie' },
};

export const ordreDomaines: Domaine[] = ['gestion', 'droit', 'technologie'];

// Les UFR ne délivrent que la Licence et le Master. Les BTS gardent un domaine, mais ne relèvent d'aucune UFR.
export const niveauxUfr: Niveau[] = ['Licence', 'Master'];

export const formations: Formation[] = [
  // BTS rénovés (réforme du 25/11/2026, voir bts.ts). « ancien » : la filière remplacée.
  { slug: 'bts-comptabilite-gestion', intitule: 'Comptabilité et gestion', sigle: 'CG', niveau: 'BTS', domaine: 'gestion', fiche: 'detaillee', ancien: { intitule: 'Finance, comptabilité et gestion des entreprises', sigle: 'FCGE' } },
  { slug: 'bts-management-commercial-operationnel', intitule: 'Management commercial opérationnel', sigle: 'MCO', niveau: 'BTS', domaine: 'gestion', fiche: 'detaillee', ancien: { intitule: 'Gestion commerciale', sigle: 'GESCOM' } },
  { slug: 'bts-support-action-manageriale', intitule: 'Support à l’action managériale', sigle: 'SAM', niveau: 'BTS', domaine: 'gestion', fiche: 'detaillee', ancien: { intitule: 'Ressources humaines et communication', sigle: 'RHCOM' } },
  { slug: 'bts-gestion-transports-logistique', intitule: 'Gestion des transports et logistique', sigle: 'GTL', niveau: 'BTS', domaine: 'gestion', fiche: 'detaillee', ancien: { intitule: 'Logistique et transport', sigle: 'LOG' } },
  { slug: 'bts-sio-slam', intitule: 'Services informatiques aux organisations, option SLAM', sigle: 'SLAM', niveau: 'BTS', domaine: 'technologie', fiche: 'detaillee', ancien: { intitule: 'Informatique, développeur d’application', sigle: 'IDA' } },
  { slug: 'bts-sio-sisr', intitule: 'Services informatiques aux organisations, option SISR', sigle: 'SISR', niveau: 'BTS', domaine: 'technologie', fiche: 'detaillee', ancien: { intitule: 'Réseaux informatiques et télécommunication', sigle: 'RIT' } },
  { slug: 'bts-fluides-energies-domotique', intitule: 'Fluides, énergies, domotique', sigle: 'FED', niveau: 'BTS', domaine: 'technologie', fiche: 'detaillee', ancien: { intitule: 'Électrotechnique et maintenance industrielle', sigle: 'ELT' } },
  { slug: 'bts-electronique', intitule: 'Électronique', sigle: 'ELEC', niveau: 'BTS', domaine: 'technologie', fiche: 'detaillee', ancien: { intitule: 'Systèmes électroniques industriels', sigle: 'SEI' } },
  { slug: 'bts-genie-civil-batiment', intitule: 'Génie civil, option bâtiment', sigle: 'GCB', niveau: 'BTS', domaine: 'technologie', fiche: 'detaillee' }, // même nom, programme rénové
  { slug: 'bts-gestion-protection-nature', intitule: 'Gestion et protection de la nature', sigle: 'GPN', niveau: 'BTS', domaine: 'technologie', fiche: 'detaillee', ancien: { intitule: 'Gestion de l’environnement et des ressources naturelles', sigle: 'GERNA' } },

  // Licences — UFR de science économique et de gestion
  { slug: 'licence-sciences-economiques', intitule: 'Sciences économiques', niveau: 'Licence', domaine: 'gestion', fiche: 'courte' },
  { slug: 'licence-marketing-vente', intitule: 'Marketing vente', sigle: 'MV', niveau: 'Licence', domaine: 'gestion', fiche: 'detaillee' },
  { slug: 'licence-communication-relations-publiques', intitule: 'Communication, option relations publiques', niveau: 'Licence', domaine: 'gestion', fiche: 'detaillee' },
  { slug: 'licence-gestion-ressources-humaines', intitule: 'Gestion des ressources humaines', niveau: 'Licence', domaine: 'gestion', fiche: 'courte' },
  { slug: 'licence-finance-comptabilite', intitule: 'Finance comptabilité', sigle: 'FC', niveau: 'Licence', domaine: 'gestion', fiche: 'detaillee' },

  // Licences — UFR de droit
  { slug: 'licence-droit-prive', intitule: 'Droit privé', niveau: 'Licence', domaine: 'droit', fiche: 'courte' },
  { slug: 'licence-droit-public', intitule: 'Droit public', niveau: 'Licence', domaine: 'droit', fiche: 'courte' },

  // Licences — UFR de science et de technologie
  { slug: 'licence-informatique-genie-logiciel', intitule: 'Informatique, option génie logiciel', sigle: 'IGL', niveau: 'Licence', domaine: 'technologie', fiche: 'detaillee' },
  { slug: 'licence-electrotechnique-maintenance-industrielle', intitule: 'Électrotechnique et maintenance industrielle', niveau: 'Licence', domaine: 'technologie', fiche: 'detaillee' },
  { slug: 'licence-genie-civil-batiment', intitule: 'Génie civil, option bâtiment', sigle: 'GBAT', niveau: 'Licence', domaine: 'technologie', fiche: 'detaillee' },

  // Masters — UFR de science économique et de gestion
  { slug: 'master-economie-monetaire-internationale', intitule: 'Économie monétaire internationale', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },
  { slug: 'master-politique-economique', intitule: 'Politique économique', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },
  { slug: 'master-marketing-management', intitule: 'Marketing management', niveau: 'Master', domaine: 'gestion', fiche: 'detaillee' },
  { slug: 'master-marketing-digital', intitule: 'Marketing digital', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },
  { slug: 'master-gestion-ressources-humaines', intitule: 'Gestion des ressources humaines', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },
  { slug: 'master-audit-controle-gestion', intitule: 'Audit et contrôle de gestion', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },
  { slug: 'master-finance-marches-capitaux', intitule: 'Finance et marché des capitaux', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },
  { slug: 'master-techniques-comptables-financieres', intitule: 'Techniques comptables et financières', niveau: 'Master', domaine: 'gestion', fiche: 'courte' },

  // Masters — UFR de droit
  { slug: 'master-droit-affaires-fiscalite', intitule: 'Droit des affaires et fiscalité', niveau: 'Master', domaine: 'droit', fiche: 'courte' },
  { slug: 'master-droit-international-humanitaire', intitule: 'Droit international et humanitaire', niveau: 'Master', domaine: 'droit', fiche: 'courte' },
  { slug: 'master-droit-maritime-activites-portuaires', intitule: 'Droit maritime et activités portuaires', niveau: 'Master', domaine: 'droit', fiche: 'courte' },
  { slug: 'master-droit-bancaire-marches-financiers', intitule: 'Droit bancaire et marchés financiers', niveau: 'Master', domaine: 'droit', fiche: 'courte' },

  // Masters — UFR de science et de technologie
  { slug: 'master-informatique-genie-logiciel', intitule: 'Informatique, option génie logiciel', niveau: 'Master', domaine: 'technologie', fiche: 'detaillee' },
  { slug: 'master-electrotechnique-maintenance-industrielle', intitule: 'Électrotechnique et maintenance industrielle', niveau: 'Master', domaine: 'technologie', fiche: 'courte' },
  { slug: 'master-genie-civil-batiment', intitule: 'Génie civil, option bâtiment', niveau: 'Master', domaine: 'technologie', fiche: 'detaillee' },
];

export const compterParNiveau = (n: Niveau) => formations.filter((f) => f.niveau === n).length;
