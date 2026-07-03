// ============================================================
//  CONFIG DES CINÉMATIQUES À IMAGES
//  Chaque cinématique = une liste de "plans".
//  Un plan : { src, texte, titre?, move, dur?, showTitle?, bg? }
//    - src     : chemin de l'image (dans public/cinematics/)
//    - texte   : la réplique/narration affichée
//    - titre   : true = gros texte doré (titre de plan)
//    - move    : zoomIn | zoomOut | panRight | panLeft | panUp | descend
//    - dur     : durée en ms (défaut 4600)
//    - showTitle : true = affiche "CAMELOT, C'EST NUL." par-dessus
//    - bg      : dégradé de secours si l'image manque
//
//  POUR AJOUTER TES IMAGES :
//   1. Génère-les (prompts fournis dans PROMPTS_IMAGES ci-dessous)
//   2. Dépose-les dans public/cinematics/ avec les noms indiqués
//   3. C'est tout — le jeu les utilise automatiquement.
//   Tant qu'une image manque, un joli dégradé s'affiche à la place.
// ============================================================

const BASE = process.env.PUBLIC_URL + "/cinematics/";

export const CINEMATIQUES = {
  // ===== OUVERTURE — L'Appel de Camelot (travelling 3 plans) =====
  intro: [
    { src: BASE + "intro_1_camelot_loin.jpg", move: "zoomIn", dur: 4600,
      texte: "En des temps anciens, un royaume brillait au-dessus de tous les autres...",
      bg: "linear-gradient(180deg,#1a2448 0%,#3a3a5a 30%,#8a6a5a 58%,#e0a860 78%,#f5c878 100%)" },
    { src: BASE + "intro_2_approche.jpg", move: "zoomIn", dur: 4400,
      texte: "CAMELOT — Terre de légende, de bravoure et de chevalerie.", titre: true,
      bg: "linear-gradient(180deg,#24284a,#4a4260 40%,#8a6858 100%)" },
    { src: BASE + "intro_3_table_ronde.jpg", move: "descend", dur: 3800,
      texte: "Ici siégeaient les plus grands chevaliers que la Terre ait portés.",
      bg: "linear-gradient(180deg,#1a1220,#2a1e28 45%,#3a2a24 100%)" },
    { src: BASE + "intro_4_arthur_blase.jpg", move: "zoomIn", dur: 4200, showTitle: true,
      texte: "— Bon. Ils sont où, là ? Y'en a UN qui a répondu à l'appel. Un seul.",
      bg: "linear-gradient(180deg,#1a1220,#2a1e28 45%,#3a2a24 100%)" },
  ],

  // ===== VICTOIRE FINALE (Graal) =====
  victoire: [
    { src: BASE + "victoire_1_graal.jpg", move: "zoomOut", dur: 4200,
      texte: "Le Graal est enfin brisé. La malédiction se dissipe.",
      bg: "linear-gradient(180deg,#2a2410,#5a4a1a 50%,#d4a840 100%)" },
    { src: BASE + "victoire_2_camelot_sauve.jpg", move: "panRight", dur: 4200, showTitle: true,
      texte: "Camelot est sauvé. Contre toute attente. Surtout la vôtre.", titre: false,
      bg: "linear-gradient(180deg,#1a2440,#3a5a7a 50%,#f0d080 100%)" },
  ],

  // ===== ARRIVÉE DE LA HORDE (Ch5) =====
  horde: [
    { src: BASE + "horde_1_plaine.jpg", move: "panLeft", dur: 4400,
      texte: "À l'horizon, la plaine est noire. Noire de monde.",
      bg: "linear-gradient(180deg,#1a1d2e,#3a3142 40%,#8a5a3a 100%)" },
    { src: BASE + "horde_2_cavaliers.jpg", move: "zoomIn", dur: 4200, titre: true,
      texte: "LA HORDE — Dix mille cavaliers devant Camelot.",
      bg: "linear-gradient(180deg,#2a1d2e,#5a3142 100%)" },
    { src: BASE + "horde_3_cri.jpg", move: "zoomIn", dur: 3800,
      texte: "— KAZAK ! BORDÜR NASHKA TÖLÖ ! GRÜMTZ KAMELÜK DAVAÏ !!",
      bg: "linear-gradient(180deg,#1a1020,#3a2030 100%)" },
  ],

  // ===== DESCENTE AUX ENFERS =====
  enfers: [
    { src: BASE + "enfers_1_gouffre.jpg", move: "descend", dur: 4400,
      texte: "On ne revient pas indemne des Enfers. Si on revient.",
      bg: "linear-gradient(180deg,#1a0505,#3a0a0a 40%,#b03808 100%)" },
    { src: BASE + "enfers_2_flammes.jpg", move: "zoomIn", dur: 3600, titre: true,
      texte: "LES ENFERS DE KAAMELOTT",
      bg: "linear-gradient(180deg,#300a06,#682008 100%)" },
  ],

  // ===== BATAILLE — TRIOMPHE =====
  triomphe: [
    { src: BASE + "triomphe_1.jpg", move: "zoomOut", dur: 4200, showTitle: false, titre: true,
      texte: "VICTOIRE — La Horde est repoussée.",
      bg: "linear-gradient(180deg,#1a2440,#3a5a7a 45%,#f0d080 100%)" },
    { src: BASE + "triomphe_2.jpg", move: "panRight", dur: 3600,
      texte: "— Camelot tient debout. Grâce à vous, Maître de la Défense.",
      bg: "linear-gradient(180deg,#2a3450,#5a7a9a 100%)" },
  ],

  // ===== BATAILLE — CHUTE =====
  chute: [
    { src: BASE + "chute_1.jpg", move: "zoomIn", dur: 4200, titre: true,
      texte: "LA CHUTE — Camelot est tombé.",
      bg: "linear-gradient(180deg,#0a0a14,#2a1818 45%,#7a3008 100%)" },
    { src: BASE + "chute_2.jpg", move: "panLeft", dur: 3600,
      texte: "— On reviendra. On reconstruira. Un jour.",
      bg: "linear-gradient(180deg,#1a0e0a,#4a2010 100%)" },
  ],

  // ===== DÉMASQUAGE DU COMPLOT (Ch4) =====
  complot: [
    { src: BASE + "complot_1_trone.jpg", move: "zoomIn", dur: 4200, titre: true,
      texte: "DÉMASQUÉ — Le complot dévoilé.",
      bg: "linear-gradient(180deg,#14101f,#2a1d3a 48%,#4a2d3a 100%)" },
    { src: BASE + "complot_2.jpg", move: "panRight", dur: 3600,
      texte: "— Vingt ans de trahison, éventés par un Limier. Justice est faite.",
      bg: "linear-gradient(180deg,#1a1428,#3a2d4a 100%)" },
  ],

  // ===== ROMANCES =====
  demetra: [
    { src: BASE + "romance_demetra.jpg", move: "zoomIn", dur: 5200, titre: false,
      texte: "— Alors restez. Cette fois, restez vraiment.",
      bg: "linear-gradient(180deg,#2a1810,#6a3820 100%)" },
  ],
  dameLac: [
    { src: BASE + "romance_dame_lac.jpg", move: "zoomOut", dur: 5200,
      texte: "— Et je te choisis. Si tu veux bien de moi, chevalier.",
      bg: "linear-gradient(180deg,#0a1a2e,#2a5a7a 100%)" },
  ],
  guenievre: [
    { src: BASE + "romance_guenievre.jpg", move: "panRight", dur: 5200,
      texte: "— C'est très imprudent. Et c'est pour ça que j'aime ça.",
      bg: "linear-gradient(180deg,#1a0f1f,#5a2d45 100%)" },
  ],
};

// Est-ce qu'au moins une image de cette cinématique est présente ?
// (Sert à décider : cinématique image OU ancien rendu SVG en secours.)
export function cinematiqueDispo(cle) {
  return Array.isArray(CINEMATIQUES[cle]) && CINEMATIQUES[cle].length > 0;
}
