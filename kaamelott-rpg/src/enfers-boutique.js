// ============================================================
//  DENIERS DE CAMELOT & BOUTIQUE DES ENFERS
//  Tout ce que le joueur a accompli (succès, chapitres, fins,
//  combats, objets, exploration) se convertit en deniers, qu'il
//  dépense avant la descente aux Enfers pour s'équiper.
//  Plus tu as joué/réussi, plus tu peux t'armer.
// ============================================================

// Calcule le total de deniers gagnés selon les accomplissements.
// gameStats : { combatsGagnes, scenesVisitees, objetsMax }
// nbSucces / chapsFinis / finsVues : compteurs de complétion
export function calculerDeniers({ gameStats = {}, nbSucces = 0, chapsFinis = 0, finsVues = 0 }) {
  const details = [
    { label: "Succès débloqués", emoji: "🏆", nombre: nbSucces, parUnite: 25, total: nbSucces * 25 },
    { label: "Chapitres terminés", emoji: "📖", nombre: chapsFinis, parUnite: 40, total: chapsFinis * 40 },
    { label: "Fins découvertes", emoji: "🏁", nombre: finsVues, parUnite: 30, total: finsVues * 30 },
    { label: "Combats gagnés", emoji: "⚔️", nombre: gameStats.combatsGagnes || 0, parUnite: 8, total: (gameStats.combatsGagnes || 0) * 8 },
    { label: "Objets amassés", emoji: "🎒", nombre: gameStats.objetsMax || 0, parUnite: 5, total: (gameStats.objetsMax || 0) * 5 },
    { label: "Scènes explorées", emoji: "🗺️", nombre: gameStats.scenesVisitees || 0, parUnite: 1, total: (gameStats.scenesVisitees || 0) * 1 },
  ];
  // Petit pécule de base pour que même un joueur express ne soit pas totalement démuni
  const base = 30;
  const total = base + details.reduce((s, d) => s + d.total, 0);
  return { total, base, details };
}

// La boutique des Enfers. effet appliqué au combat des Enfers.
// type: "arme" (dégâts), "armure" (réduction dégâts reçus), "potion" (soin/consommable),
//       "relique" (effet spécial anti-boss), "legendaire" (Excalibur).
export const BOUTIQUE_ENFERS = [
  {
    id: "epee_fer", nom: "Épée de Fer Honnête", emoji: "🗡️", prix: 60, type: "arme",
    desc: "+3 aux dégâts. Rien de magique, mais ça pique.", bonus: { degats: 3 },
  },
  {
    id: "epee_ardente", nom: "Lame Ardente", emoji: "🔥", prix: 130, type: "arme",
    desc: "+6 aux dégâts. Forgée pour mordre la chair des damnés.", bonus: { degats: 6 },
  },
  {
    id: "armure_cuir", nom: "Cuirasse de Cuir Bouilli", emoji: "🛡️", prix: 70, type: "armure",
    desc: "Réduit les dégâts reçus de 2. Mieux que rien.", bonus: { armure: 2 },
  },
  {
    id: "armure_plates", nom: "Harnois des Profondeurs", emoji: "⛓️", prix: 150, type: "armure",
    desc: "Réduit les dégâts reçus de 5. Lourd, mais rassurant.", bonus: { armure: 5 },
  },
  {
    id: "potion_soin", nom: "Fiole de Vigueur", emoji: "🧪", prix: 45, type: "potion",
    desc: "Restaure 15 PV en plein combat. (Consommable)", bonus: { soin: 15 }, consommable: true,
  },
  {
    id: "potion_grande", nom: "Élixir du Sanglier", emoji: "🍶", prix: 90, type: "potion",
    desc: "Restaure 30 PV en plein combat. (Consommable)", bonus: { soin: 30 }, consommable: true,
  },
  {
    id: "talisman_boss", nom: "Talisman du Damné", emoji: "📿", prix: 120, type: "relique",
    desc: "La première grosse attaque de chaque boss est annulée.", bonus: { paradeBoss: true },
  },
  {
    id: "coeur_lion", nom: "Cœur de Lion", emoji: "❤️‍🔥", prix: 100, type: "relique",
    desc: "+15 PV max pour toute la descente.", bonus: { pvMax: 15 },
  },
  {
    id: "excalibur", nom: "Excalibur (rachetée à la Dame)", emoji: "⚔️", prix: 280, type: "legendaire",
    desc: "La lame légendaire. +10 aux dégâts. La Dame du Lac vous la rend... contre une petite fortune.", bonus: { degats: 10, excalibur: true },
  },
];

// Agrège les bonus des objets achetés en un seul objet d'effets pour le combat.
export function agregerBonusAchats(achatsIds) {
  const achats = BOUTIQUE_ENFERS.filter(o => achatsIds.includes(o.id));
  const bonus = { degats: 0, armure: 0, pvMax: 0, paradeBoss: false, excalibur: false, potions: [] };
  achats.forEach(o => {
    if (o.bonus.degats) bonus.degats += o.bonus.degats;
    if (o.bonus.armure) bonus.armure += o.bonus.armure;
    if (o.bonus.pvMax) bonus.pvMax += o.bonus.pvMax;
    if (o.bonus.paradeBoss) bonus.paradeBoss = true;
    if (o.bonus.excalibur) bonus.excalibur = true;
    if (o.consommable && o.bonus.soin) bonus.potions.push({ id: o.id, nom: o.nom, emoji: o.emoji, soin: o.bonus.soin });
  });
  return bonus;
}
