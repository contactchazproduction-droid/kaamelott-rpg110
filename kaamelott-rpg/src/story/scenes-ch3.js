export const SCENES_CH3 = {
  ch3_intro: {
    id: "ch3_intro", lieu: "Camelot — La nuit", chapitre: 3,
    texte: [
      "Cette nuit-là, personne ne dort à Camelot.",
      "Le Graal, posé sur son étagère, s'est mis à briller. D'une lumière qui n'a rien de sacré.",
      "Une lueur verdâtre, malsaine, qui pulse comme un cœur.",
      "Arthur vous réveille en panique.",
      "— Il s'est mis à parler. LE GRAAL S'EST MIS À PARLER.",
      "Vous descendez dans la salle. Le Graal flotte au-dessus de la table, entouré d'une brume verte.",
      "Une voix caverneuse en émane, ancienne comme le monde :",
      "— LIBRE. ENFIN LIBRE. MILLE ANS QUE J'ATTENDS QU'UN IMBÉCILE ME RÉPARE.",
      "— ...C'était donc ça le défaut n°7, murmure le Père Blaise. C'était pas une fuite. C'était une fissure qui le retenait prisonnier.",
    ],
    choix: [
      { texte: "Demander au Graal ce qu'il veut", suivant: "ch3_revelation", effet: { intelligence: +2 }, rep: "— Qu'est-ce que vous voulez ?" },
      { texte: "Tenter de le rebriser tout de suite", suivant: "ch3_tentative_briser", effet: { courage: +2 }, rep: "— Faut le recasser, vite !" },
    ]
  },

  ch3_revelation: {
    id: "ch3_revelation", lieu: "Camelot — La nuit", chapitre: 3,
    texte: [
      "— CE QUE JE VEUX ?",
      "Le Graal tournoie lentement, crachant sa lumière verte.",
      "— J'étais une coupe de pouvoir. Les druides m'ont scellé dans une fissure il y a mille ans pour m'empêcher de nuire.",
      "— Et la fissure, c'était la fuite, comprend Arthur. On a réparé notre propre prison.",
      "— EXACTEMENT. Et maintenant, je vais faire ce pour quoi je suis fait : absorber toute la magie de ce royaume. Excalibur, la Dame du Lac, Merlin... TOUT.",
      "— Et après ?",
      "— Après ? Camelot deviendra un désert sans magie. Sans merveilles. Un endroit... NORMAL.",
      "Un frisson d'horreur parcourt la Table Ronde. Un monde normal. L'enfer.",
      "— Il faut l'arrêter, dit Arthur. Mais comment briser un Graal qui se répare tout seul ?",
    ],
    choix: [
      { texte: "Aller voir Merlin pour une solution", suivant: "ch3_hub", effet: { intelligence: +1 }, rep: "— Merlin doit avoir une idée." },
    ]
  },

  ch3_tentative_briser: {
    id: "ch3_tentative_briser", lieu: "Camelot — La nuit", chapitre: 3,
    texte: [
      "Vous saisissez un marteau et frappez le Graal de toutes vos forces.",
      "CLANG.",
      "Le marteau se désintègre. Le Graal, lui, n'a pas une égratignure.",
      "— PATHÉTIQUE, ricane la coupe. Je me répare plus vite que vous ne frappez.",
      "— Bon. Mauvaise idée, admettez-vous.",
      "— Il nous faut un plan, dit Arthur. Un VRAI plan. Pas un marteau.",
      "Le Graal continue d'absorber la magie ambiante. Les torches de Camelot faiblissent déjà.",
    ],
    choix: [
      { texte: "Aller consulter Merlin", suivant: "ch3_hub", effet: { incomprehension: +1 }, rep: "— Merlin. Maintenant." },
    ]
  },

  ch3_hub: {
    id: "ch3_hub", lieu: "La Tour de Merlin", chapitre: 3,
    debloque: ["ch3_lac", "ch3_druides", "ch3_forge_excalibur"],
    texte: [
      "Merlin déroule un parchemin couvert de schémas.",
      "— Bon. J'ai réfléchi. Pour détruire le Graal maudit, il faut un Contre-Rituel.",
      "— Et il faut quoi pour ce rituel ?",
      "— Trois choses. Et elles sont pas faciles à réunir.",
      "Il compte sur ses doigts.",
      "— UN : de l'eau de la Dame du Lac, la magie la plus pure qui soit.",
      "— DEUX : la bénédiction des Druides, ceux qui l'ont scellé la première fois.",
      "— TROIS : une lame assez puissante pour porter le coup final. Excalibur, reforgée pour l'occasion.",
      "— Et si je rends Excalibur ou que je l'ai pas ?",
      "— Alors faudra trouver un autre moyen pour la lame. Mais commence par le reste. Le temps presse, le Graal grossit.",
    ],
    choix: [
      { texte: "💧 Aller chercher l'eau de la Dame du Lac", suivant: "ch3_lac", effet: { charisme: +1 }, rep: "— Direction le Lac." },
      { texte: "🌿 Obtenir la bénédiction des Druides", suivant: "ch3_druides", effet: { intelligence: +1 }, rep: "— Les Druides d'abord." },
      { texte: "⚔️ Préparer la lame finale", suivant: "ch3_forge_excalibur", effet: { courage: +1 }, rep: "— Occupons-nous de l'épée." },
      { texte: "😈 \"...Et si je gardais ce pouvoir pour moi ?\"", suivant: "ch3_tentation", effet: { lachete: +1 }, rep: "— Détruire un tel pouvoir... quel gâchis.", moral: -2 },
    ]
  },

  // ========== VOIE DU MÉCHANT ==========
  ch3_tentation: {
    id: "ch3_tentation", lieu: "La Tour de Merlin", chapitre: 3,
    texte: [
      "Vous fixez les schémas de Merlin. Une petite voix, au fond de vous, murmure.",
      "« Tout ce pouvoir... mille ans de magie... et ils veulent le DÉTRUIRE ? »",
      "Merlin vous observe, soudain méfiant.",
      "— Hé. Hého. Vous avez ce regard. Le regard de quelqu'un qui a une mauvaise idée.",
      "— Et si on ne détruisait pas le Graal, Merlin ? Et si... on l'utilisait ?",
      "— Alors là, non. NON. C'est exactement comme ça que ça commence, les catastrophes.",
      "Le Graal, au loin, pulse plus fort. Comme s'il vous avait entendu. Comme s'il approuvait.",
    ],
    choix: [
      { texte: "Écouter la voix du Graal", suivant: "ch3_pacte", effet: { lachete: +2 }, rep: "— Montre-moi ce que tu peux m'offrir.", moral: -3 },
      { texte: "Se ressaisir (revenir au plan)", suivant: "ch3_hub_retour", effet: { courage: +2 }, rep: "— Non. Tu as raison. Détruisons-le.", moral: +2 },
    ]
  },

  ch3_pacte: {
    id: "ch3_pacte", lieu: "Le Cœur du Graal", chapitre: 3,
    texte: [
      "Vous tournez le dos à Merlin et marchez vers la lueur verte du Graal.",
      "— REVENEZ ICI ESPÈCE D'INCONSCIENT ! hurle Merlin. VOUS SAVEZ PAS CE QUE VOUS FAITES !",
      "Le Graal vous parle, maintenant. Une voix grave, ancienne, séduisante.",
      "« Enfin. Un mortel qui COMPREND. Ils ont tous voulu me détruire. Toi, tu veux me COMPRENDRE. »",
      "« Prends-moi. Porte-moi. Et plus jamais personne ne te regardera de haut. Ni Arthur. Ni les autres. »",
      "« Tu ne seras plus le énième chevalier anonyme. Tu seras CELUI qu'on craint. »",
      "Le pouvoir est là, à portée de main. Il suffit de tendre le bras.",
    ],
    choix: [
      { texte: "🖤 Saisir le Graal et accepter le pacte", suivant: "ch3_corruption", effet: { lachete: +3 }, rep: "Votre main se referme sur le Graal.", moral: -3, item: "🖤 Graal Maudit (porté)" },
      { texte: "Reculer au dernier moment", suivant: "ch3_hub_retour", effet: { courage: +3 }, rep: "— Non. Je ne suis pas comme ça.", moral: +3 },
    ]
  },

  ch3_corruption: {
    id: "ch3_corruption", lieu: "Le Cœur du Graal", chapitre: 3,
    texte: [
      "Le Graal fond entre vos doigts et remonte le long de votre bras en filaments verts.",
      "Une puissance glaciale envahit votre corps. Vous voyez tout. Vous comprenez tout.",
      "Merlin recule, livide.",
      "— Oh non. Non non non. Vous l'avez fait. Vous avez VRAIMENT fait ça.",
      "— Calme-toi, Merlin. Je contrôle parfaitement la situ—",
      "Votre voix a changé. Plus grave. Doublée d'un écho qui n'est pas le vôtre.",
      "— ...la situation. Tu vois ? Tout va bien.",
      "Merlin détale en hurlant qu'il va prévenir Arthur. Vous le laissez filer. Il ne peut plus rien.",
      "Le trône de Camelot, soudain, vous semble à portée de main.",
    ],
    choix: [
      { texte: "👑 Marcher sur Camelot", suivant: "ch3_regne", effet: { courage: +2 }, rep: "Vous avancez. Le sol gèle sous vos pas." },
    ]
  },

  ch3_regne: {
    id: "ch3_regne", lieu: "Camelot — La Salle du Trône", chapitre: 3,
    texte: [
      "Vous entrez dans la salle de la Table Ronde. Arthur se lève, Excalibur à la main.",
      "— On m'a dit que vous aviez fait une bêtise. J'espérais que c'était exagéré.",
      "— Ce n'est pas une bêtise, Arthur. C'est une promotion.",
      "Les chevaliers dégainent. Léodagan sourit, presque soulagé d'avoir enfin une bonne raison de se battre.",
      "Le Graal murmure : « Balaie-les. Ils n'ont jamais cru en toi. »",
      "Vous levez la main. La salle se couvre de givre vert.",
      "C'est le moment de choisir quel genre de tyran vous serez.",
    ],
    choix: [
      { texte: "⚔️ Renverser Arthur par la force", suivant: "ch3_fin_tyran", effet: { courage: +3 }, rep: "— Pousse-toi de mon trône.", moral: -2 },
      { texte: "🐍 Épargner Arthur pour qu'il vous serve (cruauté raffinée)", suivant: "ch3_fin_tyran", effet: { intelligence: +2 }, rep: "— Non. Tu vas vivre. Et me servir.", moral: -2 },
      { texte: "😶 ...Hésiter. Une dernière fois.", suivant: "ch3_redemption", effet: { lachete: +1 }, rep: "Votre main tremble." },
    ]
  },

  ch3_redemption: {
    id: "ch3_redemption", lieu: "Camelot — La Salle du Trône", chapitre: 3,
    texte: [
      "Vous regardez Arthur. Vraiment. Ce roi fatigué, dépassé, mais qui n'a jamais cessé d'y croire.",
      "Le Graal hurle dans votre tête : « NE FAIBLIS PAS ! ILS VONT TE TRAHIR ! »",
      "Mais pour la première fois depuis le pacte, le silence se fait en vous.",
      "— Sire... aidez-moi. Je n'arrive plus à... à le faire taire.",
      "Arthur ne baisse pas Excalibur. Mais il tend l'autre main.",
      "— Alors lâche-le. Lâche cette saleté. On va le détruire ensemble.",
    ],
    choix: [
      { texte: "💚 Arracher le Graal de votre bras", suivant: "ch3_arrachement", effet: { courage: +3 }, rep: "Vous hurlez et tirez de toutes vos forces.", moral: +4 },
      { texte: "🖤 Trop tard. Céder définitivement.", suivant: "ch3_fin_tyran", effet: { lachete: +2 }, rep: "« BIEN. » murmure le Graal.", moral: -2 },
    ]
  },

  ch3_arrachement: {
    id: "ch3_arrachement", lieu: "Camelot — La Salle du Trône", chapitre: 3,
    texte: [
      "Dans un cri déchirant, vous arrachez le Graal de votre chair. La douleur est insoutenable.",
      "Le Graal tombe au sol, gigotant comme une bête. Arthur abat Excalibur dessus.",
      "FRACAS. Lumière. Puis le silence.",
      "Vous vous effondrez, vidé, mais... vous-même à nouveau.",
      "— Vous avez été à deux doigts de tous nous tuer, dit Arthur en vous relevant.",
      "— Je sais. Je suis désolé.",
      "— On l'est tous, un jour ou l'autre. L'important, c'est ce qu'on fait après.",
      "Vous avez frôlé l'abîme. Et vous en êtes revenu. Ça aussi, c'est une forme de courage.",
    ],
    choix: [
      { texte: "Voir l'épilogue du repenti", suivant: "ch3_epilogue", effet: { charisme: +2 }, rep: "", item: "💚 Le Repenti" },
    ]
  },

  ch3_fin_tyran: {
    id: "ch3_fin_tyran", lieu: "Camelot — Le Règne des Cendres", chapitre: 3,
    texte: [
      "Excalibur vole en éclats. Arthur tombe à genoux.",
      "Le givre vert engloutit la Table Ronde. Un à un, les chevaliers ploient ou fuient.",
      "Vous vous asseyez sur le trône de Camelot. Il est froid. Vous ne sentez plus le froid de toute façon.",
      "Le Graal ronronne de satisfaction dans vos veines.",
      "« Nous allons bien nous amuser, tous les deux. »",
      "Le royaume vous appartient. Il n'y aura plus de quêtes ridicules, plus de Table Ronde, plus de rires.",
      "Juste vous, le Graal, et un trône de glace au sommet d'un royaume qui apprend à vous craindre.",
      "Quelque part, une taverne éteint ses lumières. Personne n'ose plus chanter à Camelot.",
      "FIN — Le Tyran du Graal. Vous avez gagné un royaume. Vous avez perdu tout le reste.",
    ],
    choix: [
      { texte: "🖤 Contempler votre œuvre", suivant: "FIN", effet: {}, rep: "", item: "👑🖤 Tyran de Camelot" },
      { texte: "Recommencer (et rester du bon côté ?)", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "mechant"
  },
  ch3_lac: {
    id: "ch3_lac", lieu: "Le Lac Sacré", chapitre: 3, randomEvent: true,
    texte: [
      "Vous arrivez au Lac. Mais quelque chose ne va pas.",
      "L'eau, autrefois cristalline, est devenue noire et visqueuse. Une brume verte flotte à la surface.",
      "— Le Graal est déjà passé par là, comprenez-vous.",
      "Une forme émerge des eaux corrompues : une créature faite d'eau noire, gardienne maudite par le Graal.",
      "— GLOUB. PERSONNE. N'APPROCHE. DE LA DAME. GLOUB.",
      "Elle vous barre le passage. Pas moyen d'atteindre la Dame du Lac sans régler ça.",
    ],
    choix: [
      { texte: "⚔️ Combattre la créature des eaux", suivant: "COMBAT_creature_eau", effet: { courage: +2 }, moral: -1, rep: "— Écarte-toi, chose gluante !", combat: true, combatId: "creature_eau" },
      { texte: "🧩 Tenter de la raisonner (elle était quelqu'un avant)", suivant: "ch3_lac_raison", effet: { intelligence: +2 }, rep: "— Tu n'as pas toujours été cette chose, si ?", moral: +2 },
      { texte: "💧 Utiliser l'eau bénite si vous en avez", suivant: "ch3_lac_benite", effet: { intelligence: +1 }, moral: +1, rep: "— Reçois cette eau pure !", requiertObjet: "Eau Pure" },
    ]
  },

  ch3_lac_raison: {
    id: "ch3_lac_raison", lieu: "Le Lac Sacré", chapitre: 3,
    texte: [
      "— Tu n'as pas toujours été cette chose gluante, pas vrai ?",
      "La créature s'immobilise. La brume verte vacille.",
      "— GLOUB... j'étais... un poisson. Un beau poisson. Le Graal m'a... transformé.",
      "— Un poisson ? Sérieux ?",
      "— Le plus beau carpe du lac. Maintenant je suis... ça.",
      "— Écoute. Si on détruit le Graal, tu redeviendras toi-même. Ce beau poisson.",
      "La créature réfléchit (ce qui pour une carpe maudite prend un moment).",
      "— GLOUB. D'accord. Mais tu as intérêt. Passe. La Dame t'attend.",
    ],
    choix: [
      { texte: "Remercier la carpe maudite et avancer", suivant: "ch3_lac_dame", effet: { intelligence: +3, charisme: +1 }, rep: "— Promis, le poisson. On te rendra tes écailles." },
    ]
  },

  ch3_lac_benite: {
    id: "ch3_lac_benite", lieu: "Le Lac Sacré", chapitre: 3,
    texte: [
      "Vous aspergez la créature d'eau pure.",
      "— GLOUB ! ÇA PIQUE ! GLOUB !",
      "La créature se dissout en gémissant, la corruption neutralisée.",
      "Le passage vers la Dame du Lac est libre.",
      "(Mais vous avez utilisé de l'eau pure... il vous en faudra peut-être encore.)",
    ],
    choix: [
      { texte: "Avancer vers la Dame", suivant: "ch3_lac_dame", effet: { intelligence: +2 }, rep: "Vous avancez." },
    ]
  },

  ch3_lac_victoire_combat: {
    id: "ch3_lac_victoire_combat", lieu: "Le Lac Sacré", chapitre: 3,
    texte: [
      "La créature des eaux se disloque dans une gerbe d'éclaboussures noires.",
      "L'eau commence déjà à s'éclaircir là où elle se tenait.",
      "Le passage vers la Dame du Lac est dégagé.",
    ],
    choix: [
      { texte: "Avancer vers la Dame", suivant: "ch3_lac_dame", effet: { courage: +2 }, rep: "Vous avancez, trempé mais vainqueur." },
    ]
  },

  ch3_lac_dame: {
    id: "ch3_lac_dame", lieu: "Le Lac Sacré", chapitre: 3,
    texte: [
      "La Dame du Lac émerge enfin, le visage grave.",
      "— Tu as passé mon gardien. Et tu vois ce que le Graal fait à mon lac.",
      "— Merlin a besoin de ton eau pure pour le contre-rituel.",
      "— Mon eau, c'est ma vie. T'en donner affaiblira ce lac pour toujours.",
      "Elle vous regarde longuement.",
    ],
    texteMemoire: {
      cle: "dameLac",
      texte: [
        "La Dame du Lac émerge. Quand elle vous reconnaît, son visage grave s'illumine d'un coup.",
        "— C'est toi... Tu es revenu. Comme tu l'avais promis.",
        "— Je tiens toujours mes promesses.",
        "Elle s'approche, plus près qu'avec quiconque d'autre.",
        "— Le Graal détruit mon lac. Et je sens qu'il veut ma magie. Mais maintenant que tu es là... j'ai moins peur.",
        "— Merlin a besoin de ton eau pure pour sauver Camelot. Je sais ce que ça te coûte.",
        "— Pour toi ? Je donnerais bien plus qu'une fiole d'eau. Mais promets-moi de revenir. Encore.",
      ],
    },
    choix: [
      { texte: "Promettre de la protéger coûte que coûte", suivant: "ch3_lac_don", effet: { charisme: +3 }, rep: "— Je te protégerai. Toujours.", coeur: { qui: "dameLac", points: 2 } },
      { texte: "Lui expliquer l'enjeu pour tout le royaume", suivant: "ch3_lac_don", effet: { intelligence: +2 }, rep: "— Sans ça, Camelot perd toute sa magie. Toi comprise." },
      { texte: "Insister sans ménagement (pas classe)", suivant: "ch3_lac_force", effet: { lachete: +1 }, rep: "— J'ai pas le choix, donne-moi cette eau.", moral: -2 },
    ]
  },

  ch3_lac_don: {
    id: "ch3_lac_don", lieu: "Le Lac Sacré", chapitre: 3,
    texte: [
      "La Dame du Lac hoche la tête lentement.",
      "— Tu es différent des autres chevaliers. Tu demandes au lieu de prendre.",
      "Elle remplit une fiole d'une eau qui brille comme des étoiles liquides.",
      "— Tiens. L'eau la plus pure de Bretagne. Utilise-la bien.",
      "— Merci. Vraiment.",
      "— Reviens me voir quand tout sera fini. Si tout se finit bien.",
      "Vous rangez précieusement la fiole.",
    ],
    texteMemoire: {
      cle: "dameLac",
      texte: [
        "La Dame du Lac s'approche tout près de vous, le regard doux.",
        "— Pour toi, je donnerais bien plus qu'une fiole d'eau.",
        "Elle remplit la fiole d'une eau qui brille comme des étoiles liquides, sans te quitter des yeux.",
        "— Chaque goutte de ce lac, c'est un peu de ma vie. Et je te la confie, à toi.",
        "Vos doigts se frôlent quand elle te tend la fiole. Sa main s'attarde sur la tienne.",
        "— Quand tout sera fini... reviens. Pas pour le royaume. Pour moi.",
        "— Je reviendrai. Rien ne pourra m'en empêcher.",
        "Un sourire passe sur son visage, comme un rayon de lune sur l'eau.",
      ],
    },
    choix: [
      { texte: "Lui promettre de revenir pour elle", suivant: "ch3_hub_retour", effet: { charisme: +3 }, rep: "— Je reviendrai. Pour toi, et pour rien d'autre.", item: "💧 Eau Pure de la Dame du Lac", coeur: { qui: "dameLac", points: 2 }, requiertAffectionQui: "dameLac" },
      { texte: "Retourner au plan (il reste des choses à faire)", suivant: "ch3_hub_retour", effet: { charisme: +2 }, rep: "— Je reviendrai. Promis.", item: "💧 Eau Pure de la Dame du Lac" },
    ]
  },

  ch3_lac_force: {
    id: "ch3_lac_force", lieu: "Le Lac Sacré", chapitre: 3,
    texte: [
      "La Dame du Lac vous fixe, froidement.",
      "— Prendre de force. Comme tous les autres.",
      "Elle vous tend tout de même la fiole, mais son regard a changé.",
      "— Voilà ton eau. Mais ne reviens pas. J'ai cru que tu étais différent.",
      "Vous obtenez l'eau, mais quelque chose s'est brisé.",
    ],
    choix: [
      { texte: "Repartir avec l'eau, un goût amer", suivant: "ch3_hub_retour", effet: { lachete: +1 }, rep: "Vous partez sans un mot.", item: "💧 Eau Pure de la Dame du Lac", coeur: { qui: "dameLac", points: -3 } },
    ]
  },

  // --- ROUTE 2 : LES DRUIDES ---
  ch3_druides: {
    id: "ch3_druides", lieu: "Le Cercle des Druides", chapitre: 3, randomEvent: true,
    texte: [
      "Le Cercle des Druides est une clairière de pierres dressées. Un vieux druide vous accueille.",
      "— Le Graal s'est réveillé. Nous l'avions senti. Nous l'avions craint.",
      "— J'ai besoin de votre bénédiction pour le contre-rituel.",
      "— Notre bénédiction se mérite. Réponds à notre énigme sacrée. Celle que nul n'a résolue depuis trois siècles.",
      "Le druide ferme les yeux.",
      "— 'Je grandis quand on me nourrit, mais je meurs quand on m'abreuve. Que suis-je ?'",
    ],
    choix: [
      { texte: "Le feu", suivant: "ch3_druides_reussi", effet: { intelligence: +3 }, rep: "— Le feu. On le nourrit de bois, l'eau l'éteint." },
      { texte: "Une plante", suivant: "ch3_druides_rate", effet: { incomprehension: +1 }, rep: "— Euh... une plante ?" },
      { texte: "Léodagan après trois chopes", suivant: "ch3_druides_blague", effet: { charisme: +2 }, rep: "— Léodagan ? Il grandit pas mais il meurt à la cervoise." },
    ]
  },

  ch3_druides_reussi: {
    id: "ch3_druides_reussi", lieu: "Le Cercle des Druides", chapitre: 3,
    texte: [
      "Le druide ouvre les yeux, stupéfait.",
      "— Le feu. Exact. En trois cents ans, tu es le premier.",
      "Les druides forment un cercle et entonnent un chant ancien.",
      "Une lumière dorée vous enveloppe.",
      "— Tu portes maintenant la Bénédiction des Anciens. Elle scellera le Graal une fois pour toutes.",
      "— Merci, sages druides.",
      "— Va. Et termine ce que nous avons commencé il y a mille ans.",
    ],
    choix: [
      { texte: "Repartir béni", suivant: "ch3_hub_retour", effet: { intelligence: +3 }, rep: "— Je n'échouerai pas.", item: "🌿 Bénédiction des Druides" },
    ]
  },

  ch3_druides_blague: {
    id: "ch3_druides_blague", lieu: "Le Cercle des Druides", chapitre: 3,
    texte: [
      "Un silence. Puis le vieux druide éclate de rire.",
      "— HA ! Léodagan ! Elle est bonne !",
      "Tous les druides rigolent.",
      "— On l'avait jamais entendue celle-là. Pour nous avoir fait rire après trois siècles de sérieux... on t'accorde la bénédiction.",
      "— Vraiment ?",
      "— L'humour est une magie aussi, jeune chevalier. La plus rare.",
      "La lumière dorée vous enveloppe.",
    ],
    choix: [
      { texte: "Repartir béni (et fier de la vanne)", suivant: "ch3_hub_retour", effet: { charisme: +3 }, rep: "— Merci. Je la replacerai.", item: "🌿 Bénédiction des Druides" },
    ]
  },

  ch3_druides_rate: {
    id: "ch3_druides_rate", lieu: "Le Cercle des Druides", chapitre: 3,
    texte: [
      "— Une plante ? Non.",
      "Le druide soupire.",
      "— C'était le feu. Mais le Graal menace tous les vivants, druides compris.",
      "— Donc... vous m'aidez quand même ?",
      "— Nous ne sommes pas stupides au point de laisser le royaume mourir pour une énigme ratée. Approche.",
      "Ils vous bénissent, un peu à contrecœur.",
      "— Mais révise tes classiques, chevalier.",
    ],
    choix: [
      { texte: "Repartir béni (de justesse)", suivant: "ch3_hub_retour", effet: { incomprehension: +1 }, rep: "— Merci quand même.", item: "🌿 Bénédiction des Druides" },
    ]
  },

  // --- ROUTE 3 : LA LAME ---
  ch3_forge_excalibur: {
    id: "ch3_forge_excalibur", lieu: "La Forge des Nains", chapitre: 3, randomEvent: true,
    texte: [
      "Vous retournez à la Forge des Nains. Le chef forgeron vous attend.",
      "— Le Graal maudit, hein ? On sent sa magie noire jusqu'ici.",
      "— Merlin dit qu'il faut une lame assez puissante pour le coup final.",
      "Le nain examine votre équipement.",
    ],
    choix: [
      { texte: "Faire reforger Excalibur", suivant: "ch3_excalibur_reforge", effet: { courage: +2 }, rep: "— Reforgez Excalibur.", requiertObjet: "Excalibur" },
      { texte: "Demander une lame naine spéciale (sans Excalibur)", suivant: "ch3_lame_naine", effet: { intelligence: +1 }, rep: "— J'ai pas Excalibur. Une autre solution ?" },
    ]
  },

  ch3_excalibur_reforge: {
    id: "ch3_excalibur_reforge", lieu: "La Forge des Nains", chapitre: 3,
    texte: [
      "Vous tendez Excalibur au forgeron. Il l'examine avec un respect quasi religieux.",
      "— Excalibur... j'aurais jamais cru la tenir un jour.",
      "Il la plonge dans la forge sacrée, la martèle, la trempe dans l'eau runique.",
      "L'épée ressort plus brillante, plus tranchante, vibrante de pouvoir.",
      "— Voilà. Excalibur Surforgée. Elle peut fendre la magie elle-même.",
      "— C'est exactement ce qu'il faut.",
      "— Va, chevalier. Et tranche-moi cette saleté de coupe.",
    ],
    choix: [
      { texte: "Repartir avec la lame ultime", suivant: "ch3_hub_retour", effet: { courage: +3 }, rep: "— Merci, maître nain.", item: "⚔️ Excalibur Surforgée" },
    ]
  },

  ch3_lame_naine: {
    id: "ch3_lame_naine", lieu: "La Forge des Nains", chapitre: 3,
    texte: [
      "— Pas d'Excalibur ? Hmm.",
      "Le nain se gratte la barbe.",
      "— J'ai bien une lame. La Hache-Runique de mon grand-père. Pas aussi classe qu'Excalibur, mais elle mord la magie.",
      "— Ça fera l'affaire ?",
      "— Si tu frappes assez fort, oui. Faut juste plus de cran, vu qu'elle est moins puissante.",
      "Il vous tend une hache massive gravée de runes.",
      "— Tiens. Et fais honneur à mon grand-père.",
    ],
    choix: [
      { texte: "Accepter la Hache-Runique", suivant: "ch3_hub_retour", effet: { courage: +2 }, rep: "— Je lui ferai honneur.", item: "🪓 Hache-Runique des Nains" },
    ]
  },

  // --- RETOUR AU HUB : vérifie si tout est prêt ---
  ch3_hub_retour: {
    id: "ch3_hub_retour", lieu: "La Tour de Merlin", chapitre: 3, randomEvent: true,
    texte: [
      "Vous revenez vers Merlin avec ce que vous avez réuni.",
      "— Montre-moi ça, dit-il en examinant votre récolte.",
      "Il vérifie : l'eau pure, la bénédiction, la lame.",
      "Selon ce que vous avez, le rituel sera plus ou moins prêt...",
    ],
    choix: [
      { texte: "💧 Il me manque l'eau de la Dame du Lac", suivant: "ch3_lac", effet: {}, rep: "— Je retourne au Lac.", requiertManque: "💧 Eau Pure" },
      { texte: "🌿 Il me manque la bénédiction des Druides", suivant: "ch3_druides", effet: {}, rep: "— Je vais voir les Druides.", requiertManque: "🌿 Bénédiction" },
      { texte: "⚔️ Il me manque la lame", suivant: "ch3_forge_excalibur", effet: {}, rep: "— Faut que je prépare la lame.", requiertManque: "lame" },
      { texte: "✨ J'ai tout réuni : retourner à Camelot !", suivant: "ch3_complication", effet: { courage: +2 }, rep: "— C'est l'heure. On rentre.", requiertTout: true },
    ]
  },

  // --- COMPLICATION CENTRALE : LE GRAAL CONTRE-ATTAQUE ---
  ch3_complication: {
    id: "ch3_complication", lieu: "La Route de Camelot", chapitre: 3,
    texte: [
      "Vous rentrez vers Camelot, les trois composants en main, plutôt fier de vous.",
      "Mais à mi-chemin, la lumière verte du Graal jaillit au-dessus des arbres.",
      "— IL SAIT, souffle Merlin dans votre dos. Il sait qu'on vient le détruire. Il se défend.",
      "Une silhouette spectrale surgit sur la route : un ancien chevalier, les yeux luisant de vert.",
      "— Le Graal a corrompu l'un des anciens gardiens, dit Merlin. Il va tout faire pour t'arrêter avant le rituel.",
      "— LE... GRAAL... DOIT... VIVRE, gémit le spectre en bloquant le passage.",
      "Pas le choix : il faut passer.",
    ],
    choix: [
      { texte: "⚔️ Affronter le Spectre du Graal", suivant: "COMBAT_spectre_corrompu", effet: { courage: +3 }, rep: "— Désolé l'ancien. Faut que je passe.", combat: true, combatId: "spectre_corrompu" },
      { texte: "🌿 Utiliser la bénédiction des Druides pour le purifier", suivant: "ch3_complication_benediction", effet: { intelligence: +2 }, rep: "— La bénédiction des druides devrait t'apaiser !", moral: +2 },
    ]
  },

  ch3_complication_benediction: {
    id: "ch3_complication_benediction", lieu: "La Route de Camelot", chapitre: 3,
    texte: [
      "Vous brandissez la bénédiction des druides. Une lumière dorée enveloppe le spectre.",
      "— Aaaah... la lumière... elle apaise...",
      "Le spectre s'immobilise, la lueur verte reflue de ses yeux.",
      "— Merci... chevalier. Le Graal m'avait pris. J'étais Sir Aglovale, jadis. Va. Détruis-le.",
      "Le spectre s'évanouit, libéré et reconnaissant.",
      "— Maligne, cette utilisation de la bénédiction, commente Merlin. Mais elle nous servira aussi pour le rituel, j'espère que t'en as gardé sous le coude.",
      "— ...On va dire que oui.",
    ],
    choix: [
      { texte: "Foncer à Camelot pour le rituel", suivant: "ch3_rituel", effet: { intelligence: +3, charisme: +1 }, rep: "— En route. Plus de temps à perdre." },
    ]
  },

  ch3_complication_victoire: {
    id: "ch3_complication_victoire", lieu: "La Route de Camelot", chapitre: 3,
    texte: [
      "Le spectre s'effondre, libéré de l'emprise verte.",
      "— Merci... avant de disparaître dans un soupir apaisé.",
      "— Bien joué, dit Merlin. Mais ça prouve une chose : le Graal est aux abois. Il sait qu'on arrive.",
      "— Tant mieux. Qu'il ait peur.",
      "Camelot est en vue, baignée d'une lumière verte inquiétante.",
    ],
    choix: [
      { texte: "Entrer dans Camelot pour le rituel final", suivant: "ch3_rituel", effet: { courage: +3 }, rep: "— C'est l'heure d'en finir." },
    ]
  },

  ch3_rituel: {
    id: "ch3_rituel", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 3,
    texte: [
      "Vous revenez à Camelot avec les trois composants.",
      "Le Graal est devenu énorme, monstrueux, irradiant une lumière verte qui a vidé la moitié du royaume de sa magie.",
      "Merlin trace un cercle rituel. Vous versez l'eau pure. La bénédiction des druides illumine la salle.",
      "— LE RITUEL ! hurle Merlin. Maintenant, la lame ! FRAPPE LE CŒUR DU GRAAL !",
      "Mais le Graal ne se laisse pas faire. Il se met à hurler, à se défendre. Une silhouette d'énergie verte en émerge.",
      "— VOUS CROYEZ POUVOIR ME DÉTRUIRE ? JE SUIS LE GRAAL ! JE SUIS ÉTERNEL !",
      "L'Entité du Graal prend forme devant vous. C'est le combat final.",
    ],
    choix: [
      { texte: "⚔️ AFFRONTER L'ENTITÉ DU GRAAL", suivant: "COMBAT_entite_graal", effet: { courage: +3 }, rep: "— Éternel ? On va voir ça.", combat: true, combatId: "entite_graal" },
    ]
  },

  ch3_victoire: {
    id: "ch3_victoire", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 3,
    texte: [
      "L'Entité du Graal vacille sous vos coups... puis éclate de rire.",
      "— VOUS CROYEZ M'AVOIR VAINCU ? CE N'ÉTAIT QUE MON ENVELOPPE !",
      "La silhouette verte explose et se reforme, deux fois plus grande, deux fois plus furieuse.",
      "Le Graal aspire la dernière magie de Camelot pour une ultime défense.",
      "— MAINTENANT VOUS AFFRONTEZ MA VRAIE FORME !",
      "Merlin hurle : — C'est sa dernière cartouche ! Il a tout misé là-dessus ! TIENS BON, frappe au cœur !",
      "Le combat n'est pas fini. La phase finale commence.",
    ],
    choix: [
      { texte: "⚔️ AFFRONTER LA VRAIE FORME DU GRAAL", suivant: "COMBAT_graal_veritable", effet: { courage: +3 }, rep: "— Une dernière danse, alors. EN GARDE !", combat: true, combatId: "graal_veritable" },
    ]
  },

  ch3_victoire_finale: {
    id: "ch3_victoire_finale", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 3,
    texte: [
      "Dans un dernier coup porté de toutes vos forces, la lame fend le Graal en deux.",
      "Un cri assourdissant. Une explosion de lumière verte.",
      "Puis... le silence.",
      "Les deux moitiés du Graal tombent au sol, inertes. La magie volée jaillit et retourne à ses propriétaires.",
      "Le lac scintille à nouveau. Excalibur brille. Merlin sent ses pouvoirs revenir.",
      "Arthur ramasse les débris du Graal.",
      "— Mille ans de quête. Et il finit en deux morceaux sur mon parquet.",
      "Il vous regarde, et pour une fois, il n'y a aucune ironie dans sa voix.",
      "— Vous avez sauvé Camelot. Le vrai Camelot. Celui avec la magie, les merveilles, et les imbéciles qui vont avec.",
    ],
    choix: [
      { texte: "Voir l'épilogue", suivant: "ch3_epilogue", effet: { courage: +3 }, rep: "" },
    ]
  },

  ch3_epilogue: {
    id: "ch3_epilogue", lieu: "Camelot — L'Épilogue", chapitre: 3,
    texte: [
      "Les semaines passent. Camelot retrouve sa splendeur absurde.",
      "Léodagan râle toujours. Perceval comprend toujours rien. Bohort pleure d'émotion pour un rien.",
      "Arthur a remis les deux moitiés du Graal sur l'étagère. 'Pour le souvenir', dit-il.",
      "Le Père Blaise a écrit toute votre épopée. Trois tomes. Personne les lira en entier, mais ils existent.",
      "Et vous... vous êtes devenu une légende. Le chevalier qui a cherché, réparé, puis détruit le Graal.",
      "Mais avant de tourner la page, il vous reste une dernière chose à faire. Une personne à retrouver.",
    ],
    choix: [
      { texte: "💕 Retrouver Demetra", suivant: "ch3_fin_demetra", effet: {}, rep: "— Il faut que je la voie.", requiertAffectionQui: "demetra" },
      { texte: "💧 Retrouver la Dame du Lac", suivant: "ch3_fin_dame", effet: {}, rep: "— Je lui avais promis de revenir.", requiertAffectionQui: "dameLac" },
      { texte: "👑 Retrouver Guenièvre", suivant: "ch3_fin_gueni", effet: {}, rep: "— Un dernier moment, en secret.", requiertAffectionQui: "guenievre" },
      { texte: "🗡️ Mais la paix sera courte... (Chapitre 4)", suivant: "CHAPITRE_4", effet: {}, rep: "" },
      { texte: "🏆 Voir la fin de votre légende", suivant: "FIN", effet: {}, rep: "" },
    ],
  },

  ch3_fin_demetra: {
    id: "ch3_fin_demetra", lieu: "Taverne du Sanglier Triste — L'Épilogue", chapitre: 3,
    texte: [
      "Vous poussez la porte de la taverne. Demetra lève les yeux de son comptoir.",
      "Cette fois, elle ne fait pas semblant d'être occupée. Elle pose tout, et vient vers vous.",
      "— Le héros de Camelot. Qui revient dans ma taverne miteuse.",
      "— Je vous avais dit que je reviendrais. En personne.",
      "Vous sortez le médaillon de sa mère, intact, et le lui tendez.",
      "— Vous l'avez gardé, murmure-t-elle. Tout ce temps.",
      "— Contre mon cœur. À chaque combat.",
      "Elle ne dit rien. Elle vous prend la main, et pour la première fois, elle sourit sans la moindre moquerie.",
      "— Alors restez. Cette fois, restez vraiment.",
      "Et vous restez.",
    ],
    choix: [
      { texte: "🔥 Passer la nuit avec elle", suivant: "ch3_pimente_demetra", effet: { charisme: +3 }, rep: "Vous fermez la taverne. De l'intérieur." },
      { texte: "💖 Reprendre l'aventure (le devoir appelle)", suivant: "ch3_epilogue", effet: { charisme: +3 }, rep: "— Je dois y retourner. Mais je reviendrai.", item: "💖 L'amour de Demetra" },
      { texte: "🏆 S'arrêter là, sur cette fin", suivant: "FIN", effet: { charisme: +3 }, rep: "", item: "💖 L'amour de Demetra" },
    ],
  },

  ch3_pimente_demetra: {
    id: "ch3_pimente_demetra", lieu: "Taverne du Sanglier Triste — Cette nuit-là", chapitre: 3,
    texte: [
      "Demetra retourne la pancarte 'FERMÉ' et pousse le verrou.",
      "— Bon. Le héros de Camelot va voir que je sais faire autre chose que servir de la cervoise.",
      "Elle vous attrape par le col de l'armure et vous embrasse comme si le monde allait finir une deuxième fois.",
      "— Attends, l'armure, c'est compliqué à enlever, vous prévenez.",
      "— J'ai toute la nuit. Et crois-moi, on va prendre notre temps.",
      "Elle balaie d'un revers de bras tout ce qui traînait sur le grand comptoir en chêne.",
      "Une chope tombe et se brise. Ni l'un ni l'autre n'y prête la moindre attention.",
      "... Les chandelles de la taverne s'éteignent une à une.",
      "(Le lendemain, le tonnelier jurera avoir entendu chanter jusqu'à l'aube. Demetra démentira. En souriant.)",
    ],
    choix: [
      { texte: "💖 Reprendre l'aventure au petit matin", suivant: "ch3_epilogue", effet: { charisme: +3, courage: +1 }, rep: "Vous partez à l'aube, le cœur léger.", item: "💖🔥 Une nuit avec Demetra" },
      { texte: "🏆 S'arrêter là, sur cette fin", suivant: "FIN", effet: { charisme: +3, courage: +1 }, rep: "", item: "💖🔥 Une nuit avec Demetra" },
    ],
  },

  ch3_fin_dame: {
    id: "ch3_fin_dame", lieu: "Le Lac Sacré — L'Épilogue", chapitre: 3,
    texte: [
      "Le lac a retrouvé son éclat cristallin. La magie du Graal lui est revenue.",
      "Vous appelez. La Dame du Lac émerge — mais quelque chose a changé.",
      "Elle marche. Sur l'eau, d'abord. Puis sur la berge. Vers vous.",
      "— La destruction du Graal... elle a brisé le sortilège qui me liait à ce lac. Je suis libre.",
      "— Libre ?",
      "— Pour la première fois en mille ans, je peux quitter ces eaux. Je peux... choisir.",
      "Elle s'arrête devant vous, ses pieds sur la terre ferme pour la première fois.",
      "— Et je te choisis. Si tu veux bien de moi, chevalier.",
      "Vous lui tendez la main. Elle la prend. Sa peau n'est plus froide.",
    ],
    choix: [
      { texte: "🔥 Lui faire découvrir le monde des vivants... en privé", suivant: "ch3_pimente_dame", effet: { charisme: +3 }, rep: "— Laisse-moi te montrer ce que tu as raté pendant mille ans." },
      { texte: "💧 Reprendre l'aventure ensemble", suivant: "ch3_epilogue", effet: { charisme: +3 }, rep: "— Le monde est vaste. Découvrons-le.", item: "💖 La Dame du Lac libérée" },
      { texte: "🏆 S'arrêter là, sur cette fin", suivant: "FIN", effet: { charisme: +3 }, rep: "", item: "💖 La Dame du Lac libérée" },
    ],
  },

  ch3_pimente_dame: {
    id: "ch3_pimente_dame", lieu: "Une clairière près du Lac — Cette nuit-là", chapitre: 3,
    texte: [
      "Mille ans sous l'eau, ça donne soif de rattraper le temps perdu.",
      "— Alors c'est ça, la chaleur ? murmure-t-elle, vos deux silhouettes allongées dans l'herbe tiède.",
      "— C'est un début.",
      "— Montre-moi le reste. Tout le reste. J'ai mille ans de retard, je te rappelle.",
      "Elle a un sourire que deux siècles de solitude n'avaient jamais permis.",
      "La brume du lac monte doucement et enveloppe la clairière, pudique.",
      "... Quelque part, une grenouille gênée décide d'aller coasser ailleurs.",
      "(Le lac, lui, n'a jamais autant scintillé que ce matin-là.)",
    ],
    choix: [
      { texte: "💧 Reprendre l'aventure au petit matin", suivant: "ch3_epilogue", effet: { charisme: +3, courage: +1 }, rep: "Vous repartez, la rosée encore sur vos épaules.", item: "💖🔥 Une nuit avec la Dame du Lac" },
      { texte: "🏆 S'arrêter là, sur cette fin", suivant: "FIN", effet: { charisme: +3, courage: +1 }, rep: "", item: "💖🔥 Une nuit avec la Dame du Lac" },
    ],
  },

  ch3_fin_gueni: {
    id: "ch3_fin_gueni", lieu: "Les Jardins de Camelot — L'Épilogue", chapitre: 3,
    texte: [
      "Vous retrouvez Guenièvre dans les jardins, à l'abri des regards.",
      "— Le héros du royaume veut me voir en secret, sourit-elle. C'est très imprudent.",
      "— Je voulais vous revoir. Une dernière fois. Ou peut-être pas la dernière.",
      "Elle touche le ruban de soie, toujours caché sous votre armure.",
      "— Vous l'avez porté. Pendant toute la quête.",
      "— Près du cœur. Comme vous l'aviez dit.",
      "Un silence lourd de tout ce qui ne pourra jamais être dit à voix haute.",
      "— Je suis la Reine. Vous êtes une légende. Le monde ne nous laissera jamais...",
      "— Alors volons-lui un moment. Rien qu'un.",
    ],
    choix: [
      { texte: "🔥 L'entraîner derrière les buissons du jardin royal", suivant: "ch3_pimente_gueni", effet: { courage: +3 }, rep: "— Personne ne nous verra. Pas ici." },
      { texte: "👑 Reprendre l'aventure (la raison l'emporte)", suivant: "ch3_epilogue", effet: { charisme: +3, courage: +1 }, rep: "— Un moment. C'est tout ce qu'on s'autorisera. Pour l'instant.", item: "💖 Le secret de Guenièvre" },
      { texte: "🏆 S'arrêter là, sur cette fin", suivant: "FIN", effet: { charisme: +3, courage: +1 }, rep: "", item: "💖 Le secret de Guenièvre" },
    ],
  },

  ch3_pimente_gueni: {
    id: "ch3_pimente_gueni", lieu: "Derrière les buissons du jardin royal — Cette nuit-là", chapitre: 3,
    texte: [
      "Les buissons du jardin royal n'avaient jamais hébergé pareil scandale.",
      "— Si quelqu'un nous trouve, vous chuchotez, on est morts tous les deux.",
      "— Alors il va falloir être très, très discrets, répond Guenièvre en dégrafant votre cape.",
      "— Discrets. Dans des buissons. Avec une armure.",
      "— Vous m'avez bien comprise, chevalier.",
      "Quelque part, un garde fait sa ronde, baille, et passe son chemin sans rien remarquer.",
      "Vous retenez votre souffle. Pour plusieurs raisons.",
      "... Une statue d'Arthur, non loin, semble regarder ailleurs par pure décence.",
      "(Le jardinier retrouvera le massif de roses étrangement aplati. Il accusera les sangliers.)",
    ],
    choix: [
      { texte: "👑 Reprendre l'aventure avant le lever du jour", suivant: "ch3_epilogue", effet: { courage: +3, charisme: +1 }, rep: "Vous disparaissez avant l'aube, comme un secret bien gardé.", item: "💖🔥 Une nuit volée avec la Reine" },
      { texte: "🏆 S'arrêter là, sur cette fin", suivant: "FIN", effet: { courage: +3, charisme: +1 }, rep: "", item: "💖🔥 Une nuit volée avec la Reine" },
    ],
  },
};
