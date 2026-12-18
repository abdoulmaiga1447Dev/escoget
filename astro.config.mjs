// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Les pages se préchargent au survol des liens : la transition n'attend pas le réseau.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Les anciennes adresses renvoient vers les nouvelles pages (UFR, formation continue, vie estudiantine).
  redirects: {
    '/instituts': '/ufr',
    '/instituts/ihecg': '/ufr/science-economique-gestion',
    '/instituts/ihet': '/ufr/science-technologie',
    '/instituts/cfcp': '/formation-continue',
    '/vie-etudiante': '/vie-estudiantine',
    // L'ancien catalogue de toutes les formations est remplacé par « Autres formations » et les UFR.
    '/formations': '/autres-formations',
  },
});
