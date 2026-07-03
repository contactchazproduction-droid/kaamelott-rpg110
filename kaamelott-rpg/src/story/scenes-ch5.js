// ============================================================
//  CHAPITRE 5 — "LE SIÈGE DE LA HORDE"
//  Une horde d'envahisseurs de la steppe débarque devant Camelot
//  en baragouinant un charabia total. Le joueur (le Limier) doit
//  organiser la défense en 3 jours. Mécanique de siège.
//  Fin secrète : comprendre ce qu'ils veulent (un truc con).
// ============================================================

export const SCENES_CH5 = {
  ch5_intro: {
    id: "ch5_intro", lieu: "Camelot — Le Chemin de Ronde", chapitre: 5,
    texte: [
      "Six mois ont passé depuis l'affaire du complot. Vous êtes officiellement le Limier de Camelot : l'œil d'Arthur dans l'ombre.",
      "Ce matin-là, le guetteur sonne le cor. Trois fois. Le signal qu'on espérait ne jamais entendre.",
      "Vous montez sur le chemin de ronde. À l'horizon, la plaine est noire. Noire de monde.",
      "Une armée. Des milliers de cavaliers, des tentes à perte de vue, des étendards d'une couleur que personne ne reconnaît.",
      "— C'est quoi, ÇA ? souffle Arthur, arrivé derrière vous.",
      "Un cavalier s'avance seul, s'arrête à portée de voix, et hurle quelque chose vers les remparts :",
      "— KAZAK ! BORDÜR NASHKA TÖLÖ ! GRÜMTZ KAMELÜK DAVAÏ !!",
      "Silence total sur les remparts. Personne n'a rien compris. Absolument rien.",
      "— ...Quelqu'un a saisi un traître mot ? demande Arthur.",
      "— Moi j'ai entendu 'Camelük', tente Perceval. C'est nous, ça, non ? 'Camelük' ?",
    ],
    choix: [
      { texte: "Demander à quelqu'un de traduire", suivant: "ch5_traduction", effet: { intelligence: +1 }, rep: "— Quelqu'un parle leur... langue ? Charabia ? Truc ?" },
    ]
  },

  ch5_traduction: {
    id: "ch5_traduction", lieu: "Camelot — Le Chemin de Ronde", chapitre: 5,
    texte: [
      "On fait venir Maître Cunégonde, le seul érudit de Camelot censé parler 'les langues lointaines'.",
      "Il écoute le cavalier répéter son cri. Il fronce les sourcils. Il réfléchit longuement.",
      "— Alors. 'Kazak', ça pourrait vouloir dire 'bonjour'. Ou 'la mort'. C'est selon l'intonation.",
      "— Et le reste ? demande Arthur.",
      "— Le reste, aucune idée. Mais ils ont l'air remontés. Ça, c'est clair.",
      "Le cavalier, voyant qu'on ne répond pas, fait un grand geste agacé et retourne vers son armée.",
      "— Bon, tranche Arthur. Ils parlent pas, on parle pas, mais ils sont là avec dix mille bonshommes. Je vais partir du principe qu'ils sont pas venus vendre des tapis.",
      "Il se tourne vers vous.",
      "— Limier. Je vous nomme Maître de la Défense. Vous avez trois jours avant qu'ils attaquent. Préparez Camelot. Faites ce qu'il faut.",
    ],
    choix: [
      { texte: "Accepter et organiser la défense", suivant: "ch5_hub", effet: { courage: +2 }, rep: "— Trois jours. Ça va être court.", debloque: [] },
    ]
  },

  // ===== HUB DE PRÉPARATION (la mécanique de siège prend le relais ici) =====
  // La scène ch5_hub est spéciale : App.jsx affiche le tableau de bord du siège.
  ch5_hub: {
    id: "ch5_hub", lieu: "Camelot — Conseil de Défense", chapitre: 5,
    siege: true, // déclencheur du tableau de bord de siège dans App.jsx
    texte: [
      "La salle du conseil est devenue un quartier général. Cartes, plans, gens qui courent partout.",
      "Vous avez trois jours. Chaque heure compte. À vous de décider comment préparer Camelot.",
    ],
    choix: [
      // Les choix réels sont générés par le tableau de bord de siège (voir SiegePanel)
      { texte: "Lancer l'assaut final (quand vous serez prêt)", suivant: "ch5_bataille", effet: {} },
    ]
  },

  // ===== ESPIONNAGE (piste de la fin secrète) =====
  ch5_espionnage: {
    id: "ch5_espionnage", lieu: "Le Camp de la Horde — La Nuit", chapitre: 5,
    texte: [
      "La nuit tombée, vous vous glissez hors de Camelot, encapuchonné, vers le camp ennemi.",
      "Les feux de camp éclairent des visages fatigués. Étrangement, l'ambiance n'est pas si guerrière.",
      "Vous rampez près d'une tente. À l'intérieur, deux gardes discutent en mangeant.",
      "— Bordür nashka. Kamelük tölö grümtz, dit le premier en haussant les épaules.",
      "— Davaï davaï, soupire l'autre, l'air blasé.",
      "Vous ne comprenez toujours rien. MAIS — sur une table, vous repérez un objet : un parchemin couvert de dessins. Une sorte de... requête illustrée ?",
      "Sur le dessin : une vache. Une grosse vache entourée de points d'exclamation. Et le blason de Camelot, barré d'une croix.",
    ],
    choix: [
      { texte: "Voler le parchemin et filer", suivant: "ch5_parchemin", effet: { intelligence: +3 }, rep: "Vous embarquez le dessin et disparaissez dans la nuit.", item: "📜 Parchemin de la Horde", cle: "twist_indice" },
      { texte: "Trop risqué, rentrer à Camelot", suivant: "ch5_hub", effet: { lachete: +1 }, rep: "Vous battez en retraite. On verra demain." },
    ]
  },

  ch5_parchemin: {
    id: "ch5_parchemin", lieu: "Camelot — Conseil de Défense", chapitre: 5,
    texte: [
      "De retour à Camelot, vous étalez le parchemin volé sur la table du conseil.",
      "Maître Cunégonde l'examine. Pour la première fois, son visage s'éclaire.",
      "— Attendez... Attendez. C'est un dessin. Pas besoin de parler leur langue pour lire un dessin !",
      "— Une vache, dit Perceval. Ça, c'est une vache. J'en suis sûr à 80%.",
      "— Et le blason de Camelot, barré. Comme une accusation, murmure Cunégonde.",
      "— Vous voulez dire qu'ils ont traversé un continent... pour une histoire de VACHE ? s'étrangle Arthur.",
      "Tout commence à prendre un sens absurde. Reste à confirmer avant l'assaut.",
    ],
    choix: [
      { texte: "Tenter de parlementer avec le dessin comme preuve", suivant: "ch5_fin_secrete", effet: { intelligence: +3 }, rep: "— On va régler ça comme des gens civilisés. Avec un dessin de vache.", requiertObjet: "Parchemin" },
      { texte: "Retourner préparer la défense (au cas où)", suivant: "ch5_hub", effet: {}, rep: "On sait jamais. On prépare quand même." },
    ]
  },

  // ===== LA BATAILLE FINALE (issue calculée selon le score de défense) =====
  // ch5_bataille est spéciale : App.jsx calcule l'issue et redirige vers la bonne fin.
  ch5_bataille: {
    id: "ch5_bataille", lieu: "Camelot — Les Remparts, à l'aube", chapitre: 5,
    batailleSiege: true, // déclencheur du calcul d'issue dans App.jsx
    texte: [
      "L'aube du quatrième jour. Le cor de la Horde résonne dans la plaine.",
      "Dix mille cavaliers s'ébranlent vers Camelot dans un grondement de tonnerre.",
      "Vous êtes sur les remparts, aux côtés d'Arthur. C'est l'heure de vérité.",
    ],
    choix: [
      { texte: "⚔️ QUE LA BATAILLE COMMENCE", suivant: "ch5_resolution", effet: { courage: +3 } },
    ]
  },

  // ch5_resolution est interceptée par App.jsx qui calcule l'issue et redirige.
  // Scène de secours au cas où (ne devrait pas s'afficher en temps normal).
  ch5_resolution: {
    id: "ch5_resolution", lieu: "Camelot — La Bataille", chapitre: 5,
    texte: ["Les épées s'entrechoquent. Le sort de Camelot se joue maintenant..."],
    choix: [
      { texte: "Voir l'issue", suivant: "ch5_fin_couteuse", effet: {} },
    ]
  },

  // ===== LES FINS =====
  ch5_fin_triomphe: {
    id: "ch5_fin_triomphe", lieu: "Camelot — Après la Bataille", chapitre: 5,
    texte: [
      "L'assaut s'est brisé sur les remparts comme une vague sur un rocher.",
      "Vos préparatifs ont payé : les murs ont tenu, les troupes étaient prêtes, le moral indéfectible.",
      "Au bout d'une journée de combat acharné, la Horde recule, décimée, et bat en retraite vers la steppe.",
      "Camelot est sauvé. Presque sans pertes.",
      "Arthur pose une main sur votre épaule, exténué mais vivant.",
      "— Maître de la Défense. Vous portez bien votre titre. On a gagné. On a VRAIMENT gagné.",
      "Les cloches sonnent. Le peuple acclame votre nom. Léodagan lui-même esquisse un demi-sourire (du jamais-vu).",
      "On ne saura jamais ce que voulait la Horde. Mais Camelot tient debout. Et c'est grâce à vous.",
    ],
    choix: [
      { texte: "🏆 Savourer le triomphe", suivant: "FIN", effet: { courage: +3, charisme: +3 }, rep: "", item: "🏰 Sauveur de Camelot" },
      { texte: "Recommencer une nouvelle aventure", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "complot"
  },

  ch5_fin_couteuse: {
    id: "ch5_fin_couteuse", lieu: "Camelot — Après la Bataille", chapitre: 5,
    texte: [
      "La bataille fut longue. Trop longue.",
      "Les remparts ont cédé par endroits. Il a fallu se battre dans les rues, maison par maison.",
      "Au prix de lourdes pertes, Camelot repousse finalement la Horde. Mais la victoire a un goût de cendres.",
      "Arthur contemple la ville meurtrie depuis le chemin de ronde.",
      "— On a gagné, dit-il doucement. Mais j'aurais préféré une victoire qui coûte moins cher.",
      "— On a tenu, Sire. C'est l'essentiel.",
      "— Oui. On a tenu. Cette fois.",
      "Camelot se relèvera. Plus lentement, plus durement. Mais il se relèvera.",
    ],
    choix: [
      { texte: "🏁 Voir la fin de votre légende", suivant: "FIN", effet: { courage: +2 }, rep: "", item: "🛡️ Défenseur de Camelot" },
      { texte: "Recommencer", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "neutre"
  },

  ch5_fin_defaite: {
    id: "ch5_fin_defaite", lieu: "Camelot — La Chute", chapitre: 5,
    texte: [
      "Les remparts mal préparés cèdent dès le premier assaut.",
      "La Horde déferle dans Camelot. C'est le chaos.",
      "Arthur, l'épée à la main, vous attrape par le bras au milieu de la fumée.",
      "— Limier ! Il faut évacuer ! On a perdu la ville !",
      "Vous fuyez par un passage dérobé, emportant ce qui peut l'être. Derrière vous, Camelot brûle.",
      "— On reviendra, jure Arthur, le regard dur. On reconstruira. Et un jour, on reprendra ce qui est à nous.",
      "Mais aujourd'hui, Camelot est tombé. La défense n'a pas suffi.",
      "(Conseil : préparez mieux vos remparts, vos troupes, vos vivres et le moral avant l'assaut.)",
    ],
    choix: [
      { texte: "↩️ Reprendre la préparation du siège", suivant: "ch5_hub", effet: {}, rep: "Et si on s'y prenait mieux, cette fois ?" },
      { texte: "Recommencer toute l'aventure", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "mauvaise"
  },

  ch5_fin_secrete: {
    id: "ch5_fin_secrete", lieu: "La Plaine devant Camelot — Le Parlement", chapitre: 5,
    texte: [
      "Drapeau blanc levé, vous avancez seul dans la plaine, le parchemin volé à la main.",
      "Le chef de la Horde s'avance, méfiant. Vous brandissez le dessin : la vache, le blason barré.",
      "Le chef écarquille les yeux. Il hurle vers son armée : — KAZAK !! BORDÜR VAKA !! GRÜMTZ VAKA !!",
      "Dix mille guerriers répètent en chœur : — VAKA ! VAKA !",
      "Maître Cunégonde, qui vous a suivi en tremblant, a une illumination : — 'Vaka'... 'Vache' ! VAKA VEUT DIRE VACHE !",
      "Le chef, par gestes, mime alors toute l'histoire : il y a vingt ans, un marchand de Camelot a acheté une vache exceptionnelle à leur tribu. Et n'a JAMAIS payé.",
      "Vingt ans de rancune. Une dette de vache. Transmise de père en fils. Jusqu'à lever une armée.",
      "— Tout ça... pour une vache impayée ? souffle Arthur, arrivé derrière vous.",
      "Vous faites signe que oui. Le chef hoche vigoureusement la tête : — DAVAÏ VAKA !",
      "Arthur soupire, sort sa bourse, et la tend au chef avec quelques têtes de bétail en prime.",
      "Le chef compte. Sourit. Range. Et tend la main. Vous la serrez.",
      "La plus grande armée jamais vue devant Camelot fait demi-tour... pour une histoire de vache. Aucune goutte de sang versée.",
      "— Limier, dit Arthur, hébété. Vous venez d'éviter une guerre avec un dessin de vache. Je sais même pas si je dois vous féliciter ou m'inquiéter.",
    ],
    choix: [
      { texte: "🕯️ Conclure la légende du Limier", suivant: "FIN", effet: { intelligence: +5, charisme: +3 }, rep: "", item: "🐄 La Paix de la Vache (fin secrète)" },
      { texte: "Recommencer", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "secrete"
  },
};
