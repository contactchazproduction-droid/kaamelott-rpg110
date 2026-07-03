// ============================================================
//  SYSTÈME DE RÉPUTATION (4 axes)
//  La réputation se construit via les choix. Chaque choix peut
//  porter un objet `rep: { bravoure: +1, fourberie: -1, ... }`.
//  Elle est visible en jeu et commentée par les PNJ.
// ============================================================

export const AXES = ["bravoure", "fourberie", "loyaute", "piete"];

export const REPUTATION_INIT = { bravoure: 0, fourberie: 0, loyaute: 0, piete: 0 };

// Métadonnées d'affichage de chaque axe
export const AXES_META = {
  bravoure: {
    emoji: "⚔️", label: "Bravoure", couleur: "#C0392B",
    haut: "Brave", bas: "Couard",
    hautDesc: "On vante votre courage dans les tavernes.",
    basDesc: "On raconte que vous fuyez plus vite que votre ombre.",
  },
  fourberie: {
    emoji: "🎭", label: "Fourberie", couleur: "#8a68d8",
    haut: "Fourbe", bas: "Franc",
    hautDesc: "On ne vous fait pas confiance. À raison.",
    basDesc: "Votre parole vaut de l'or. Naïvement, peut-être.",
  },
  loyaute: {
    emoji: "💛", label: "Loyauté", couleur: "#D4A843",
    haut: "Loyal", bas: "Égoïste",
    hautDesc: "Vous aidez votre prochain. On s'en souvient.",
    basDesc: "Chacun pour soi, telle est votre devise.",
  },
  piete: {
    emoji: "🙏", label: "Piété", couleur: "#5a8aaa",
    haut: "Dévot", bas: "Mécréant",
    hautDesc: "Vous vous signez à chaque corbeau. Le curé vous adore.",
    basDesc: "Vous riez des superstitions. Le curé vous a à l'œil.",
  },
};

// Applique un delta de réputation (retourne un nouvel objet)
export function appliquerReputation(rep, delta = {}) {
  const n = { ...REPUTATION_INIT, ...rep };
  for (const axe of AXES) {
    if (typeof delta[axe] === "number") {
      n[axe] = Math.max(-10, Math.min(10, (n[axe] || 0) + delta[axe]));
    }
  }
  return n;
}

// Titre global qui résume la légende du héros, façon Kaamelott
export function titreReputation(rep = REPUTATION_INIT) {
  // On prend les 2 axes les plus marqués (en valeur absolue)
  const tries = AXES
    .map(a => ({ axe: a, val: rep[a] || 0, abs: Math.abs(rep[a] || 0) }))
    .filter(x => x.abs >= 3) // il faut un minimum d'engagement
    .sort((a, b) => b.abs - a.abs);

  if (tries.length === 0) return "Parfait inconnu";

  const mot = (x) => {
    const m = AXES_META[x.axe];
    return x.val > 0 ? m.haut : m.bas;
  };
  if (tries.length === 1) return `Le ${mot(tries[0])}`;
  // Deux traits → "Le Brave Fourbe"
  return `Le ${mot(tries[0])} ${mot(tries[1])}`;
}

// Renvoie l'état "haut" / "bas" / null d'un axe (pour les réactions PNJ)
export function niveauAxe(rep, axe, seuil = 4) {
  const v = (rep && rep[axe]) || 0;
  if (v >= seuil) return "haut";
  if (v <= -seuil) return "bas";
  return null;
}
