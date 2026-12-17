/**
 * Témoignages d'anciens étudiants, reçus pour les 40 ans de l'Université ESCOGET.
 * Les textes sont ceux des auteurs : seules la typographie (apostrophes, majuscules accentuées,
 * « 40ᵉ ») et la mise en gras des mots qu'ils avaient soulignés ont été reprises.
 * Dans `paragraphes`, un passage entre **doubles astérisques** est affiché en gras.
 *
 * Pour en ajouter un : une nouvelle entrée ci-dessous. Sans photo, les initiales s'affichent.
 * Le premier de la liste ouvre la page Témoignages.
 */

/** Initiales affichées dans l'arche (prénom puis nom). */
export const initiales = (nom: string) =>
  nom
    .split(/[\s-]+/)
    .map((m) => m[0])
    .join('')
    .replace(/[^A-ZÀ-Ý]/g, '')
    .slice(0, 2);

export interface Temoignage {
  slug: string; // ancre dans la page Témoignages
  nom: string;
  initiales: string;
  lieu: string; // ville et pays où l'ancien exerce
  parcours: string; // passage à l'ESCOGET
  fonctions: string[]; // fonctions actuelles et passées, de la plus récente à la plus ancienne
  extrait: string; // phrase mise en avant (reprise mot pour mot du texte)
  salutation?: string[]; // en-tête d'une lettre
  paragraphes: string[];
  signature?: string; // formule finale d'une lettre
}

export const temoignages: Temoignage[] = [
  {
    slug: 'ayeva-habib-malick',
    nom: 'AYEVA Habib Malick',
    initiales: 'HA',
    lieu: 'Lomé, Togo',
    parcours: 'Ancien étudiant de l’ESVM, du Groupe ESCGE et de l’Université ESCOGET',
    fonctions: [
      'Directeur général de MARSC BUSINESS – Togo',
      'Fondateur du Centre incubateur et accélérateur de start-up JIED – Togo (Jeunesse, Insertion, Espoir et Développement)',
      'Ancien chef de la section Communication et Promotion de TOGO CELLULAIRE',
    ],
    extrait: 'Merci d’avoir cru en nous avant que nous croyions en nous-mêmes.',
    salutation: ['Cher Président Directeur Général,', 'Cher Dr ELETE AKA,'],
    paragraphes: [
      'Il y a 40 ans, vous avez eu une vision. Une vision que beaucoup n’ont pas comprise à l’époque : celle de bâtir en Côte d’Ivoire une grande école qui formerait non pas des diplômés, mais des bâtisseurs.',
      'Moi, AYEVA HABIB MALICK, de nationalité togolaise, ancien étudiant du Groupe ESCGE, aujourd’hui devenu Université ESCOGET, je peux en témoigner : cette vision s’est réalisée.',
      'Ce que je retiens de mon passage à l’ESCOGET, c’est d’abord **la rigueur**. La rigueur dans le travail, la rigueur dans la pensée, la rigueur dans l’exigence envers soi-même. Vous nous répétiez que l’excellence n’est pas une option, c’est une discipline. Cette leçon ne m’a jamais quitté.',
      'Je retiens aussi **la vision panafricaine**. À l’ESCOGET, nous n’étions pas seulement des étudiants togolais, camerounais, gabonais, congolais… Nous étions une famille africaine qui apprenait à travailler ensemble pour l’Afrique de demain.',
      'Et je retiens surtout **l’esprit d’entrepreneuriat**. Vous ne nous avez pas appris à chercher un emploi, vous nous avez appris à en créer. C’est à l’ESCOGET que j’ai compris que mon avenir, je devais le construire moi-même.',
      'Aujourd’hui, partout où je passe, quand je dis que je suis un ancien de l’ESCOGET, on me regarde avec respect. Parce que l’ESCOGET, c’est une marque. C’est une garantie de sérieux.',
      '40 ans après, votre œuvre est là, debout, plus forte que jamais. Vous avez formé des ministres, des chefs d’entreprises, des journalistes, des cadres qui dirigent aujourd’hui l’Afrique.',
      'Pour tout cela, Président, je vous dis simplement : **MERCI**.',
      'Merci d’avoir cru en nous avant que nous croyions en nous-mêmes.',
      'Joyeux 40ᵉ anniversaire à l’Université ESCOGET. Et que les 40 prochaines années soient encore plus grandes.',
    ],
    signature: 'Avec toute ma reconnaissance et ma très haute considération,',
  },
  {
    slug: 'kany-madeleine-rose-drabo',
    nom: 'Kany Madeleine-Rose DRABO',
    initiales: 'KD',
    lieu: 'Dakar, Sénégal',
    parcours: 'Ancienne étudiante de l’ESCOGET',
    fonctions: ['Directrice générale de CARENA SARL'],
    extrait:
      'Cette formation m’a permis de développer des valeurs essentielles : le sens des responsabilités, la persévérance, la confiance en soi et le goût du travail bien fait.',
    paragraphes: [
      'C’est avec une grande émotion et une réelle fierté que je m’associe à la célébration du 40ᵉ anniversaire de l’Université ESCOGET, établissement qui a marqué une étape importante de mon parcours académique et professionnel.',
      'Je garde de mon passage dans cette institution le souvenir d’un enseignement de qualité, d’une exigence de rigueur, d’un esprit de discipline et d’une volonté constante de former des femmes et des hommes capables de relever les défis du monde professionnel.',
      'Au-delà des connaissances acquises, cette formation m’a permis de développer des valeurs essentielles : le sens des responsabilités, la persévérance, la confiance en soi et le goût du travail bien fait.',
      'Aujourd’hui, dans l’exercice de mes responsabilités professionnelles, je mesure pleinement l’importance de ces acquis.',
      'Je tiens à exprimer ma reconnaissance au Dr ELETE, ainsi qu’à l’ensemble du corps enseignant et administratif, pour leur engagement au service de la formation et de la réussite de plusieurs générations d’étudiants.',
      'Joyeux 40ᵉ anniversaire à l’Université ESCOGET ! Que cette institution continue de former des générations de talents et de contribuer au développement de notre continent.',
    ],
  },
];

/** Découpe un paragraphe en morceaux normaux et en gras (**…**). */
export const morceaux = (texte: string) =>
  texte.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((m) => (m.startsWith('**') ? { gras: true, texte: m.slice(2, -2) } : { gras: false, texte: m }));

/** Témoignage filmé, présenté en tête de la page Témoignages et sur l'accueil. */
export const temoignageFilme = {
  slug: 'youssouf-bougonou',
  nom: 'Youssouf BOUGONOU',
  initiales: 'YB',
  parcours: 'Ancien élève de l’ESCGE, Groupe ESCOGET',
  // Résumé de ce qui est dit dans la vidéo (pas une citation)
  resume:
    'Il revient sur ce qui l’a marqué : la réputation de l’école, qui avait déjà passé les frontières, la qualité de ses enseignants et l’esprit transmis par son président.',
  video: '/videos/temoignage-bougonou', // deux fichiers : .webm et .mp4
  couverture: '/videos/temoignage-bougonou.jpg',
  duree: '3 minutes, avec le son',
};
