import { SFX } from "../Sounds";

// ============================================================
//  CONFIG DES CINÉMATIQUES À BASE D'IMAGES
//  Chaque entrée = une liste de "plans" pour CinematicImage.
//  Les images vont dans public/cinematics/ (voir README).
//  Si une image manque, un dégradé de secours (bg) s'affiche
//  avec le texte : le jeu ne casse jamais, tu ajoutes tes
//  images progressivement.
// ============================================================

export const CINEMATIQUES = {
  intro: {
    sound: SFX.epic,
    plans: [
      { src: "/cinematics/intro_1_camelot_loin.jpg", ambiance: "sparkle", move: "zoomIn", dur: 4600, bg: "linear-gradient(180deg,#1a2448,#3a3a5a 40%,#e0a860 100%)",
        texte: "En des temps anciens, un royaume brillait au-dessus de tous les autres..." },
      { src: "/cinematics/intro_2_approche.jpg", ambiance: "sparkle", move: "descend", dur: 4400, bg: "linear-gradient(180deg,#24284a,#4a4260 50%,#8a6858 100%)",
        titre: true, texte: "CAMELOT" },
      { src: "/cinematics/intro_3_table_ronde.jpg", ambiance: "sparkle", move: "panRight", dur: 4600, bg: "linear-gradient(180deg,#1a1220,#2a1e28 50%,#3a2a24 100%)",
        texte: "Ici siégeaient les plus grands chevaliers que la Terre ait portés." },
      { src: "/cinematics/intro_4_arthur_blase.jpg", ambiance: "sparkle", move: "zoomIn", dur: 5200, bg: "linear-gradient(180deg,#1a1220,#2a1e28 100%)",
        texte: "— Bon. Ils sont où, là ? Y'en a UN qui a répondu à l'appel. Un seul." },
    ],
  },
  victoire: {
    sound: SFX.victory,
    plans: [
      { src: "/cinematics/victoire_1_graal.jpg", ambiance: "holy", move: "zoomOut", dur: 4200, bg: "linear-gradient(180deg,#2a2410,#6a5a20 50%,#F0D080 100%)",
        texte: "Le Graal éclate dans une gerbe de lumière dorée." },
      { src: "/cinematics/victoire_2_camelot_sauve.jpg", ambiance: "holy", move: "panUp", dur: 5000, bg: "linear-gradient(180deg,#3a5a7a,#d4a85a 70%,#f0d080 100%)",
        titre: true, texte: "CAMELOT EST SAUVÉ" },
    ],
  },
  horde: {
    sound: SFX.horde,
    plans: [
      { src: "/cinematics/horde_1_plaine.jpg", ambiance: "army", move: "zoomIn", dur: 4400, bg: "linear-gradient(180deg,#1a1d2e,#3a3142 50%,#6a4a3a 100%)",
        texte: "À l'horizon, la plaine est noire. Noire de monde." },
      { src: "/cinematics/horde_2_cavaliers.jpg", ambiance: "army", move: "panLeft", dur: 4200, bg: "linear-gradient(180deg,#2a1d14,#5a3020 60%,#8a5a3a 100%)",
        texte: "Une armée. Des milliers de cavaliers. Des étendards d'une couleur inconnue." },
      { src: "/cinematics/horde_3_cri.jpg", ambiance: "army", move: "zoomIn", dur: 4600, bg: "linear-gradient(180deg,#1a1d2e,#3a2142 100%)",
        titre: true, texte: "LA HORDE EST LÀ" },
    ],
  },
  enfers: {
    sound: SFX.hell,
    plans: [
      { src: "/cinematics/enfers_1_gouffre.jpg", ambiance: "ember", move: "descend", dur: 4600, bg: "linear-gradient(180deg,#1a0505,#3a0a0a 45%,#b03808 100%)",
        texte: "On ne revient pas indemne des Enfers. Si on revient." },
      { src: "/cinematics/enfers_2_flammes.jpg", ambiance: "ember", move: "zoomIn", dur: 4200, bg: "linear-gradient(180deg,#180404,#501408 70%,#682008 100%)",
        titre: true, texte: "LA DESCENTE" },
    ],
  },
  triomphe: {
    sound: SFX.fanfare,
    plans: [
      { src: "/cinematics/triomphe_1.jpg", ambiance: "holy", move: "zoomOut", dur: 4200, bg: "linear-gradient(180deg,#1a2440,#3a5a7a 60%,#f0d080 100%)",
        texte: "L'assaut s'est brisé sur les remparts comme une vague sur un rocher." },
      { src: "/cinematics/triomphe_2.jpg", ambiance: "holy", move: "panUp", dur: 4600, bg: "linear-gradient(180deg,#3a5a7a,#d4a85a 70%,#f0d080 100%)",
        titre: true, texte: "VICTOIRE" },
    ],
  },
  chute: {
    sound: SFX.defeat,
    plans: [
      { src: "/cinematics/chute_1.jpg", ambiance: "ember", move: "zoomIn", dur: 4400, bg: "linear-gradient(180deg,#0a0a14,#2a1818 45%,#7a3008 100%)",
        texte: "Les remparts cèdent. La Horde déferle dans Camelot." },
      { src: "/cinematics/chute_2.jpg", ambiance: "ember", move: "panLeft", dur: 4600, bg: "linear-gradient(180deg,#0a0a14,#2a1818 100%)",
        titre: true, texte: "LA CHUTE" },
    ],
  },
  complot: {
    sound: SFX.evil,
    plans: [
      { src: "/cinematics/complot_1_trone.jpg", ambiance: "sparkle", move: "zoomIn", dur: 4400, bg: "linear-gradient(180deg,#14101f,#2a1d3a 50%,#4a2d3a 100%)",
        texte: "Le traître est démasqué devant toute la cour." },
      { src: "/cinematics/complot_2.jpg", ambiance: "sparkle", move: "panRight", dur: 4400, bg: "linear-gradient(180deg,#14101f,#2a1d3a 100%)",
        titre: true, texte: "DÉMASQUÉ" },
    ],
  },
  romance_demetra: {
    sound: SFX.romance,
    plans: [
      { src: "/cinematics/romance_demetra.jpg", ambiance: "heart", move: "zoomIn", dur: 5200, bg: "linear-gradient(180deg,#2a1810,#6a3820 100%)",
        texte: "— Alors restez. Cette fois, restez vraiment." },
    ],
  },
  romance_dameLac: {
    sound: SFX.romance,
    plans: [
      { src: "/cinematics/romance_dame_lac.jpg", ambiance: "sparkle", move: "zoomIn", dur: 5200, bg: "linear-gradient(180deg,#0a1a2e,#2a5a7a 100%)",
        texte: "— Et je te choisis. Si tu veux bien de moi, chevalier." },
    ],
  },
  romance_guenievre: {
    sound: SFX.romance,
    plans: [
      { src: "/cinematics/romance_guenievre.jpg", ambiance: "heart", move: "zoomIn", dur: 5200, bg: "linear-gradient(180deg,#1a0f1f,#5a2d45 100%)",
        texte: "— C'est très imprudent. Et c'est pour ça que j'aime ça." },
    ],
  },
};
