// ============================================================
//  COMPLÉTION "100% CAMELOT"
//  Suivi de progression persistant (localStorage) : fins vues,
//  lieux visités, chapitres terminés. Combiné aux succès, ça
//  donne un pourcentage global et une checklist de ce qui reste.
// ============================================================

const LS_FINS = "camelot_fins_vues";
const LS_LIEUX = "camelot_lieux_visites";
const LS_CHAPITRES = "camelot_chapitres_finis";

function lire(cle) {
  try { return JSON.parse(localStorage.getItem(cle) || "[]"); } catch { return []; }
}
function ecrire(cle, arr) {
  try { localStorage.setItem(cle, JSON.stringify([...new Set(arr)])); } catch { /* navigation privée */ }
}

// ---- Enregistrement (appelé pendant le jeu) ----
export function marquerFinVue(idFin) {
  if (!idFin) return;
  ecrire(LS_FINS, [...lire(LS_FINS), idFin]);
}
export function marquerLieuVisite(idLieu) {
  if (!idLieu) return;
  ecrire(LS_LIEUX, [...lire(LS_LIEUX), idLieu]);
}
export function marquerChapitreFini(num) {
  if (!num) return;
  ecrire(LS_CHAPITRES, [...lire(LS_CHAPITRES), String(num)]);
}

export function lireFinsVues() { return lire(LS_FINS); }
export function lireLieuxVisites() { return lire(LS_LIEUX); }
export function lireChapitresFinis() { return lire(LS_CHAPITRES); }

// ---- Catalogue des fins "officielles" à débloquer (curé) ----
// indice = petit conseil pour l'atteindre (sans trop spoiler)
export const FINS_CATALOGUE = [
  { id: "fin_victoire", emoji: "🏆", nom: "La Légende du Graal", indice: "Termine l'aventure principale en héros." },
  { id: "ch3_fin_tyran", emoji: "👑🖤", nom: "Le Tyran de Camelot", indice: "Cède à la tentation du pouvoir au Chapitre 3." },
  { id: "fin_demetra", emoji: "💖", nom: "Romance : Demetra", indice: "Gagne le cœur de Demetra et retrouve-la à la fin." },
  { id: "fin_dame", emoji: "💧", nom: "Romance : la Dame du Lac", indice: "Séduis la Dame du Lac au fil de l'aventure." },
  { id: "fin_gueni", emoji: "👸", nom: "Romance : Guenièvre", indice: "Approche-toi (dangereusement) de la reine." },
  { id: "fin_incomprehension", emoji: "🤯", nom: "Fin secrète : l'Incompréhension", indice: "Pousse ta stat d'incompréhension à l'extrême au Ch1." },
  { id: "fin_danse", emoji: "💃", nom: "Fin secrète : la Danse", indice: "Une option de danse bien cachée à la taverne..." },
  { id: "enfers_complete", emoji: "🔥", nom: "Le Donjon des Enfers", indice: "Survis au donjon bonus et à ses six boss." },
  { id: "ch4_fin_juste", emoji: "⚖️", nom: "Le Justicier (Chapitre 4)", indice: "Démasque le vrai traître avec des preuves." },
  { id: "ch4_fin_parfaite", emoji: "🕯️", nom: "Le Limier (fin parfaite Ch4)", indice: "Réunis TOUS les indices et dévoile toute la machination." },
  { id: "ch5_fin_triomphe", emoji: "🏰", nom: "Le Siège Triomphal (Ch5)", indice: "Prépare une défense parfaite avant l'assaut de la Horde." },
  { id: "ch5_fin_defaite", emoji: "🔥", nom: "La Chute de Camelot (Ch5)", indice: "Une défense mal préparée mène à la catastrophe..." },
  { id: "ch5_fin_secrete", emoji: "🐄", nom: "La Paix de la Vache (fin secrète Ch5)", indice: "Espionne la Horde et découvre ce qu'elle veut VRAIMENT." },
];

// ---- Lieux trackés (doivent matcher les id de WorldMap) ----
export const LIEUX_CATALOGUE = [
  { id: "camelot", emoji: "🏰", nom: "Camelot" },
  { id: "village", emoji: "🏘️", nom: "Village de Broceli" },
  { id: "montagne", emoji: "⛰️", nom: "La Montagne" },
  { id: "leodagan", emoji: "🛡️", nom: "Terres de Léodagan" },
  { id: "village_hante", emoji: "👻", nom: "Village Hanté" },
  { id: "foret", emoji: "🌲", nom: "Forêt de Brocéliande" },
  { id: "lac", emoji: "💧", nom: "Le Lac Sacré" },
  { id: "grotte", emoji: "🕳️", nom: "La Grotte du Graal" },
  { id: "vallee_echos", emoji: "🏔️", nom: "Vallée des Échos (Ch2)" },
  { id: "caverne_rouge", emoji: "🐉", nom: "Caverne Rouge (Ch2)" },
  { id: "forge_naine", emoji: "⚒️", nom: "Forge des Nains (Ch2)" },
  { id: "tour_merlin", emoji: "🔮", nom: "Tour de Merlin (Ch2)" },
];

export const CHAPITRES_CATALOGUE = [
  { num: "1", nom: "Chapitre 1 — La Quête commence" },
  { num: "2", nom: "Chapitre 2 — Le SAV du Graal" },
  { num: "3", nom: "Chapitre 3 — Le Contre-Rituel" },
  { num: "4", nom: "Chapitre 4 — Le Complot des Cendres" },
  { num: "5", nom: "Chapitre 5 — Le Siège de la Horde" },
];

// ---- Calcul du pourcentage global ----
// Pondère les 4 catégories à parts égales.
export function calculerCompletion(nbSucces, totalSucces) {
  const finsVues = lireFinsVues().filter(id => FINS_CATALOGUE.some(f => f.id === id));
  const lieuxVus = lireLieuxVisites().filter(id => LIEUX_CATALOGUE.some(l => l.id === id));
  const chapsFinis = lireChapitresFinis().filter(n => CHAPITRES_CATALOGUE.some(c => c.num === n));

  const cats = [
    { cle: "fins", fait: finsVues.length, total: FINS_CATALOGUE.length },
    { cle: "lieux", fait: lieuxVus.length, total: LIEUX_CATALOGUE.length },
    { cle: "chapitres", fait: chapsFinis.length, total: CHAPITRES_CATALOGUE.length },
    { cle: "succes", fait: nbSucces, total: totalSucces },
  ];
  const pct = Math.round(cats.reduce((s, c) => s + (c.total ? c.fait / c.total : 0), 0) / cats.length * 100);
  return { pct, cats, finsVues, lieuxVus, chapsFinis };
}
