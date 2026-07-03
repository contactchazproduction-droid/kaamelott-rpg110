// ============================================================
//  LOOTS DES BOSS DES ENFERS
//  Chaque boss des Enfers lâche un objet UNIQUE qui donne un
//  vrai bonus de combat (en plus de ce que la boutique fournit).
//  Les boss sont plus coriaces pour compenser — mais le loot
//  aide vraiment pour la suite de la descente.
// ============================================================

// Map : nom du loot (tel que dans enemies.js) → effet de combat
export const LOOTS_BOSS = {
  "🔥 Fourchette des Abysses": {
    nom: "Fourchette des Abysses", emoji: "🔥",
    desc: "+5 aux dégâts. Belzébouffe la plantait dans tout ce qui bouge.",
    bonus: { degats: 5 },
  },
  "📜 Tampon de Damnation": {
    nom: "Tampon de Damnation", emoji: "📜",
    desc: "Réduit de 3 les dégâts reçus. L'administration des Enfers protège ses formulaires.",
    bonus: { armure: 3 },
  },
  "🎤 Micro Maudit": {
    nom: "Micro Maudit", emoji: "🎤",
    desc: "+4 dégâts et soigne 4 PV à chaque coup porté. Le chant de la Diva draine la vie.",
    bonus: { degats: 4, vampirisme: 4 },
  },
  "🔥 Heaume Incandescent": {
    nom: "Heaume Incandescent", emoji: "🔥",
    desc: "+10 PV max et réduit de 2 les dégâts reçus. Forgé dans la lave.",
    bonus: { pvMax: 10, armure: 2 },
  },
  "😈 Dé Pipé des Enfers": {
    nom: "Dé Pipé des Enfers", emoji: "😈",
    desc: "Vos coups critiques sont plus fréquents. Grouillot trichait à tous les jeux.",
    bonus: { chanceCrit: true },
  },
  "👑 Couronne des Enfers": {
    nom: "Couronne des Enfers", emoji: "👑",
    desc: "+8 dégâts. La récompense ultime du boss secret.",
    bonus: { degats: 8 },
  },
};

// Agrège les bonus de tous les loots de boss que le joueur possède
export function agregerLootsBoss(inventaire = []) {
  const bonus = { degats: 0, armure: 0, pvMax: 0, vampirisme: 0, chanceCrit: false };
  inventaire.forEach(item => {
    const loot = LOOTS_BOSS[item];
    if (loot) {
      if (loot.bonus.degats) bonus.degats += loot.bonus.degats;
      if (loot.bonus.armure) bonus.armure += loot.bonus.armure;
      if (loot.bonus.pvMax) bonus.pvMax += loot.bonus.pvMax;
      if (loot.bonus.vampirisme) bonus.vampirisme += loot.bonus.vampirisme;
      if (loot.bonus.chanceCrit) bonus.chanceCrit = true;
    }
  });
  return bonus;
}
