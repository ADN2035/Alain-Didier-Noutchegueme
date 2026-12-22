// Le calcul de la page Stratégie IA. Aucune donnée ne sort du navigateur.
export const SEMAINES = 44; // 220 jours de travail par an
const HEURES_TEMPS_PLEIN = SEMAINES * 35;
const SECONDES_TRAVAIL_PAR_AN = HEURES_TEMPS_PLEIN * 3600;

const nombre = (n: number, decimales = 0) =>
  new Intl.NumberFormat('fr-CA', { minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(n);
export const dollars = (n: number, decimales = 0) => `${nombre(n, decimales)}\u00a0$`;
const heuresTexte = (h: number) => `${nombre(h, h % 1 ? 1 : 0)}\u00a0h`;

export interface Resultat {
  parMois: number;
  /** La ligne qui doit faire mal, affichée en grand. */
  choc: { valeur: string; texte: string };
  lignes: { valeur: string; texte: string }[];
  /** Part de la facture dans le total, entre 0 et 1 (situation « avec »). */
  partFacture?: number;
  courriel: string;
}

/** Ce qui part pendant ce nombre de secondes, au rythme d'une journée de travail. */
export const pendant = (secondes: number, parMois: number) =>
  dollars((secondes * parMois * 12) / SECONDES_TRAVAIL_PAR_AN, 2);

/** Fond du résultat : du brun presque noir au rouge vif, à mesure que la perte grandit. */
export function couleur(parMois: number) {
  const t = Math.min(1, Math.max(0, Math.log10(Math.max(parMois, 1) / 100) / 2));
  const entre = (a: number, b: number) => Math.round(a + (b - a) * t);
  return `rgb(${entre(48, 185)} ${entre(12, 20)} ${entre(12, 24)})`;
}

function tempsPlein(heures: number) {
  const personnes = heures / HEURES_TEMPS_PLEIN;
  if (personnes >= 1) return `par an, le travail de ${nombre(personnes, 1)}\u00a0personne${personnes >= 2 ? 's' : ''} à temps plein`;
  const mois = Math.round(personnes * 12);
  if (mois < 1) return 'par an';
  return `par an, le travail d'une personne à temps plein pendant ${mois}\u00a0mois`;
}

export function sansIA(employes: number, heures: number, cout: number, mois: number): Resultat {
  const heuresParAn = employes * heures * SEMAINES;
  const parAn = heuresParAn * cout;
  const parMois = parAn / 12;
  return {
    parMois,
    choc: { valeur: dollars(parMois * mois), texte: 'déjà perdus depuis que vous y pensez' },
    lignes: [
      { valeur: dollars(parAn), texte: 'par an' },
      { valeur: `${nombre(heuresParAn)}\u00a0h`, texte: tempsPlein(heuresParAn) },
    ],
    courriel: `J'ai fait le calcul sur votre site.\n\nEmployés qui font des tâches répétitives : ${employes}\nHeures par personne et par semaine : ${heuresTexte(heures)}\nCoût d'une heure : ${dollars(cout)}\nTotal : ${dollars(parMois)} par mois\n\nLes tâches qui prennent le plus de temps chez nous : `,
  };
}

export function avecIA(employes: number, facture: number, heures: number, cout: number): Resultat {
  const corrections = (employes * heures * SEMAINES * cout) / 12;
  const total = facture + corrections;
  const lignes = [
    { valeur: dollars(facture), texte: 'sur la facture' },
    { valeur: dollars(total * 12), texte: 'par an, en tout' },
  ];
  if (facture > 0 && corrections > facture) {
    lignes.push({ valeur: dollars(corrections / facture, 2), texte: 'de corrections pour chaque dollar payé au fournisseur' });
  }
  return {
    parMois: total,
    choc: { valeur: dollars(corrections), texte: "en corrections, et aucune facture ne vous le dit" },
    lignes,
    partFacture: total > 0 ? facture / total : 0,
    courriel: `J'ai fait le calcul sur votre site.\n\nEmployés qui utilisent l'IA : ${employes}\nFacture d'IA par mois : ${dollars(facture)}\nHeures de vérification par personne et par semaine : ${heuresTexte(heures)}\nCoût d'une heure : ${dollars(cout)}\nTotal : ${dollars(total)} par mois\n\nCe que nous faisons avec l'IA aujourd'hui : `,
  };
}

/** Ajoute un message tout prêt à un lien « mailto: ». */
export const avecMessage = (mailto: string, corps: string) =>
  `${mailto}&body=${encodeURIComponent(`Bonjour,\n\n${corps}`)}`;
