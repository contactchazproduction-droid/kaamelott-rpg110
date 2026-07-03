export const SCENES_CH2 = {
  ch2_intro: {
    id: "ch2_intro", lieu: "Camelot — Trois jours plus tard", chapitre: 2,
    texte: [
      "Trois jours ont passé depuis que vous avez ramené le Graal.",
      "Arthur a passé ces trois jours à essayer de comprendre à quoi il sert.",
      "— J'ai tout tenté, dit-il, épuisé. J'ai bu dedans. J'ai prié dedans. J'ai mis des fleurs dedans.",
      "— Et ?",
      "— Rien. C'est juste une coupe. Une très vieille coupe qui fuit, en plus.",
      "Il vous montre. Le Graal goutte. Une petite flaque s'est formée sur la Table Ronde.",
      "— LE GRAAL SACRÉ FUIT, hurle Léodagan. On a risqué nos vies pour une coupe défectueuse !",
      "Le Père Blaise lève le doigt.",
      "— Si je puis me permettre... il y avait une étiquette.",
      "Il tend un minuscule parchemin trouvé sous le Graal.",
      "— 'Garantie magique 1000 ans. En cas de défaut, retourner au Service Après-Vente des Objets Sacrés.'",
    ],
    choix: [
      { texte: "\"Un SAV ? Pour le Graal ?\"", suivant: "ch2_sav_explication", effet: { incomprehension: +2 }, rep: "— Attendez, il y a un service après-vente ?" },
      { texte: "Proposer d'y aller", suivant: "ch2_sav_explication", effet: { courage: +2 }, rep: "— J'y vais. J'ai l'habitude maintenant." },
    ]
  },

  ch2_sav_explication: {
    id: "ch2_sav_explication", lieu: "Camelot", chapitre: 2,
    texte: [
      "Merlin surgit, comme toujours, de nulle part.",
      "— Le SAV des Objets Sacrés ! J'en ai entendu parler ! C'est une légende !",
      "— C'est où ?",
      "— Personne sait. C'est ça la légende.",
      "Long silence.",
      "— Bon, ça aide pas, dit Arthur.",
      "Le Père Blaise retourne l'étiquette.",
      "— Il y a une adresse au dos. 'Vallée des Échos, guichet 7. Ouvert du lundi au jeudi, fermé le vendredi pour raisons mystiques.'",
      "— On est vendredi, dit Bohort.",
      "— ÉVIDEMMENT qu'on est vendredi, soupire Léodagan.",
      "Arthur se tourne vers vous.",
      "— Vous. Reprenez Grisou. Direction la Vallée des Échos. Faites réparer ce fichu Graal.",
    ],
    choix: [
      { texte: "Partir pour la Vallée des Échos", suivant: "ch2_depart", effet: { courage: +1 }, rep: "— J'y vais, Sire. Encore une fois.", debloque: ["vallee_echos"] },
      { texte: "Demander à être payé cette fois", suivant: "ch2_paye", effet: { charisme: +2 }, rep: "— Et... je touche quelque chose pour tout ça ?" },
    ]
  },

  ch2_paye: {
    id: "ch2_paye", lieu: "Camelot", chapitre: 2,
    texte: [
      "Un silence gêné traverse la Table Ronde.",
      "— Payé ? répète Arthur.",
      "— Oui. Ça fait deux quêtes. Le Graal, et maintenant le SAV.",
      "— On... on a pas vraiment de budget pour ça.",
      "Léodagan grommelle : — Personne est payé ici. Moi le premier.",
      "— Mais vous avez des terres entières.",
      "— Et alors ? C'est pas pareil.",
      "Arthur vous tend trois pièces et demi.",
      "— Tenez. C'est tout ce qu'il y a dans la caisse. La demi-pièce c'est Perceval qui l'a coupée pour 'voir ce qu'il y avait dedans'.",
    ],
    choix: [
      { texte: "Accepter et partir", suivant: "ch2_depart", effet: { charisme: +1 }, rep: "— ...Va pour trois pièces et demi.", debloque: ["vallee_echos"], item: "🪙 Trois pièces et demi" },
    ]
  },

  ch2_depart: {
    id: "ch2_depart", lieu: "La Route de la Vallée", chapitre: 2,
    ouvreCarte: false,
    texte: [
      "Vous reprenez la route avec Grisou et le Graal qui fuit dans une sacoche.",
      "Vous avez dû mettre un seau dessous. Ça goutte toujours.",
      "À mi-chemin, vous croisez un marchand ambulant, sa charrette croulant sous des objets 'magiques'.",
      "— Ah ! Un chevalier ! Vous tombez bien ! J'ai exactement ce qu'il vous faut !",
      "Il brandit une coupe qui ressemble étrangement au Graal.",
      "— Un Graal ! Le VRAI ! Garanti authentique ! Trois pièces seulement !",
      "Vous regardez votre vrai Graal dans la sacoche. Puis sa coupe en fer-blanc peinte en doré.",
    ],
    choix: [
      { texte: "Démasquer l'arnaqueur", suivant: "ch2_marchand_demasque", effet: { intelligence: +2 }, rep: "— C'est une casserole peinte, ça." },
      { texte: "Lui demander son chemin pour le SAV", suivant: "ch2_marchand_chemin", effet: { charisme: +1 }, rep: "— Vous connaissez le SAV des Objets Sacrés ?" },
      { texte: "Ignorer et continuer vers la vallée", suivant: "ch2_vallee", effet: { courage: +1 }, rep: "Vous poursuivez votre route." },
    ]
  },

  ch2_marchand_demasque: {
    id: "ch2_marchand_demasque", lieu: "La Route de la Vallée", chapitre: 2,
    texte: [
      "— C'est une casserole peinte en doré, dites-vous platement.",
      "Le marchand se décompose.",
      "— ...Bon. D'accord. C'est une casserole. Mais une BELLE casserole !",
      "— Vous arnaquez les gens avec ça ?",
      "— Faut bien vivre ! Les vrais objets magiques, c'est le SAV qui a le monopole. Nous les petits, on survit comme on peut.",
      "Il soupire, puis vous regarde avec curiosité.",
      "— Attendez... votre sacoche, là. Elle goutte. Et cette lumière... c'est un VRAI Graal ?!",
      "— Euh.",
      "— Par pitié, laissez-moi le toucher ! Juste une fois ! J'en ai vendu mille faux, jamais vu un vrai !",
    ],
    choix: [
      { texte: "Le laisser admirer le vrai Graal", suivant: "ch2_marchand_cadeau", effet: { charisme: +2 }, moral: +2, rep: "— Allez, touchez. Mais vite." },
      { texte: "Refuser et reprendre la route", suivant: "ch2_vallee", effet: { lachete: +1 }, rep: "— Pas le temps. Désolé." },
    ]
  },

  ch2_marchand_cadeau: {
    id: "ch2_marchand_cadeau", lieu: "La Route de la Vallée", chapitre: 2,
    texte: [
      "Le marchand effleure le Graal avec une révérence quasi religieuse.",
      "— Mille ans... j'ai vendu des copies toute ma vie, et voilà le vrai...",
      "Une larme coule sur sa joue.",
      "— Tenez. Prenez ça. C'est le seul objet authentique que je possède.",
      "Il vous tend une petite fiole d'huile dorée.",
      "— De l'huile de joint mystique. Ça colmate tout ce qui fuit. Je l'avais gardée pour moi. Mais vous en avez plus besoin.",
      "— Merci. Vraiment.",
      "— Non, merci à vous. Filez, maintenant. Et prenez soin de ce Graal.",
    ],
    choix: [
      { texte: "Reprendre la route, touché", suivant: "ch2_vallee", effet: { charisme: +2 }, rep: "Vous rangez la fiole précieusement.", item: "🛢️ Huile de Joint Mystique" },
    ]
  },

  ch2_marchand_chemin: {
    id: "ch2_marchand_chemin", lieu: "La Route de la Vallée", chapitre: 2,
    texte: [
      "— Le SAV ? Ah, malheureux ! Personne va là-bas de son plein gré !",
      "Le marchand frissonne.",
      "— La Vallée des Échos. Tout droit. Vous pouvez pas la rater, elle répète tout ce que vous dites.",
      "— C'est tout ?",
      "— Un conseil : soyez poli avec la fée du guichet. Les rares qui ressortent du SAV disent tous la même chose : c'est la politesse qui paye, pas l'argent.",
      "Il remballe sa fausse coupe.",
      "— Bonne chance. Vous en aurez besoin.",
    ],
    choix: [
      { texte: "Remercier et filer vers la vallée", suivant: "ch2_vallee", effet: { intelligence: +1, charisme: +1 }, rep: "— Merci du tuyau.", item: "💬 Conseil du marchand" },
    ]
  },

  ch2_vallee: {
    id: "ch2_vallee", lieu: "La Route de la Vallée", chapitre: 2,
    texte: [
      "Vous arrivez devant une vallée étrange où chaque son se répète.",
      "— Bonjour ? lancez-vous.",
      "— BONJOUR bonjour bonjour..., répond la vallée.",
      "— C'est ouvert ? demandez-vous.",
      "— OUVERT ouvert ouvert... NON non non...",
      "La vallée elle-même n'a pas l'air d'accord avec elle-même.",
    ],
    choix: [
      { texte: "Descendre dans la vallée", suivant: "ch2_guichet", effet: { courage: +1 }, rep: "Vous descendez prudemment." },
      { texte: "Crier des insultes pour voir l'écho", suivant: "ch2_insultes", effet: { incomprehension: +2 }, rep: "— ESPÈCE DE GROS BÊTA !" },
      { texte: "Explorer la vallée un moment", suivant: "ch2_vallee_explore", effet: { intelligence: +1 }, rep: "Vous prenez le temps d'explorer." },
    ]
  },

  ch2_vallee_explore: {
    id: "ch2_vallee_explore", lieu: "La Vallée des Échos", chapitre: 2,
    texte: [
      "Vous explorez la vallée. Partout, des objets abandonnés par des aventuriers avant vous.",
      "Un panneau gravé : 'VALLÉE DES ÉCHOS — Merci de ne pas crier de secrets, ils se répètent.'",
      "Vous testez, prudemment : — Mon mot de passe c'est 'Grisou1234'.",
      "— GRISOU1234 1234 1234..., hurle la vallée à tous les vents.",
      "Vous notez mentalement de changer votre mot de passe.",
      "Plus loin, une crevasse laisse échapper des échos d'autres époques.",
      "— ...le Graal est une métaphore..., murmure une voix ancienne.",
      "— ...non c'est une vraie coupe..., répond une autre.",
      "— ...mais qui FUIT..., conclut une troisième, lasse.",
      "Au fond, coincée entre deux rochers, une vieille sacoche oubliée.",
    ],
    choix: [
      { texte: "Fouiller la vieille sacoche", suivant: "ch2_vallee_tresor", effet: { courage: +1 }, rep: "Vous tirez la sacoche d'entre les rochers." },
      { texte: "Méditer sur les échos (c'est apaisant)", suivant: "ch2_vallee_medite", effet: { intelligence: +2 }, rep: "Vous fermez les yeux et écoutez." },
      { texte: "Assez perdu de temps, aller au guichet", suivant: "ch2_guichet", effet: { courage: +1 }, rep: "Vous descendez enfin." },
    ]
  },

  ch2_vallee_tresor: {
    id: "ch2_vallee_tresor", lieu: "La Vallée des Échos", chapitre: 2,
    texte: [
      "La sacoche appartenait à un aventurier nommé... 'Perceval' d'après l'étiquette.",
      "À l'intérieur : trois cailloux, un dessin de canard, et une fiole étiquetée 'POTION (probablement)'.",
      "Vous reconnaissez l'écriture tremblante de Perceval. Il a dû passer par là.",
      "La fiole, elle, a l'air authentiquement magique malgré l'étiquette douteuse.",
      "— PROBABLEMENT ablement ablement..., commente la vallée, peu rassurante.",
    ],
    choix: [
      { texte: "Empocher la potion mystérieuse", suivant: "ch2_guichet", effet: { courage: +1 }, rep: "Vous prenez la fiole. On verra bien.", item: "🧪 Potion (probablement)" },
      { texte: "Garder le dessin de canard (il est mignon)", suivant: "ch2_guichet", effet: { charisme: +1 }, rep: "Vous gardez le dessin.", item: "🦆 Dessin de canard de Perceval" },
    ]
  },

  ch2_vallee_medite: {
    id: "ch2_vallee_medite", lieu: "La Vallée des Échos", chapitre: 2,
    texte: [
      "Vous vous asseyez en tailleur et écoutez les échos se superposer.",
      "Peu à peu, le brouhaha devient presque musical. Une paix étrange vous envahit.",
      "Dans ce calme, une évidence vous frappe sur la nature de votre quête.",
      "Le Graal fuit. Et alors ? Peut-être que tout fuit un peu. Les rois, les royaumes, les certitudes.",
      "Vous rouvrez les yeux, étrangement serein. Et un peu plus malin.",
      "— SAGESSE agesse agesse..., approuve la vallée pour une fois unanime.",
    ],
    choix: [
      { texte: "Se relever, l'esprit clair", suivant: "ch2_guichet", effet: { intelligence: +3 }, rep: "Vous vous relevez, apaisé.", item: "🧘 Sérénité de la Vallée" },
    ]
  },

  ch2_insultes: {
    id: "ch2_insultes", lieu: "La Vallée des Échos", chapitre: 2,
    texte: [
      "— ESPÈCE DE GROS BÊTA ! criez-vous.",
      "— GROS BÊTA bêta bêta..., répond la vallée.",
      "Puis, après un silence :",
      "— C'est pas très gentil ça, répond une voix qui n'est PAS un écho.",
      "Un petit homme avec un badge 'SAV - Niveau 3' sort de derrière un rocher.",
      "— Vous insultez une vallée classée site mystique. C'est mal.",
      "— Désolé.",
      "— DÉSOLÉ solé solé..., fait la vallée.",
      "— Bon. Vous venez pour quoi ?",
    ],
    choix: [
      { texte: "Montrer le Graal défectueux", suivant: "ch2_guichet", effet: {}, rep: "— Mon Graal fuit. Je viens le faire réparer." },
    ]
  },

  ch2_guichet: {
    id: "ch2_guichet", lieu: "SAV des Objets Sacrés — Guichet 7", chapitre: 2,
    texte: [
      "Le guichet 7 est tenu par une fée. Une vraie fée, ailes et tout.",
      "Une fée qui a clairement perdu toute joie de vivre il y a plusieurs siècles.",
      "— Numéro ? dit-elle sans lever les yeux.",
      "— Pardon ?",
      "— Votre numéro de ticket. Faut prendre un ticket.",
      "Elle pointe une borne à tickets vieille de mille ans. Vous prenez le numéro 847.",
      "— On en est au 12, dit la fée. Asseyez-vous.",
      "Vous regardez la salle d'attente vide.",
      "— Mais... il n'y a personne ?",
      "— C'est le principe. Numéro suivant : 13.",
    ],
    choix: [
      { texte: "Attendre patiemment votre tour (847)", suivant: "ch2_attente", effet: { lachete: +1 }, rep: "Vous vous asseyez. Pour longtemps." },
      { texte: "Tenter de négocier avec la fée", suivant: "ch2_negocier", effet: { charisme: +2 }, rep: "— Écoutez, on pourrait pas accélérer ?" },
      { texte: "Utiliser le charme (si romance en cours)", suivant: "ch2_charme_fee", effet: { charisme: +1 }, rep: "Vous tentez votre plus beau sourire." },
    ]
  },

  ch2_attente: {
    id: "ch2_attente", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous vous asseyez dans la salle d'attente. Et là, vous réalisez que vous n'êtes pas seul.",
      "D'autres clients patientent avec leurs objets magiques défectueux.",
      "Un chevalier tient une épée qui chante des chansons paillardes sans s'arrêter.",
      "— Trois semaines que j'attends, soupire-t-il. Elle connaît 400 couplets. J'en peux plus.",
      "Une vieille dame berce un chaudron qui pleure des larmes de lave.",
      "Un moine fixe un parchemin qui réécrit ses prières en insultes.",
      "Et vous, avec votre Graal qui goutte. La fée appelle : — Numéro 14.",
      "Personne ne bouge. Le 14, c'est le chevalier à l'épée chantante, parti aux toilettes depuis une heure.",
    ],
    choix: [
      { texte: "Discuter avec les autres clients", suivant: "ch2_attente_clients", effet: { charisme: +1 }, rep: "— Alors, vous êtes là pour quoi vous ?" },
      { texte: "Tenter de prendre le tour du 14 absent", suivant: "ch2_attente_resquille", effet: { lachete: +2 }, moral: -1, rep: "— Le 14 ? C'est... c'est moi !" },
      { texte: "Négocier fermement avec la fée", suivant: "ch2_negocier", effet: { courage: +2 }, rep: "— Bon, ça suffit. Écoutez-moi." },
    ]
  },

  ch2_attente_clients: {
    id: "ch2_attente_clients", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous engagez la conversation avec le chevalier à l'épée chantante.",
      "— Le SAV ? Une plaie. Mais entre nous, y'a une astuce.",
      "Il baisse la voix.",
      "— La fée déteste deux choses : qu'on lui rappelle ses ex, et la paperasse mal remplie. Mais elle ADORE qu'on s'intéresse à elle.",
      "— Comment ça ?",
      "— Personne lui demande jamais comment elle va. 800 ans à servir des ingrats. Sois le premier à être gentil, et tu passeras devant tout le monde.",
      "L'épée entonne un nouveau couplet sur une bergère et son mouton.",
      "— Pitié, ajoute le chevalier. Détruis ce Graal et reviens me dire comment faire taire cette lame.",
    ],
    choix: [
      { texte: "Aller voir la fée avec gentillesse", suivant: "ch2_charme_fee", effet: { charisme: +3, intelligence: +1 }, moral: +1, rep: "— Madame, j'ai une question : comment allez-vous, vous ?", item: "💬 Conseil du chevalier" },
    ]
  },

  ch2_attente_resquille: {
    id: "ch2_attente_resquille", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "— Le 14 ? C'est moi ! lancez-vous en vous levant.",
      "La fée lève enfin les yeux. Un long silence glacial.",
      "— Vous êtes le numéro 847.",
      "— ...Comment vous savez ?",
      "— C'est marqué sur votre front. Au sens propre. L'encre des tickets est ensorcelée.",
      "Vous touchez votre front. Effectivement, un grand '847' y est tatoué magiquement.",
      "— Tentative de resquille notée au dossier, dit la fée. Ça vous fait passer numéro 1203.",
      "— Mais j'étais 847 !",
      "— Vous étiez. Maintenant asseyez-vous.",
    ],
    choix: [
      { texte: "Se rasseoir, humilié, et tenter la manière honnête", suivant: "ch2_negocier", effet: { lachete: +1, incomprehension: +1 }, rep: "Vous regagnez votre siège, le front marqué." },
    ]
  },

  ch2_charme_fee: {
    id: "ch2_charme_fee", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Au lieu du sourire charmeur habituel, vous demandez simplement :",
      "— Madame... ça fait combien de temps que vous tenez ce guichet, toute seule ?",
      "La fée se fige. Lève lentement les yeux.",
      "— ...Personne m'a jamais demandé ça.",
      "— 800 ans à réparer les bêtises des autres. Ça doit être épuisant.",
      "Pour la première fois, son visage s'adoucit.",
      "— Huit cent quarante-trois ans, en fait. Mais qui compte.",
      "Elle renifle, presque émue.",
      "— Vous savez quoi ? Vous êtes le premier client poli depuis... depuis toujours. Donnez-moi ce Graal. Je m'occupe de vous en priorité.",
    ],
    choix: [
      { texte: "La remercier chaleureusement", suivant: "ch2_diagnostic", effet: { charisme: +3, intelligence: +1 }, rep: "— Merci. Vraiment. Ça me touche." },
    ]
  },

  ch2_negocier: {
    id: "ch2_negocier", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "— Écoutez, dites-vous. Je viens de la part du Roi Arthur de Camelot.",
      "La fée lève un sourcil.",
      "— Arthur. Le type qui cherche le Graal depuis quinze ans.",
      "— C'est lui.",
      "— Il l'a enfin trouvé alors ?",
      "— Oui. Et il fuit.",
      "— Forcément qu'il fuit. C'est un modèle de l'an 400. Y'a un défaut de série connu sur toute la gamme.",
      "Elle sort un classeur poussiéreux.",
      "— Défaut n°7 : 'fuite par la base'. On en a réparé des centaines.",
      "— Donc vous pouvez le réparer ?",
      "— Je peux. Mais il me faut une pièce. Et la pièce, elle est plus fabriquée.",
    ],
    choix: [
      { texte: "Demander où trouver la pièce", suivant: "ch2_diagnostic", effet: { intelligence: +2 }, rep: "— Où je peux trouver cette pièce ?" },
    ]
  },

  ch2_diagnostic: {
    id: "ch2_diagnostic", lieu: "SAV des Objets Sacrés", chapitre: 2,
    debloque: ["caverne_rouge", "forge_naine", "tour_merlin"],
    texte: [
      "La fée examine le Graal avec des lunettes mystiques.",
      "— Ouais. Joint d'étanchéité sacré fichu. Classique. Défaut n°7.",
      "— Comment on répare ça ?",
      "— Plusieurs options, mon grand. Je vais pas vous mâcher le travail.",
      "Elle compte sur ses doigts.",
      "— Un : le joint d'origine, dans le trésor du Dragon de la Caverne Rouge. Un dragon myope.",
      "— Deux : les Nains forgerons peuvent en fabriquer un, mais ils sont... pointilleux. Et ils négocient dur.",
      "— Trois : votre copain Merlin peut tenter un sort de réparation. À vos risques et périls.",
      "— Et si je me débrouille seul ?",
      "— Avec le bon matériau ? Pourquoi pas. Faut être malin par contre.",
      "Elle vous tend un formulaire.",
      "— Remplissez ça en trois exemplaires pendant que vous réfléchissez. C'est la procédure.",
    ],
    choix: [
      { texte: "🐉 Route du Dragon (le joint d'origine)", suivant: "ch2_dragon_intro", effet: { courage: +1 }, rep: "— Va pour le dragon.", item: "📋 Formulaire SAV (3 exemplaires)" },
      { texte: "⚒️ Route de la Forge Naine (en fabriquer un)", suivant: "ch2_forge_intro", effet: { intelligence: +1 }, rep: "— Je vais voir les Nains.", item: "📋 Formulaire SAV (3 exemplaires)" },
      { texte: "🔮 Route de Merlin (sort de réparation)", suivant: "ch2_merlin_intro", effet: { incomprehension: +1 }, rep: "— Merlin va m'aider.", item: "📋 Formulaire SAV (3 exemplaires)" },
      { texte: "🛠️ Tenter de réparer soi-même (réflexion)", suivant: "ch2_debrouille", effet: { intelligence: +2 }, rep: "— Et si je le réparais moi-même ?" },
    ]
  },

  ch2_dragon_intro: {
    id: "ch2_dragon_intro", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "La Caverne Rouge est... rouge. Très rouge.",
      "Au fond, sur un tas d'or, un énorme dragon plisse les yeux dans votre direction.",
      "— QUI VA LÀ ? tonne-t-il. APPROCHEZ QUE JE VOUS VOIE... enfin, que je vous DEVINE, parce que je vois rien.",
      "Vous vous approchez. Le dragon louche.",
      "— Vous êtes un chevalier ? Un mouton ? Un grand mouton avec une épée ?",
      "C'est le moment de décider de votre approche.",
    ],
    choix: [
      { texte: "Prétendre être un percepteur d'impôts", suivant: "ch2_dragon_impots", effet: { intelligence: +3 }, rep: "— Service des impôts du royaume ! Contrôle fiscal !" },
      { texte: "Le combattre directement", suivant: "COMBAT_dragon", effet: { courage: +3 }, rep: "— Je suis un chevalier ! En garde !", combat: true, combatId: "dragon" },
      { texte: "Tenter de raisonner le dragon", suivant: "ch2_dragon_raison", effet: { charisme: +2 }, rep: "— On peut discuter, non ?", moral: +2 },
    ]
  },

  ch2_dragon_impots: {
    id: "ch2_dragon_impots", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "— Service des impôts ! annoncez-vous d'une voix administrative. Contrôle fiscal du trésor !",
      "Le dragon se fige.",
      "— Les... les impôts ?",
      "— Vous détenez un trésor non déclaré. Article 47 du code fiscal du royaume.",
      "— NON ! Pas les impôts ! Tout mais pas ça !",
      "Le dragon recule, paniqué.",
      "— Prenez ce que vous voulez ! Mais pas de paperasse ! PAS DE PAPERASSE !",
      "Il s'enfuit en courant, renversant son or partout.",
      "Vous fouillez le trésor. Au milieu des pièces : un petit joint d'étanchéité doré qui brille.",
    ],
    choix: [
      { texte: "Récupérer le joint et repartir", suivant: "ch2_retour_sav", effet: { intelligence: +3 }, rep: "Vous empochez le joint. Trop facile.", item: "⚙️ Joint d'Étanchéité Sacré" },
    ]
  },

  ch2_dragon_raison: {
    id: "ch2_dragon_raison", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "— On peut discuter, proposez-vous.",
      "— DISCUTER ? Personne veut jamais discuter avec un dragon ! On veut toujours me tuer !",
      "— Moi je veux juste un petit joint d'étanchéité.",
      "— Un joint ? Ah... le problème, c'est que je le retrouve plus. Avec ma vue, je perds tout.",
      "Le dragon soupire, dépité.",
      "— Il est quelque part dans mon trésor. Mais je distingue rien à moins de trois mètres. Ça fait des semaines que je cherche mes lunettes.",
      "— Vos lunettes ?",
      "— Une paire de besicles naines. Énormes. Je les ai posées 'quelque part de sûr'. Évidemment je sais plus où.",
    ],
    choix: [
      { texte: "Chercher les lunettes du dragon (gentil)", suivant: "ch2_dragon_lunettes", effet: { intelligence: +2 }, rep: "— Je vais vous les retrouver.", moral: +2 },
      { texte: "Fouiller juste pour le joint, vite fait", suivant: "ch2_dragon_fouille", effet: { lachete: +1 }, rep: "Vous fouillez le trésor à sa place." },
    ]
  },

  ch2_dragon_lunettes: {
    id: "ch2_dragon_lunettes", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "Vous escaladez le tas d'or à la recherche des besicles.",
      "Vous fouillez sous une couronne, derrière un calice, dans un vieux casque...",
      "Finalement, vous les trouvez : posées sur le museau d'une statue de dragon, à l'entrée.",
      "Il les avait mises 'au même endroit que toujours' — sur la statue à son effigie. Logique de dragon.",
      "Vous les lui tendez. Il les chausse... et son visage s'illumine.",
      "— JE VOIS ! Par mes écailles, JE VOIS ! Vous êtes... oh. Vous êtes tout petit en fait.",
      "— Merci. Personne fait jamais rien pour moi.",
      "Ému, il farfouille et vous tend non seulement le joint, mais aussi une écaille dorée porte-bonheur.",
    ],
    choix: [
      { texte: "Accepter ses cadeaux et repartir", suivant: "ch2_retour_sav", effet: { charisme: +3 }, rep: "— Prenez soin de vous, l'ami.", item: "⚙️ Joint d'Étanchéité Sacré" },
      { texte: "Lui demander de garder un œil sur Camelot (maintenant qu'il voit)", suivant: "ch2_dragon_pacte", effet: { intelligence: +2 }, rep: "— Dites, ça vous dirait un petit boulot ?" },
    ]
  },

  ch2_dragon_pacte: {
    id: "ch2_dragon_pacte", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "— Un boulot ? Pour MOI ? dit le dragon, abasourdi.",
      "— Vous voyez loin maintenant. Camelot aurait besoin d'une vigie. Vous seriez payé en moutons.",
      "Le dragon en a les larmes aux yeux (des grosses, de la taille d'une citrouille).",
      "— Une vigie... un VRAI métier... avec des moutons...",
      "— Réfléchissez-y. Quand tout ça sera fini, passez à Camelot.",
      "— Je... oui. OUI. Je viendrai. Et je serai la meilleure vigie que ce royaume ait jamais eue !",
      "Vous repartez avec le joint, et l'étrange sentiment d'avoir lancé une carrière.",
    ],
    choix: [
      { texte: "Repartir vers le SAV, mission accomplie", suivant: "ch2_retour_sav", effet: { charisme: +2, intelligence: +1 }, rep: "Vous filez, le joint en poche.", item: "⚙️ Joint d'Étanchéité Sacré" },
    ]
  },

  ch2_dragon_fouille: {
    id: "ch2_dragon_fouille", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "Vous fouillez le trésor en vitesse pendant que le dragon plisse les yeux dans le vide.",
      "Pièces, couronnes, un dentier (?!), et enfin : le petit joint d'étanchéité doré.",
      "— Vous l'avez ? demande le dragon, plein d'espoir.",
      "— Ouais. Bon, j'y vais.",
      "— Ah. Déjà ? Vous voulez pas rester un peu ? J'ai pas beaucoup de visite...",
      "Vous êtes déjà à mi-chemin de la sortie. Le dragon soupire dans votre dos.",
    ],
    choix: [
      { texte: "Filer avec le joint", suivant: "ch2_retour_sav", effet: { lachete: +1 }, rep: "Vous repartez sans vous retourner.", item: "⚙️ Joint d'Étanchéité Sacré" },
    ]
  },

  ch2_dragon_butin: {
    id: "ch2_dragon_butin", lieu: "La Caverne Rouge", chapitre: 2,
    texte: [
      "Le dragon vaincu reprend son souffle, vautré sur son or.",
      "— Bon. Vous l'avez mérité, votre joint.",
      "Vous fouillez le trésor. Pièces d'or, couronnes, et... un petit joint d'étanchéité doré.",
      "— C'est ça que vous cherchiez ? Tout ce raffut pour un joint ?",
      "— Apparemment.",
      "— Les humains sont bizarres. Allez, prenez-le et laissez-moi récupérer.",
    ],
    choix: [
      { texte: "Récupérer le joint et repartir", suivant: "ch2_retour_sav", effet: { courage: +1 }, rep: "Vous empochez le joint.", item: "⚙️ Joint d'Étanchéité Sacré" },
    ]
  },

  // ===== ROUTE FORGE NAINE (négociation + énigme) =====
  ch2_forge_intro: {
    id: "ch2_forge_intro", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "La Forge des Nains est creusée dans la montagne. Il fait chaud. Ça tape sur l'enclume partout.",
      "Le chef forgeron, un nain à la barbe tressée, vous toise.",
      "— Un humain. Qui veut quoi ?",
      "— Un joint d'étanchéité sacré. Pour réparer le Graal.",
      "— Le Graal ! Rien que ça. On peut le forger. Mais ça se mérite.",
      "Il croise les bras.",
      "— Trois épreuves chez les Nains, c'est la tradition. Mais j'ai pas que ça à faire. Une seule épreuve. Au choix.",
    ],
    choix: [
      { texte: "🧩 L'épreuve d'esprit (énigme)", suivant: "ch2_forge_enigme", effet: { intelligence: +1 }, rep: "— L'énigme. Je tente." },
      { texte: "💰 L'épreuve de marchandage", suivant: "ch2_forge_marchand", effet: { charisme: +1 }, rep: "— On peut négocier ?" },
      { texte: "💪 L'épreuve de force (combat)", suivant: "ch2_forge_combat", effet: { courage: +1 }, rep: "— La force ? D'accord." },
    ]
  },

  ch2_forge_enigme: {
    id: "ch2_forge_enigme", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "— Bien, dit le nain. Une énigme naine. Réfléchis bien.",
      "Il se racle la gorge.",
      "— 'Plus j'ai de gardiens, moins je suis en sécurité. Plus on me partage, plus je rétrécis. Que suis-je ?'",
      "Le nain attend, l'œil malicieux.",
    ],
    choix: [
      { texte: "Un secret", suivant: "ch2_forge_reussi", effet: { intelligence: +3 }, rep: "— Un secret." },
      { texte: "Un trésor", suivant: "ch2_forge_rate", effet: { incomprehension: +1 }, rep: "— Un trésor ?" },
      { texte: "Un gâteau", suivant: "ch2_forge_gateau", effet: { incomprehension: +2 }, rep: "— ...Un gâteau ?" },
    ]
  },

  ch2_forge_reussi: {
    id: "ch2_forge_reussi", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "Le nain écarquille les yeux.",
      "— Un secret. Exact. Plus on le partage, moins c'en est un.",
      "Il hoche la tête, impressionné.",
      "— T'es pas bête pour un humain. Tiens, ton joint. Forgé à la main, garantie naine.",
      "Il vous tend une pièce dorée parfaite.",
    ],
    choix: [
      { texte: "Remercier et repartir au SAV", suivant: "ch2_retour_sav", effet: { intelligence: +2 }, rep: "— Merci, maître forgeron.", item: "⚙️ Joint Forgé par les Nains (qualité supérieure)" },
    ]
  },

  ch2_forge_gateau: {
    id: "ch2_forge_gateau", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "Un silence total tombe sur la forge.",
      "— ...Un gâteau, répète le nain.",
      "— C'était une supposition.",
      "Le nain éclate d'un rire tonitruant. Toute la forge s'y met.",
      "— UN GÂTEAU ! Il a dit un gâteau ! En 400 ans personne a dit un truc aussi bête !",
      "Il essuie une larme.",
      "— Tiens, prends ton joint. Rien que pour m'avoir fait rire comme ça. Mais entre nous, c'était 'un secret'.",
    ],
    choix: [
      { texte: "Prendre le joint, un peu vexé", suivant: "ch2_retour_sav", effet: { charisme: +1, incomprehension: +1 }, rep: "— ...Merci quand même.", item: "⚙️ Joint Forgé par les Nains" },
    ]
  },

  ch2_forge_rate: {
    id: "ch2_forge_rate", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "— Un trésor ? Non.",
      "Le nain secoue la tête.",
      "— C'était 'un secret'. Plus on le partage, moins c'en est un.",
      "— Ah. Logique.",
      "— Mais t'étais pas loin dans l'esprit. Allez, je te le forge quand même. Mais tu me dois une faveur.",
      "— Quelle faveur ?",
      "— J'sais pas encore. Je te ferai signe. Les Nains oublient jamais une dette.",
    ],
    choix: [
      { texte: "Accepter le marché", suivant: "ch2_retour_sav", effet: { intelligence: +1 }, rep: "— Marché conclu.", item: "⚙️ Joint Forgé (dette naine en cours)" },
    ]
  },

  ch2_forge_marchand: {
    id: "ch2_forge_marchand", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "— Marchander ? Avec un Nain ? dit le forgeron en souriant. Courageux.",
      "— Combien pour le joint ?",
      "— Cent pièces d'or.",
      "Vous regardez votre bourse. Vous avez trois pièces et demi.",
      "— J'ai... trois pièces et demi.",
      "Le nain vous fixe longuement.",
    ],
    choix: [
      { texte: "Proposer un troc avec un objet de quête", suivant: "ch2_forge_troc", effet: { charisme: +2 }, rep: "— Et si je vous échangeais quelque chose de précieux ?" },
      { texte: "Jouer la pitié", suivant: "ch2_forge_pitie", effet: { charisme: +1 }, rep: "— Le royaume entier compte sur moi. S'il vous plaît." },
      { texte: "Tenter de bluffer sur votre richesse", suivant: "ch2_forge_bluff", effet: { lachete: +1 }, rep: "— Trois pièces et demi... d'un coffre qui en compte mille !" },
    ]
  },

  ch2_forge_troc: {
    id: "ch2_forge_troc", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "Le nain examine ce que vous proposez.",
      "— Hmm. Un objet de votre quête. Ça a une valeur sentimentale, ça.",
      "— Beaucoup.",
      "— Les Nains adorent les objets avec une histoire. Marché conclu. Le joint contre votre babiole.",
      "Il vous tend le joint et empoche votre objet avec respect.",
      "— Il sera bien traité. On honore les objets, nous.",
    ],
    choix: [
      { texte: "Conclure l'échange", suivant: "ch2_retour_sav", effet: { charisme: +3 }, rep: "— Marché honnête. Merci.", item: "⚙️ Joint Forgé par les Nains" },
    ]
  },

  ch2_forge_pitie: {
    id: "ch2_forge_pitie", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "— La pitié ? Avec un Nain ?",
      "Le forgeron vous regarde de haut en bas.",
      "— ...Bon. Entre nous, le coup du 'royaume qui compte sur moi', je l'ai déjà entendu.",
      "— Mais c'est vrai cette fois !",
      "— C'est toujours vrai. C'est ça le problème.",
      "Il soupire.",
      "— Tiens. Prends ton joint. Mais arrête de faire cette tête, on dirait Perceval.",
    ],
    choix: [
      { texte: "Prendre le joint", suivant: "ch2_retour_sav", effet: { charisme: +1, lachete: +1 }, rep: "— Merci. Vraiment.", item: "⚙️ Joint Forgé par les Nains" },
    ]
  },

  ch2_forge_bluff: {
    id: "ch2_forge_bluff", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "— Un coffre de mille pièces ? dit le nain, sceptique.",
      "— Absolument. Je voyage léger, c'est tout.",
      "Le nain plisse les yeux.",
      "— Un Nain sent l'or à dix lieues. Et là... je sens trois pièces et demi.",
      "— ...",
      "— Tentative ratée, l'humain. Mais j'aime les gens culottés.",
      "Il vous tend le joint.",
      "— Allez. Pour le panache. Mais me refais plus jamais ce coup-là.",
    ],
    choix: [
      { texte: "Prendre le joint en s'excusant", suivant: "ch2_retour_sav", effet: { lachete: +1, charisme: +1 }, rep: "— Pardon. Et merci.", item: "⚙️ Joint Forgé par les Nains" },
    ]
  },

  ch2_forge_combat: {
    id: "ch2_forge_combat", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "— La force ! Voilà qui parle à un Nain !",
      "Le forgeron appelle son champion : un Nain trapu comme un tonneau.",
      "— Bata le Marteau ! Montre-lui ce qu'on a dans le ventre !",
      "Bata craque ses doigts. Ça fait un bruit inquiétant.",
    ],
    choix: [
      { texte: "Affronter Bata le Marteau", suivant: "ch2_forge_victoire", effet: { courage: +2 }, rep: "— En garde, Bata !", combat: true, combatId: "nain_champion" },
      { texte: "Finalement tenter l'énigme à la place", suivant: "ch2_forge_enigme", effet: { lachete: +1 }, rep: "— En fait, l'énigme m'irait mieux." },
    ]
  },

  ch2_forge_victoire: {
    id: "ch2_forge_victoire", lieu: "La Forge des Nains", chapitre: 2,
    texte: [
      "Bata le Marteau s'écroule, vaincu mais souriant.",
      "— Beau combat, l'humain ! grogne-t-il, admiratif.",
      "Le chef forgeron applaudit.",
      "— Bien battu ! Un humain qui bat Bata, ça mérite récompense.",
      "Il vous forge le joint sur-le-champ, à la chaleur de la forge.",
      "— Tiens. Et reviens te battre quand tu veux. Bata adore ça.",
    ],
    choix: [
      { texte: "Récupérer le joint", suivant: "ch2_retour_sav", effet: { courage: +3 }, rep: "— Merci. Et salue Bata pour moi.", item: "⚙️ Joint Forgé par les Nains (gagné au combat)" },
    ]
  },

  // ===== ROUTE MERLIN (sort foireux) =====
  ch2_merlin_intro: {
    id: "ch2_merlin_intro", lieu: "La Tour de Merlin", chapitre: 2,
    texte: [
      "La Tour de Merlin est remplie de fioles, de grimoires et de pigeons morts.",
      "— Réparer le Graal par magie ? dit Merlin. Mais bien sûr ! C'est dans mes cordes !",
      "— Vous êtes sûr ? La dernière fois vous avez fait tomber un pigeon mort.",
      "— Ça c'était un mardi. Les mardis sont mauvais pour la magie. On est quel jour ?",
      "— ...Vendredi.",
      "— Parfait ! Le vendredi tout réussit !",
      "Il n'a pas l'air sûr du tout. Mais il retrousse ses manches.",
    ],
    choix: [
      { texte: "Le laisser tenter le sort", suivant: "ch2_merlin_sort", effet: { incomprehension: +2 }, rep: "— Allez-y. Qu'est-ce qui pourrait mal tourner ?" },
      { texte: "Lui demander d'être prudent", suivant: "ch2_merlin_prudent", effet: { intelligence: +2 }, rep: "— Faites attention au Graal, quand même." },
      { texte: "Proposer de l'aider à préparer le sort", suivant: "ch2_merlin_ingredient", effet: { intelligence: +1 }, rep: "— Il vous faut quoi pour bien le faire ?" },
    ]
  },

  ch2_merlin_ingredient: {
    id: "ch2_merlin_ingredient", lieu: "La Tour de Merlin", chapitre: 2,
    texte: [
      "— M'aider ? Tiens, c'est nouveau ça, dit Merlin, méfiant puis ravi.",
      "— Pour un sort PROPRE, il me faudrait de la poudre de lune. J'en ai. Quelque part. Dans ce... bazar.",
      "Il désigne sa tour : un chaos de fioles, grimoires empilés, et pigeons (morts) un peu partout.",
      "— Cherchez une fiole bleue étiquetée 'POUDRE DE LUNE'. Ou 'POUDRE DE LUME'. J'écris mal.",
      "Vous fouillez. Première fiole : 'LARMES DE TROLL'. Deuxième : 'ÉTERNUEMENT DE FÉE (séché)'. Troisième : 'TRUC BLEU'.",
      "La quatrième, enfin : 'POUDRE DE LUNE' — mais juste à côté, une fiole identique marquée 'POUDRE DE LUNE (PÉRIMÉE - NE PAS UTILISER)'.",
    ],
    choix: [
      { texte: "Prendre la bonne fiole (lire les étiquettes)", suivant: "ch2_merlin_prudent", effet: { intelligence: +3 }, rep: "— Voilà la bonne. La non-périmée.", item: "🌙 Poudre de Lune" },
      { texte: "Prendre une fiole au hasard (flemme de lire)", suivant: "ch2_merlin_perime", effet: { incomprehension: +2 }, rep: "— Tenez, celle-là fera l'affaire." },
    ]
  },

  ch2_merlin_perime: {
    id: "ch2_merlin_perime", lieu: "La Tour de Merlin", chapitre: 2,
    texte: [
      "Vous tendez une fiole à Merlin sans regarder l'étiquette. La périmée, évidemment.",
      "Merlin la verse dans son chaudron. Le mélange devient... vert fluo. Puis il se met à chanter.",
      "— Heu. Ça devrait pas chanter, ça, dit Merlin.",
      "BOUM. Une explosion de poudre périmée recouvre toute la tour d'une substance gluante.",
      "Quand ça se dissipe : le Graal est réparé (par miracle), mais vous êtes tous les deux verts et collants.",
      "— Bon. Le Graal marche. Et on est verts. Match nul, conclut Merlin en s'essuyant.",
    ],
    choix: [
      { texte: "Repartir vert mais avec le Graal", suivant: "ch2_fin", effet: { incomprehension: +3 }, rep: "— J'ai connu pire. Je crois.", item: "🟢 Teinte Verte Persistante" },
    ]
  },

  ch2_merlin_sort: {
    id: "ch2_merlin_sort", lieu: "La Tour de Merlin", chapitre: 2,
    texte: [
      "Merlin lance l'incantation. Des étincelles fusent.",
      "— ABRACADABRA SACRÉ DE RÉPARATION !",
      "Une explosion de fumée violette envahit la tour.",
      "Quand la fumée se dissipe...",
      "Le Graal est réparé. Parfaitement. Il brille même plus qu'avant.",
      "— AH ! crie Merlin, triomphant.",
      "Mais vous avez maintenant une moustache violette qui pousse à vue d'œil.",
      "— Bon. Y'a un petit effet secondaire, admet Merlin.",
    ],
    choix: [
      { texte: "Accepter la moustache magique", suivant: "ch2_fin", effet: { charisme: +2, incomprehension: +2 }, rep: "— Au moins le Graal est réparé.", item: "🥸 Moustache Violette Magique" },
      { texte: "Exiger qu'il enlève la moustache", suivant: "ch2_merlin_remoustache", effet: { intelligence: +1 }, rep: "— Enlevez-moi ça TOUT DE SUITE." },
    ]
  },

  ch2_merlin_remoustache: {
    id: "ch2_merlin_remoustache", lieu: "La Tour de Merlin", chapitre: 2,
    texte: [
      "— Enlever la moustache ? Facile !",
      "Merlin relance un sort.",
      "La moustache disparaît. Vos sourcils aussi.",
      "— Voilà !",
      "— Vous m'avez enlevé les sourcils.",
      "— Détail. Ils repousseront. Probablement. Le Graal marche, c'est ça qui compte !",
      "Le Graal brille effectivement, parfaitement réparé.",
    ],
    choix: [
      { texte: "Repartir sans sourcils mais avec le Graal", suivant: "ch2_fin", effet: { incomprehension: +2 }, rep: "— Bon. Tant pis pour les sourcils.", item: "😐 Absence de Sourcils (temporaire ?)" },
    ]
  },

  ch2_merlin_prudent: {
    id: "ch2_merlin_prudent", lieu: "La Tour de Merlin", chapitre: 2,
    texte: [
      "— Prudent ? Je suis TOUJOURS prudent, dit Merlin, vexé.",
      "Il lance le sort avec des gestes exagérément délicats.",
      "Cette fois, pas d'explosion. Juste une douce lumière dorée.",
      "Le Graal se répare tout seul, en douceur.",
      "— Vous voyez ? Quand je me concentre, je suis excellent.",
      "— Pourquoi vous vous concentrez pas tout le temps alors ?",
      "— Parce que c'est fatigant. Allez, prenez votre Graal.",
    ],
    choix: [
      { texte: "Repartir avec le Graal parfaitement réparé", suivant: "ch2_fin", effet: { intelligence: +3 }, rep: "— Merci Merlin. Beau travail.", item: "✨ Graal Réparé par Magie (propre)" },
    ]
  },

  // ===== ROUTE DÉBROUILLE (réflexion + inventaire) =====
  ch2_debrouille: {
    id: "ch2_debrouille", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous examinez le Graal de près. La fuite vient d'une petite fissure à la base.",
      "Il vous faut quelque chose pour colmater. Vous fouillez votre sac.",
      "La fée vous observe, curieuse.",
      "— Un humain qui réfléchit. Ça change.",
      "Qu'est-ce que vous pourriez bien utiliser ?",
    ],
    choix: [
      { texte: "🛢️ Utiliser l'Huile de Joint Mystique (si vous l'avez)", suivant: "ch2_debrouille_huile", effet: { intelligence: +2 }, rep: "— Cette huile colmate tout, paraît-il.", requiertObjet: "Huile de Joint" },
      { texte: "Utiliser la Cuillère Forgée (si vous l'avez)", suivant: "ch2_debrouille_cuillere", effet: { intelligence: +2 }, rep: "— Cette cuillère est en métal sacré, non ?", requiertObjet: "Cuillère" },
      { texte: "Utiliser de la cervoise comme colle", suivant: "ch2_debrouille_cervoise", effet: { incomprehension: +2 }, rep: "— La cervoise, ça colle, non ?" },
      { texte: "Mâcher du pain pour faire un bouchon", suivant: "ch2_debrouille_pain", effet: { incomprehension: +3 }, rep: "— Du pain mâché ! Ça bouche tout !" },
      { texte: "Demander conseil à la fée", suivant: "ch2_debrouille_fee", effet: { charisme: +1 }, rep: "— Vous auriez une idée, vous ?" },
    ]
  },

  ch2_debrouille_huile: {
    id: "ch2_debrouille_huile", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous sortez la petite fiole d'huile dorée donnée par le marchand.",
      "La fée écarquille les yeux.",
      "— De l'Huile de Joint Mystique ! Mais ça fait des siècles qu'on n'en fabrique plus !",
      "— Un marchand me l'a donnée sur la route.",
      "— Un marchand ? Qui donne de l'Huile Mystique ? Gardez-le, ce marchand, c'est un saint.",
      "Quelques gouttes suffisent. La fissure du Graal se referme instantanément, parfaitement.",
      "— Voilà. Réparation impeccable. La meilleure que j'ai vue depuis longtemps.",
    ],
    choix: [
      { texte: "Repartir avec le Graal parfaitement réparé", suivant: "ch2_fin", effet: { intelligence: +3, charisme: +1 }, rep: "— Comme neuf. Merci !", item: "✨ Graal réparé à l'Huile Mystique" },
    ]
  },

  ch2_debrouille_cuillere: {
    id: "ch2_debrouille_cuillere", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous sortez la Cuillère Forgée à la Main.",
      "La fée l'examine, surprise.",
      "— Attendez. C'est du métal sacré de première qualité, ça.",
      "— Le forgeron du village m'a dit que c'était sa passion.",
      "— Il avait du talent. On peut fondre un bout du manche pour colmater la fissure.",
      "Elle s'exécute. En quelques minutes, le Graal est réparé avec un petit éclat de cuillère sacrée.",
      "— Réparé. Et avec une histoire en plus. J'aime ça.",
    ],
    choix: [
      { texte: "Repartir, fier de votre ingéniosité", suivant: "ch2_fin", effet: { intelligence: +4 }, rep: "— Qui aurait cru qu'une cuillère sauverait le Graal ?", item: "🥄 Graal réparé à la Cuillère (légendaire)" },
    ]
  },

  ch2_debrouille_cervoise: {
    id: "ch2_debrouille_cervoise", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous versez de la cervoise sur la fissure.",
      "Ça mousse. Ça colle un peu. Puis ça coule par terre.",
      "— C'est de la bière, dit la fée, atterrée.",
      "— C'est de la cervoise artisanale.",
      "— C'est de la BIÈRE.",
      "Le Graal fuit toujours, et maintenant il sent la taverne.",
      "— Bon. Essayez autre chose. Et nettoyez ça.",
    ],
    choix: [
      { texte: "Réessayer autre chose", suivant: "ch2_debrouille", effet: { incomprehension: +1 }, rep: "— Bon, mauvaise idée." },
    ]
  },

  ch2_debrouille_pain: {
    id: "ch2_debrouille_pain", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous mâchez du pain et tentez de boucher la fissure avec la mie.",
      "La fée vous regarde faire, partagée entre dégoût et fascination.",
      "Étonnamment... ça tient. Le pain mâché sèche et colmate la fuite.",
      "— C'est... c'est répugnant, dit la fée.",
      "— Mais ça marche.",
      "— Ça marche. Le Graal sacré, réparé à la salive et au pain. Je vais le noter dans le registre. Personne me croira.",
    ],
    choix: [
      { texte: "Repartir avec le Graal (réparé au pain)", suivant: "ch2_fin", effet: { incomprehension: +4 }, rep: "— L'important c'est le résultat.", item: "🍞 Graal Colmaté au Pain (peu glorieux)" },
    ]
  },

  ch2_debrouille_fee: {
    id: "ch2_debrouille_fee", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "— Une idée ? dit la fée. C'est mon métier, les idées.",
      "Elle se penche.",
      "— Entre nous ? Le joint du dragon c'est de l'arnaque. Une fissure pareille, n'importe quel métal sacré fait l'affaire.",
      "— Comme une cuillère sacrée par exemple ?",
      "— Par exemple. T'as quelque chose comme ça ?",
      "— Peut-être bien.",
      "— Alors t'as ta réponse. Cherche dans ton sac, l'humain.",
    ],
    choix: [
      { texte: "Retourner fouiller son sac", suivant: "ch2_debrouille", effet: { intelligence: +2 }, rep: "— Vous avez raison. Voyons voir." },
    ]
  },

  ch2_retour_sav: {
    id: "ch2_retour_sav", lieu: "SAV des Objets Sacrés", chapitre: 2,
    texte: [
      "Vous retournez au guichet 7 avec le joint.",
      "La fée le prend, le regarde, et en deux gestes répare le Graal.",
      "— Voilà. Plus de fuite. Garantie prolongée de 500 ans.",
      "— C'était donc si simple ?",
      "— Pour moi oui. Pour vous il a fallu un dragon. C'est ça le SAV.",
      "Elle tamponne votre formulaire.",
      "— Bon retour à Camelot. Et dites à Arthur que la prochaine fois, qu'il lise la notice.",
      "Le Graal brille à nouveau, intact. Il ne fuit plus.",
    ],
    choix: [
      { texte: "Rentrer triomphalement à Camelot", suivant: "ch2_inspecteur", effet: { courage: +2 }, rep: "Vous repartez, le Graal réparé sous le bras." },
    ]
  },

  ch2_inspecteur: {
    id: "ch2_inspecteur", lieu: "SAV des Objets Sacrés — La Sortie", chapitre: 2,
    texte: [
      "Vous franchissez à peine la porte qu'une voix nasillarde vous arrête.",
      "— Halte ! Inspecteur Qualité du SAV. Contrôle réglementaire de sortie.",
      "Un petit homme sec, lunettes sur le nez, brandit un classeur épais comme un mur.",
      "— Cet objet a-t-il été réparé selon le protocole 7-B-bis, alinéa 4 ?",
      "— Euh. La fée du guichet 7 l'a réparé.",
      "— La fée du guichet 7 n'a pas rempli le formulaire de conformité post-réparation. C'est une INFRACTION.",
      "Il sort un tampon menaçant.",
      "— Je vais devoir confisquer le Graal pour 'vérifications complémentaires'. Comptez six à huit ans.",
    ],
    choix: [
      { texte: "Le noyer sous sa propre paperasse (malin)", suivant: "ch2_inspecteur_paperasse", effet: { intelligence: +3 }, rep: "— Avez-vous le formulaire 12-C autorisant votre contrôle ?" },
      { texte: "Lui tenir tête fermement", suivant: "ch2_inspecteur_combat", effet: { courage: +2 }, rep: "— Vous ne confisquerez rien du tout." },
      { texte: "Tenter de l'amadouer poliment", suivant: "ch2_inspecteur_charme", effet: { charisme: +2 }, rep: "— Inspecteur, votre rigueur vous honore..." },
    ]
  },

  ch2_inspecteur_paperasse: {
    id: "ch2_inspecteur_paperasse", lieu: "SAV des Objets Sacrés — La Sortie", chapitre: 2,
    texte: [
      "— Avez-vous le formulaire 12-C autorisant votre contrôle de sortie ? demandez-vous, impassible.",
      "L'inspecteur se fige.",
      "— Le... le 12-C ?",
      "— Sans 12-C contresigné, votre contrôle est lui-même une infraction. Protocole 9-A, alinéa 2.",
      "Vous avez inventé ce protocole à l'instant. Mais lui ne le sait pas.",
      "— Je... attendez... je dois vérifier...",
      "Il s'enfonce dans son classeur, transpirant, cherchant un formulaire qui n'existe pas.",
      "— Bonne journée, inspecteur, dites-vous en partant tranquillement.",
      "— OUI ! Enfin... NON ! Attendez ! ...REVENEZ AVEC LE 12-C !",
    ],
    choix: [
      { texte: "Partir l'air de rien vers Camelot", suivant: "ch2_fin", effet: { intelligence: +2, charisme: +1 }, rep: "Vous filez sans vous retourner.", item: "📋 Maître de la Paperasse" },
    ]
  },

  ch2_inspecteur_combat: {
    id: "ch2_inspecteur_combat", lieu: "SAV des Objets Sacrés — La Sortie", chapitre: 2,
    texte: [
      "— Vous ne confisquerez rien du tout, dites-vous en posant la main sur votre arme.",
      "L'inspecteur recule, puis siffle dans un sifflet réglementaire.",
      "— AGENT DE SÉCURITÉ ! On a un récalcitrant au protocole !",
      "Un garde du SAV, immense, surgit en soupirant. Il vous jauge des pieds à la tête.",
      "Il voit votre posture, vos cicatrices, l'éclat dans votre regard de quelqu'un qui a déjà affronté un dragon.",
      "— ...Vous savez quoi ? dit le garde en se tournant vers l'inspecteur. Je suis payé au lance-pierre. Démerdez-vous.",
      "Et il repart en baillant. L'inspecteur, seul et soudain beaucoup moins courageux, déglutit.",
      "— Bon. On va dire que le contrôle est... concluant. Filez.",
    ],
    choix: [
      { texte: "Partir, vainqueur sans combattre", suivant: "ch2_fin", effet: { courage: +3 }, rep: "Vous partez, le regard noir.", item: "😤 Réputation Intimidante" },
    ]
  },

  ch2_inspecteur_charme: {
    id: "ch2_inspecteur_charme", lieu: "SAV des Objets Sacrés — La Sortie", chapitre: 2,
    texte: [
      "— Inspecteur, votre rigueur vous honore, dites-vous avec votre plus beau sourire.",
      "— ...Vous trouvez ?",
      "— Absolument. Le royaume manque cruellement de gens consciencieux comme vous.",
      "L'inspecteur rougit légèrement. Personne ne lui a jamais dit ça.",
      "— C'est... c'est rare qu'on reconnaisse mon travail. Les gens me détestent, vous savez.",
      "— C'est injuste. Sans vous, ce serait l'anarchie.",
      "Il essuie une larme derrière ses lunettes.",
      "— Allez. Filez avec votre Graal. Et... merci. Vraiment.",
      "— C'est moi qui vous remercie, inspecteur.",
    ],
    choix: [
      { texte: "Repartir, l'inspecteur ému aux larmes", suivant: "ch2_fin", effet: { charisme: +3 }, moral: +1, rep: "Vous partez, laissant un inspecteur transformé.", item: "🥲 Ami de l'Inspecteur" },
    ]
  },

  ch2_fin: {
    id: "ch2_fin", lieu: "Camelot", chapitre: 2,
    texte: [
      "Vous posez le Graal réparé sur la Table Ronde.",
      "— Il fuit plus, annoncez-vous fièrement.",
      "Arthur le prend, le retourne, vérifie.",
      "— Effectivement. Beau travail.",
      "Un silence.",
      "— Et... maintenant on en fait quoi ?",
      "Tout le monde se regarde. Encore.",
      "— On pourrait... le mettre sur une étagère ? propose Bohort.",
      "— On a risqué deux quêtes pour le mettre sur une étagère ? hurle Léodagan.",
      "— C'est un bel objet décoratif, dit Arthur en le posant sur une étagère.",
      "Le Graal brille paisiblement sur l'étagère. Voilà. C'est fait.",
      "Mais au loin, un cor résonne. Quelque chose approche de Camelot...",
    ],
    choix: [
      { texte: "Voir la fin du Chapitre 2", suivant: "FIN", effet: {}, rep: "" },
      { texte: "▶ Continuer vers le Chapitre 3", suivant: "CHAPITRE_3", effet: {}, rep: "" },
    ],
  },

};
