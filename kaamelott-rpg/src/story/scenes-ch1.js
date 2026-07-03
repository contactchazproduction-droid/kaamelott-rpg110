export const SCENES_CH1 = {
  intro: {
    id: "intro", lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous fixe. Le genre de regard qu'on a après vingt ans de réunions inutiles.",
      "— Le Graal. On le cherche depuis... pfff. J'ai arrêté de compter.",
      "Silence. Léodagan se cure les dents avec un poignard de cérémonie. Perceval compte les pierres du plafond (il en est à « beaucoup »).",
      "Lancelot prend la pose près de la fenêtre, au cas où quelqu'un peindrait un tableau. Bohort, lui, transpire pour personne.",
      "— Bref. Il me faut un volontaire. Un héros. Un vrai.",
      "Arthur balaie la salle du regard. Tout le monde fixe soudain ses chaussures avec une passion intense.",
      "Son regard s'arrête. Sur vous.",
      "— ...Vous. Le truc, là, au fond. Oui, vous. Comment vous vous appelez, déjà ? Non, en fait, je m'en fous. Levez-vous.",
    ],
    texteClasse: {
      chevalier: "— Ah, un chevalier. Au moins vous avez l'équipement. Et deux bras, trois si on compte l'épée. Ça nous change.",
      mage: "— Un mage ? « Apprenti », à ce qu'on m'a dit. Et vos sorts marchent une fois sur trois. Bon. C'est toujours une fois sur trois de plus que les autres ici.",
      barde: "— Un barde. Formidable. Si le Graal se rend aux chansons mièvres, on a gagné. Sinon, vous ferez l'ambiance pendant qu'on meurt.",
      cuisinier: "— Un cuisinier. ...Honnêtement ? C'est peut-être le choix le plus sage. Au pire, on mangera bien avant de mourir.",
    },
    texteClasseApres: 8,
    choix: [
      { texte: "🦸 Se lever d'un bond, prêt à tout (ou presque)", suivant: "depart", effet: { courage: +2 }, rep: "— C'est un honneur, Sire ! ...C'est quoi déjà la mission ?", reput: { bravoure: +2 } },
      { texte: "😴 Faire semblant de dormir très fort", suivant: "dors_pas", effet: { lachete: +2 }, rep: "Vous fermez les yeux et émettez un ronflement théâtral." },
      { texte: "🤔 « Pardon, c'est quoi le Graal exactement ? »", suivant: "graal_quoi", effet: { incomprehension: +2 }, rep: "— Non parce que tout le monde en parle mais personne explique jamais." },
      { texte: "👉 Désigner Lancelot, là, qui pose près de la fenêtre", suivant: "lancelot_scene", effet: { lachete: +1, charisme: +1 }, rep: "— Sire, regardez-le. Il EST le héros. Moi je gâcherais l'image.", reput: { bravoure: -2, fourberie: +1 } },
    ]
  },

  lancelot_scene: {
    id: "lancelot_scene", lieu: "La Salle de la Table Ronde",
    texte: [
      "Lancelot lève les yeux de ses ongles.",
      "— Je veux bien y aller.",
      "— Non, dit Arthur.",
      "— Vous y êtes déjà allé. Quatre fois. Vous revenez avec des histoires de femmes qui vous aimaient.",
      "— C'est vrai que ça arrive beaucoup.",
      "— C'est VOUS qui partez. Le Graal a besoin de quelqu'un de moins distrayant.",
      "Lancelot vous regarde. Il a l'air sincèrement désolé pour vous.",
    ],
    choix: [
      { texte: "Accepter en maugréant", suivant: "depart", effet: { lachete: +1 }, rep: "— Très bien...", reput: { bravoure: -1 } },
      { texte: "Demander des conseils à Lancelot", suivant: "conseils_lancelot", effet: { charisme: +1 }, rep: "— Au moins dites-moi comment vous faites." },
      { texte: "Demander si Guenièvre peut venir", suivant: "guenièvre_intro", effet: { intelligence: +1 }, rep: "— La Reine pourrait pas nous accompagner ?" },
    ]
  },

  guenièvre_intro: {
    id: "guenièvre_intro", lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde longuement.",
      "Guenièvre lève les yeux de sa broderie.",
      "— Moi ? dit-elle.",
      "— Oui Madame, si vous vouliez bien...",
      "— Non, dit Arthur.",
      "— Mais Sire...",
      "— Non. Guenièvre reste ici. Elle gère déjà la moitié du royaume pendant que vous cherchez tous des coupes.",
      "Guenièvre vous regarde. Elle a l'air à la fois flattée et légèrement agacée.",
      "— Revenez me voir avant de partir, dit-elle discrètement.",
    ],
    choix: [
      { texte: "Aller voir Guenièvre avant de partir", suivant: "guenièvre_conseil", effet: { intelligence: +2 }, rep: "Vous trouvez Guenièvre dans ses appartements." },
      { texte: "Partir directement", suivant: "depart", effet: {}, rep: "Vous saluez et sortez." },
    ]
  },

  guenièvre_conseil: {
    id: "guenièvre_conseil", lieu: "Les Appartements de la Reine",
    texte: [
      "Guenièvre vous reçoit. Elle est entourée de parchemins et a l'air d'une personne qui fait vraiment tourner le pays.",
      "— Le Graal est dans une grotte, gardé par un chevalier qui attend depuis trop longtemps.",
      "— Comment vous savez ça ?",
      "— Parce que je lis les rapports. Contrairement aux autres.",
      "Elle vous tend un parchemin.",
      "— Prenez ça. C'est une carte approximative. Approximative parce que personne n'a daigné faire une vraie cartographie.",
      "— Merci Madame.",
      "— Et soyez poli avec le gardien. Il est sûrement à bout de nerfs.",
    ],
    choix: [
      { texte: "La remercier chaleureusement", suivant: "depart", effet: { intelligence: +3, charisme: +2 }, rep: "— Vous êtes la seule personne compétente de ce château.", item: "🗺️ Carte de Guenièvre (approximative)" },
      { texte: "Tenter un compliment un peu trop appuyé", suivant: "guenièvre_romance", effet: { charisme: +1 }, rep: "— Et... vous êtes aussi la plus belle reine que la Bretagne ait connue." },
    ]
  },

  guenièvre_romance: {
    id: "guenièvre_romance", lieu: "Les Appartements de la Reine",
    texte: [
      "Guenièvre lève un sourcil.",
      "— Pardon ?",
      "— Je... je dis juste que... le royaume a de la chance de vous avoir.",
      "— Vous êtes en train de draguer la femme du Roi ?",
      "— Non ! Enfin... non. C'était un compliment professionnel.",
      "— Professionnel.",
      "Un long silence. Mais elle ne vous renvoie pas.",
      "— Vous savez, dit-elle plus doucement, personne ne me parle vraiment. On me donne des ordres, on me demande des choses. Mais personne ne me voit.",
      "— Moi je vous vois.",
      "Elle vous fixe. Le moment est dangereux. Interdit.",
    ],
    choix: [
      { texte: "Soutenir son regard", suivant: "gueni_confidence", effet: { charisme: +2, courage: +1 }, rep: "Vous ne détournez pas les yeux.", coeur: { qui: "guenievre", points: 3 } },
      { texte: "Battre en retraite (c'est la Reine !)", suivant: "depart", effet: { lachete: +1 }, rep: "— Je... je vais y aller, Majesté.", coeur: { qui: "guenievre", points: 1 }, item: "😳 Moment Gênant avec la Reine", reput: { bravoure: -1 } },
    ]
  },

  gueni_confidence: {
    id: "gueni_confidence", lieu: "Les Appartements de la Reine",
    texte: [
      "Guenièvre détourne enfin le regard, troublée. Elle va à la fenêtre.",
      "— Vous voulez savoir une chose ridicule ? J'ai épousé Arthur sans le connaître. Le devoir, l'alliance des royaumes, tout ça.",
      "— Et vous l'aimez ?",
      "— Je l'estime. C'est différent. Lui, il aime sa quête. Sa Table. Ses chevaliers. Pas vraiment moi.",
      "Elle se retourne vers vous.",
      "— Et puis vous arrivez. Un parfait inconnu. Et vous me regardez comme si j'étais une personne, pas un meuble du château.",
      "— Vous êtes bien plus qu'un meuble, Majesté.",
      "— Guenièvre. Quand on est seuls... appelez-moi Guenièvre.",
      "Le prénom flotte dans l'air comme un secret partagé.",
    ],
    choix: [
      { texte: "\"Guenièvre, alors. Joliment dit.\"", suivant: "gueni_tension", effet: { charisme: +3 }, rep: "— Guenièvre. Ça vous va mieux que tous vos titres.", coeur: { qui: "guenievre", points: 3 } },
      { texte: "Lui prendre doucement la main", suivant: "gueni_tension", effet: { charisme: +2, courage: +2 }, rep: "Vous prenez sa main. Elle ne la retire pas.", coeur: { qui: "guenievre", points: 4 } },
      { texte: "Rester respectueux malgré tout", suivant: "gueni_tension", effet: { intelligence: +2 }, rep: "— Je ne voudrais pas vous mettre en danger, Guenièvre.", coeur: { qui: "guenievre", points: 2 } },
    ]
  },
  gueni_tension: {
    id: "gueni_tension", lieu: "Les Appartements de la Reine",
    texte: [
      "Le silence s'étire. Vous êtes trop près l'un de l'autre.",
      "— C'est de la folie, murmure Guenièvre.",
      "— Je sais.",
      "— Vous pourriez être pendu pour ça. Moi, répudiée.",
      "— Je sais aussi.",
      "Elle pose une main sur votre joue, un instant. Puis la retire.",
      "— Allez chercher ce Graal. Revenez vivant. Et on verra... ce qu'on verra.",
      "— Et Arthur ?",
      "— Arthur cherche une coupe depuis quinze ans. Il remarquera rien.",
      "Un sourire en coin. Complice. Dangereux.",
    ],
    choix: [
      { texte: "\"Je reviendrai pour vous, Majesté.\"", suivant: "depart", effet: { charisme: +3, courage: +2 }, rep: "— Je reviendrai. Pour vous.", coeur: { qui: "guenievre", points: 4 }, item: "❤️ Le secret de la Reine" },
      { texte: "Hocher la tête et partir, troublé", suivant: "depart", effet: { incomprehension: +1 }, rep: "Vous sortez, le cœur battant.", coeur: { qui: "guenievre", points: 2 } },
    ]
  },

  conseils_lancelot: {
    id: "conseils_lancelot", lieu: "La Salle de la Table Ronde",
    texte: [
      "Lancelot réfléchit sérieusement.",
      "— La clé c'est le port de tête. Les gens font confiance à quelqu'un qui a un bon port de tête.",
      "— Et pour le Graal ?",
      "— Le port de tête aussi. Ça marche partout.",
      "Il vous donne une tape amicale sur l'épaule et repart admirer son reflet.",
    ],
    choix: [
      { texte: "Partir avec ce précieux conseil", suivant: "depart", effet: { charisme: +2 }, rep: "Vous redressez la tête. Significativement.", item: "💡 Conseil de Lancelot (port de tête)" },
    ]
  },

  dors_pas: {
    id: "dors_pas", lieu: "La Salle de la Table Ronde",
    texte: [
      "— Je vous vois. Vous avez les yeux qui bougent sous les paupières.",
      "Arthur soupire profondément.",
      "— C'est ça le problème avec ce pays. Tout le monde fait semblant.",
      "— Bon. Vous partez quand même. Debout.",
    ],
    choix: [
      { texte: "Obtempérer en râlant", suivant: "depart", effet: { courage: -1, lachete: +1 }, rep: "— C'est bon je me lève...", reput: { bravoure: -1 } },
      { texte: "Ronfler encore plus fort", suivant: "vire", effet: { lachete: +4 }, rep: "Vous simulez un ronflement sonore." },
    ]
  },

  graal_quoi: {
    id: "graal_quoi", lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde. Puis le plafond. Puis il se reprend.",
      "— C'est une coupe. Sacrée. On la cherche depuis des années.",
      "Perceval lève la main.",
      "— Moi non plus j'avais pas compris que c'était une coupe.",
      "— PERCEVAL. Taisez-vous.",
      "Bohort : — Si je puis me permettre, la symbolique du Graal dépasse la notion de récipient...",
      "— Bohort. Vous aussi.",
      "Le Père Blaise note tout ça scrupuleusement.",
    ],
    choix: [
      { texte: "\"Ah une coupe ! Pourquoi on dit pas juste ça ?\"", suivant: "depart", effet: { incomprehension: +3 }, rep: "— Ah d'accord. Une coupe. C'est plus simple non ?" },
      { texte: "Hocher la tête comme si vous saviez", suivant: "depart", effet: { charisme: +1 }, rep: "— Oui bien sûr, le Graal. Je testais." },
      { texte: "Demander au Père Blaise ses notes", suivant: "pere_blaise", effet: { intelligence: +2 }, rep: "— Père Blaise, vous avez des informations ?" },
    ]
  },

  pere_blaise: {
    id: "pere_blaise", lieu: "La Salle de la Table Ronde",
    texte: [
      "Le Père Blaise lève les yeux de ses parchemins.",
      "— Des informations ? J'ai tout. Depuis le début.",
      "Il vous tend un carnet épais.",
      "— J'ai noté chaque quête, chaque tentative, chaque échec. Avec des annotations.",
      "— Et personne n'a consulté ces notes ?",
      "— Non. Personne ne me demande jamais rien.",
      "Il a l'air à la fois résigné et légèrement soulagé que quelqu'un s'y intéresse enfin.",
      "— La grotte est à l'est de la Forêt de Brocéliande. Gardien présent depuis 200 ans. Sensible à la politesse.",
    ],
    choix: [
      { texte: "Le remercier et partir avec ses notes", suivant: "depart", effet: { intelligence: +4 }, rep: "— Merci Père Blaise. Vraiment.", item: "📒 Chroniques du Père Blaise (très détaillées)" },
    ]
  },

  vire: {
    id: "vire", lieu: "Les Douves de Camelot",
    texte: [
      "Arthur fait signe à deux gardes.",
      "— Escortez-le dehors. Pas violemment. Juste... dehors.",
      "Vous vous retrouvez dans les douves. Un canard vous regarde.",
      "Merlin passe sur le pont. Il vous voit. Il continue sans rien dire.",
      "C'est le moment le plus humiliant de votre vie.",
      "GAME OVER — Viré de Camelot par un roi en PLS.",
    ],
    choix: [
      { texte: "↩️ Reprendre juste avant cette erreur", suivant: "dors_pas", effet: {}, rep: "" },
      { texte: "Recommencer depuis le début", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "mauvaise"
  },

  depart: {
    id: "depart", lieu: "La Route de Camelot",
    ouvreCarte: true,
    debloque: ["village", "foret", "montagne", "leodagan", "village_hante"],
    texte: [
      "Vous quittez Camelot. Il est 11h mais personne n'était levé avant.",
      "Léodagan vous crie depuis les remparts.",
      "— Ramenez du vin si vous passez par mes terres !",
      "Votre cheval s'appelle Grisou. Il a l'air de vous en vouloir.",
      "Devant vous s'étend toute la Bretagne. Plusieurs chemins s'offrent à vous.",
      "Vous dépliez la carte que vous avez (plus ou moins) en tête.",
    ],
    choix: [
      { texte: "Ouvrir la carte de Bretagne 🗺️", suivant: "OUVRIR_CARTE", effet: {}, rep: "Vous consultez la carte." },
      { texte: "...Tout abandonner et fuir (vraiment ?)", suivant: "fuite", effet: { lachete: +3 }, rep: "Vous regardez l'horizon. Et la direction opposée à la quête.", requiertIncomprehension: 8 },
    ]
  },

  terres_leodagan: {
    id: "terres_leodagan", lieu: "Terres de Léodagan",
    texte: [
      "Les terres de Léodagan sont austères. Des gardes partout. Des murailles.",
      "Un garde vous arrête immédiatement.",
      "— Halte. Qui va là.",
      "— Un chevalier de la Table Ronde en mission pour le Roi Arthur.",
      "— Mot de passe.",
      "— ...Il y a un mot de passe ?",
      "— Y'a toujours un mot de passe chez Léodagan.",
    ],
    choix: [
      { texte: "Tenter de deviner le mot de passe", suivant: "mdp_leodagan", effet: { intelligence: +1 }, rep: "— C'est... euh... 'Vin' ?" },
      { texte: "Combattre le garde", suivant: "domaine_leodagan", effet: { courage: +2 }, rep: "Vous dégainez.", combat: true, combatId: "garde_leodagan" },
      { texte: "Prétendre que Léodagan vous attend", suivant: "bluff_leodagan", effet: { charisme: +2 }, rep: "— Léodagan m'attend personnellement. C'est urgent." },
      { texte: "Renoncer et aller vers la forêt", suivant: "foret", effet: { lachete: +2 }, rep: "— Tant pis pour le vin.", suivant_combat: "foret" },
    ]
  },

  mdp_leodagan: {
    id: "mdp_leodagan", lieu: "Terres de Léodagan",
    texte: [
      "— Vin ? répète le garde.",
      "Un long silence.",
      "— ...C'est pas ça. Mais c'est dans le bon thème.",
      "— Bordeaux ?",
      "— Non.",
      "— Bourgogne ?",
      "— Non. Mais vous êtes chaud.",
      "— Côtes-du-Rhône ?",
      "Le garde vous regarde. Vous le regardez.",
      "— Passez. Je vais faire comme si vous l'aviez trouvé.",
    ],
    choix: [
      { texte: "Entrer dans les terres de Léodagan", suivant: "domaine_leodagan", effet: { intelligence: +2 }, rep: "Vous passez. Le garde a l'air soulagé." },
    ]
  },

  bluff_leodagan: {
    id: "bluff_leodagan", lieu: "Terres de Léodagan",
    texte: [
      "Le garde vous regarde.",
      "— Il m'a rien dit.",
      "— C'est urgent. Secret d'État.",
      "— Il me prévient toujours.",
      "— Cette fois c'était trop urgent pour prévenir.",
      "Le garde hésite. Vous le regardez avec l'air de quelqu'un qui a un bon port de tête.",
      "— ...Passez. Mais si Léodagan vous attendait pas je prends ma retraite tellement j'aurai honte.",
    ],
    choix: [
      { texte: "Entrer rapidement avant qu'il change d'avis", suivant: "domaine_leodagan", effet: { charisme: +3 }, rep: "Vous entrez d'un pas assuré." },
    ]
  },

  domaine_leodagan: {
    id: "domaine_leodagan", lieu: "Domaine de Léodagan",
    texte: [
      "Le domaine est impressionnant. Organisé, militaire, efficace.",
      "Léodagan vous voit depuis sa fenêtre. Il descend.",
      "— Qu'est-ce que vous foutez là ?",
      "— Arthur m'envoie chercher le Graal. Je passais par vos terres.",
      "— Et vous pensiez à quoi exactement ?",
      "— Vous m'aviez crié de passer pour le vin.",
      "Léodagan vous regarde. Une expression passe sur son visage. Quelque chose comme du respect malgré lui.",
      "— Au moins vous suivez les instructions. Contrairement aux autres.",
    ],
    choix: [
      { texte: "Lui demander un raccourci", suivant: "raccourci_leodagan", effet: { intelligence: +2 }, rep: "— Vous connaissez un raccourci pour la grotte ?" },
      { texte: "Lui demander le vin promis", suivant: "vin_leodagan", effet: { charisme: +1 }, rep: "— Et ce vin alors ?" },
      { texte: "Lui proposer de l'accompagner", suivant: "leodagan_quete", effet: { courage: +2 }, rep: "— Vous voulez pas venir ? C'est votre quête aussi non ?" },
    ]
  },

  raccourci_leodagan: {
    id: "raccourci_leodagan", lieu: "Domaine de Léodagan",
    texte: [
      "Léodagan réfléchit.",
      "— Y'a un passage dans mes terres. Évite la moitié de la forêt.",
      "— Vraiment ?",
      "— Ouais. J'avais fait creuser un tunnel militaire. Pour des raisons stratégiques.",
      "— Et Arthur est au courant ?",
      "— Non. Et ça reste entre nous.",
      "Il vous trace une carte sur un bout de parchemin. Avec des traits secs et efficaces.",
    ],
    choix: [
      { texte: "Prendre le raccourci secret", suivant: "lac", effet: { intelligence: +2 }, rep: "Vous prenez le tunnel. Ça sent le moisi mais c'est rapide.", item: "🗺️ Carte du Tunnel de Léodagan (secret)" },
    ]
  },

  vin_leodagan: {
    id: "vin_leodagan", lieu: "Domaine de Léodagan",
    texte: [
      "Léodagan vous regarde.",
      "— Vous avez fait demi-tour pour le vin.",
      "— Oui.",
      "— ...J'apprécie l'honnêteté.",
      "Il fait signe à un domestique. Deux minutes plus tard vous avez une outre de vin.",
      "— C'est du 480. Excellent millésime. Buvez pas tout d'un coup.",
      "— Merci.",
      "— Et cherchez ce fichu Graal quand même.",
    ],
    choix: [
      { texte: "Repartir vers la forêt avec le vin", suivant: "foret", effet: { courage: +2, pv: +4 }, rep: "Vous repartez. Le vin est excellent.", item: "🍷 Vin de Léodagan 480 (excellent)" },
    ]
  },

  leodagan_quete: {
    id: "leodagan_quete", lieu: "Domaine de Léodagan",
    texte: [
      "Léodagan vous regarde longuement.",
      "— M'accompagner.",
      "— Oui. Quatre mains valent mieux que deux.",
      "— Je suis pas un chevalier errant. J'ai des terres à gérer.",
      "— Mais...",
      "— Mais rien. J'ai trois guerres à surveiller, deux traités à signer et une fille qui veut se marier avec un barde.",
      "Il secoue la tête.",
      "— Prenez le tunnel à l'est. Ça vous évitera la moitié du chemin. Et revenez avec le Graal sinon Arthur va nous saouler.",
      "Il rentre. La conversation est terminée.",
    ],
    choix: [
      { texte: "Prendre le tunnel et continuer", suivant: "lac", effet: { intelligence: +1 }, rep: "Vous prenez le tunnel comme conseillé.", item: "🗺️ Indication de Léodagan" },
    ]
  },

  village: {
    id: "village", lieu: "Village de Broceli-sur-Mer",
    texteRetour: ["De retour au village de Broceli-sur-Mer.", "Les villageois vaquent à leurs occupations. Quelqu'un vous reconnaît et vous salue de loin.", "Que venez-vous faire ici cette fois ?"],
    texte: [
      "Le village est animé. Marchands, paysans, enfants.",
      "Et Bohort. Bohort est là. Il vous fait signe.",
      "— Ah ! Un chevalier ! Je distribuais des traités sur la vertu mais personne veut les prendre.",
      "Derrière lui : une taverne, une forge, une vieille dame dans son jardin.",
      "Et une affiche : GRAND TOURNOI DE CHEVALERIE — AUJOURD'HUI — PRIX : INFORMATIONS SUR LE GRAAL",
    ],
    choix: [
      { texte: "Écouter Bohort parler de vertu", suivant: "bohort_vertu", effet: { intelligence: +2 }, rep: "— Je vous écoute Bohort." },
      { texte: "Aller à la taverne", suivant: "taverne", effet: { courage: +1 }, rep: "Vous poussez la porte." },
      { texte: "Voir le marchand d'armes", suivant: "marchand_armes", effet: {}, rep: "Vous vous dirigez vers la forge." },
      { texte: "Participer au tournoi", suivant: "tournoi_prep", effet: { courage: +1 }, rep: "Vous vous inscrivez au tournoi." },
      { texte: "Voir la vieille dame", suivant: "vieille_dame", effet: { charisme: +1 }, rep: "Vous vous approchez." },
      { texte: "🐈 S'occuper du gros chat errant qui vous fixe", suivant: "poganou_rencontre", effet: {}, rep: "Un chat rondouillard vous observe avec un espoir non dissimulé." },
      { texte: "🥤 Tenter le bonneteau du bonimenteur", suivant: "village", effet: {}, rep: "— Allez, je tente ma chance au bonneteau.", minijeu: "bonneteau" },
      { texte: "💃 Monter sur une table et danser", suivant: "fin_danse", effet: { charisme: +1 }, rep: "Vous grimpez sur une table.", requiertIncomprehension: 6 },
      { texte: "🤷 Méditer profondément sur votre incompréhension du monde", suivant: "fin_incomprehension", effet: {}, rep: "Vous fixez le vide, transcendant.", requiertIncomprehension: 9 },
    ]
  },

  tournoi_prep: {
    id: "tournoi_prep", lieu: "Arène du Village",
    texte: [
      "L'arène est un champ avec des cordes. Une vingtaine de spectateurs. Un héraut avec une trompette.",
      "— Votre adversaire : Sir Gauvain le Prétentieux !",
      "Sir Gauvain entre. Il porte une armure dorée. Il salue la foule avec beaucoup trop d'enthousiasme.",
      "— Je participe depuis 15 ans, dit-il en vous serrant la main. J'ai jamais gagné. Cette année c'est la bonne.",
      "— Bonne chance.",
      "— À vous aussi. Vous allez en avoir besoin.",
      "Il dit ça avec un sourire. Il est pas antipathique en fait.",
    ],
    choix: [
      { texte: "Combattre Sir Gauvain", suivant: "COMBAT_tournoi_chevalier", effet: { courage: +2 }, rep: "Le héraut souffle dans sa trompette.", combat: true, combatId: "tournoi_chevalier" },
      { texte: "Se désister au dernier moment", suivant: "village", effet: { lachete: +3 }, rep: "— En fait j'ai un empêchement." },
    ]
  },

  tournoi_victoire: {
    id: "tournoi_victoire", lieu: "Arène du Village",
    texte: [
      "La foule applaudit. Timidement, parce qu'il y avait quand même pas grand monde.",
      "L'organisateur du tournoi s'approche. C'est un petit homme avec une grande moustache.",
      "— Bravo ! Le prix est... des informations sur le Graal !",
      "— Des informations.",
      "— Oui ! La grotte est à l'est de la forêt. Le gardien est poli mais il attend depuis longtemps.",
      "— C'est tout ?",
      "— On avait pas prévu de vrai prix. L'information c'est déjà bien.",
      "Sir Gauvain vous serre la main.",
      "— Bien joué. L'année prochaine je m'entraîne.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: { courage: +3 }, rep: "Vous repartez la tête haute.", item: "🎖️ Trophée du Tournoi (petite coupe)" },
    ]
  },

  bohort_vertu: {
    id: "bohort_vertu", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Bohort parle pendant 40 minutes. Tempérance, prudence, justice, force.",
      "Il cite des auteurs que vous n'avez jamais entendus. Il fait des diagrammes dans l'air.",
      "— Vous avez des questions ?",
      "— Une seule. Où est le Graal ?",
      "Bohort réfléchit.",
      "— Ça j'sais pas. Mais j'ai un chapitre sur la quête spirituelle si vous voulez.",
    ],
    choix: [
      { texte: "Prendre le traité", suivant: "foret", effet: { intelligence: +3 }, rep: "— Je le lirai en chemin.", item: "📜 Traité de la Vertu (47 pages)" },
      { texte: "Partir sans le traité", suivant: "foret", effet: { intelligence: +1 }, rep: "— Merci Bohort. C'était instructif." },
    ]
  },

  taverne: {
    id: "taverne", lieu: "Taverne du Sanglier Triste",
    texteRetour: ["Vous repoussez la porte de la Taverne du Sanglier Triste.", "L'odeur de cervoise et de ragoût douteux vous accueille comme une vieille amie.", "Vous connaissez déjà les lieux."],
    texte: [
      "La taverne s'appelle 'Le Sanglier Triste'. Le sanglier sur l'enseigne a effectivement l'air triste.",
      "— On a de la cervoise, du pain, et des ennuis. Qu'est-ce que je vous sers ?",
      "À une table dans le coin, un homme en cape sombre joue aux dés tout seul.",
      "Il vous fait signe de venir.",
      "Au fond, un vieil ivrogne marmonne dans sa barbe : — On raconte qu'un fou, jadis... il a sauvé la Bretagne rien qu'en montant danser sur une table. Faut avoir le cerveau bien embrumé pour oser un truc pareil. Hin hin.",
    ],
    choix: [
      { texte: "Commander de la cervoise", suivant: "taverne_cervoise", effet: { pv: +3 }, rep: "— De la cervoise. Et du pain.", cervoise: true },
      { texte: "Rejoindre l'homme à la cape sombre", suivant: "homme_cape", effet: {}, rep: "Vous vous approchez." },
      { texte: "🎲 Jouer aux dés avec Perceval", suivant: "taverne", effet: {}, rep: "— Allez, une partie de Sloubi !", minijeu: "des_perceval" },
      { texte: "🍖 Défier Karadoc à un concours de bouffe", suivant: "taverne", effet: {}, rep: "— Karadoc ! Concours de pâté, tout de suite !", minijeu: "concours_karadoc" },
      { texte: "Demander les ennuis", suivant: "taverne_ennuis", effet: { incomprehension: +1 }, rep: "— Les ennuis s'il vous plaît." },
    ]
  },

  taverne_cervoise: {
    id: "taverne_cervoise", lieu: "Taverne du Sanglier Triste",
    texteRetour: [
      "Vous reposez votre chope vide.",
      "Demetra vous observe d'un œil inquiet.",
      "— Vous tenez encore debout ? Impressionnant. Mais à votre place, je ralentirais...",
      "(⚠️ Trop de cervoises et l'aventure pourrait s'arrêter là — mais qui sait ce que vous découvrirez au fond de la chope ?)",
    ],
    texte: [
      "La cervoise est excellente.",
      "Le tavernier s'appuie contre le comptoir.",
      "— Vous cherchez le Graal ? On voit ça à la façon dont les gens mangent le pain.",
      "— Cette semaine ? Trois. La semaine dernière ? Six. C'est la saison.",
      "— Quelqu'un l'a trouvé ?",
      "— Pas encore. Mais y'a une grotte à l'est de la forêt. Ceux qui reviennent disent que le gardien veut qu'on soit poli.",
    ],
    choix: [
      { texte: "Repartir vers la forêt", suivant: "foret", effet: { pv: +2 }, rep: "Vous repartez. Vous vous sentez mieux." },
      { texte: "Commander une autre cervoise", suivant: "taverne_cervoise", effet: { lachete: +1 }, rep: "— Une autre.", cervoise: true },
      { texte: "Demander une chope à emporter pour la route", suivant: "taverne_emporter", effet: { incomprehension: +1 }, rep: "— Vous pouvez m'en mettre une pour la route ?" },
      { texte: "Discuter avec Demetra la serveuse", suivant: "demetra_intro", effet: { charisme: +1 }, rep: "— Vous travaillez ici depuis longtemps ?" },
    ]
  },

  taverne_emporter: {
    id: "taverne_emporter", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Une chope à emporter ? demande Demetra, perplexe.",
      "— Ouais. Pour la route.",
      "— On fait pas ça d'habitude. Mais bon, vous avez une tête de quelqu'un qui va en avoir besoin.",
      "Elle remplit une chope solide, la bouche avec un bout de cuir, et vous la tend.",
      "— Cervoise des Montagnes. La bonne. Pas celle qu'on sert aux touristes.",
      "— Merci, c'est gentil.",
      "— C'est 2 pièces. La gentillesse a ses limites.",
    ],
    choix: [
      { texte: "Empocher la chope et repartir", suivant: "foret", effet: { courage: +1 }, rep: "Vous rangez la chope dans votre sac.", item: "🍺 Chope de Cervoise (pour la route)" },
    ]
  },

  deuxieme_cervoise: {
    id: "deuxieme_cervoise", lieu: "Taverne du Sanglier Triste",
    texte: [
      "La deuxième est aussi bonne que la première.",
      "— C'était pas prévu, dit le tavernier.",
      "— Non.",
      "— Mais c'est mieux comme ça des fois.",
      "— Oui.",
      "Vous restez encore une heure. Le tavernier vous raconte sa vie. Elle est longue.",
      "Vous repartez. Grisou vous attendait patiemment. Il a mangé des fleurs.",
    ],
    choix: [
      { texte: "Discuter avec Demetra la serveuse", suivant: "demetra_intro", effet: { charisme: +1 }, rep: "— Au fait... vous travaillez ici depuis longtemps ?" },
      { texte: "Revenir au comptoir", suivant: "taverne_cervoise", effet: { pv: +2 }, rep: "Vous reposez votre chope.", item: "🍺 Deuxième Cervoise (c'était pas prévu)" },
      { texte: "Continuer vers la forêt", suivant: "foret", effet: { courage: +1, pv: +2 }, rep: "Vous repartez. Un peu tard." },
    ]
  },

  taverne_ennuis: {
    id: "taverne_ennuis", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Le tavernier vous regarde longuement.",
      "— Personne a jamais demandé les ennuis.",
      "— Eh bien.",
      "— C'est une métaphore.",
      "— Je sais.",
      "— Ah bon vous saviez ?",
      "— Non.",
      "Silence.",
      "— Je vais vous donner de la cervoise. C'est mieux.",
    ],
    choix: [
      { texte: "Boire sans poser d'autres questions", suivant: "foret", effet: { incomprehension: +1, pv: +2 }, rep: "Vous buvez. Sagement.", item: "🍺 Cervoise de la Sagesse" },
    ]
  },

  homme_cape: {
    id: "homme_cape", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Je savais que vous viendriez.",
      "— Ah bon ?",
      "— Non je dis ça à tout le monde. Ça impressionne.",
      "Il vous tend des dés.",
      "— On joue ? Si vous gagnez j'ai une information sur le Graal.",
      "Les dés ont l'air normal. L'homme moins.",
    ],
    choix: [
      { texte: "Jouer aux dés (combat)", suivant: "COMBAT_bandit", effet: {}, rep: "— Je joue.", combat: true, combatId: "bandit" },
      { texte: "Refuser et partir", suivant: "foret", effet: { lachete: +1 }, rep: "— Non merci." },
      { texte: "Lui demander l'information d'abord", suivant: "homme_cape_info", effet: { intelligence: +1 }, rep: "— Dites-moi d'abord ce que vous savez." },
    ]
  },

  homme_cape_info: {
    id: "homme_cape_info", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Si je vous dis l'information maintenant vous jouerez plus.",
      "— Exactement.",
      "— C'est malin.",
      "— Merci.",
      "— ...La grotte est gardée par un chevalier. Il attend quelqu'un de poli depuis 200 ans.",
      "— Pourquoi vous me dites ça ?",
      "— J'en ai marre de garder ce secret pour rien.",
    ],
    choix: [
      { texte: "Le remercier et partir", suivant: "foret", effet: { intelligence: +2 }, rep: "— Merci.", item: "💬 Info Confidentielle (grotte + gardien)" },
    ]
  },

  marchand_armes: {
    id: "marchand_armes", lieu: "Forge du Village",
    texte: [
      "Le forgeron est imposant. Bras comme des jambons.",
      "— Qu'est-ce que je vous forge ?",
      "Son catalogue : épées, haches, boucliers, et des cuillères.",
      "— Les cuillères c'est pour quoi ?",
      "— C'est ma passion. Je suis forgeron de vocation mais cuillèrier de cœur.",
      "Ses cuillères sont effectivement magnifiques.",
    ],
    choix: [
      { texte: "Acheter une épée renforcée", suivant: "village_depart", effet: { courage: +3 }, rep: "— Une épée.", item: "⚔️ Épée Renforcée du Forgeron" },
      { texte: "Acheter un bouclier", suivant: "village_depart", effet: { pv: +5 }, rep: "— Le bouclier.", item: "🛡️ Bouclier Solide" },
      { texte: "Acheter une cuillère", suivant: "village_depart", effet: { charisme: +3, incomprehension: +1 }, rep: "— Une cuillère.", item: "🥄 Cuillère Forgée à la Main (magnifique)" },
    ]
  },

  village_depart: {
    id: "village_depart", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Vous repartez. Grisou a mangé les fleurs de la vieille dame.",
      "La vieille dame vous regarde partir. Elle fait un signe de la main.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: {}, rep: "Vous prenez la direction de la forêt." },
    ]
  },

  vieille_dame: {
    id: "vieille_dame", lieu: "Jardin de la Vieille Dame",
    texte: [
      "La vieille dame vous sourit. Elle a l'air d'avoir cent ans et d'être très contente de ça.",
      "— Je vous attendais.",
      "— Ah bon ?",
      "— Non je dis ça à tout le monde. Ça fait mystérieux.",
      "Elle vous tend des biscuits.",
      "— Pour la route. Faits maison.",
      "— Vous savez quelque chose sur le Graal ?",
      "— Non. Mais j'ai des biscuits. C'est mieux.",
    ],
    choix: [
      { texte: "Demander pourquoi ce chat vous fixe avec dédain", suivant: "tsatsapi_rencontre", effet: {}, rep: "— Euh... Madame ? Votre chat. Il me juge, là, non ?" },
      { texte: "La remercier et repartir", suivant: "foret", effet: { pv: +4, charisme: +1 }, rep: "— Merci Madame.", item: "🍪 Biscuits de la Vieille Dame (excellent)" },
    ]
  },

  tsatsapi_rencontre: {
    id: "tsatsapi_rencontre", lieu: "Jardin de la Vieille Dame",
    texte: [
      "Sur le muret, une chatte noire au pelage impeccable vous observe. Ses yeux dorés vous détaillent de la tête aux pieds, avec l'air de ne pas être impressionnée du tout.",
      "— Ah, ELLE, soupire la vieille dame. C'est Tsatsapi. Tsatsapi l'Intouchable. Un cadeau de Merlin. Enfin, 'cadeau'... il me l'a refilée parce qu'il la supportait plus.",
      "La chatte prend la parole. Oui, elle parle. — 'La supportait plus'. Quelle vulgarité. Disons plutôt que Merlin n'était pas à la hauteur de ma conversation. Comme la plupart des gens.",
      "— Elle parle ?! vous exclamez-vous.",
      "— Malheureusement, dit la vieille dame. Sans arrêt. Et elle critique tout. Ma cuisine, mon jardin, ma façon de respirer.",
      "Tsatsapi vous toise : — Vous. Le prétendu héros. Vous partez à la quête du Graal avec CE niveau de préparation ? C'est presque touchant. Comme un chaton qui attaque une botte de foin.",
      "— Prenez-la, vous supplie la vieille dame. Par pitié. Elle vous portera chance. Ou pas. Mais elle partira d'ici.",
      "La chatte saute élégamment sur votre épaule sans vous demander votre avis.",
      "— C'est décidé, annonce-t-elle. Je vous adopte. Vous constituez un divertissement acceptable. Ne me décevez pas trop vite. Et n'espérez JAMAIS me caresser. Personne n'y touche. D'où mon nom.",
    ],
    choix: [
      { texte: "Accepter ce familier insupportable", suivant: "foret", effet: { charisme: +2, intelligence: +1 }, rep: "— Bon... bienvenue, je suppose ?", item: "🐱 Tsatsapi l'Intouchable", reput: { loyaute: +1 } },
      { texte: "Refuser poliment (fuir tant qu'il est encore temps)", suivant: "foret", effet: { lachete: +1 }, rep: "— Non merci, j'ai déjà assez de problèmes.", },
    ]
  },

  montagne: {
    id: "montagne", lieu: "Le Pied de la Montagne",
    texteRetour: ["Vous revoilà au pied de la montagne.", "Le vent souffle toujours aussi fort. Vous savez déjà ce qui vous attend là-haut."],
    texte: [
      "La montagne est plus haute que prévu.",
      "Un ermite est assis sur un rocher. Longue barbe. Regard qui a tout vu.",
      "— Chevalier. Vous cherchez le Graal.",
      "— Comment vous savez ?",
      "— Tous les gens qui passent ici cherchent le Graal ou ont pris le mauvais chemin.",
      "— Et moi c'est lequel ?",
      "Il vous regarde enfin.",
      "— Les deux probablement.",
    ],
    choix: [
      { texte: "Demander son aide poliment", suivant: "ermite_aide", effet: { intelligence: +2 }, rep: "— Pouvez-vous m'aider, s'il vous plaît ?", moral: +1 },
      { texte: "Escalader sans lui parler", suivant: "montagne_haut", effet: { courage: +2 }, rep: "Vous commencez à escalader." },
      { texte: "S'asseoir avec l'ermite en silence", suivant: "ermite_assis", effet: { charisme: +2 }, rep: "Vous vous asseyez à côté." },
      { texte: "Lui demander pourquoi il vit ici", suivant: "ermite_vie", effet: { incomprehension: +1 }, rep: "— Pourquoi vous vivez sur un rocher ?" },
    ]
  },

  ermite_aide: {
    id: "ermite_aide", lieu: "Le Pied de la Montagne",
    texte: [
      "— Le Graal n'est pas dans la montagne.",
      "— Ah.",
      "— Il est dans une grotte. Par la forêt.",
      "— Et vous étiez là pourquoi alors ?",
      "— J'aime la montagne. C'est silencieux.",
      "— Je suis désolé de vous déranger.",
      "— Non vous l'êtes pas.",
      "— Non je le suis pas.",
      "Un moment de compréhension mutuelle passe entre vous.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { intelligence: +1 }, rep: "— Merci.", item: "🏔️ Sagesse de l'Ermite" },
    ]
  },

  ermite_assis: {
    id: "ermite_assis", lieu: "Le Pied de la Montagne",
    texte: [
      "Vous vous asseyez. L'ermite ne dit rien.",
      "Cinq minutes. Dix minutes. Le silence est agréable.",
      "— C'est bien le silence, dit l'ermite enfin.",
      "— Oui.",
      "Quinze minutes de plus.",
      "— Le Graal est dans une grotte par la forêt, dit-il.",
      "— Merci.",
      "— De rien.",
      "C'était la meilleure pause de votre vie.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { pv: +5, charisme: +2 }, rep: "Vous repartez requinqué.", item: "☮️ Paix Intérieure (temporaire)" },
    ]
  },

  ermite_vie: {
    id: "ermite_vie", lieu: "Le Pied de la Montagne",
    texte: [
      "L'ermite réfléchit.",
      "— J'étais chevalier. Comme vous.",
      "— Et ?",
      "— Et j'ai cherché le Graal pendant 30 ans.",
      "— Vous l'avez pas trouvé.",
      "— Non. Mais j'ai trouvé ce rocher. Et c'est pas mal.",
      "Il regarde la vue. Elle est effectivement remarquable.",
      "— La grotte est à l'est de la forêt. Allez-y. Revenez pas dans 30 ans vous asseoir sur un rocher.",
      "— Je promets rien.",
      "— C'est honnête.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { intelligence: +2, courage: +1 }, rep: "Vous repartez avec une nouvelle perspective.", item: "🪨 Histoire de l'Ermite (instructive)" },
    ]
  },

  montagne_haut: {
    id: "montagne_haut", lieu: "Sommet de la Montagne",
    texte: [
      "Vous escaladez pendant deux heures.",
      "Le sommet est magnifique. Vous voyez toute la Bretagne.",
      "Vous voyez aussi que le Graal n'est clairement pas là.",
      "Il y a juste un aigle. L'aigle vous regarde.",
      "— Je cherche le Graal, vous lui dites.",
      "L'aigle s'envole sans répondre.",
      "En redescendant vous croisez l'ermite.",
      "— C'était à l'est de la forêt, il dit sans lever les yeux.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { courage: +3 }, rep: "— Au moins j'ai essayé." },
    ]
  },

  village_hante: {
    id: "village_hante", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "En traversant la forêt vous tombez sur un village abandonné.",
      "Les maisons sont vides. Des herbes folles partout. Un silence étrange.",
      "Puis vous entendez quelque chose.",
      "Un gémissement. Une silhouette floue.",
      "Un spectre vous regarde depuis la fenêtre d'une maison.",
      "— Enfin quelqu'un, dit-il d'une voix caverneuse. Ça fait 300 ans que j'attends.",
    ],
    choix: [
      { texte: "Parler au spectre", suivant: "spectre_dialogue", effet: { charisme: +1 }, rep: "— Bonsoir. Je peux vous aider ?" },
      { texte: "Combattre le spectre sans pitié", suivant: "COMBAT_spectre", effet: { courage: +2 }, rep: "Vous dégainez.", combat: true, combatId: "spectre", moral: -1 },
      { texte: "Fuir du village hanté", suivant: "foret", effet: { lachete: +3 }, rep: "Vous repartez très vite.", suivant_combat: "foret" },
    ]
  },

  spectre_dialogue: {
    id: "spectre_dialogue", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "Le spectre sort de la maison. Il traverse le mur. Il a l'air gêné d'avoir fait ça.",
      "— Désolé. Vieille habitude.",
      "— C'est quoi votre histoire ?",
      "— J'étais boulanger. En 220 de notre ère. J'ai brûlé un pain. Le client était mage.",
      "— ...Il vous a maudit pour un pain brûlé ?",
      "— C'était un pain au levain. Apparemment très précieux.",
      "— Et la malédiction c'est quoi exactement ?",
      "— Hanter ce village jusqu'à ce que quelqu'un me demande sincèrement pardon pour ce pain.",
      "Silence.",
      "— Je suis sincèrement désolé pour ce pain, vous dites.",
      "Le spectre vous regarde. Quelque chose change dans son expression.",
    ],
    choix: [
      { texte: "S'excuser sincèrement pour le pain", suivant: "spectre_libere", effet: { charisme: +4 }, rep: "— Je suis vraiment, sincèrement désolé pour ce pain.", moral: +2 },
      { texte: "Lui dire que c'est ridicule", suivant: "spectre_vexe", effet: { incomprehension: +2 }, rep: "— 300 ans pour un pain ? C'est disproportionné non ?" },
    ]
  },

  spectre_libere: {
    id: "spectre_libere", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "Le spectre s'illumine littéralement.",
      "— Merci. Vraiment. 300 ans c'est long.",
      "Il commence à se dissoudre dans une lumière dorée.",
      "— Pour vous remercier... la grotte que vous cherchez. Elle est à l'est. Passez par le vieux chêne.",
      "— Comment vous savez que je cherche une grotte ?",
      "— Je hante la région depuis 300 ans. Je sais tout.",
      "— Logique.",
      "Il disparaît complètement. Le village redevient juste un village abandonné.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: { charisme: +2, intelligence: +2 }, rep: "Vous repartez. Vous vous sentez bien.", item: "✨ Bénédiction du Spectre Libéré" },
    ]
  },

  spectre_vexe: {
    id: "spectre_vexe", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "Le spectre se raidit.",
      "— Disproportionné ? C'était un pain au LEVAIN.",
      "— Oui mais 300 ans...",
      "— Vous avez déjà fait un pain au levain ? C'est des heures de travail. Des semaines de culture du levain.",
      "— Non mais...",
      "— Non. Exactement. Alors taisez-vous.",
      "Il repart dans sa maison en traversant le mur, cette fois sans s'excuser.",
    ],
    choix: [
      { texte: "S'excuser et recommencer", suivant: "spectre_dialogue", effet: { lachete: +1 }, rep: "— Attendez. Je suis désolé. Vraiment." },
      { texte: "Partir", suivant: "foret", effet: { incomprehension: +1 }, rep: "Vous partez. Le spectre ne regardera plus vers la fenêtre pendant un moment." },
    ]
  },

  foret: {
    id: "foret", lieu: "La Forêt de Brocéliande",
    texteRetour: ["Vous retournez dans la Forêt de Brocéliande.", "Les arbres tordus n'ont pas bougé. Vous reconnaissez les sentiers que vous avez déjà empruntés."],
    texte: [
      "La forêt est sombre, dense, et franchement oppressante.",
      "Un druide surgit de derrière un arbre.",
      "— Halt ! Pour passer cette forêt, vous devez répondre à trois questions !",
      "— D'accord.",
      "— Première : votre nom. Deuxième : votre quête.",
      "Vous répondez.",
      "— Troisième question : quelle est la vitesse de vol d'une hirondelle chargée d'une noix de coco ?",
    ],
    choix: [
      { texte: "\"Africaine ou européenne ?\"", suivant: "druide_impressionne", effet: { intelligence: +3 }, rep: "— Une hirondelle africaine ou européenne ?" },
      { texte: "Répondre n'importe quoi avec confiance", suivant: "druide_bluff", effet: { charisme: +2 }, rep: "— 42 kilomètres par heure. Facilement." },
      { texte: "Lui demander si c'est vraiment utile", suivant: "druide_wtf", effet: { incomprehension: +2 }, rep: "— C'est quoi le rapport avec la forêt ?" },
      { texte: "Chanter pour passer (barde uniquement)", suivant: "druide_barde", effet: { charisme: +3 }, rep: "Vous sortez votre luth et commencez à jouer.", classeRequise: "barde" },
      { texte: "Lancer un sort (mage uniquement)", suivant: "druide_mage", effet: { incomprehension: +2 }, rep: "Vous marmonnez une incantation.", classeRequise: "mage" },
      { texte: "Entendre un fracas de bagarre dans les fourrés", suivant: "elferades_intro", effet: { courage: +1 }, rep: "Vous vous approchez du bruit." },
    ],
    randomEvent: true
  },

  // ===== ELFERADES, LE NAIN TUEUR D'ELFES =====
  elferades_intro: {
    id: "elferades_intro", lieu: "La Forêt de Brocéliande",
    texte: [
      "Vous écartez les fourrés. Un spectacle étrange vous attend.",
      "Un nain trapu, barbe tressée, armure cabossée, est assis sur un tas de... cadavres d'elfes.",
      "Il astique tranquillement une épée magnifique qui brille d'un éclat surnaturel.",
      "C'est Excalibur. Aucun doute possible.",
      "— Ah, un visiteur ! grogne le nain. Elferades, pour vous servir. Tueur d'elfes professionnel.",
      "— Vous... vous avez tué tous ces elfes ?",
      "— Ouaip. Et celui-là — il pointe un elfe particulièrement bien habillé — il avait CETTE épée sur lui. Du gâchis, un elfe avec une si belle lame.",
      "— Cette épée, c'est Excalibur. L'épée du Roi Arthur.",
      "— J'en ai rien à carrer de qui c'est le roi. Moi je l'ai looté sur un cadavre. Loi du butin.",
    ],
    choix: [
      { texte: "Lui proposer de l'acheter", suivant: "elferades_achat", effet: { charisme: +2 }, rep: "— Je peux vous l'acheter ?" },
      { texte: "Le combattre pour récupérer Excalibur", suivant: "elferades_combat_intro", effet: { courage: +3 }, rep: "— Cette épée appartient à Camelot. Rendez-la.", moral: +1 },
      { texte: "Le convaincre que cette épée est maudite", suivant: "elferades_ruse", effet: { intelligence: +3 }, rep: "— Vous savez que cette épée est maudite, au moins ?" },
      { texte: "Le laisser tranquille (tant pis pour Excalibur)", suivant: "foret", effet: { lachete: +1 }, rep: "— Bon. Bonne continuation dans le... massacre d'elfes." },
    ]
  },

  elferades_achat: {
    id: "elferades_achat", lieu: "La Forêt de Brocéliande",
    texte: [
      "— L'acheter ? Le nain éclate de rire. Avec quoi ? Vos beaux yeux ?",
      "— J'ai... euh...",
      "— Je rigole. Écoutez, cette épée me sert à rien, elle est trop classe pour un nain comme moi. Elle attire l'attention.",
      "Il vous la tend, puis la retient au dernier moment.",
      "— Par contre, un conseil gratuit : un truc aussi voyant, ça finit toujours par revenir vous mordre. Demandez à l'elfe.",
      "Il désigne le cadavre bien habillé.",
      "— Lui aussi il était fier de la porter. Regardez où ça l'a mené.",
      "Il vous tend Excalibur pour de bon.",
    ],
    choix: [
      { texte: "Prendre Excalibur et remercier Elferades", suivant: "foret", effet: { charisme: +2, courage: +2 }, rep: "— Merci. Et... évitez les elfes mages.", item: "⚔️ Excalibur (récupérée sur Elferades)" },
    ]
  },

  elferades_ruse: {
    id: "elferades_ruse", lieu: "La Forêt de Brocéliande",
    texte: [
      "— Maudite ? Le nain plisse les yeux.",
      "— Très maudite. Cette épée rend fou quiconque la garde trop longtemps. Regardez l'elfe : il la gardait, il est mort.",
      "— ...Il est mort parce que je l'ai tué, nuance.",
      "— Détail. La malédiction vous pousse à faire des choix mortels. Comme provoquer un nain tueur d'elfes.",
      "Elferades réfléchit, gratte sa barbe.",
      "— Mouais. J'avoue qu'elle me file un peu la chair de poule la nuit. Tenez, débarrassez-m'en.",
      "Il vous balance Excalibur avec un soulagement évident.",
      "— Et si elle vous rend fou, c'est votre problème, pas le mien.",
    ],
    choix: [
      { texte: "Attraper Excalibur au vol", suivant: "foret", effet: { intelligence: +3 }, rep: "Vous récupérez l'épée habilement.", item: "⚔️ Excalibur (extorquée par la ruse)" },
    ]
  },

  elferades_combat_intro: {
    id: "elferades_combat_intro", lieu: "La Forêt de Brocéliande",
    texte: [
      "— La rendre ? Elferades se lève, faisant craquer ses articulations.",
      "— J'ai tué douze elfes pour cette épée. Enfin, je les aurais tués de toute façon, mais quand même.",
      "Il empoigne une hache à deux mains, un sourire mauvais sous sa barbe.",
      "— Si vous la voulez, faudra me passer sur le corps. Comme l'elfe. Sauf que moi je me laisse pas faire.",
      "Le nain se met en garde. C'est un adversaire trapu mais redoutable.",
    ],
    choix: [
      { texte: "⚔️ Affronter Elferades", suivant: "elferades_victoire", effet: { courage: +3 }, rep: "— Soit. En garde, le nain !", combat: true, combatId: "elferades" },
    ]
  },

  elferades_victoire: {
    id: "elferades_victoire", lieu: "La Forêt de Brocéliande",
    texte: [
      "Elferades s'effondre sur son tas d'elfes, vaincu mais beau joueur.",
      "— Pas mal... pas mal du tout pour un grand dadais.",
      "Il vous lance Excalibur avec un grognement de respect.",
      "— Tenez. Vous l'avez méritée. Au moins vous, vous vous battez, contrairement aux elfes qui geignent.",
      "Il se relève en grimaçant, ramasse son sac d'oreilles d'elfes (ne demandez pas).",
      "— Allez, dégagez avant que je change d'avis. Et dites bonjour à votre roi de ma part. Ou pas. M'en fous.",
    ],
    choix: [
      { texte: "Récupérer Excalibur et repartir", suivant: "foret", effet: { courage: +3 }, rep: "Vous brandissez Excalibur, victorieux.", item: "⚔️ Excalibur (gagnée au combat contre Elferades)" },
    ]
  },

  druide_barde: {
    id: "druide_barde", lieu: "La Forêt de Brocéliande", debloque: ["lac"],
    texte: [
      "Vous jouez. Le druide vous écoute.",
      "Puis il grimace.",
      "— C'est... particulier.",
      "— C'est de l'art.",
      "— C'est surtout faux.",
      "— L'art c'est subjectif.",
      "Le druide réfléchit longuement.",
      "— Passez. Mais ne jouez plus ici. Les arbres sont sensibles.",
    ],
    choix: [
      { texte: "Passer en promettant de ne plus jouer", suivant: "lac", effet: { charisme: +1 }, rep: "— Promis." },
    ]
  },

  druide_mage: {
    id: "druide_mage", lieu: "La Forêt de Brocéliande", debloque: ["lac"],
    texte: [
      "Vous marmonnez une incantation.",
      "Il se passe quelque chose.",
      "Pas ce que vous vouliez, mais quelque chose.",
      "Un pigeon mort tombe du ciel.",
      "Le druide le regarde. Vous le regardez.",
      "— C'était censé être quoi ?",
      "— ...Une boule de feu.",
      "— Ah.",
      "Silence.",
      "— Passez. Ça m'a assez diverti.",
    ],
    choix: [
      { texte: "Passer rapidement", suivant: "lac", effet: { incomprehension: +1 }, rep: "Vous passez pendant que le druide regarde encore le pigeon." },
    ]
  },

  druide_impressionne: {
    id: "druide_impressionne", lieu: "La Forêt de Brocéliande", debloque: ["lac"],
    texte: [
      "Le druide s'arrête net.",
      "— En 40 ans... personne n'avait jamais...",
      "Il s'assoit par terre.",
      "— Passez. Passez juste.",
      "Merlin passe à côté du druide, lui tapote l'épaule, et disparaît.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { intelligence: +1 }, rep: "Vous passez, assez fier.", item: "📜 Bénédiction du Druide Décontenancé" },
    ]
  },

  druide_bluff: {
    id: "druide_bluff", lieu: "La Forêt de Brocéliande", debloque: ["lac"],
    texte: [
      "— 42 kilomètres par heure.",
      "— Oui.",
      "— Avec une confiance...",
      "— Merci.",
      "— ...qui m'a presque convaincu.",
      "— Tout le monde ment un peu.",
      "— C'est triste comme vision du monde.",
      "Il s'écarte quand même.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { charisme: +1 }, rep: "Vous continuez." },
    ]
  },

  druide_wtf: {
    id: "druide_wtf", lieu: "La Forêt de Brocéliande", debloque: ["lac"],
    texte: [
      "— C'est... une question traditionnelle.",
      "— Mais quel rapport avec la forêt ?",
      "— Y'en a pas vraiment. C'est pour l'ambiance.",
      "— Pour l'ambiance.",
      "— Les gens s'attendent à une question bizarre.",
      "— Passez. Vous m'avez ruiné le moment.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { incomprehension: +1 }, rep: "Vous passez. Le druide a l'air triste." },
    ]
  },

  lac: {
    id: "lac", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texteRetour: ["Vous revenez au bord du Lac Sacré.", "L'eau est toujours aussi calme et mystérieuse. Le passage vers la grotte est déjà ouvert."],
    texte: [
      "Le Lac Sacré est magnifique. Des reflets dorés. Des brumes mystiques.",
      "Une main surgit des eaux. Elle tient une épée.",
      "Puis une tête apparaît. La Dame du Lac.",
      "— Ah non. C'est l'épée ça, pas le Graal. Vous cherchez le Graal ?",
      "— Oui.",
      "— C'est dans la grotte là-bas.",
      "Elle montre une grotte à 50 mètres.",
      "— On aurait pu faire ça par courrier.",
      "— C'est plus mystique en vrai.",
    ],
    choix: [
      { texte: "Remercier la Dame du Lac", suivant: "merlin_epreuve", effet: { charisme: +1 }, rep: "— Merci Madame." },
      { texte: "Lui demander un peu d'eau pure du lac", suivant: "dame_eau_pure", effet: { intelligence: +1 }, rep: "— Je pourrais avoir un peu de votre eau ?", moral: +1 },
      { texte: "Lui demander si elle a vu Merlin", suivant: "dame_merlin", effet: { intelligence: +1 }, rep: "— Vous avez vu Merlin ?" },
      { texte: "Lui demander comment c'est, la vie dans un lac", suivant: "dame_vie", effet: { charisme: +1 }, rep: "— C'est comment, de vivre là-dedans ?" },
      { texte: "Prendre l'épée aussi", suivant: "prend_epee", effet: { courage: +2 }, rep: "— Je prends l'épée tant qu'on y est.", item: "⚔️ Excalibur (prise sans autorisation)" },
      { texte: "Tenter de séduire la Dame du Lac", suivant: "dame_romance", effet: { charisme: +1 }, rep: "— Vous êtes... vous êtes vraiment belle." },
    ]
  },

  dame_eau_pure: {
    id: "dame_eau_pure", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "— De l'eau de mon lac ? La Dame du Lac semble touchée qu'on demande au lieu de se servir.",
      "— S'il vous plaît. On sait jamais, ça peut servir.",
      "— Vous avez raison. Cette eau est pure. Bénie par des siècles de silence et de poissons curieux.",
      "Elle remplit une petite fiole d'une eau cristalline qui brille faiblement.",
      "— Tenez. De l'eau pure du Lac Sacré. Gardez-la précieusement, elle ne se trouve nulle part ailleurs.",
      "— Merci beaucoup.",
      "— Revenez me voir un jour. Sans forcément vouloir quelque chose, cette fois.",
    ],
    choix: [
      { texte: "Ranger la fiole et aller vers la grotte", suivant: "merlin_epreuve", effet: { charisme: +2 }, rep: "Vous rangez la fiole avec soin.", item: "💧 Eau Pure du Lac Sacré" },
    ]
  },

  dame_merlin: {
    id: "dame_merlin", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "Elle soupire.",
      "— Il est passé ce matin. En courant. Il hurlait quelque chose sur une prophétie.",
      "— Laquelle ?",
      "— Il courait trop vite.",
      "— C'est souvent comme ça ?",
      "— Depuis 200 ans. Il court dans tous les sens.",
      "— Ça doit être épuisant à regarder.",
      "— Vous avez aucune idée.",
    ],
    choix: [
      { texte: "La laisser à ses pensées et aller vers la grotte", suivant: "merlin_epreuve", effet: { charisme: +1 }, rep: "— Bon courage Madame." },
    ]
  },

  dame_vie: {
    id: "dame_vie", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "La Dame du Lac vous regarde.",
      "— 200 ans exactement.",
      "— Et... c'est comment ?",
      "— Humide.",
      "— C'est tout ?",
      "— Et froid. Et les poissons. Les poissons sont curieux. Trop curieux.",
      "— Vous avez jamais pensé à sortir ?",
      "— J'ai une mission. Une épée à garder. Un lac à hanter.",
      "— Et si la mission était finie ?",
      "Elle s'arrête. Regarde vers l'horizon.",
      "— J'y avais pas pensé.",
      "Un silence passe. Important.",
      "— Allez chercher votre Graal. Et revenez me voir après.",
    ],
    choix: [
      { texte: "Promettre de revenir et aller vers la grotte", suivant: "merlin_epreuve", effet: { charisme: +3 }, rep: "— Je reviendrai. Promis.", item: "💙 Confiance de la Dame du Lac" },
    ]
  },

  prend_epee: {
    id: "prend_epee", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "Vous prenez Excalibur.",
      "— C'est l'épée du Roi.",
      "— Je sais.",
      "— Vous êtes pas le Roi.",
      "— Je sais aussi.",
      "— Donc vous comprenez le problème.",
      "— Je vais la rendre après.",
      "— Tout le monde dit ça.",
      "Vous allez à la grotte avec Excalibur. Ridicule ET puissant.",
    ],
    choix: [
      { texte: "Continuer vers la grotte", suivant: "merlin_epreuve", effet: { courage: +2 }, rep: "Vous brandissez Excalibur. Personne regarde." },
    ]
  },

  grotte: {
    id: "grotte", lieu: "La Grotte du Graal",
    texteRetour: ["Vous pénétrez à nouveau dans la Grotte du Graal.", "Toujours aussi sombre, toujours aussi humide. Vous avancez, plus assuré que la première fois."],
    texte: [
      "La grotte est immense, bien plus que prévu. Vous avancez longtemps dans le noir.",
      "Au fond, sur un piédestal illuminé par un rayon de lumière divine...",
      "Il y a le Graal.",
      "Devant le piédestal, un chevalier en armure noire se dresse, immense.",
      "— Halte. Je garde le Graal depuis 200 ans.",
      "— Je viens le chercher pour le Roi Arthur.",
      "— Tout le monde dit ça. Trois cents avant vous ont dit ça.",
      "Il croise les bras.",
      "— Le Graal ne se donne pas. Il se mérite. Montrez-moi qui vous êtes.",
    ],
    choix: [
      { texte: "\"Oui s'il vous plaît, je vous le demande poliment\"", suivant: "gardien_test_politesse", effet: { charisme: +2 }, rep: "— S'il vous plaît. Je vous le demande avec respect." },
      { texte: "Le défier en combat", suivant: "COMBAT_chevalier_noir", effet: { courage: +3 }, rep: "— Alors battons-nous !", combat: true, combatId: "chevalier_noir" },
      { texte: "Lui proposer de sortir prendre l'air", suivant: "gardien_promenade", effet: { intelligence: +2, charisme: +2 }, rep: "— Vous voulez pas sortir un peu d'abord ?" },
      { texte: "Lui montrer vos trophées de quête", suivant: "gardien_trophees", effet: { intelligence: +1 }, rep: "— Regardez tout ce que j'ai accompli pour arriver ici." },
      { texte: "Lui demander s'il sait vraiment pourquoi il garde ça", suivant: "gardien_existentiel", effet: { intelligence: +2 }, rep: "— Vous savez au moins pourquoi vous gardez ce Graal ?" },
      { texte: "Cuisiner quelque chose (cuisinier uniquement)", suivant: "grotte_cuisinier", effet: { charisme: +4 }, rep: "Vous sortez vos ustensiles.", classeRequise: "cuisinier" },
    ]
  },

  gardien_test_politesse: {
    id: "gardien_test_politesse", lieu: "La Grotte du Graal",
    texte: [
      "Le gardien vous observe longuement.",
      "— Vous êtes poli. C'est rare. C'est bien.",
      "— Merci.",
      "— Mais la politesse seule ne suffit plus. Trop de gens ont été polis sans rien valoir.",
      "Il dégaine une épée gigantesque.",
      "— Le vrai gardien du Graal, ce n'est pas moi. C'est ce qui se cache derrière cette porte.",
      "Une porte de pierre s'ouvre dans un grondement.",
      "— Si vous voulez le Graal, affrontez le Gardien Ultime. Moi je ne fais que l'accueil.",
    ],
    choix: [
      { texte: "Franchir la porte vers le Gardien Ultime", suivant: "boss_intro", effet: { courage: +2 }, rep: "Vous avancez vers la porte." },
    ]
  },

  gardien_trophees: {
    id: "gardien_trophees", lieu: "La Grotte du Graal",
    texte: [
      "Vous étalez vos trophées de quête devant le gardien.",
      "Il les examine un par un.",
      "— Vous avez fait du chemin. Vraiment.",
      "— Alors je peux prendre le Graal ?",
      "— Non. Mais vous avez prouvé que vous êtes digne d'affronter le vrai gardien.",
      "Une porte de pierre s'ouvre derrière lui.",
      "— Le Gardien Ultime vous attend. Bonne chance. Vous en aurez besoin.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { courage: +1 }, rep: "Vous franchissez la porte." },
    ]
  },

  boss_retry: {
    id: "boss_retry", lieu: "Le Sanctuaire du Graal",
    texte: [
      "Vous reprenez vos esprits. Gérard flotte toujours là, patient.",
      "— Reposez-vous un instant, dit-il. J'ai tout mon temps. Littéralement.",
      "Vous récupérez vos forces. Vos blessures se referment.",
      "— Prêt à réessayer ? Pas de honte à perdre contre 1000 ans d'expérience.",
      "Vous vous relevez, PV au maximum, prêt pour un nouvel assaut.",
    ],
    choix: [
      { texte: "Réaffronter Gérard (PV restaurés)", suivant: "graal_final", effet: { courage: +1 }, rep: "— Cette fois, c'est la bonne !", combat: true, combatId: "gardien_ultime" },
      { texte: "Faire une pause et revenir plus tard", suivant: "retour_sortie_grotte", effet: { lachete: +1 }, rep: "— Laissez-moi reprendre des forces dehors." },
    ]
  },

  retour_sortie_grotte: {
    id: "retour_sortie_grotte", lieu: "L'Entrée de la Grotte",
    texte: [
      "Vous sortez prendre l'air. Le soleil fait du bien.",
      "Gérard vous a dit que vous pouviez revenir quand vous voulez.",
      "Vous pouvez vous reposer, puis retourner l'affronter.",
    ],
    choix: [
      { texte: "Retourner affronter Gérard", suivant: "boss_retry", effet: { courage: +1 }, rep: "Vous retournez dans le sanctuaire." },
      { texte: "Retourner au menu principal", suivant: "MENU", effet: {}, rep: "" },
    ]
  },

  boss_intro: {
    id: "boss_intro", lieu: "Le Sanctuaire du Graal",
    texte: [
      "La salle derrière la porte est gigantesque. Des colonnes anciennes. Une lumière dorée venue de nulle part.",
      "Au centre, une silhouette encapuchonnée flotte au-dessus du sol.",
      "Elle se retourne lentement.",
      "— Encore un chercheur de Graal, dit une voix d'outre-tombe.",
      "Le capuchon tombe.",
      "C'est... un vieil homme parfaitement normal. Avec des lunettes. Et un cardigan.",
      "— Bonjour. Je suis le Gardien Ultime. Gérard, pour les intimes.",
      "— ...Gérard ?",
      "— Oui. C'est moins impressionnant que prévu, je sais. Mais je garde le vrai Graal depuis 1000 ans. Et je ne le cède à personne sans un véritable affrontement.",
      "Il lève les mains. La salle se met à trembler.",
      "— Montrez-moi votre valeur. Pour de vrai cette fois.",
    ],
    choix: [
      { texte: "Affronter Gérard, le Gardien Ultime", suivant: "graal_final", effet: { courage: +3 }, rep: "— Très bien Gérard. En garde !", combat: true, combatId: "gardien_ultime" },
      { texte: "Tenter de raisonner Gérard", suivant: "boss_raison", effet: { intelligence: +2 }, rep: "— Attendez. On peut pas juste... discuter ?" },
    ]
  },

  boss_raison: {
    id: "boss_raison", lieu: "Le Sanctuaire du Graal",
    texte: [
      "— Discuter ? dit Gérard.",
      "— Oui. Vous gardez ça depuis 1000 ans. Vous êtes pas fatigué ?",
      "Gérard baisse les mains.",
      "— ...Si. Terriblement.",
      "— Alors pourquoi continuer ?",
      "— Parce que personne n'a jamais demandé. Tout le monde veut juste se battre.",
      "Il soupire.",
      "— Mais les règles sont les règles. Je ne peux céder le Graal qu'à quelqu'un qui me vainc. C'est magique. C'est contraignant. C'est mal pensé, je sais.",
      "— Et si je vous bats vraiment ?",
      "— Alors vous êtes libre. Et moi aussi. Battez-vous bien.",
    ],
    choix: [
      { texte: "Affronter Gérard pour le libérer", suivant: "graal_final", effet: { charisme: +3, courage: +2 }, rep: "— Alors je vais vous libérer, Gérard. En garde !", combat: true, combatId: "gardien_ultime" },
    ]
  },

  graal_final: {
    id: "graal_final", lieu: "Le Sanctuaire du Graal",
    texte: [
      "Gérard s'effondre à genoux, vaincu mais souriant.",
      "— Enfin... enfin quelqu'un d'assez fort.",
      "La lumière dorée s'intensifie.",
      "Le vrai Graal apparaît sur un autel. Il est bien plus beau que la copie de l'entrée.",
      "— Prenez-le, dit Gérard. Vous l'avez mérité. Vraiment mérité.",
      "Il commence à se dissoudre dans la lumière, libéré après 1000 ans.",
      "— Et dites à Arthur... dites-lui que Gérard le salue.",
      "Il disparaît dans un sourire paisible.",
      "Vous prenez le vrai Graal. Il est chaud, vivant, presque vibrant.",
      "Vous l'avez. Le véritable Saint Graal.",
    ],
    choix: [
      { texte: "Rentrer à Camelot en héros", suivant: "graal_trouve", effet: { courage: +3, charisme: +3 }, rep: "Vous sortez de la grotte, le Graal en main.", item: "🏆 LE VRAI SAINT GRAAL" },
    ]
  },

  grotte_cuisinier: {
    id: "grotte_cuisinier", lieu: "La Grotte du Graal",
    texte: [
      "Vous sortez vos ustensiles de votre sac.",
      "Le gardien vous regarde.",
      "— Qu'est-ce que vous faites ?",
      "— Je cuisine. Vous avez mangé quoi depuis 200 ans ?",
      "Long silence.",
      "— Des... des baies. Des champignons.",
      "— 200 ans de champignons et de baies.",
      "— Oui.",
      "— Asseyez-vous.",
      "Vous cuisinez avec ce que vous avez dans votre sac. Ça sent bon dans la grotte.",
      "Le gardien mange. Il ne dit rien pendant un long moment.",
      "— C'est la première vraie nourriture depuis... je sais plus.",
      "Il vous regarde différemment.",
      "— Vous savez cuisiner. C'est plus que la plupart. Je vais vous ouvrir la porte du vrai gardien.",
      "Il se lève, repu pour la première fois depuis 200 ans.",
      "— Le Gardien Ultime garde le vrai Graal. Mais il sera moins coriace si vous lui apportez à manger aussi. Tenez.",
      "Il ouvre la porte de pierre.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { charisme: +3, pv: +5 }, rep: "Vous avancez, vos ustensiles prêts.", item: "🍲 Repas pour le Gardien Ultime" },
    ]
  },



  gardien_promenade: {
    id: "gardien_promenade", lieu: "La Grotte du Graal",
    texte: [
      "— Prendre l'air.",
      "— Ouais. Depuis 200 ans vous avez pas vu le ciel.",
      "Le gardien baisse sa garde, touché.",
      "— Vous êtes... vous êtes la première personne gentille depuis longtemps.",
      "Vous sortez tous les deux. Il voit le lac, la forêt, le ciel. Il pleure.",
      "— Merci. Vraiment. Je vais vous aider.",
      "— M'aider ?",
      "— Le vrai Graal est gardé par le Gardien Ultime. Mais je vais vous ouvrir la porte. Et vous donner un conseil : il déteste se battre. Mais les règles l'y obligent.",
      "Il ouvre la porte de pierre.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { charisme: +3, pv: +5 }, rep: "Vous avancez, le cœur léger.", item: "🤝 Gratitude du Gardien" },
    ]
  },

  gardien_existentiel: {
    id: "gardien_existentiel", lieu: "La Grotte du Graal",
    texte: [
      "— Je... je sais pas.",
      "— Vous savez pas.",
      "— On m'a dit 'garde ça'. J'ai obéi. Depuis 200 ans.",
      "— Personne est revenu vérifier ?",
      "— Non. Et honnêtement je suis qu'un intermédiaire. Le vrai Graal est plus loin.",
      "Il s'écarte, presque soulagé de parler à quelqu'un.",
      "— Derrière cette porte. Le Gardien Ultime. Lui il garde le vrai depuis 1000 ans. Moi à côté je suis un débutant.",
      "Il ouvre la porte de pierre.",
      "— Allez-y. Et si vous le battez, vous nous libérez tous les deux.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { intelligence: +3 }, rep: "Vous franchissez la porte.", item: "💭 Confidence du Gardien" },
    ]
  },

  graal_trouve: {
    id: "graal_trouve", lieu: "La Route du Retour",
    texte: [
      "Vous tenez le Graal.",
      "Il brille. Il est chaud dans vos mains.",
      "Grisou vous attend. Il a l'air légèrement impressionné.",
      "Sur la route du retour, vous croisez Merlin qui court toujours.",
      "Il s'arrête. Voit le Graal.",
      "— Ah. Vous l'avez trouvé.",
      "— Oui.",
      "— Bien. J'avais une prophétie là-dessus mais je l'avais perdue.",
      "Il repart en courant.",
    ],
    choix: [
      { texte: "Rentrer à Camelot triomphalement", suivant: "graal_village_heros", effet: { courage: +2 }, rep: "Vous galopez vers Camelot." },
    ]
  },

  graal_village_heros: {
    id: "graal_village_heros", lieu: "Le Village — Sur le chemin du retour",
    texte: [
      "Sur le chemin, la nouvelle vous précède. On a vu le Graal briller à l'horizon.",
      "Quand vous traversez le village, quelque chose d'incroyable se produit.",
      "Les gens sortent de leurs maisons. D'abord un, puis dix, puis tous.",
      "— C'EST LUI ! C'est le chevalier qui a trouvé le Graal !",
      "Un enfant court à côté de Grisou en agitant un petit drapeau qu'il a fait lui-même.",
      "La vieille dame de la taverne pleure de joie. Le forgeron lève son marteau en signe de respect.",
      "— On y croyait plus ! crie quelqu'un. Mille ans qu'on cherchait, et VOUS l'avez fait !",
      "Des pétales de fleurs pleuvent depuis les fenêtres. On scande votre nom.",
      "Pour la première fois depuis le début de cette quête absurde... vous vous sentez vraiment un héros.",
    ],
    choix: [
      { texte: "Saluer la foule humblement", suivant: "graal_village_humble", effet: { charisme: +3 }, rep: "Vous saluez, le cœur gonflé.", item: "🎖️ Acclamations du Village" },
      { texte: "Lever le Graal bien haut", suivant: "graal_village_triomphe", effet: { courage: +3, charisme: +2 }, rep: "Vous brandissez le Graal vers le ciel." },
      { texte: "Chercher un visage en particulier dans la foule", suivant: "graal_village_crush", effet: { charisme: +2 }, rep: "Vos yeux cherchent quelqu'un...", requiertRomance: true },
    ]
  },

  graal_village_humble: {
    id: "graal_village_humble", lieu: "Le Village",
    texte: [
      "Vous descendez de Grisou et serrez les mains tendues.",
      "— C'est pas grand-chose, dites-vous. N'importe qui aurait pu...",
      "— NON ! coupe un vieux paysan. Personne d'autre l'a fait. Vous, si.",
      "Un groupe d'enfants vous regarde avec des étoiles dans les yeux.",
      "— Quand je serai grand, je serai chevalier comme vous ! dit l'un d'eux.",
      "Vous réalisez que vous êtes devenu un modèle. Une légende vivante.",
      "Ça fait quelque chose. Quelque chose de bon.",
    ],
    choix: [
      { texte: "Reprendre la route vers Camelot", suivant: "retour_kaamelott", effet: { charisme: +2 }, rep: "Vous repartez, porté par leur affection." },
    ]
  },

  graal_village_triomphe: {
    id: "graal_village_triomphe", lieu: "Le Village",
    texte: [
      "Vous brandissez le Graal vers le ciel. La lumière du soleil le traverse.",
      "La foule explose en acclamations. C'est un moment de gloire pure.",
      "— LE GRAAL ! LE GRAAL ! scande le village entier.",
      "Un barde improvise déjà une chanson sur vos exploits. Elle est mauvaise, mais sincère.",
      "— Y'aura une statue ! crie le forgeron. Je la ferai moi-même !",
      "— Pitié, pas une statue, murmurez-vous. Mais au fond, ça vous touche.",
      "Ce jour restera gravé dans la mémoire du village pour des générations.",
    ],
    choix: [
      { texte: "Reprendre la route, porté par la gloire", suivant: "retour_kaamelott", effet: { courage: +2, charisme: +3 }, rep: "Vous repartez en triomphe.", item: "🗿 Promesse d'une Statue" },
    ]
  },

  graal_village_crush: {
    id: "graal_village_crush", lieu: "Le Village",
    texte: [
      "Au milieu de la foule en liesse, vos yeux cherchent une personne en particulier.",
      "Et vous la trouvez. Là, au fond, qui vous regarde avec une fierté silencieuse.",
      "Pas besoin de mots. Vos regards se croisent par-dessus la foule.",
      "Un sourire. Un hochement de tête. 'Je savais que tu y arriverais', semble dire ce regard.",
      "Dans tout ce vacarme de gloire, c'est ce seul regard qui compte vraiment pour vous.",
    ],
    choix: [
      { texte: "Garder ce moment précieux et rentrer", suivant: "retour_kaamelott", effet: { charisme: +3 }, rep: "Vous emportez ce regard avec vous.", item: "💗 Un regard dans la foule" },
    ]
  },

  retour_kaamelott: {
    id: "retour_kaamelott", lieu: "La Salle de la Table Ronde",
    texte: [
      "Vous entrez dans la Salle de la Table Ronde.",
      "Tout le monde est là. Arthur lève les yeux.",
      "Vous posez le Graal sur la table.",
      "Silence.",
      "Lancelot le regarde. Perceval se lève pour mieux voir. Bohort chuchote.",
      "Léodagan croise les bras. Le Père Blaise prend des notes frénétiquement.",
      "Arthur prend le Graal. Le retourne dans tous les sens.",
      "— C'est le Graal.",
      "— Oui Sire.",
      "— Alors... on fait quoi maintenant avec ?",
      "— ...J'avais pas pensé à ça.",
      "Tout le monde se regarde. Personne n'a pensé à ça.",
    ],
    choix: [
      { texte: "🗡️ Rendre Excalibur à Arthur", suivant: "rendre_excalibur", effet: { charisme: +3 }, rep: "— Sire, j'ai aussi récupéré ceci au Lac.", requiertObjet: "Excalibur", moral: +3 },
      { texte: "😈 Garder Excalibur pour vous", suivant: "garder_excalibur", effet: { lachete: +2 }, rep: "— Excalibur ? Quelle Excalibur ? *cache l'épée dans son dos*", requiertObjet: "Excalibur", moral: -2 },
      { texte: "💕 Faire ses adieux avant de partir", suivant: "ch1_adieux", effet: {}, rep: "— Avant de partir... j'ai quelqu'un à voir.", requiertRomance: true },
      { texte: "Voir la fin du Chapitre 1", suivant: "FIN", effet: {}, rep: "" },
      { texte: "▶ Continuer vers le Chapitre 2", suivant: "CHAPITRE_2", effet: {}, rep: "" },
    ],
  },

  // ===== SCÈNE D'ADIEUX (fin de romance Ch1, varie selon affection) =====
  ch1_adieux: {
    id: "ch1_adieux", lieu: "Camelot — Avant le grand départ",
    texte: [
      "La quête du Graal est terminée. Mais quelque chose vous retient encore à Camelot.",
      "Avant de partir vers ce qui vous attend, il y a une personne que vous devez voir.",
      "Une dernière fois. Pour mettre des mots sur ce qui n'en a pas encore.",
    ],
    choix: [
      { texte: "💕 Retrouver Demetra à la taverne", suivant: "adieux_demetra", effet: {}, rep: "— Demetra...", requiertAffectionQui: "demetra" },
      { texte: "💧 Retourner au Lac voir la Dame", suivant: "adieux_dame", effet: {}, rep: "— Une dernière visite au Lac...", requiertAffectionQui: "dameLac" },
      { texte: "👑 Revoir Guenièvre en secret", suivant: "adieux_gueni", effet: {}, rep: "— Majesté, un dernier mot...", requiertAffectionQui: "guenievre" },
      { texte: "Finalement, partir sans un mot", suivant: "retour_kaamelott", effet: { incomprehension: +1 }, rep: "Vous décidez de garder ça pour vous." },
    ]
  },

  adieux_demetra: {
    id: "adieux_demetra", lieu: "Taverne du Sanglier Triste",
    texte: [
      "La taverne est presque vide. Demetra essuie le comptoir, comme toujours.",
      "Quand elle vous voit, elle s'arrête net.",
      "— Vous partez. Je le vois à votre tête.",
      "— Comment vous savez ?",
      "— Vous avez la tête de quelqu'un qui vient dire au revoir. J'en ai vu, des têtes comme ça.",
      "Elle pose son torchon. Un silence.",
      "— Alors. C'est le moment où vous me faites une promesse que vous tiendrez pas ?",
      "— Non. C'est le moment où je vous dis que vous comptez. Vraiment.",
      "Demetra vous regarde, et pour une fois, son sourire moqueur disparaît.",
      "— ...Revenez vivant. C'est tout ce que je demande. Pas de promesse. Juste : revenez.",
      "Elle glisse quelque chose dans votre main. Un petit médaillon usé.",
      "— C'était à ma mère. Pour vous porter chance. Vous me le rendrez. En personne.",
    ],
    choix: [
      { texte: "L'embrasser avant de partir", suivant: "adieux_demetra_fin", effet: { charisme: +3, courage: +2 }, rep: "Vous l'embrassez. Le monde disparaît un instant.", coeur: { qui: "demetra", points: 3 } },
      { texte: "Serrer le médaillon et promettre du regard", suivant: "adieux_demetra_fin", effet: { charisme: +2 }, rep: "Vous fermez la main sur le médaillon.", coeur: { qui: "demetra", points: 2 } },
    ]
  },

  adieux_demetra_fin: {
    id: "adieux_demetra_fin", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Allez, filez, dit Demetra en se détournant pour cacher ses yeux.",
      "— Demetra...",
      "— Filez j'ai dit ! Avant que je change d'avis et que je vous attache à une chaise.",
      "Vous sortez de la taverne, le médaillon contre votre cœur.",
      "Quelque chose a changé. Vous avez maintenant une raison de plus de revenir vivant.",
    ],
    choix: [
      { texte: "Partir, le cœur plein", suivant: "retour_kaamelott", effet: { courage: +3 }, rep: "", item: "💝 Médaillon de Demetra" },
    ]
  },

  adieux_dame: {
    id: "adieux_dame", lieu: "Le Lac Sacré",
    texte: [
      "Le Lac est calme sous la lune. La Dame du Lac émerge en silence.",
      "— Tu es revenu. Avant de partir loin.",
      "— Je ne pouvais pas m'en aller sans vous voir.",
      "— Personne ne revient jamais au Lac. On vient prendre l'épée, et on oublie celle qui la garde.",
      "Elle s'approche du bord, plus près qu'elle ne l'a jamais fait.",
      "— Mais toi, tu es revenu. Juste pour moi.",
      "— Je tiendrai ma promesse. Un jour, je vous libérerai de ce lac.",
      "— Je sais. C'est pour ça que... tiens.",
      "Elle vous tend une goutte d'eau du lac, solidifiée en une perle scintillante.",
      "— Un fragment de moi. Pour que tu n'oublies pas. Et pour que je sois avec toi, où que tu ailles.",
    ],
    choix: [
      { texte: "Promettre solennellement de revenir", suivant: "adieux_dame_fin", effet: { charisme: +3, courage: +1 }, rep: "— Je reviendrai. Et je vous rendrai libre.", coeur: { qui: "dameLac", points: 3 } },
      { texte: "Toucher sa main une dernière fois", suivant: "adieux_dame_fin", effet: { charisme: +2 }, rep: "Vos doigts effleurent les siens, froids et doux.", coeur: { qui: "dameLac", points: 3 } },
    ]
  },

  adieux_dame_fin: {
    id: "adieux_dame_fin", lieu: "Le Lac Sacré",
    texte: [
      "— Va maintenant, dit la Dame. Avant que je ne te demande de rester.",
      "Elle commence à s'enfoncer dans l'eau.",
      "— Et chevalier ? Sois prudent. Le destin qui t'attend est plus sombre que tu ne le crois.",
      "Sur ces mots énigmatiques, elle disparaît sous la surface.",
      "Vous gardez la perle scintillante. Elle est tiède, étrangement vivante.",
    ],
    choix: [
      { texte: "Repartir vers votre destin", suivant: "retour_kaamelott", effet: { charisme: +2, intelligence: +1 }, rep: "", item: "💧 Perle de la Dame du Lac" },
    ]
  },

  adieux_gueni: {
    id: "adieux_gueni", lieu: "Les Appartements de la Reine",
    texte: [
      "Vous rejoignez Guenièvre en secret, à la nuit tombée. C'est risqué. Très risqué.",
      "— Vous êtes fou de venir ici, murmure-t-elle. Si on vous trouve...",
      "— Je pars demain. Je ne pouvais pas partir sans vous voir.",
      "Elle ferme la porte derrière vous. Son visage trahit un combat intérieur.",
      "— Vous savez que c'est impossible. Je suis la Reine. Arthur est mon époux. Et vous...",
      "— Je sais. Je sais tout ça.",
      "— Alors pourquoi vous êtes là ?",
      "— Parce que parfois, savoir que c'est impossible n'empêche pas de ressentir.",
      "Un long silence. Guenièvre s'approche, pose une main sur votre joue.",
      "— Si les choses étaient différentes... si j'étais juste une femme, et vous juste un homme...",
    ],
    choix: [
      { texte: "\"Dans une autre vie, peut-être.\"", suivant: "adieux_gueni_fin", effet: { charisme: +3, intelligence: +1 }, rep: "— Dans une autre vie. Je vous aurais trouvée avant lui.", coeur: { qui: "guenievre", points: 3 } },
      { texte: "L'embrasser, conscient du danger", suivant: "adieux_gueni_fin", effet: { courage: +3, lachete: -1 }, rep: "Vous l'embrassez. Un baiser interdit, volé au destin.", coeur: { qui: "guenievre", points: 4 } },
    ]
  },

  adieux_gueni_fin: {
    id: "adieux_gueni_fin", lieu: "Les Appartements de la Reine",
    texte: [
      "Guenièvre recule, le souffle court.",
      "— Partez. Maintenant. Avant que je ne fasse quelque chose que nous regretterons tous les deux.",
      "— Majesté...",
      "— Et chevalier... revenez de votre quête. Le royaume a besoin de vous. Et moi aussi, même si je ne le dirai jamais à voix haute.",
      "Elle vous tend un ruban de soie, discrètement.",
      "— Gardez ceci. Sous votre armure. Près du cœur. Personne ne doit le voir.",
      "Vous quittez les appartements royaux comme une ombre, le ruban caché contre vous.",
    ],
    choix: [
      { texte: "Disparaître dans la nuit", suivant: "retour_kaamelott", effet: { charisme: +2, courage: +1 }, rep: "", item: "🎗️ Ruban secret de Guenièvre" },
    ]
  },

  garder_excalibur: {
    id: "garder_excalibur", lieu: "La Salle de la Table Ronde",
    texte: [
      "Vous décidez de garder Excalibur. Après tout, vous l'avez bien méritée.",
      "Vous quittez Camelot, l'épée légendaire à la ceinture, plutôt fier de vous.",
      "Mais à peine sorti des remparts, le ciel s'assombrit d'un coup.",
      "Un grondement sourd monte du sol. Les nuages tournoient. Une colonne d'eau jaillit de nulle part.",
      "La Dame du Lac apparaît, gigantesque, projetée dans le ciel, le regard flamboyant de fureur.",
      "— TU AS GARDÉ. MON. ÉPÉE.",
      "— Euh. C'est-à-dire que—",
      "— J'ai gardé cette lame mille ans ! Mille ans dans l'humidité ! Et toi tu la fauches comme une vulgaire fourchette ?!",
      "— Pour ma défense, un nain l'avait déjà fauchée avant—",
      "— JE M'EN FICHE DU NAIN ! Tu n'es qu'un voleur ingrat ! Que la malédiction des eaux te poursuive !",
      "Un éclair vous frappe. Vous sentez quelque chose se... dérégler en vous. Excalibur grésille, boudeuse.",
      "La Dame replonge dans son lac en claquant la surface comme une porte. Vous voilà maudit. Mais riche d'une épée.",
    ],
    choix: [
      { texte: "Partir avec Excalibur (et la malédiction)", suivant: "FIN", effet: { courage: +1, incomprehension: +2, charisme: -3 }, rep: "Vous filez avant qu'elle revienne.", item: "🌊 Colère de la Dame du Lac (malédiction)" },
      { texte: "▶ Continuer vers le Chapitre 2 (maudit)", suivant: "CHAPITRE_2", effet: { courage: +1, incomprehension: +2, charisme: -3 }, rep: "Vous partez, Excalibur grésillante au côté.", item: "🌊 Colère de la Dame du Lac (malédiction)" },
    ],
  },

  rendre_excalibur: {
    id: "rendre_excalibur", lieu: "La Salle de la Table Ronde",
    texte: [
      "Vous tendez Excalibur à Arthur.",
      "Un silence solennel tombe sur la Table Ronde.",
      "— Vous... vous aviez Excalibur ? dit Arthur, stupéfait.",
      "— Je l'ai prise au Lac. Je voulais vous la rendre.",
      "Arthur saisit l'épée. Elle brille d'un éclat nouveau dans sa main.",
      "— Personne n'avait jamais rendu quelque chose volontairement à Camelot.",
      "Léodagan en lâche sa chope. Bohort essuie une larme. Le Père Blaise note furieusement.",
      "— C'est... c'est un geste noble, dit Arthur, ému. Vous êtes un vrai chevalier.",
      "Vous gagnez le respect de toute la Table Ronde. Mais vous perdez une arme puissante.",
    ],
    choix: [
      { texte: "Voir la fin du Chapitre 1", suivant: "FIN", effet: { charisme: +2 }, rep: "", item: "🏅 Respect de la Table Ronde", retireExcalibur: true },
      { texte: "▶ Continuer vers le Chapitre 2", suivant: "CHAPITRE_2", effet: { charisme: +2 }, rep: "", item: "🏅 Respect de la Table Ronde", retireExcalibur: true },
    ],
  },

  // ===== ROMANCE DEMETRA (TAVERNE) =====
  demetra_intro: {
    id: "demetra_intro", lieu: "Taverne du Sanglier Triste",
    texteMemoire: {
      cle: "demetra",
      texte: [
        "Demetra vous reconnaît immédiatement.",
        "— Ah, c'est encore vous.",
        "— Bonjour Demetra.",
        "— Vous revenez toujours pas avec le Graal je parie.",
        "— ...Pas encore.",
        "— Évidemment. Allez, qu'est-ce que je vous sers cette fois ?",
        "Mais elle a un sourire un peu plus chaleureux que la première fois.",
      ]
    },
    texte: [
      "Demetra pose son torchon. Elle a un sourire en coin et l'air de quelqu'un qui en a vu d'autres.",
      "— Depuis dix ans. J'ai vu passer trois cents chevaliers en quête du Graal.",
      "— Et alors ?",
      "— Alors aucun l'a trouvé. Mais beaucoup ont trouvé le fond de leur chope.",
      "Elle vous regarde avec une lueur amusée.",
      "— Vous avez l'air différent. Ou alors c'est la lumière. C'est probablement la lumière.",
    ],
    choix: [
      { texte: "Tenter une approche charmeuse", suivant: "demetra_drague", effet: { charisme: +1 }, rep: "— Peut-être que je reviendrai vous le raconter, ce Graal." },
      { texte: "Rester professionnel", suivant: "demetra_pro", effet: { intelligence: +1 }, rep: "— Vous auriez des infos sur cette grotte ?" },
      { texte: "Lui offrir une chope", suivant: "demetra_chope", effet: { charisme: +2 }, rep: "— Je vous offre un verre ?" },
    ]
  },

  demetra_drague: {
    id: "demetra_drague", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Me le raconter ? dit Demetra.",
      "— Oui. Autour d'un verre. Quand je serai un héros.",
      "Elle vous regarde longuement.",
      "Puis elle éclate de rire.",
      "— Vous savez combien de fois j'ai entendu ça cette semaine ?",
      "— ...Beaucoup ?",
      "— Quatre. Et on est mardi.",
      "Mais elle sourit quand même. Un vrai sourire, cette fois.",
      "— Bon. Vous, vous avez quelque chose. Je sais pas quoi. Revenez me voir. Pas pour le Graal. Juste... revenez.",
      "Lancelot, accoudé au bar, lève sa chope d'un air complice.",
      "— Bien joué, murmure-t-il. Moi j'ai jamais osé.",
    ],
    choix: [
      { texte: "\"Je reviendrai. C'est promis.\"", suivant: "foret", effet: { charisme: +2 }, rep: "— Je reviendrai. Promis.", coeur: { qui: "demetra", points: 2 }, debloque: ["lac"], item: "💕 Promesse à Demetra" },
      { texte: "Lui demander son prénom en entier", suivant: "demetra_prenom", effet: { charisme: +1 }, rep: "— Au fait... Demetra comment ?", coeur: { qui: "demetra", points: 1 } },
      { texte: "Battre en retraite, gêné", suivant: "foret", effet: { lachete: +1 }, rep: "— Bon. Je... je vais y aller.", debloque: ["lac"] },
    ]
  },

  demetra_prenom: {
    id: "demetra_prenom", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Demetra comment ? répète-t-elle.",
      "— Oui. Vous avez bien un nom de famille.",
      "— Personne me l'a jamais demandé.",
      "Elle pose son torchon, surprise.",
      "— Demetra de Broceli. Mon père tenait cette taverne avant moi. Et son père avant lui.",
      "— C'est une belle lignée.",
      "— C'est une lignée de gens qui servent à boire à des chevaliers qui partent mourir. Mais merci.",
      "Elle vous regarde différemment maintenant. Comme si vous étiez la première personne à la voir vraiment.",
    ],
    choix: [
      { texte: "\"Je trouve que c'est un beau métier.\"", suivant: "foret", effet: { charisme: +3 }, rep: "— Servir les gens, les écouter... c'est noble.", coeur: { qui: "demetra", points: 3 }, debloque: ["lac"], item: "💕 Demetra vous a remarqué" },
    ]
  },

  demetra_pro: {
    id: "demetra_pro", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Direct. J'aime bien.",
      "Demetra se penche.",
      "— La grotte est à l'est. Mais avant y'a Merlin qui bloque le passage avec une de ses énigmes débiles.",
      "— Merlin ?",
      "— Ouais. Il s'ennuie. Il fait passer des tests à tout le monde.",
      "— Et le gardien ?",
      "— Pointilleux. Faut arriver préparé. Les mains vides ça marche pas.",
      "Elle vous fait un clin d'œil.",
      "— Et si vous revenez vivant, payez-moi un verre.",
    ],
    choix: [
      { texte: "La remercier et partir", suivant: "foret", effet: { intelligence: +3, charisme: +1 }, rep: "— Merci Demetra. Vraiment.", coeur: { qui: "demetra", points: 1 }, debloque: ["lac"], item: "💬 Tuyau de Demetra" },
    ]
  },

  demetra_chope: {
    id: "demetra_chope", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Demetra accepte la chope. Elle s'assoit en face de vous.",
      "— Un chevalier qui offre un verre à la serveuse. C'est nouveau.",
      "Vous discutez. Elle est drôle, vive, et connaît tous les ragots du royaume.",
      "— Vous savez que la Reine fait tourner le pays toute seule pendant qu'Arthur cherche sa coupe ?",
      "— On me l'a dit.",
      "— Et que Lancelot est amoureux d'elle depuis des années mais ose rien dire ?",
      "— ...Non ça je savais pas.",
      "— Voilà. Maintenant vous savez. Buvez.",
      "C'est un bon moment. Simple. Humain. Elle rit à vos blagues, même les mauvaises.",
    ],
    choix: [
      { texte: "Rester encore un peu avec elle", suivant: "demetra_moment", effet: { charisme: +2 }, rep: "— On est bien là, non ?", coeur: { qui: "demetra", points: 2 } },
      { texte: "Trinquer et partir le cœur léger", suivant: "foret", effet: { charisme: +2, pv: +3 }, rep: "— À la vôtre, Demetra.", coeur: { qui: "demetra", points: 1 }, debloque: ["lac"], item: "🍻 Souvenir d'un bon moment", cervoise: true },
    ]
  },

  demetra_moment: {
    id: "demetra_moment", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Vous restez. La taverne se vide peu à peu.",
      "Demetra souffle les bougies une à une, sauf celle de votre table.",
      "— Faut que je ferme, dit-elle. Mais... restez encore une minute.",
      "Elle s'assoit près de vous. Très près.",
      "— Vous allez partir chercher ce Graal demain. Et peut-être mourir.",
      "— Probablement, oui.",
      "— Alors promettez-moi un truc. Revenez. Même sans le Graal. Revenez juste.",
      "Vos regards se croisent. Le moment dure.",
    ],
    choix: [
      { texte: "\"Je reviendrai pour vous, Demetra.\"", suivant: "demetra_complicite", effet: { charisme: +3, courage: +2 }, rep: "— Je reviendrai. Pour vous.", coeur: { qui: "demetra", points: 4 }, debloque: ["lac"], item: "❤️ Le cœur de Demetra" },
      { texte: "Sourire sans rien promettre", suivant: "foret", effet: { incomprehension: +1 }, rep: "Vous souriez, sans un mot.", coeur: { qui: "demetra", points: 1 }, debloque: ["lac"] },
    ]
  },

  demetra_complicite: {
    id: "demetra_complicite", lieu: "Taverne du Sanglier Triste", debloque: ["lac"],
    texte: [
      "Demetra vous regarde un long moment, puis éclate d'un petit rire.",
      "— Vous savez que vous êtes le premier chevalier qui me promet de revenir POUR moi, et pas pour ma cervoise ?",
      "— C'est si rare que ça ?",
      "— Vous n'imaginez pas. Ils passent, ils boivent, ils repartent sauver le monde. Aucun ne se retourne.",
      "Elle attrape un ruban dans ses cheveux et le glisse dans votre paume.",
      "— Tenez. Comme ça, même au bout du monde, vous aurez une raison de vous retourner.",
      "— Je le garderai sur moi.",
      "— Vous avez intérêt. Sinon je viens vous chercher, et croyez-moi, vous voulez pas ça.",
      "Son sourire dit le contraire. Elle adorerait venir vous chercher.",
    ],
    choix: [
      { texte: "Ranger le ruban près du cœur et partir", suivant: "foret", effet: { charisme: +2, courage: +1 }, rep: "Vous glissez le ruban contre votre cœur.", coeur: { qui: "demetra", points: 2 }, item: "🎀 Ruban de Demetra" },
    ]
  },

  // ===== IVRESSE - GAME OVER =====
  trop_bourre: {
    id: "trop_bourre", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Vous commandez votre quatrième cervoise.",
      "C'est... c'est une de trop.",
      "La taverne tourne. Demetra a maintenant trois visages. Tous souriants.",
      "— Je crois que ça suffit, dit-elle. Les trois.",
      "Vous tentez de vous lever pour partir à la quête.",
      "Vous vous rasseyez immédiatement.",
      "— Le Graal... vous marmonnez. Le Graal m'attend...",
      "— Le Graal attendra demain, dit Demetra en vous retirant la chope.",
      "Vous posez votre tête sur la table.",
      "Le lendemain, vous vous réveillez avec un mal de crâne carabiné et Arthur qui a déjà envoyé quelqu'un d'autre.",
      "GAME OVER — Vous avez sombré à la taverne. Le Graal restera un mystère, mais la cervoise était bonne.",
    ],
    choix: [
      { texte: "↩️ Reprendre la veille (avant la cervoise de trop)", suivant: "village", effet: {}, rep: "" },
      { texte: "Recommencer (et boire moins)", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "neutre"
  },

  // ===== ROMANCE DAME DU LAC =====
  dame_romance: {
    id: "dame_romance", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "— Vous êtes... vous êtes vraiment belle, vous dites. Dans la brume. Avec l'épée.",
      "La Dame du Lac vous regarde.",
      "— Je suis dans l'eau depuis 200 ans. Je suis fripée comme un vieux parchemin.",
      "— Non mais... la lumière...",
      "— C'est toujours la lumière avec vous les chevaliers.",
      "Mais elle sourit légèrement.",
      "— Écoutez. Vous êtes gentil. Mais je suis une entité mystique liée à ce lac pour l'éternité.",
      "— Et si quelqu'un trouvait un moyen de vous libérer ?",
      "Elle s'arrête. Pour la première fois en 200 ans, quelqu'un dit ça sérieusement.",
      "— ...Personne n'a jamais proposé ça.",
    ],
    choix: [
      { texte: "\"Je trouverai un moyen. Promis.\"", suivant: "merlin_epreuve", effet: { charisme: +2 }, rep: "— Je vous libérerai. Je le jure.", coeur: { qui: "dameLac", points: 4 }, item: "💧 Promesse à la Dame du Lac" },
      { texte: "Lui demander son histoire", suivant: "dame_histoire", effet: { intelligence: +1 }, rep: "— Comment vous êtes-vous retrouvée ici ?", coeur: { qui: "dameLac", points: 2 } },
      { texte: "Partir vers la grotte, un peu gêné", suivant: "merlin_epreuve", effet: { incomprehension: +1 }, rep: "— Bon. Je... oui. Le Graal.", coeur: { qui: "dameLac", points: 1 }, item: "💧 Sourire de la Dame du Lac" },
    ]
  },

  dame_histoire: {
    id: "dame_histoire", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "La Dame du Lac émerge un peu plus. Elle ne l'avait pas fait depuis longtemps.",
      "— J'étais une femme normale. Il y a très longtemps. Une magicienne.",
      "— Et ?",
      "— Et j'ai accepté de garder Excalibur. 'Juste le temps de trouver le bon roi', m'avait-on dit.",
      "— Laissez-moi deviner. Le bon roi n'est jamais venu.",
      "— Arthur est venu. Il a pris l'épée. Et il est reparti. Et moi je suis restée. On m'a oubliée ici.",
      "Sa voix tremble un peu.",
      "— 200 ans à regarder des chevaliers passer. À tous les aider. Et aucun ne s'est demandé si moi, j'allais bien.",
      "— Moi je me le demande.",
      "Elle vous regarde, et quelque chose change dans ses yeux.",
    ],
    choix: [
      { texte: "\"Vous méritez d'être libre. Je vous le promets.\"", suivant: "dame_clairdelune", effet: { charisme: +3, courage: +1 }, rep: "— Je vous libérerai de ce lac. Coûte que coûte.", coeur: { qui: "dameLac", points: 4 }, item: "❤️ Le cœur de la Dame du Lac" },
    ]
  },

  dame_clairdelune: {
    id: "dame_clairdelune", lieu: "Le Lac Sacré", debloque: ["grotte"],
    texte: [
      "La Dame du Lac s'approche du bord. La lune se reflète sur l'eau noire.",
      "— Vous savez ce qui me manque le plus, après deux siècles ?",
      "— Dites-moi.",
      "— La chaleur. Le soleil sur la peau. La main de quelqu'un dans la mienne.",
      "Elle tend lentement sa main hors de l'eau, paume ouverte, hésitante.",
      "Vous comprenez ce qu'elle demande sans qu'elle ait à le dire.",
    ],
    choix: [
      { texte: "Prendre sa main, malgré le froid de l'eau", suivant: "merlin_epreuve", effet: { charisme: +3, courage: +2 }, rep: "Vous prenez sa main. Elle est glacée, mais elle se réchauffe doucement dans la vôtre.", coeur: { qui: "dameLac", points: 3 } },
      { texte: "Lui promettre que bientôt, elle sentira le soleil", suivant: "merlin_epreuve", effet: { charisme: +2, intelligence: +1 }, rep: "— Bientôt. Je vous le jure. Vous sentirez le soleil, et ma main ne vous lâchera pas.", coeur: { qui: "dameLac", points: 3 } },
    ]
  },

  // ===== EPREUVE DE MERLIN (avant la grotte) =====
  merlin_epreuve: {
    id: "merlin_epreuve", lieu: "L'Entrée de la Grotte",
    texte: [
      "Devant la grotte, une silhouette agitée fait les cent pas.",
      "C'est Merlin. Il s'arrête net en vous voyant.",
      "— AH ! Enfin quelqu'un ! Vous tombez bien.",
      "— Vous gardez la grotte ?",
      "— Non. Enfin oui. Enfin... je m'ennuyais. Alors j'ai décidé de faire passer une épreuve à quiconque veut entrer.",
      "— Quelle épreuve ?",
      "— Une énigme ! La plus retorse que j'aie jamais conçue !",
      "Il se racle la gorge solennellement.",
      "— 'Je parle sans bouche, j'entends sans oreilles, je n'ai pas de corps, mais je prends vie avec le vent.' Qu'est-ce que c'est ?",
    ],
    choix: [
      { texte: "\"Un écho\"", suivant: "merlin_reussi", effet: { intelligence: +3 }, rep: "— Un écho." },
      { texte: "\"Un fantôme\"", suivant: "merlin_rate", effet: { incomprehension: +1 }, rep: "— Un fantôme ?" },
      { texte: "\"Vous, quand vous parlez pour rien dire\"", suivant: "merlin_vexe", effet: { charisme: +2 }, rep: "— Vous, quand vous parlez pour rien dire ?" },
      { texte: "Tenter de passer en force pendant qu'il réfléchit", suivant: "merlin_force", effet: { courage: +2, lachete: -1 }, rep: "Vous tentez de filer discrètement." },
    ]
  },

  merlin_reussi: {
    id: "merlin_reussi", lieu: "L'Entrée de la Grotte",
    texte: [
      "Merlin se fige.",
      "— ...Un écho.",
      "— Oui.",
      "— C'est... c'est exact.",
      "Il a l'air sincèrement déçu.",
      "— Personne trouve jamais. J'avais préparé tout un speech sur l'échec.",
      "— Désolé.",
      "— Non, non, c'est bien. C'est rafraîchissant. Allez-y. Le gardien vous attend.",
      "Il s'écarte, puis se ravise.",
      "— Attention par contre. Le gardien est devenu très exigeant. Il en a marre des gens mal préparés.",
    ],
    choix: [
      { texte: "🧙 \"Vous en avez d'autres, des énigmes ?\"", suivant: "merlin_reussi", effet: { intelligence: +1 }, rep: "— Allez, balancez vos meilleures devinettes !", minijeu: "enigmes_merlin" },
      { texte: "Entrer dans la grotte", suivant: "grotte", effet: { intelligence: +2 }, rep: "Vous entrez, confiant.", item: "🧙 Respect de Merlin" },
    ]
  },

  merlin_rate: {
    id: "merlin_rate", lieu: "L'Entrée de la Grotte",
    texte: [
      "— Un fantôme ? répète Merlin.",
      "— ...Oui ?",
      "— Non.",
      "Il a l'air ravi.",
      "— ENFIN ! Quelqu'un qui se trompe ! J'ai préparé un speech !",
      "Il déroule un parchemin de deux mètres.",
      "— 'L'échec n'est que le premier pas vers...'",
      "— C'était un écho c'est ça ?",
      "— ...Oui. Mais laissez-moi finir mon speech.",
      "Vous l'écoutez pendant dix minutes. Il est très investi.",
      "— Bon. Vous pouvez entrer. Merci pour le speech.",
    ],
    choix: [
      { texte: "Entrer dans la grotte", suivant: "grotte", effet: { incomprehension: +2 }, rep: "Vous entrez enfin." },
    ]
  },

  merlin_vexe: {
    id: "merlin_vexe", lieu: "L'Entrée de la Grotte",
    texte: [
      "Merlin reste bouche bée.",
      "— ...Pardon ?",
      "— Vous parlez beaucoup pour pas dire grand-chose. C'est un peu vous l'écho.",
      "Long silence.",
      "Puis Merlin éclate de rire.",
      "— HA ! C'est vrai ! C'est tellement vrai !",
      "Il s'essuie une larme.",
      "— Ça fait 400 ans que personne m'avait dit ça. Allez-y. Vous l'avez mérité rien que pour le culot.",
      "— C'était pas la bonne réponse pourtant.",
      "— Non. Mais c'était la meilleure.",
    ],
    choix: [
      { texte: "Entrer dans la grotte", suivant: "grotte", effet: { charisme: +3 }, rep: "Vous entrez avec un sourire.", item: "😏 Complicité de Merlin" },
    ]
  },

  merlin_force: {
    id: "merlin_force", lieu: "L'Entrée de la Grotte",
    texte: [
      "Vous tentez de vous faufiler pendant qu'il réfléchit à sa propre énigme.",
      "Merlin lève la main sans même vous regarder.",
      "Vous vous retrouvez collé au plafond de la grotte.",
      "— On passe pas l'épreuve de Merlin en trichant, dit-il calmement.",
      "— ...Je peux redescendre ?",
      "— Répondez à l'énigme d'abord.",
      "Suspendu la tête en bas, vous réfléchissez.",
    ],
    choix: [
      { texte: "\"Un écho !\"", suivant: "merlin_reussi", effet: { intelligence: +1 }, rep: "— UN ÉCHO ! C'est un écho !" },
    ]
  },

  fuite: {
    id: "fuite", lieu: "Nulle Part",
    texte: [
      "Vous fuyez. Longtemps.",
      "Vous vous retrouvez dans un marché. Vous achetez une saucisse. Elle est bonne.",
      "Trois semaines plus tard, Arthur reçoit votre lettre de démission.",
      "Vous avez ouvert une boulangerie. Ça marche bien.",
      "GAME OVER — Vous avez abandonné la quête pour une saucisse.",
    ],
    choix: [
      { texte: "↩️ Revenir sur vos pas (reprendre la quête)", suivant: "village", effet: {}, rep: "— ...Bon, finalement, la saucisse attendra." },
      { texte: "Recommencer", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "neutre"
  },

  fin_incomprehension: {
    id: "fin_incomprehension", lieu: "Quelque part en Bretagne",
    texte: [
      "À force de ne rien comprendre à rien, quelque chose d'étrange se produit.",
      "Vous ne comprenez tellement rien que vous transcendez la compréhension elle-même.",
      "Les paysans commencent à vous suivre. Ils ne comprennent pas pourquoi. Vous non plus.",
      "On vous déclare prophète. Vous fondez une religion basée sur le fait de ne rien capter.",
      "Elle compte aujourd'hui douze mille fidèles. Aucun ne sait pourquoi il est là.",
      "Arthur lui-même vient vous demander conseil. Vous lui répondez par un haussement d'épaules.",
      "Il trouve ça profond.",
      "FIN SECRÈTE — Le Prophète de l'Incompréhension. Vous n'avez rien compris, et c'était le but.",
    ],
    choix: [
      { texte: "✨ Savourer cette fin secrète... puis reprendre la quête", suivant: "village", effet: {}, rep: "— Bon. Le Graal m'attend quand même.", item: "🤷 Prophète de l'Incompréhension" },
      { texte: "🏁 S'arrêter là (terminer sur cette fin)", suivant: "FIN", effet: {}, rep: "" },
      { texte: "Recommencer", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "secrete"
  },

  fin_danse: {
    id: "fin_danse", lieu: "La Taverne du Sanglier Triste",
    texte: [
      "Au lieu de chercher le Graal, vous montez sur une table et vous vous mettez à danser.",
      "D'abord, gêne générale. Puis le tavernier tape dans ses mains. Puis Demetra.",
      "Bientôt, toute la taverne danse. Puis le village. Puis des villages voisins arrivent.",
      "La Bretagne entière se met à danser. Les guerres s'arrêtent. Les nains dansent avec les elfes.",
      "Le Graal, vexé qu'on l'ait oublié, finit par sortir tout seul de sa grotte pour voir ce qui se passe.",
      "Il se met à danser aussi. C'est lui qui dansait le mieux. Personne ne s'y attendait.",
      "FIN SECRÈTE — La Grande Danse de Bretagne. Vous avez résolu tous les conflits du royaume. En dansant.",
    ],
    choix: [
      { texte: "✨ Savourer cette fin secrète... puis reprendre la quête", suivant: "village", effet: {}, rep: "— Bon, assez dansé. Le Graal m'attend.", item: "💃 Maître de la Danse" },
      { texte: "🏁 S'arrêter là (terminer sur cette fin)", suivant: "FIN", effet: {}, rep: "" },
      { texte: "Recommencer", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "secrete"
  },

  // ========================================================
  // ===== QUÊTE : POGANOU DANS LE BIDOU (2e familier) ======
  // Un chat errant glouton. On le nourrit 3 fois → il nous suit.
  // Le compteur de nourrissages est suivi via des items-jalons.
  // ========================================================
  poganou_rencontre: {
    id: "poganou_rencontre", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Adossé contre un tonneau, un chat gris et blanc vous fixe. Enfin, 'chat' est un mot généreux : c'est plutôt une outre à poils avec des pattes.",
      "Son ventre touche presque le sol. Ses yeux, eux, brillent d'une seule et unique pensée : est-ce que VOUS avez de la nourriture ?",
      "Un villageois passe et soupire : — Ah, vous avez trouvé Poganou. On l'appelle 'Poganou dans le Bidou' parce que tout finit dans son bidou. TOUT. Il a mangé mon pain, ma botte, et une fois, un petit pot de peinture.",
      "— Il va bien au moins ?",
      "— Lui ? Il pète la forme. C'est nous qui avons faim.",
      "Poganou se rapproche de vous en roulant plus qu'en marchant. Il miaule. C'est un miaulement qui veut dire : 'donne'.",
    ],
    choix: [
      { texte: "🍖 Lui donner à manger", suivant: "poganou_nourri_1", effet: { charisme: +1 }, rep: "Vous lui tendez de quoi grignoter." },
      { texte: "Ne rien lui donner (il est déjà bien assez rond)", suivant: "village", effet: {}, rep: "— Désolé mon gros, aujourd'hui c'est régime.", reput: { loyaute: -1 } },
    ]
  },

  poganou_nourri_1: {
    id: "poganou_nourri_1", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Vous tendez de quoi manger à Poganou. Il l'engloutit AVANT même que votre main ne soit redescendue. Comment ? Mystère de la physique féline.",
      "Il vous regarde. Il regarde votre sac. Il vous regarde à nouveau.",
      "Le message est clair : ce n'était qu'un acompte. Il en veut encore. Évidemment.",
    ],
    choix: [
      { texte: "🍗 Lui redonner à manger (il a l'air d'y tenir)", suivant: "poganou_nourri_2", effet: { charisme: +1 }, rep: "Vous cédez et sortez encore de quoi le nourrir." },
      { texte: "Refuser et partir (une limite, quand même)", suivant: "village", effet: {}, rep: "— Non, là tu abuses.", },
    ]
  },

  poganou_nourri_2: {
    id: "poganou_nourri_2", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Deuxième portion engloutie. Cette fois, Poganou ronronne. Un ronronnement grave, satisfait, qui fait vibrer sa bedaine entière.",
      "Le villageois vous observe : — Je crois qu'il commence à vous aimer. Ou à aimer votre sac. C'est difficile à distinguer avec lui.",
      "Poganou vous fixe avec des yeux immenses. Il en veut ENCORE. Un dernier pour la route ?",
    ],
    choix: [
      { texte: "🥩 Lui donner une dernière portion", suivant: "poganou_familier", effet: { charisme: +1 }, rep: "Allez, la dernière. Promis." },
      { texte: "Arrêter là (il a assez mangé pour trois)", suivant: "village", effet: {}, rep: "— Stop. Tu vas exploser, mon gros." },
    ]
  },

  poganou_familier: {
    id: "poganou_familier", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Troisième repas. Poganou l'engloutit, s'assoit, et pousse un rot d'une puissance surprenante pour un si petit animal.",
      "Puis il fait quelque chose d'inattendu : il se frotte contre votre jambe. Enfin, il s'y écrase, faute de pouvoir vraiment se frotter avec ce gabarit.",
      "— C'est officiel, dit le villageois, ébahi. Poganou vous a choisi. Il vous suit maintenant. Bon courage pour le budget nourriture.",
      "Poganou lève sur vous un regard plein de dévotion. Et de faim. Surtout de faim. Mais aussi de dévotion.",
      "Vous gagnez un compagnon (+3 PV). Il ne se bat pas, ne parle pas, ne sert stratégiquement à rien. Mais il vous aime. Et parfois, en fouinant pour manger, il déterre des trucs utiles.",
    ],
    choix: [
      { texte: "🐈 Adopter Poganou dans le Bidou pour de bon", suivant: "village", effet: { charisme: +2, pv: +3 }, rep: "— Allez viens, boule de poils.", item: "🐈 Poganou dans le Bidou" },
    ]
  },

};