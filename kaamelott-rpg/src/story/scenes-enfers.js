// ============================================================
//  CHAPITRE BONUS — LES ENFERS DE KAAMELOTT
//  Débloqué après avoir fini le jeu. Un donjon descendant :
//  5 boss parodiques inédits + 1 boss secret final.
//  Combats renforcés. Ton humoristique Kaamelott/Naheulbeuk.
// ============================================================

export const SCENES_ENFERS = {
  enfers_intro: {
    id: "enfers_intro", lieu: "L'Entrée des Enfers", chapitre: 4,
    texte: [
      "Vous pensiez en avoir fini. Vous aviez tort.",
      "Une nuit, le sol de Camelot s'ouvre sous vos pieds dans un grondement sulfureux.",
      "Vous chutez longtemps. Très longtemps. Assez pour regretter pas mal de choix de vie.",
      "Vous atterrissez devant un panneau de bois cramé : « LES ENFERS DE KAAMELOTT — Accès réservé aux héros qui s'ennuient ».",
      "Un petit diablotin tamponne un ticket et vous le tend.",
      "— Bienvenue ! Cinq étages, cinq patrons, et si vous êtes vraiment maso, un sixième en secret. Bonne descente !",
      "— C'est censé être une punition ou une attraction ?",
      "— Oui.",
    ],
    choix: [
      { texte: "Descendre au 1er cercle", suivant: "enfers_belzebouffe_intro", effet: { courage: +3 }, rep: "Vous serrez votre arme et descendez." },
    ]
  },

  // ===== ÉTAGE 1 : BELZÉBOUFFE =====
  enfers_belzebouffe_intro: {
    id: "enfers_belzebouffe_intro", lieu: "Le Cercle de la Gloutonnerie", chapitre: 4,
    texte: [
      "Le premier cercle pue le gras refroidi et les regrets culinaires.",
      "Une montagne de chair tremblotante vous attend, attablée devant un buffet infini.",
      "— TieeeNs ! De la viande FRAÎCHE ! beugle Belzébouffe, le Glouton Infernal.",
      "— Je suis pas de la viande, je suis un héros.",
      "— Dans mon assiette, c'est pareil. Le gras, c'est la mort, petit. Enfin, ta mort.",
      "Il se lève, faisant trembler tout l'étage, une fourchette géante à la main.",
    ],
    choix: [
      { texte: "⚔️ Affronter Belzébouffe", suivant: "enfers_belzebouffe_victoire", effet: { courage: +2 }, rep: "— On va voir qui mange qui.", combat: true, combatId: "belzebouffe" },
    ]
  },
  enfers_belzebouffe_victoire: {
    id: "enfers_belzebouffe_victoire", lieu: "Le Cercle de la Gloutonnerie", chapitre: 4,
    texte: [
      "Belzébouffe fond comme une motte de beurre au soleil.",
      "— Comment... un si petit gabarit... a pu me battre... ?",
      "— J'ai sauté le petit-déj. Ça donne la rage.",
      "Une trappe s'ouvre dans le sol gluant. La descente continue.",
    ],
    choix: [
      { texte: "Descendre au 2e cercle", suivant: "enfers_crampon_intro", effet: { courage: +2 }, rep: "Vous enjambez la flaque de Belzébouffe.", item: "🔥 Fourchette des Abysses" },
    ]
  },

  // ===== ÉTAGE 2 : MAÎTRE CRAMPON =====
  enfers_crampon_intro: {
    id: "enfers_crampon_intro", lieu: "Le Cercle de la Paperasse", chapitre: 4,
    texte: [
      "Le deuxième cercle est un open-space infernal. Des âmes damnées remplissent des formulaires pour l'éternité.",
      "Derrière un guichet, un démon sec vous toise par-dessus ses lunettes.",
      "— Maître Crampon, Huissier des Enfers. Vous avez pénétré dans cette zone sans autorisation 12-C.",
      "— Encore ce fichu 12-C...",
      "— Je vais devoir vous facturer. Frais d'intrusion, taxe de respiration, et pénalité d'existence.",
      "Il claque des doigts. Sa pile de formulaires se transforme en lames de papier tranchantes.",
    ],
    choix: [
      { texte: "⚔️ Affronter Maître Crampon", suivant: "enfers_crampon_victoire", effet: { intelligence: +2 }, rep: "— Mes honoraires, c'est une raclée. Gratuite.", combat: true, combatId: "maitre_crampon" },
    ]
  },
  enfers_crampon_victoire: {
    id: "enfers_crampon_victoire", lieu: "Le Cercle de la Paperasse", chapitre: 4,
    texte: [
      "Crampon se désintègre dans une tempête de confettis administratifs.",
      "— Vous... n'avez pas... rempli le formulaire de... décès...",
      "— Je le ferai en trois exemplaires. Promis.",
      "Son tampon maudit tombe à vos pieds. La trappe suivante s'ouvre.",
    ],
    choix: [
      { texte: "Descendre au 3e cercle", suivant: "enfers_diva_intro", effet: { intelligence: +2 }, rep: "Vous ramassez le tampon, par principe.", item: "📜 Tampon de Damnation" },
    ]
  },

  // ===== ÉTAGE 3 : LA DIVA DES ABYSSES =====
  enfers_diva_intro: {
    id: "enfers_diva_intro", lieu: "Le Cercle de la Cacophonie", chapitre: 4,
    texte: [
      "Le troisième cercle est un opéra démoniaque. Les rideaux sont en peau de tympan (ne demandez pas).",
      "Sur scène, une démone en robe de soirée prend une inspiration théâtrale.",
      "— Ahhh, un spectateur ! Vous tombez bien, je répète mon grand air !",
      "— Par pitié, non—",
      "— LAAAAA... LAAAAAAA... LAAAAAAAAAAA—",
      "Les murs se fissurent. Vos oreilles saignent. C'est atroce. Et elle se croit géniale.",
    ],
    choix: [
      { texte: "⚔️ Faire taire la Diva", suivant: "enfers_diva_victoire", effet: { courage: +2 }, rep: "— Le rappel, ce sera sur ta tête !", combat: true, combatId: "diva_abysses" },
    ]
  },
  enfers_diva_victoire: {
    id: "enfers_diva_victoire", lieu: "Le Cercle de la Cacophonie", chapitre: 4,
    texte: [
      "La Diva pousse une ultime note, si fausse qu'elle se brise comme du cristal bon marché.",
      "— Mais... mon public... m'adorait...",
      "— Votre public était en otage, madame.",
      "Le silence revient, divin. Une trappe s'ouvre sous la scène.",
    ],
    choix: [
      { texte: "Descendre au 4e cercle", suivant: "enfers_crame_intro", effet: { charisme: +2 }, rep: "Vous saluez la salle vide.", item: "🎤 Micro Maudit" },
    ]
  },

  // ===== ÉTAGE 4 : SIR CRAMÉ =====
  enfers_crame_intro: {
    id: "enfers_crame_intro", lieu: "Le Cercle de l'Orgueil", chapitre: 4,
    texte: [
      "Le quatrième cercle est un champ de bataille figé dans les flammes.",
      "Au centre, un chevalier en armure fumante astique son blason calciné.",
      "— Halte ! Sir Cramé, le plus grand chevalier de tous les temps !",
      "— Vous êtes en train de brûler vif.",
      "— DÉTAIL ! La gloire n'a pas de température ! J'ai défié le Diable en personne par fierté !",
      "— Et vous avez perdu.",
      "— ...Sur un détail technique. EN GARDE !",
    ],
    choix: [
      { texte: "⚔️ Affronter Sir Cramé", suivant: "enfers_crame_victoire", effet: { courage: +3 }, rep: "— L'humilité, ça se travaille. Laissez-moi vous enseigner.", combat: true, combatId: "sir_crame" },
    ]
  },
  enfers_crame_victoire: {
    id: "enfers_crame_victoire", lieu: "Le Cercle de l'Orgueil", chapitre: 4,
    texte: [
      "Sir Cramé tombe à genoux dans un crépitement de braises.",
      "— Battu... par plus humble que moi... quelle ironie...",
      "— L'orgueil, c'est lourd à porter. Surtout en armure chauffée à blanc.",
      "Il vous tend son heaume incandescent en signe de respect, puis se change en cendres.",
    ],
    choix: [
      { texte: "Descendre au 5e cercle", suivant: "enfers_grouillot_intro", effet: { courage: +2 }, rep: "Vous récupérez le heaume (avec des gants).", item: "🔥 Heaume Incandescent" },
    ]
  },

  // ===== ÉTAGE 5 : GROUILLOT =====
  enfers_grouillot_intro: {
    id: "enfers_grouillot_intro", lieu: "Le Cercle des Magouilles", chapitre: 4,
    texte: [
      "Le cinquième cercle est un bazar de jeux truqués, contrats piégés et panneaux contradictoires.",
      "Un petit imp surgit en faisant des claquettes.",
      "— Saluuut ! Grouillot, Prince des Magouilles ! Tu veux jouer ? J'ai un super jeu !",
      "— Laisse-moi deviner. Il est truqué.",
      "— QUOI ?! Comment oses-tu... oui, bon, il est truqué. Mais c'est ÉLÉGANT comme triche !",
      "Il sort un dé à douze faces qui affichent toutes « Grouillot gagne ».",
    ],
    choix: [
      { texte: "⚔️ Coincer Grouillot", suivant: "enfers_grouillot_victoire", effet: { intelligence: +3 }, rep: "— On va jouer à MON jeu. Règle unique : tu perds.", combat: true, combatId: "grouillot" },
    ]
  },
  enfers_grouillot_victoire: {
    id: "enfers_grouillot_victoire", lieu: "Le Cercle des Magouilles", chapitre: 4,
    texte: [
      "Grouillot tente une ultime magouille, glisse sur son propre dé pipé, et tombe dans sa trappe à pièges.",
      "— Roooh... l'arnaque... c'était... MA trappe...",
      "Vous voilà au fond des Enfers. Un grand trône vide trône au centre. Étrange.",
      "Une petite pancarte : « LE PATRON REVIENT DANS 1000 ANS — pour toute réclamation, hurlez dans le vide ».",
      "Mais en regardant bien... le trône n'est pas vide. Quelque chose y brille faiblement.",
    ],
    choix: [
      { texte: "S'approcher du trône (prudemment)", suivant: "enfers_revelation", effet: { courage: +2 }, rep: "Vous avancez vers la lueur.", item: "😈 Dé Pipé des Enfers" },
    ]
  },

  // ===== BOSS SECRET FINAL : LE GRAAL RETRAITÉ =====
  enfers_revelation: {
    id: "enfers_revelation", lieu: "Le Trône des Enfers", chapitre: 4,
    texte: [
      "Sur le trône, posé là comme un roi fatigué, se trouve... une coupe dorée.",
      "Le Graal. CE Graal. Celui que vous avez détruit. Ou réparé. Ou les deux. C'est compliqué.",
      "— Ah. C'est toi, soupire le Graal d'une voix lasse. Évidemment.",
      "— Tu... tu es censé être détruit !",
      "— Détruit, réparé, re-détruit... j'en ai MARRE. Alors j'ai pris ma retraite ici. Tranquille. Loin des chevaliers et de leurs quêtes débiles.",
      "— Et tu es devenu le patron des Enfers ?",
      "— Par ennui ! Mille ans à fuir des gouttes d'eau, ça vous vide un Graal. Au moins ici, je suis CRAINT.",
      "Il s'élève dans les airs, irradiant une lumière dorée et furieuse.",
      "— Et puisque tu es là... autant que je me défoule UNE dernière fois. POUR LE PRINCIPE.",
    ],
    choix: [
      { texte: "⚔️ Affronter le Graal Retraité (BOSS SECRET)", suivant: "enfers_fin", effet: { courage: +3 }, rep: "— Allez vieux. Pour le bon vieux temps.", combat: true, combatId: "graal_retraite" },
    ]
  },
  enfers_fin: {
    id: "enfers_fin", lieu: "Le Trône des Enfers", chapitre: 4,
    texte: [
      "Le Graal Retraité vacille, puis se pose doucement sur le trône, vaincu.",
      "— Voilà... c'est fait... soupire-t-il, étrangement soulagé.",
      "— Tu vas bien ?",
      "— Pour la première fois depuis mille ans... oui. Tu m'as battu. Personne y était jamais arrivé. Je peux enfin... me reposer.",
      "Une lumière douce envahit les Enfers. Le Graal vous sourit (autant qu'une coupe peut sourire).",
      "— Tu sais quoi ? Garde ça. Tu l'as bien mérité. Et arrête de courir après des trucs qui fuient.",
      "Il vous confie une couronne forgée dans le feu des Enfers, puis s'éteint paisiblement.",
      "Vous remontez vers Camelot, Maître des Enfers, vainqueur du seul adversaire que personne n'avait jamais vaincu : un ustensile de cuisine déprimé.",
      "🏆 LES ENFERS DE KAAMELOTT — COMPLÉTÉS. Vous êtes une légende parmi les légendes.",
    ],
    choix: [
      { texte: "👑 Savourer votre triomphe", suivant: "FIN", effet: { courage: +5, charisme: +5 }, rep: "", item: "👑 Couronne des Enfers", finEnfers: true },
      { texte: "Recommencer une nouvelle aventure", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "secrete"
  },
};
