// ============================================================
//  MÉCANIQUE DU SIÈGE (Chapitre 5)
//  Le joueur prépare la défense de Camelot sur 3 jours.
//  Chaque action coûte un "point d'action" et fait monter des
//  jauges (Remparts, Troupes, Vivres, Moral). Le score final
//  détermine l'issue de la bataille.
// ============================================================

export const ACTIONS_SIEGE = [
  {
    id: "remparts", emoji: "🧱", nom: "Renforcer les remparts",
    desc: "Consolider les murs. Moins de pertes pendant l'assaut.",
    effet: { remparts: 25 }, rep: "Les maçons s'activent. Les murs tiendront mieux le choc.",
  },
  {
    id: "paysans", emoji: "⚔️", nom: "Armer et entraîner les paysans",
    desc: "Convaincre les villageois de prendre les armes. Plus de bras.",
    effet: { troupes: 25 }, rep: "Les paysans empoignent fourches et épées. C'est pas Rome, mais ça fera l'affaire.",
  },
  {
    id: "vivres", emoji: "🍖", nom: "Constituer des réserves de vivres",
    desc: "Tenir un long siège sans crever de faim.",
    effet: { vivres: 25 }, rep: "Les greniers se remplissent. On pourra tenir.",
  },
  {
    id: "moral", emoji: "🍺", nom: "Remonter le moral des troupes",
    desc: "Un discours, de la cervoise, une beuverie d'avant-bataille.",
    effet: { moral: 25 }, rep: "Le moral remonte. On y croit. Un peu. Beaucoup. À la cervoise.",
  },
  {
    id: "allies", emoji: "🤝", nom: "Faire appel à vos alliés",
    desc: "Selon ceux que vous avez ralliés au fil de l'aventure...",
    effet: { troupes: 15, moral: 15 }, rep: "Des renforts arrivent — l'amitié paie, parfois.",
    bonusSelonHistoire: true, // calculé selon les items/affections du joueur
  },
  {
    id: "espion", emoji: "🕵️", nom: "Espionner le camp ennemi",
    desc: "Comprendre ce que veut vraiment la Horde. Risqué.",
    effet: { renseignement: 1 }, rep: "Vous vous faufilez vers leur camp dans la nuit...",
    cle: "espionnage", // débloque la piste de la fin secrète
  },
];

// Score de défense global (0-100) à partir des jauges
export function calculerScoreDefense(jauges) {
  const { remparts = 0, troupes = 0, vivres = 0, moral = 0 } = jauges;
  return Math.round((remparts + troupes + vivres + moral) / 4);
}

// Détermine l'issue de la bataille selon le score et le renseignement
export function issueBataille(jauges, renseignement, twistResolu) {
  if (twistResolu) return "secrete"; // la fin secrète : on a évité la guerre
  const score = calculerScoreDefense(jauges);
  if (score >= 75) return "triomphe";
  if (score >= 45) return "couteuse";
  return "defaite";
}

// Bonus d'alliés selon ce que le joueur a accompli avant (items, romances)
export function bonusAllies(inventaire = [], affection = {}) {
  const allies = [];
  if (inventaire.some(i => i.includes("Excalibur"))) allies.push({ nom: "Excalibur", desc: "La lame légendaire galvanise les troupes." });
  if (inventaire.some(i => i.includes("Demetra")) || (affection.demetra || 0) > 0) allies.push({ nom: "Demetra & les taverniers", desc: "Ravitaillement et cervoise à volonté." });
  if (inventaire.some(i => i.includes("Dame du Lac") || i.includes("Perle de la Dame")) || (affection.dameLac || 0) > 0) allies.push({ nom: "La Dame du Lac", desc: "Une brume protectrice enveloppe les remparts." });
  if (inventaire.some(i => i.includes("Guenièvre") || i.includes("Ruban")) || (affection.guenievre || 0) > 0) allies.push({ nom: "La garde royale de Guenièvre", desc: "Des soldats d'élite rejoignent la défense." });
  if (inventaire.some(i => i.includes("Nain") || i.includes("Forge"))) allies.push({ nom: "Les Nains forgerons", desc: "Armes et armures de qualité supérieure." });
  return allies;
}
