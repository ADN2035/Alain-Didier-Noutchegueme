// Les chroniques, de la plus récente à la plus ancienne.
// Pour en ajouter une : voir « Ajouter une chronique » dans le README.
export interface Chronique {
  /** Nom du PDF dans public/, sans l'extension. Aussi le nom du dossier d'images dans src/chroniques/. */
  fichier: string;
  /** Fin de l'adresse de sa page. Ne plus la changer une fois la chronique partagée. */
  adresse: string;
  genre: string;
  date: string;
  titre: string;
  resume: string;
  /** Image de partage déjà prête, dans public/. Par défaut : le haut de la première page. */
  partage?: string;
  /** PDF complet dans public/, sans l'extension, quand celui-ci n'est qu'un extrait. */
  complet?: string;
}

export const adresseDe = (c: Chronique) => `/Alain-Didier-Noutchegueme/vulgarisation/${c.adresse}/`;

export const chroniques: Chronique[] = [
  {
    fichier: "chronique_geopolitique",
    adresse: "ia-afrique-europe",
    genre: "Chronique Géopolitique",
    date: "4 Déc 2026",
    titre: "IA : Pourquoi l'Afrique et l'Europe partagent la même condition ?",
    resume: "L'Europe a Mistral et un supercalculateur, l'Afrique n'a rien de comparable. Toutes deux fournissent pourtant des données et des talents aux modèles d'IA, puis en rachètent l'accès par abonnement.",
  },
  {
    fichier: "on_y_est_ia_maths",
    adresse: "on-y-est-ia-surhumaine-en-mathematiques",
    genre: "Essai (26 pages)",
    date: "Novembre 2026",
    titre: "On y est : l'IA est surhumaine en mathématiques",
    resume: "En 2026, des systèmes d'IA ont commencé à égaler ou à dépasser les meilleurs chercheurs sur les mathématiques qui se vérifient automatiquement. J'explique comment on en est arrivé là en deux ans, et ce qu'il reste à faire aux mathématiciens.",
  },
  {
    fichier: "lassitude_magicien",
    adresse: "la-lassitude-et-le-magicien",
    genre: "Chronique Technologique",
    date: "25 Août 2026",
    titre: "La lassitude et le magicien",
    resume: "En août 2026, un modèle d'OpenAI a franchi le seuil critique que l'entreprise s'était fixé en cybersécurité, et presque personne n'en a parlé. À force d'annonces, on ne remarque plus celles qui comptent.",
  },
  {
    fichier: "dictature_reel",
    adresse: "la-dictature-du-reel",
    genre: "Chronique Mathématique",
    date: "28 Juil 2026",
    titre: "La dictature du réel",
    resume: "Pourquoi chercher à comprendre quand un algorithme donne déjà la réponse ? Une défense de l'échec et des mathématiques pures, à partir des médailles Fields de 2026.",
  },
  {
    fichier: "conjecture_chatgpt",
    adresse: "la-conjecture-de-chatgpt",
    genre: "Chronique Mathématique",
    date: "30 Juin 2026",
    titre: "La conjecture de ChatGPT",
    resume: "Le 30 mai 2026, un modèle d'OpenAI a réfuté une conjecture d'Erdős sur les paires de points distantes d'exactement 1. Ce que cela change au métier de mathématicien.",
  },
  {
    fichier: "tumeur",
    adresse: "peut-on-entendre-une-tumeur",
    genre: "Chronique Mathématique",
    date: "26 Mai 2026",
    titre: "Peut-on entendre une tumeur ?",
    resume: "Une tumeur est plus rigide que les tissus qui l'entourent, et certaines ondes s'y propagent plus vite. En mesurant cette vitesse, on peut la repérer sans opérer.",
  },
  {
    fichier: "moustique",
    adresse: "atangana-baleanu-et-le-moustique",
    genre: "Chronique Mathématique",
    date: "28 Avril 2026",
    titre: "La dérivée au sens d'Atangana-Baleanu et le moustique",
    resume: "Dans les modèles classiques du paludisme, un parasite présent dans le foie depuis 2 jours ou depuis 25 a la même probabilité de passer à l'étape suivante. Cette dérivée donne une mémoire à l'équation.",
  },
  {
    fichier: "clarke",
    adresse: "la-derivee-de-clarke",
    genre: "Chronique Mathématique",
    date: "24 Mars 2026",
    titre: "Au-delà du gradient : La dérivée au sens de Clarke",
    resume: "Comment trouver le minimum d'une fonction là où elle n'a pas de dérivée, comme à la pointe d'un V ? On remplace la pente par un éventail de pentes.",
  },
  {
    fichier: "marcheur",
    adresse: "le-marcheur-ivre",
    genre: "Chronique Mathématique",
    date: "27 Fév 2026",
    titre: "La dérivée de forme d'un domaine et le marcheur ivre",
    resume: "Un marcheur ivre erre dans une pièce jusqu'à toucher un mur. Quelle forme de pièce le retient le plus longtemps ? Pour répondre, il faut apprendre à dériver par rapport à une forme.",
  },
  {
    fichier: "equation",
    adresse: "mettre-le-monde-en-equation",
    genre: "Chronique Mathématique",
    date: "28 Jan 2026",
    titre: "L'art de mettre le monde en équation",
    resume: "Un cadet me demandait s'il fallait une initiation pour traduire le monde en équations. On part d'une épargne de 10 000 FCFA par mois, et on arrive à l'équation de la chaleur.",
  },
];

// Documents qui ont leur page à partager, sans figurer dans la liste des chroniques.
export const documents: Chronique[] = [
  {
    fichier: "ia_2026_synthese",
    adresse: "ia-2026-ere-des-agents",
    genre: "Livre blanc (synthèse)",
    date: "Décembre 2026",
    titre: "IA : 2026, l'ère des agents",
    resume: "L'année 2026 racontée de janvier à décembre, sans aucune prédiction. Produire ne coûte presque plus rien, vérifier coûte toujours autant : on suit ce fil dans le code, les mathématiques, l'emploi, la Bourse, les États, l'école et en Afrique. Voici la table des matières et la synthèse du livre.",
    partage: "ia_2026_partage.jpg",
    complet: "livre_blanc_ia_2026",
  },
  {
    fichier: "bilan_ia_2025_synthese",
    adresse: "bilan-ia-2025",
    genre: "Rapport (synthèse)",
    date: "31 Déc 2025",
    titre: "2025, Bilan d'une course folle à l'IA",
    resume: "Ce que les modèles ont appris à faire en 2025, les effets sur l'emploi, la bulle, la guerre des puces, la facture en eau et en électricité, et la place de l'Afrique. Voici la synthèse et la table des matières du rapport.",
    partage: "bilan_ia_2025_partage.jpg",
    complet: "rapport_ia_2025",
  },
];
