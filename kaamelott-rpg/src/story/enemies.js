export const COMBAT_ENNEMIS = {
  bandit: {
    nom: "Bandit de Grand Chemin", description: "Il a l'air moins convaincu par son métier que prévu.",
    emoji: "🗡️", pv: 20, pvMax: 20, attaque: [2, 7], defense: 1,
    loot: "🪙 Bourse du Bandit",
    fuiteTexte: "Le bandit vous regarde fuir et hausse les épaules.",
    victoireTexte: "— Vous auriez pu juste me donner ce que je voulais, dit-il par terre. — Vous vouliez quoi ? — Je sais plus. La quête de sens je crois.",
    defaiteTexte: "Le bandit vous fouille. Il trouve 3 sous et une croûte de pain. — C'est tout ? — C'est tout. — C'est triste. Il vous laisse partir par pitié."
  },
  chevalier_noir: {
    nom: "Chevalier Noir Mystérieux", description: "Son armure est noire. Son cheval est noir. Sa cape est noire. Il a fait des efforts.",
    emoji: "🖤", pv: 32, pvMax: 32, attaque: [4, 9], defense: 4, saignement: true,
    loot: "⚔️ Épée du Chevalier Noir",
    fuiteTexte: "— C'est ça la chevalerie moderne, grommelle le Chevalier Noir dans votre dos.",
    victoireTexte: "Le Chevalier Noir enlève son heaume. C'est un homme d'une cinquantaine d'années avec une moustache. — J'faisais ça pour l'ambiance. — C'est réussi. — Merci.",
    defaiteTexte: "— Vous m'avez amusé. Partez. Mais travaillez votre garde."
  },
  gobelin: {
    nom: "Gobelin Syndiqué", description: "Il porte un badge 'CGT des Créatures Magiques'. Il est en grève mais fait des heures sup quand même.",
    emoji: "👺", pv: 16, pvMax: 16, attaque: [1, 6], defense: 0,
    loot: "📋 Tract Syndical du Gobelin",
    fuiteTexte: "— De toute façon j'aurais dû prendre ma pause, crie le gobelin.",
    victoireTexte: "— OK OK. Tenez. C'est dans notre convention collective d'offrir un butin en cas de défaite.",
    defaiteTexte: "Le gobelin vous assomme puis s'excuse. — Désolé. C'est dans ma fiche de poste."
  },
  tournoi_chevalier: {
    nom: "Sir Gauvain le Prétentieux", description: "Il participe au tournoi depuis 15 ans. Il n'a jamais gagné mais il a une belle armure.",
    emoji: "🏆", pv: 24, pvMax: 24, attaque: [3, 8], defense: 2,
    loot: "🎖️ Médaille du Tournoi",
    fuiteTexte: "— Lâche ! crie Sir Gauvain. Il avait l'air soulagé en réalité.",
    victoireTexte: "Sir Gauvain enlève son gantelet. — Bien joué. Entre nous, j'en avais marre de ce tournoi de toute façon.",
    defaiteTexte: "— Vous avez du potentiel, dit Sir Gauvain en vous aidant à vous relever. Repassez dans 10 ans."
  },
  spectre: {
    nom: "Spectre du Village Hanté", description: "Il hante ce village depuis 300 ans. Il commence à s'ennuyer.",
    emoji: "👻", pv: 18, pvMax: 18, attaque: [2, 8], defense: 0,
    loot: "🕯️ Flamme Spectrale",
    fuiteTexte: "— Tout le monde fuit, soupire le spectre. Même les chevaliers.",
    victoireTexte: "Le spectre se dissout lentement. — Enfin quelqu'un de courageux. Merci. Je peux partir maintenant.",
    defaiteTexte: "Le spectre vous traverse. C'est froid. — Allez-vous-en, dit-il. Vous êtes moins intéressant que prévu."
  },
  garde_leodagan: {
    nom: "Garde de Léodagan", description: "Il est payé pour ne laisser passer personne. Il prend ça très au sérieux.",
    emoji: "🛡️", pv: 22, pvMax: 22, attaque: [3, 7], defense: 3,
    loot: "🔑 Clé des Terres de Léodagan",
    fuiteTexte: "— Voilà c'est ça, partez, grogne le garde. C'est plus simple pour tout le monde.",
    victoireTexte: "— Vous battez bien pour quelqu'un qui vient chercher une coupe. Passez.",
    defaiteTexte: "— Revenez avec une autorisation écrite de Léodagan. Ou pas. Mais revenez pas sans."
  },
  gardien_ultime: {
    nom: "Gérard, le Gardien Ultime", description: "1000 ans de gardiennage. Un cardigan. Des pouvoirs dévastateurs. Il est fatigué mais redoutable.",
    emoji: "🧙‍♂️", pv: 50, pvMax: 50, attaque: [5, 11], defense: 5,
    loot: "🏆 LE VRAI SAINT GRAAL",
    fuiteTexte: "— On ne fuit pas le Gardien Ultime, dit Gérard, presque déçu. Vous revenez quand vous êtes prêt.",
    victoireTexte: "Gérard s'effondre, vaincu et libéré après mille ans.",
    defaiteTexte: "Gérard vous épargne d'un geste las. — Pas encore. Revenez plus fort. Reposez-vous. Mangez. Revenez."
  },
  dragon: {
    nom: "Dragon Myope", description: "Un dragon énorme et furieux. Myope, certes, mais ça le rend juste plus dangereux : il frappe partout.",
    emoji: "🐉", pv: 60, pvMax: 60, attaque: [5, 11], defense: 4, saignement: true, boss: true,
    loot: "⚙️ Joint d'Étanchéité Sacré",
    fuiteTexte: "— REVENEZ ! J'avais même pas mes lunettes ! crie le dragon.",
    victoireTexte: "Le dragon s'écroule dans un fracas, essoufflé. — Bon... vous l'avez mérité, votre joint. C'était... dans le tas de gauche. Enfin je crois. Je vois rien.",
    defaiteTexte: "Le dragon vous souffle dessus et vous roulez hors de la caverne, roussi. — REVENEZ QUAND VOUS VOULEZ ! crie-t-il, étrangement amical."
  },
  nain_champion: {
    nom: "Bata le Marteau", description: "Le champion des Nains forgerons. Trapu comme un tonneau, dur comme l'enclume.",
    emoji: "🔨", pv: 30, pvMax: 30, attaque: [3, 8], defense: 4,
    loot: "⚙️ Joint Forgé par les Nains",
    fuiteTexte: "— Tu fuis ? Dommage, je commençais à m'amuser ! rigole Bata.",
    victoireTexte: "Bata s'écroule en riant. — Beau combat l'humain !",
    defaiteTexte: "Bata vous met au tapis d'un coup de marteau amical. — Reviens quand tu veux ! T'es pas mauvais !"
  },
  elferades: {
    nom: "Elferades le Tueur d'Elfes", description: "Un nain trapu et bourru, assis sur un tas de cadavres d'elfes. Manie la hache avec un enthousiasme inquiétant.",
    emoji: "🪓", pv: 32, pvMax: 32, attaque: [3, 8], defense: 4, saignement: true,
    loot: "⚔️ Excalibur",
    fuiteTexte: "— Tu fuis ? Comme un elfe ! ricane Elferades.",
    victoireTexte: "Elferades s'effondre, beau joueur. — Pas mal, le grand dadais.",
    defaiteTexte: "Elferades vous envoie au tapis d'un revers de hache. — Reviens quand t'auras des poils de barbe !"
  },
  entite_graal: {
    nom: "L'Entité du Graal", description: "Mille ans de magie noire accumulée, prenant la forme d'une silhouette verdâtre et furieuse. Le boss final.",
    emoji: "🏆", pv: 85, pvMax: 85, attaque: [6, 13], defense: 5, boss: true,
    loot: "🏆 Graal Détruit (deux moitiés)",
    fuiteTexte: "— TU NE PEUX PAS FUIR LE DESTIN DE CAMELOT ! On ne fuit pas ce combat.",
    victoireTexte: "L'Entité hurle une dernière fois et se disloque en mille éclats de lumière. Le Graal est détruit. Camelot est sauvé.",
    defaiteTexte: "L'Entité vous repousse d'une vague de magie. — INSUFFISANT. Mais Merlin vous tire en arrière : — On réessaie ! Reprenez des forces !"
  },
  creature_eau: {
    nom: "La Carpe Maudite", description: "Une créature d'eau noire, jadis un beau poisson, corrompue par le Graal. Gluante et rancunière.",
    emoji: "🌊", pv: 42, pvMax: 42, attaque: [4, 9], defense: 2, saignement: true,
    loot: "🐟 Écaille de Carpe Maudite",
    fuiteTexte: "— GLOUB. TU FUIS ? LÂCHE ! gargouille la créature.",
    victoireTexte: "La créature se disloque en éclaboussures. L'eau s'éclaircit déjà.",
    defaiteTexte: "La créature vous engloutit dans une vague et vous recrache sur la berge. — GLOUB. REVIENS QUAND TU SAIS NAGER."
  },
  spectre_corrompu: {
    nom: "Spectre du Graal", description: "Un ancien chevalier corrompu par le Graal maudit, envoyé pour vous arrêter. Il brille d'une lueur verte malsaine.",
    emoji: "👻", pv: 50, pvMax: 50, attaque: [5, 10], defense: 3, saignement: true, boss: true,
    loot: "💚 Éclat de Corruption",
    fuiteTexte: "— LE GRAAL TE RATTRAPERA, murmure le spectre.",
    victoireTexte: "Le spectre se libère de l'emprise verte. — Merci... chevalier... avant de s'évanouir, apaisé.",
    defaiteTexte: "Le spectre vous submerge de magie verte. Merlin vous tire en arrière à temps. — Pas comme ça ! Reprends-toi !"
  },
  graal_veritable: {
    nom: "Le Graal Véritable", description: "La vraie forme du Graal maudit : un colosse de lumière verte et de rage millénaire. Le combat ultime.",
    emoji: "💚", pv: 110, pvMax: 110, attaque: [7, 15], defense: 6, boss: true,
    loot: "🏆 Graal Détruit (deux moitiés)",
    fuiteTexte: "— IL N'Y A PAS D'ÉCHAPPATOIRE AU DESTIN !",
    victoireTexte: "Dans un hurlement final, le Graal véritable se fissure, puis explose en mille éclats de lumière. Le silence revient enfin sur Camelot.",
    defaiteTexte: "Le Graal vous balaie d'une vague de magie pure. — On n'abandonne PAS, hurle Merlin en vous relevant. Camelot compte sur toi !"
  },

  // ===== BOSS DES ENFERS DE KAAMELOTT (chapitre bonus) =====
  belzebouffe: {
    nom: "Belzébouffe, le Glouton Infernal", description: "Un démon obèse et suintant de graisse, qui dévore tout sur son passage — y compris les coups qu'on lui porte.",
    emoji: "🍖", pv: 155, pvMax: 155, attaque: [9, 18], defense: 8, boss: true, saignement: true,
    loot: "🔥 Fourchette des Abysses",
    fuiteTexte: "— TU FUIS ? MAIS J'AVAIS ENCORE FAIM ! beugle Belzébouffe.",
    victoireTexte: "Belzébouffe explose dans une gerbe de sauce démoniaque. — Le... gras... n'était... pas... la vie... gargouille-t-il en fondant.",
    defaiteTexte: "Belzébouffe vous gobe tout cru, puis vous recrache, écœuré. — Beurk. Trop de courage, pas assez de beurre."
  },
  maitre_crampon: {
    nom: "Maître Crampon, l'Huissier des Enfers", description: "Un démon sec et pointilleux, armé d'un tampon maudit et d'une pile de formulaires infinie. Il vous facture l'air que vous respirez.",
    emoji: "📜", pv: 145, pvMax: 145, attaque: [10, 17], defense: 9, boss: true,
    loot: "📜 Tampon de Damnation",
    fuiteTexte: "— FUIR EST PASSIBLE D'UNE AMENDE DE CATÉGORIE 7 ! glapit Crampon.",
    victoireTexte: "Maître Crampon se dissout dans sa propre paperasse. — Vice... de... forme... gémit-il en se changeant en confettis administratifs.",
    defaiteTexte: "Crampon vous assomme d'un coup de classeur réglementaire. — Dossier classé. Suivant !"
  },
  diva_abysses: {
    nom: "La Diva des Abysses", description: "Une démone cantatrice dont les vocalises font saigner les oreilles et trembler les murs. Elle se croit sublime. Elle ne l'est pas.",
    emoji: "🎤", pv: 150, pvMax: 150, attaque: [9, 18], defense: 8, boss: true, saignement: true,
    loot: "🎤 Micro Maudit",
    fuiteTexte: "— ON NE QUITTE PAS MON RÉCITAL ! hurle la Diva dans un contre-ut assassin.",
    victoireTexte: "La Diva pousse une note si fausse qu'elle se brise elle-même comme un verre de cristal. Le silence, enfin.",
    defaiteTexte: "La Diva atteint une note suraiguë et vous évanouissez, vaincu par le solfège."
  },
  sir_crame: {
    nom: "Sir Cramé, le Chevalier Calciné", description: "Un chevalier damné, encore en armure fumante, condamné à brûler pour l'éternité à cause de son orgueil démesuré.",
    emoji: "🔥", pv: 165, pvMax: 165, attaque: [10, 19], defense: 10, boss: true, saignement: true,
    loot: "🔥 Heaume Incandescent",
    fuiteTexte: "— UN VRAI CHEVALIER NE FUIT PAS ! ... ah, c'est vous qui fuyez. Lâche !",
    victoireTexte: "Sir Cramé s'effondre dans un nuage de cendres. — Au moins... je brûle... avec panache... soupire-t-il en s'éteignant.",
    defaiteTexte: "Sir Cramé vous terrasse d'un revers enflammé. — L'orgueil, petit. Voilà ce qui te manquait."
  },
  grouillot: {
    nom: "Grouillot, Prince des Magouilles", description: "Un petit imp fourbe et insupportable, qui triche, ment et change les règles en plein combat. Roi de la combine.",
    emoji: "😈", pv: 140, pvMax: 140, attaque: [8, 16], defense: 9, boss: true,
    loot: "😈 Dé Pipé des Enfers",
    fuiteTexte: "— C'est ça, fuis ! De toute façon j'avais triché ! ricane Grouillot.",
    victoireTexte: "Grouillot tente une dernière magouille, se prend les pieds dedans, et tombe dans sa propre trappe. — Roooh, l'arnaque...",
    defaiteTexte: "Grouillot vous fait signer un contrat piégé en petits caractères. Vous avez perdu sans comprendre comment."
  },
  graal_retraite: {
    nom: "Le Graal Retraité", description: "BOSS SECRET. Le Graal, lassé d'être détruit sans cesse, a pris sa retraite aux Enfers. Il s'ennuie tellement qu'il a décidé de devenir le boss final. Par dépit.",
    emoji: "🏆", pv: 195, pvMax: 195, attaque: [11, 20], defense: 11, boss: true, saignement: true,
    loot: "👑 Couronne des Enfers",
    fuiteTexte: "— SÉRIEUX ? Je m'ennuie depuis 1000 ans et tu te barres ?! peste le Graal.",
    victoireTexte: "Le Graal Retraité soupire de soulagement. — Enfin... quelqu'un d'assez fort... Bon débarras de cette éternité d'ennui. Il s'éteint, presque reconnaissant.",
    defaiteTexte: "Le Graal vous renverse d'un jet d'eau bénite (il fuit toujours, forcément). — Reviens quand t'auras un vrai niveau, gamin."
  }
};
