// Système de niveaux et capacités de combat
// Peu de niveaux (5), chacun débloque un truc concret en combat.

export const XP_PAR_NIVEAU = [0, 100, 250, 450, 700, 1000]; // index = niveau

export function calculerNiveau(xp) {
  let niv = 1;
  for (let i = 1; i < XP_PAR_NIVEAU.length; i++) {
    if (xp >= XP_PAR_NIVEAU[i]) niv = i + 1;
  }
  return Math.min(niv, 6);
}

export function xpProchainNiveau(xp) {
  const niv = calculerNiveau(xp);
  if (niv >= 6) return { actuel: xp, requis: XP_PAR_NIVEAU[5], max: true };
  return { actuel: xp - XP_PAR_NIVEAU[niv - 1], requis: XP_PAR_NIVEAU[niv] - XP_PAR_NIVEAU[niv - 1], max: false };
}

// Gains d'XP
export const XP_GAINS = {
  combatGagne: 60,
  combatBoss: 150,
  enigmeResolue: 40,
  sceneExploree: 5,
  romanceEtape: 20,
  objetTrouve: 10,
};

// Capacités débloquées par niveau
export const CAPACITES = {
  coup_puissant: {
    niveau: 2, nom: "Coup Puissant", emoji: "💢", cooldown: 2,
    desc: "Mise tout sur un jet : dégâts x2 si le dé ≥ 4, sinon tu te découvres.",
  },
  excalibur: {
    niveau: 3, nom: "Excalibur", emoji: "⚔️", cooldown: 3,
    desc: "L'épée légendaire frappe pour des dégâts dévastateurs garantis. (Nécessite Excalibur)",
    requiertObjet: "Excalibur",
  },
  classe: {
    niveau: 4, nom: "Capacité de Classe", emoji: "✨", cooldown: 3,
    desc: "Une capacité unique selon votre classe.",
  },
  second_souffle: {
    niveau: 5, nom: "Second Souffle", emoji: "❤️‍🔥", cooldown: 4,
    desc: "Récupère 40% de vos PV max d'un coup.",
  },
};

// Capacité de classe spécifique
export function getCapaciteClasse(classeId) {
  switch (classeId) {
    case "chevalier": return { nom: "Cri de Guerre", emoji: "🛡️", effet: "buff", desc: "Augmente vos dégâts pour 3 tours." };
    case "mage": return { nom: "Sort Aléatoire", emoji: "🔮", effet: "chaos", desc: "Effet magique imprévisible (peut tout faire)." };
    case "barde": return { nom: "Chanson Horrible", emoji: "🎵", effet: "debuff", desc: "L'ennemi est si gêné qu'il rate son prochain tour." };
    case "cuisinier": return { nom: "Plat Réconfortant", emoji: "🍲", effet: "heal", desc: "Cuisine un plat qui soigne 25% des PV." };
    default: return { nom: "Capacité", emoji: "✨", effet: "buff", desc: "Un truc utile." };
  }
}

// PV bonus par niveau
export function getPvBonus(niveau) {
  return (niveau - 1) * 4; // +4 PV max par niveau
}
