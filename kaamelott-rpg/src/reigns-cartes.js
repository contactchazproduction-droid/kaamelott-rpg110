// ============================================================
//  LES CARTES DU MODE "LE ROI, C'EST NUL"
//  Chaque carte a un id. Un choix peut déclencher une SUITE :
//   suite: { id: "id_carte", dans: 2 }  → la carte "id_carte"
//   apparaîtra dans ~2 décisions (conséquence différée).
//  Les cartes de suite ne sortent jamais au hasard (flag suiteOnly).
// ============================================================

// Personnages secondaires (ne sont pas des jauges, juste des "têtes" qui parlent)
export const SECONDAIRES = {
  marchand: { nom: "Aldéric le Marchand", emoji: "🧳", role: "Commerce louche" },
  voisin: { nom: "Roi Crétinus du royaume d'à côté", emoji: "🤴", role: "Royaume voisin" },
  fantome: { nom: "Le Fantôme du Roi Précédent", emoji: "👻", role: "Outre-tombe" },
  bouffon: { nom: "Triboulet le Bouffon", emoji: "🤡", role: "La Cour" },
  reine: { nom: "La Reine", emoji: "👸", role: "Vos appartements" },
  paysan_chelou: { nom: "Un Paysan Très Bizarre", emoji: "🧑‍🌾", role: "Le peuple (la frange chelou)" },
  sorcier: { nom: "Méraud le Mage", emoji: "🧙", role: "Arts occultes douteux" },
  pape: { nom: "Le Pape (lointain)", emoji: "👴", role: "Rome, paraît-il" },
  ours: { nom: "Un Ours", emoji: "🐻", role: "La forêt" },
  mort: { nom: "La Mort en personne", emoji: "💀", role: "La Faucheuse" },
};

export const CARTES = [
  // ===== CARTES DE BASE (tirage aléatoire) =====
  {
    id: "guerre_voisins", perso: "armee",
    texte: "Sire ! Le voisin nous a regardés de travers au marché. On lui fait une petite guerre ?",
    gauche: { label: "Non, la paix", effets: { armee: -15, peuple: +10, incomprehension: +5 } },
    droite: { label: "Allez, la guerre", effets: { armee: +20, peuple: -10, foi: -5 }, suite: { id: "guerre_resultat", dans: 3 } },
  },
  {
    id: "cathedrale", perso: "foi",
    texte: "Mon roi, le Ciel réclame une cathédrale en or. Avec un toboggan. Il a insisté sur le toboggan.",
    gauche: { label: "Refuser", effets: { foi: -20, peuple: +5 } },
    droite: { label: "Construire", effets: { foi: +20, peuple: -15, incomprehension: +10 }, suite: { id: "cathedrale_toboggan", dans: 2 } },
  },
  {
    id: "impots", perso: "peuple",
    texte: "M'sire ! Les impôts nous étranglent ! On peut même plus s'payer un navet !",
    gauche: { label: "Baisser les impôts", effets: { peuple: +20, armee: -10 } },
    droite: { label: "« C'est la crise »", effets: { peuple: -20, foi: +5 } },
  },
  {
    id: "ciel_plafond", perso: "incomprehension",
    texte: "Sire, le ciel... c'est le plafond du dehors ? J'ai dormi dehors, j'ai pas vu de plafond.",
    gauche: { label: "Lui expliquer", effets: { incomprehension: -15, peuple: -5 } },
    droite: { label: "« Oui, c'est ça »", effets: { incomprehension: +20 } },
  },
  {
    id: "neveu_general", perso: "armee",
    texte: "Mon neveu veut être général. Il a 9 ans. Mais il sait déjà faire « pan pan » avec les doigts.",
    gauche: { label: "Refuser", effets: { armee: -15 } },
    droite: { label: "Le nommer général", effets: { armee: +15, peuple: -10, incomprehension: +10 }, suite: { id: "neveu_bilan", dans: 3 } },
  },
  {
    id: "dimanche", perso: "foi",
    texte: "Sire, le peuple bosse le dimanche ! Scandale ! Interdisons le dimanche. Et le lundi tant qu'on y est.",
    gauche: { label: "Refuser", effets: { foi: -15, peuple: +5, armee: +5 } },
    droite: { label: "Interdire", effets: { foi: +20, peuple: +10, armee: -15 } },
  },
  {
    id: "dragon", perso: "peuple",
    texte: "M'sire, un dragon squatte la colline. Il fait des pâquerettes, mais ça fout les jetons.",
    gauche: { label: "Envoyer l'armée", effets: { armee: +10, peuple: +5, foi: -5 } },
    droite: { label: "Le laisser tranquille", effets: { peuple: -5, incomprehension: +10 }, gagneProtection: "dragon_ami", suite: { id: "dragon_retour", dans: 4 } },
  },
  {
    id: "moutons", perso: "incomprehension",
    texte: "Sire ! J'ai compté les moutons : « beaucoup ». J'ai noté « beaucoup » sur le registre. Ça va ?",
    gauche: { label: "« Recompte »", effets: { incomprehension: -10, armee: +5 } },
    droite: { label: "« Parfait, Persil »", effets: { incomprehension: +15, peuple: -5 } },
  },
  {
    id: "mage_or", perso: "foi",
    texte: "Mon roi, un mage transforme le plomb en or ! Il demande juste tout votre or pour commencer.",
    gauche: { label: "Le chasser", effets: { foi: +5, incomprehension: -5 } },
    droite: { label: "Financer", effets: { peuple: -15, incomprehension: +15, foi: -5 }, suite: { id: "mage_resultat", dans: 2 } },
  },
  {
    id: "epees_rouille", perso: "armee",
    texte: "Sire, nos épées sont rouillées. Budget armement ? Et un petit banquet de l'armement aussi ?",
    gauche: { label: "Juste les épées", effets: { armee: +5, peuple: +5 } },
    droite: { label: "Banquet compris", effets: { armee: +20, peuple: -15 } },
  },
  {
    id: "fete", perso: "peuple",
    texte: "M'sire ! On veut une fête ! Persil croit même que « fête » c'est un légume, c'est dire !",
    gauche: { label: "Pas de fête", effets: { peuple: -15, foi: +10 } },
    droite: { label: "Grande fête !", effets: { peuple: +20, foi: -10, incomprehension: +5 } },
  },
  {
    id: "secret_etat", perso: "incomprehension",
    texte: "Sire, je garde un secret d'État. Si secret que je peux pas vous dire lequel. Même à vous.",
    gauche: { label: "« Dis-moi tout »", effets: { incomprehension: -10, armee: +5 } },
    droite: { label: "« Continue, Persil »", effets: { incomprehension: +20 } },
  },
  {
    id: "comete", perso: "foi",
    texte: "Mon roi ! Cette comète est un signe ! Fin du monde, ou bonne récolte. Disons fin du monde, ça vend mieux.",
    gauche: { label: "Rassurer le peuple", effets: { foi: -10, peuple: +15 } },
    droite: { label: "Annoncer l'apocalypse", effets: { foi: +15, peuple: -20, incomprehension: +10 } },
  },
  {
    id: "plan_bataille", perso: "armee",
    texte: "Sire, mon plan de bataille est génial. Là c'est nous, là l'ennemi, et là... bon, j'ai renversé d'la soupe.",
    gauche: { label: "« Refais le plan »", effets: { armee: -10, incomprehension: -5 } },
    droite: { label: "« Génial, Gontran »", effets: { armee: +15, incomprehension: +15 } },
  },
  {
    id: "taxe_barbe", perso: "peuple",
    texte: "M'sire, une taxe sur les barbes ? Plus c'est long, plus on paye. Gontran a une barbe de trois mètres.",
    gauche: { label: "Pas de taxe", effets: { peuple: +10, armee: +5 } },
    droite: { label: "Taxer les barbes", effets: { peuple: -5, armee: -15, foi: +10 } },
  },
  {
    id: "relique", perso: "foi",
    texte: "Sire ! On a l'orteil de Saint Glinglin ! Enfin, un orteil. On suppose qu'il est saint.",
    gauche: { label: "« C'est un orteil »", effets: { foi: -15, incomprehension: -5 } },
    droite: { label: "Vénérer l'orteil", effets: { foi: +20, peuple: +5, incomprehension: +10 } },
  },
  {
    id: "sorciere", perso: "peuple",
    texte: "M'sire, la vieille fait des potions. Sorcière, ou juste douée pour la soupe ? Mystère.",
    gauche: { label: "La protéger", effets: { peuple: +10, foi: -15 } },
    droite: { label: "La livrer à l'Église", effets: { foi: +15, peuple: -15 } },
  },
  {
    id: "ambassadeur", perso: "incomprehension",
    texte: "Sire, l'ambassadeur parle pas notre langue. On s'est juste fixés deux heures. C'était bien.",
    gauche: { label: "Trouver un traducteur", effets: { incomprehension: -10, peuple: +5 } },
    droite: { label: "« Continuez à vous regarder »", effets: { incomprehension: +20 } },
  },
  {
    id: "tournoi", perso: "armee",
    texte: "Sire, un grand tournoi de joute ! Pour l'honneur ! Et parce que je parie gros sur moi.",
    gauche: { label: "Refuser", effets: { armee: -10, peuple: -5 } },
    droite: { label: "Grand tournoi !", effets: { armee: +15, peuple: +10, foi: -5 } },
  },
  {
    id: "famine", perso: "peuple",
    texte: "M'sire, la récolte est foutue. Y'a plus que des navets. Tout sent le navet. JE sens le navet.",
    gauche: { label: "Ouvrir les réserves", effets: { peuple: +20, armee: -10 } },
    droite: { label: "« Mangez des navets »", effets: { peuple: -20, incomprehension: +5 } },
  },
  {
    id: "miracle", perso: "foi",
    texte: "Sire ! Une statue a pleuré ! Bon, c'était une fuite du toit, mais le peuple adore. On capitalise ?",
    gauche: { label: "Dire la vérité", effets: { foi: -15, incomprehension: -10, peuple: -5 } },
    droite: { label: "« MIRACLE ! »", effets: { foi: +20, peuple: +10, incomprehension: +10 } },
  },
  {
    id: "impot_air", perso: "peuple",
    texte: "M'sire, on taxe l'air qu'on respire ? « Tout le monde respire, donc tout le monde paye. »",
    gauche: { label: "Refuser (évidemment)", effets: { peuple: +15, incomprehension: -5 } },
    droite: { label: "Taxer l'air", effets: { peuple: -25, foi: +5, incomprehension: +10 }, suite: { id: "impot_air_suite1", dans: 2 } },
  },
  {
    id: "chevalier_revenant", perso: "armee",
    texte: "Sire, un croisé est rentré après 30 ans. Il sait pas que c'est fini. Il attaque la boulangerie « ennemie ».",
    gauche: { label: "Le calmer", effets: { armee: -5, peuple: +10 } },
    droite: { label: "Le renommer général", effets: { armee: +15, peuple: -10, incomprehension: +15 } },
  },
  {
    id: "persil_perdu", perso: "incomprehension",
    texte: "Sire ! Perdu dans le château depuis 3 jours, j'ai fondé une colonie dans le couloir Est. On vous a élu maire.",
    gauche: { label: "Envoyer une équipe de secours", effets: { incomprehension: -15, armee: -5 } },
    droite: { label: "Accepter d'être maire", effets: { incomprehension: +20, peuple: -5 } },
  },
  {
    id: "voisin_mariage", perso: "foi",
    texte: "Sire, un mariage d'alliance ! La promise a 94 ans et trois dents. Mais un très joli moulin.",
    gauche: { label: "Refuser poliment", effets: { armee: -10, foi: -5 } },
    droite: { label: "Épouser le moulin", effets: { peuple: +5, armee: +10, incomprehension: +10 } },
  },
  {
    id: "biere_nationale", perso: "peuple",
    texte: "M'sire ! La cervoise, boisson officielle du royaume ! Pour l'identité nationale. Et pour boire, surtout.",
    gauche: { label: "Refuser", effets: { peuple: -10, foi: +10 } },
    droite: { label: "Cervoise nationale !", effets: { peuple: +20, foi: -10, incomprehension: +5 } },
  },

  // ===== CARTES DE SUITE (conséquences, jamais au hasard) =====
  {
    id: "guerre_resultat", perso: "armee", suiteOnly: true,
    texte: "Sire ! La guerre que vous avez déclarée est terminée ! On a... bon, on a perdu. Mais on a perdu avec PANACHE. Et on a ramené un drapeau ennemi. Enfin, une serviette.",
    gauche: { label: "« Bravo quand même »", effets: { armee: +10, peuple: -10 } },
    droite: { label: "« Une serviette ?! »", effets: { armee: -15, incomprehension: +10 } },
  },
  {
    id: "cathedrale_toboggan", perso: "foi", suiteOnly: true,
    texte: "Mon roi, la cathédrale est finie ! Le toboggan en or est... très glissant. Trois évêques sont déjà partis dans la fontaine. Mais le Ciel est content. Je crois.",
    gauche: { label: "Fermer le toboggan", effets: { foi: -10, peuple: +5 } },
    droite: { label: "« Le Ciel a voulu ça »", effets: { foi: +15, incomprehension: +10 } },
  },
  {
    id: "neveu_bilan", perso: "armee", suiteOnly: true,
    texte: "Sire, mon neveu général de 9 ans a mené sa première bataille. Il a déclaré la guerre à un troupeau de vaches. On a gagné. Les vaches se sont rendues. C'est un héros.",
    gauche: { label: "Le démettre", effets: { armee: -10, incomprehension: -5 } },
    droite: { label: "Médaille pour le petit", effets: { armee: +10, incomprehension: +15, peuple: -5 } },
  },
  {
    id: "dragon_retour", perso: "peuple", suiteOnly: true,
    texte: "M'sire... vous vous souvenez du gentil dragon aux pâquerettes ? Il a mangé le facteur. Et la moitié du courrier. Du coup vos impôts en retard sont... annulés ? C'est pas si mal ?",
    gauche: { label: "Le chasser maintenant", effets: { armee: +10, peuple: +5, incomprehension: +5 } },
    droite: { label: "« Plus de courrier ! »", effets: { peuple: -10, incomprehension: +15 } },
  },
  {
    id: "mage_resultat", perso: "incomprehension", suiteOnly: true,
    texte: "Sire, le mage qui transformait le plomb en or a... disparu. Avec l'or. Et le plomb. Et un peu de la vaisselle royale. Mais il a laissé un mot : « merci ».",
    gauche: { label: "Lancer une poursuite", effets: { armee: +5, peuple: +5 } },
    droite: { label: "« Au moins il est poli »", effets: { incomprehension: +20, peuple: -10 } },
  },

  // ===== NOUVELLE FOURNÉE : CARTES DES 4 CONSEILLERS =====
  {
    id: "croisade", perso: "foi",
    texte: "Mon roi ! Lançons une croisade ! Vers où ? On sait pas encore. Contre qui ? On verra sur place. Mais l'idée est là, et elle est sainte !",
    gauche: { label: "Refuser", effets: { foi: -15, armee: -5, peuple: +10 } },
    droite: { label: "En avant !", effets: { foi: +20, armee: +10, peuple: -15 }, suite: { id: "croisade_retour", dans: 3 } },
  },
  {
    id: "espion", perso: "armee",
    texte: "Sire, j'ai démasqué un espion ennemi ! Bon, c'était le boulanger. Il avait juste de la farine sur la figure. Mais on n'est jamais trop prudent. On le pend ?",
    gauche: { label: "Le libérer", effets: { peuple: +10, armee: -10 } },
    droite: { label: "Interroger le boulanger", effets: { armee: +5, peuple: -15, incomprehension: +10 } },
  },
  {
    id: "greve_paysans", perso: "peuple",
    texte: "M'sire ! On fait grève ! On veut deux jours de repos par semaine ! ... C'est quoi une semaine déjà ? Bon, on veut du repos, c'est tout, on sait pas quand.",
    gauche: { label: "Refuser le repos", effets: { peuple: -15, armee: +5, foi: +5 } },
    droite: { label: "Accorder le repos", effets: { peuple: +20, armee: -10 } },
  },
  {
    id: "calendrier", perso: "incomprehension",
    texte: "Sire, j'ai inventé un nouveau calendrier ! Y'a 13 mois, dont un qui s'appelle « Truc ». Et les mardis sont supprimés. Personne aimait les mardis de toute façon.",
    gauche: { label: "Garder l'ancien", effets: { incomprehension: -10, peuple: +5 } },
    droite: { label: "Adopter le calendrier", effets: { incomprehension: +25, peuple: -10 } },
  },
  {
    id: "indulgences", perso: "foi",
    texte: "Mon roi, vendons des indulgences ! Tu paies, t'es pardonné ! C'est comme acheter son paradis. On fait même des soldes le vendredi. Le Ciel adore les soldes.",
    gauche: { label: "Interdire ce commerce", effets: { foi: -15, peuple: +10 } },
    droite: { label: "Lancer les soldes du paradis", effets: { foi: +15, peuple: -10, incomprehension: +5 } },
  },
  {
    id: "mur", perso: "armee",
    texte: "Sire ! Construisons un grand mur autour du royaume ! Pour la défense ! On fera payer les voisins... bon, ils refusent de payer. On fera payer le peuple alors.",
    gauche: { label: "Pas de mur", effets: { armee: -10, peuple: +10 } },
    droite: { label: "Construire le mur", effets: { armee: +15, peuple: -15, incomprehension: +5 }, suite: { id: "mur_retour", dans: 3 } },
  },
  {
    id: "puits", perso: "peuple",
    texte: "M'sire, le puits du village est à sec. Les gens boivent que de la cervoise du coup. Le village entier est bourré depuis trois semaines. C'est festif mais c'est ingérable.",
    gauche: { label: "Creuser un nouveau puits", effets: { peuple: +15, armee: -5 } },
    droite: { label: "« Laissez-les boire »", effets: { peuple: +5, incomprehension: +15, foi: -10 } },
  },
  {
    id: "carte_royaume", perso: "incomprehension",
    texte: "Sire ! J'ai dessiné la carte du royaume ! Alors... le château est là. Et tout autour, j'ai écrit « zone mystérieuse ». Parce que j'y suis jamais allé. Ça fait beaucoup de mystère.",
    gauche: { label: "Envoyer des explorateurs", effets: { incomprehension: -15, armee: +5 } },
    droite: { label: "« Le mystère, c'est bien »", effets: { incomprehension: +20 } },
  },
  {
    id: "saint_patron", perso: "foi",
    texte: "Mon roi, le royaume n'a pas de saint patron ! Je propose Saint Roger, patron des gens qui s'appellent Roger. C'est un début. On élargira après.",
    gauche: { label: "Choisir un vrai saint", effets: { foi: +10, incomprehension: -5 } },
    droite: { label: "Saint Roger, va", effets: { foi: +5, incomprehension: +15, peuple: +5 } },
  },
  {
    id: "deserteurs", perso: "armee",
    texte: "Sire, la moitié de l'armée a déserté pour devenir... fleuristes. Ils disent que la guerre c'est moche et que les fleurs c'est joli. Difficile de leur donner tort, mais bon.",
    gauche: { label: "Les laisser fleuristes", effets: { armee: -15, peuple: +15 } },
    droite: { label: "Les forcer à revenir", effets: { armee: +15, peuple: -10 } },
  },
  {
    id: "loup", perso: "peuple",
    texte: "M'sire ! Un loup mange nos moutons ! Enfin, on croit. On a jamais vu le loup. On a jamais vu les moutons non plus d'ailleurs. Mais y'a un problème, ça c'est sûr.",
    gauche: { label: "Envoyer des chasseurs", effets: { armee: +5, peuple: +10 } },
    droite: { label: "« Quels moutons ? »", effets: { incomprehension: +15, peuple: -5 } },
  },
  {
    id: "horloge", perso: "incomprehension",
    texte: "Sire, on a reçu une horloge mécanique d'un pays lointain. Personne sait la lire. Du coup on a décidé qu'il est « environ l'heure ». Tout le temps. C'est reposant.",
    gauche: { label: "Apprendre à la lire", effets: { incomprehension: -15 } },
    droite: { label: "« Il est environ l'heure »", effets: { incomprehension: +20, peuple: +5 } },
  },
  {
    id: "jeune", perso: "foi",
    texte: "Mon roi, l'Église impose un grand jeûne ! Personne ne mange pendant une semaine ! Sauf moi, parce que je dois garder des forces pour surveiller que personne mange.",
    gauche: { label: "Refuser le jeûne", effets: { foi: -15, peuple: +15 } },
    droite: { label: "Imposer le jeûne", effets: { foi: +15, peuple: -20 } },
  },
  {
    id: "catapulte", perso: "armee",
    texte: "Sire ! J'ai une catapulte ! Je sais pas quoi lancer avec. J'ai essayé des vaches mais elles aiment pas. J'ai pensé à Persil ? Il a dit oui, mais il comprend jamais les questions.",
    gauche: { label: "Interdire de lancer Persil", effets: { armee: -5, incomprehension: -5 } },
    droite: { label: "« Lance des fleurs »", effets: { armee: +5, peuple: +10, incomprehension: +5 } },
  },
  {
    id: "recensement", perso: "peuple",
    texte: "M'sire, on a fait le recensement. Y'a... beaucoup de gens. Et trois qui s'appellent tous Gérard. Ils refusent de changer de nom. C'est le chaos administratif des Gérard.",
    gauche: { label: "Forcer un à changer", effets: { peuple: -10, incomprehension: +5 } },
    droite: { label: "« Vivent les Gérard »", effets: { peuple: +15, incomprehension: +10 } },
  },

  // ===== PERSOS SECONDAIRES =====
  {
    id: "marchand_tapis", persoCustom: { nom: "Aboubakar le Marchand", emoji: "🧞", role: "Marchand ambulant" },
    texte: "Nobles salutations, ô Roi ! J'ai un tapis volant ! Enfin, il vole pas. Mais il est très beau. Et si vous y croyez très fort, qui sait ? 200 pièces, affaire en or !",
    gauche: { label: "Refuser l'arnaque", effets: { peuple: +5, incomprehension: -5 } },
    droite: { label: "Acheter le tapis", effets: { peuple: -10, incomprehension: +15 }, suite: { id: "marchand_retour", dans: 3 } },
  },
  {
    id: "voisin_roi", persoCustom: { nom: "Roi Crétin III", emoji: "🤴", role: "Royaume voisin" },
    texte: "Cher voisin ! Mon royaume et le vôtre devraient fusionner ! Sous mon autorité, évidemment. Vous garderiez un joli titre : « Sous-roi adjoint des basses-cours ». Alléchant, non ?",
    gauche: { label: "Refuser fermement", effets: { armee: +10, peuple: +5, incomprehension: -5 } },
    droite: { label: "« Sous-roi, pourquoi pas »", effets: { armee: -20, peuple: -10 } },
  },
  {
    id: "fantome", persoCustom: { nom: "Le Fantôme du Roi Précédent", emoji: "👻", role: "Outre-tombe" },
    texte: "BOUUUH ! C'est moi, l'ancien roi ! Je hante le château ! J'ai un message de la plus haute importance depuis l'au-delà : où j'ai mis mes clés ? Ça me hante. Littéralement.",
    gauche: { label: "Chercher ses clés", effets: { incomprehension: +10, peuple: -5 }, suite: { id: "fantome_retour", dans: 3 } },
    droite: { label: "L'ignorer", effets: { foi: -10, incomprehension: +5 } },
  },
  {
    id: "belle_mere", persoCustom: { nom: "Dame Ragondine", emoji: "👵", role: "Votre belle-mère" },
    texte: "Mon gendre ! Votre royaume est mal tenu ! De mon temps, les paysans étaient polis, les guerres finissaient à l'heure, et les rois ne portaient pas CETTE couronne. Franchement.",
    gauche: { label: "« Oui, belle-maman »", effets: { incomprehension: +10, foi: +5 } },
    droite: { label: "La renvoyer chez elle", effets: { peuple: +10, incomprehension: -5 } },
  },
  {
    id: "troubadour", persoCustom: { nom: "Lancelot du Lavabo", emoji: "🎻", role: "Troubadour" },
    texte: "Ô grand Roi ! J'ai composé une ballade sur vos exploits ! Bon, vous avez pas d'exploits, alors j'ai inventé. Dans la chanson, vous combattez un ours géant. Vous perdez, mais avec panache !",
    gauche: { label: "Interdire la chanson", effets: { peuple: -10, foi: +5 } },
    droite: { label: "« J'adore cette ballade »", effets: { peuple: +15, incomprehension: +10 } },
  },
  {
    id: "inventeur", persoCustom: { nom: "Léonard de Trucmuche", emoji: "🔧", role: "Inventeur" },
    texte: "Sire ! J'ai inventé une machine qui vole ! Regardez ! ... Bon, là elle vole pas. Elle a jamais volé. Elle fait surtout du bruit et elle a écrasé deux poules. Mais l'AVENIR, sire !",
    gauche: { label: "Arrêter les frais", effets: { peuple: +5, incomprehension: -10 } },
    droite: { label: "Financer l'avenir", effets: { peuple: -10, incomprehension: +20 }, suite: { id: "inventeur_retour", dans: 3 } },
  },
  {
    id: "peste_marchand", persoCustom: { nom: "Le Médecin de Peste", emoji: "🦤", role: "Médecin" },
    texte: "Bonjour. Masque à bec, comme la mode l'exige. J'ai un remède contre tout : la saignée. Mal de tête ? Saignée. Jambe cassée ? Saignée. Trop saigné ? ... Saignée. C'est universel.",
    gauche: { label: "Refuser ses services", effets: { peuple: +10, foi: -5 } },
    droite: { label: "« Saignez tout le monde »", effets: { peuple: -20, foi: +5, incomprehension: +10 } },
  },
  {
    id: "enfant_roi", persoCustom: { nom: "Un Gamin du Village", emoji: "🧒", role: "Enfant" },
    texte: "Eh, le roi ! Pourquoi t'es roi, toi ? C'est qui qui a décidé ? Moi je peux être roi ? J'ai une couronne en carton. Elle est mieux que la tienne. La tienne elle est moche.",
    gauche: { label: "Lui expliquer la monarchie", effets: { incomprehension: -10, peuple: +5 } },
    droite: { label: "Lui donner le trône 5 min", effets: { peuple: +15, incomprehension: +15, armee: -5 } },
  },

  // ===== CHAÎNES DE SUITES (mini-histoires) =====
  // Chaîne du tapis volant
  {
    id: "marchand_retour", persoCustom: { nom: "Aboubakar le Marchand", emoji: "🧞", role: "Marchand ambulant" }, suiteOnly: true,
    texte: "Ô Roi ! Vous vous souvenez du tapis ? Bonne nouvelle : un client a sauté du toit en y croyant très fort. Mauvaise nouvelle : il s'est cassé les deux jambes. On dit que c'est un demi-succès !",
    gauche: { label: "Le bannir", effets: { peuple: +10, incomprehension: -5 } },
    droite: { label: "Racheter un tapis", effets: { peuple: -15, incomprehension: +20 }, suite: { id: "marchand_final", dans: 3 } },
  },
  {
    id: "marchand_final", persoCustom: { nom: "Aboubakar le Marchand", emoji: "🧞", role: "Marchand ambulant" }, suiteOnly: true,
    texte: "SIRE ! INCROYABLE ! Votre dernier tapis a VRAIMENT volé ! Trois mètres ! Devant témoins ! Bon, le passager n'est jamais redescendu et flotte quelque part au-dessus de la Bretagne, mais ON A RÉUSSI ! Je peux en produire mille !",
    gauche: { label: "Tout arrêter, par pitié", effets: { peuple: +15, incomprehension: -10 } },
    droite: { label: "MILLE TAPIS VOLANTS", effets: { peuple: -10, incomprehension: +25, armee: -10 } },
  },
  // Chaîne croisade
  {
    id: "croisade_retour", perso: "foi", suiteOnly: true,
    texte: "Mon roi, la croisade est revenue ! Ils ont marché six mois, se sont perdus, ont fait demi-tour, et sont rentrés. Mais ils ont trouvé un super resto sur la route. Croisade gastronomique réussie !",
    gauche: { label: "« Quel gâchis »", effets: { foi: -15, armee: -5 } },
    droite: { label: "Demander l'adresse du resto", effets: { foi: +10, peuple: +10, incomprehension: +10 } },
  },
  // Chaîne du mur
  {
    id: "mur_retour", perso: "armee", suiteOnly: true,
    texte: "Sire, le grand mur est fini ! Petit souci : on s'est trompés de côté. Le mur est À L'INTÉRIEUR du royaume. On a muré le marché. Les gens font leurs courses par-dessus avec une échelle.",
    gauche: { label: "Démolir le mur", effets: { armee: -10, peuple: +15 } },
    droite: { label: "« Vendez des échelles »", effets: { peuple: -5, incomprehension: +15 } },
  },
  // Chaîne fantôme (suite)
  {
    id: "fantome_retour", persoCustom: { nom: "Le Fantôme du Roi Précédent", emoji: "👻", role: "Outre-tombe" }, suiteOnly: true,
    texte: "BOUUUH ! J'ai retrouvé mes clés ! Elles étaient dans l'au-delà, sur le frigo de l'au-delà. Du coup je peux enfin... bah en fait je sais plus ce que je voulais ouvrir. Je reste hanter, du coup.",
    gauche: { label: "« Repose en paix »", effets: { foi: +10, incomprehension: -5 } },
    droite: { label: "L'embaucher comme conseiller", effets: { incomprehension: +20, foi: -10 } },
  },
  // Chaîne inventeur (suite)
  {
    id: "inventeur_retour", persoCustom: { nom: "Léonard de Trucmuche", emoji: "🔧", role: "Inventeur" }, suiteOnly: true,
    texte: "SIRE ! ÇA A VOLÉ ! Trois secondes ! Avant de s'écraser dans la cathédrale ! Mais ça a VOLÉ ! Bon, y'a plus de cathédrale. Et plus de machine. Mais l'Humanité a progressé aujourd'hui !",
    gauche: { label: "Lui couper les vivres", effets: { peuple: +5, foi: +10, incomprehension: -10 } },
    droite: { label: "« CONTINUEZ ! »", effets: { foi: -15, incomprehension: +20, peuple: -5 } },
  },
  // Nouvelle chaîne longue : l'impôt sur l'air (2 niveaux de suite)
  {
    id: "impot_air_suite1", perso: "peuple", suiteOnly: true,
    texte: "M'sire ! La taxe sur l'air est un désastre ! Les gens retiennent leur respiration pour pas payer ! Trois personnes sont devenues toutes bleues ! Persil a tenu 4 minutes, on l'applaudit mais c'est inquiétant.",
    gauche: { label: "Annuler la taxe", effets: { peuple: +20, incomprehension: -5 } },
    droite: { label: "Taxer aussi l'apnée", effets: { peuple: -20, incomprehension: +15 } },
  },

  // ===== ENCORE DES CARTES SIMPLES POUR LE VOLUME =====
  {
    id: "chien_royal", perso: "peuple",
    texte: "M'sire, le chien royal a mordu un noble. Le noble veut qu'on exécute le chien. Le peuple adore ce chien. Honnêtement, le peuple préfère le chien au noble. Nous aussi un peu.",
    gauche: { label: "Gracier le chien", effets: { peuple: +15, foi: -5 } },
    droite: { label: "Punir le chien", effets: { peuple: -20, foi: +5 } },
  },
  {
    id: "prophetie", perso: "foi",
    texte: "Mon roi ! Une prophétie annonce qu'un héros né un mardi sauvera le royaume ! Problème : on a supprimé les mardis le mois dernier. Donc plus de héros possible. On a un peu merdé.",
    gauche: { label: "Rétablir les mardis", effets: { incomprehension: -10, foi: +5 } },
    droite: { label: "« On se passera de héros »", effets: { incomprehension: +15, armee: -5 } },
  },
  {
    id: "duel", perso: "armee",
    texte: "Sire, un chevalier vous défie en duel pour l'honneur ! Bon, c'est Gontran-Junior, votre neveu général de 9 ans. Il vous défie avec une épée en bois. Mais l'honneur est l'honneur.",
    gauche: { label: "Décliner dignement", effets: { armee: -5, peuple: +5 } },
    droite: { label: "Accepter le duel", effets: { armee: +10, incomprehension: +10, peuple: +5 } },
  },
  {
    id: "impot_sourire", perso: "incomprehension",
    texte: "Sire, j'ai eu une idée de loi : obliger les gens à sourire. Un royaume heureux, c'est un royaume qui sourit ! Ceux qui sourient pas, on les... bah on sait pas encore. On improvise.",
    gauche: { label: "Refuser cette loi", effets: { incomprehension: -10, peuple: +10 } },
    droite: { label: "Sourire obligatoire", effets: { incomprehension: +20, peuple: -15 } },
  },
  {
    id: "tresor", perso: "peuple",
    texte: "M'sire ! On a trouvé un trésor en creusant ! Enfin... c'est le trésor qu'on avait enterré l'an dernier pour le cacher des voleurs. On s'est volés nous-mêmes. On est nos propres ennemis.",
    gauche: { label: "Le ranger (encore)", effets: { incomprehension: +10 } },
    droite: { label: "Faire la fête avec", effets: { peuple: +15, foi: -5, armee: +5 } },
  },
  {
    id: "eclipse", perso: "foi",
    texte: "Mon roi ! Le soleil a disparu en plein jour ! C'est l'apocalypse ! ... Ah non, c'est revenu. Fausse alerte. C'était juste un gros nuage. Mais on a eu peur, avouez. Moi j'ai prié et tout.",
    gauche: { label: "« C'était un nuage »", effets: { foi: -10, incomprehension: -5 } },
    droite: { label: "Remercier le Ciel", effets: { foi: +15, peuple: +5, incomprehension: +5 } },
  },
  {
    id: "concours", perso: "peuple",
    texte: "M'sire ! Grand concours du plus gros navet du royaume ! Le gagnant a fait pousser un navet de 12 kilos ! On sait pas quoi en faire mais on est très fiers. On l'a appelé Robert.",
    gauche: { label: "« C'est qu'un navet »", effets: { peuple: -10, incomprehension: -5 } },
    droite: { label: "Anoblir Robert le navet", effets: { peuple: +20, incomprehension: +15, foi: -5 } },
  },
  {
    id: "armure", perso: "armee",
    texte: "Sire, j'ai commandé des armures dorées pour parader. Elles sont magnifiques ! Petit détail : elles pèsent 80 kilos chacune. Dès qu'un soldat tombe, il peut plus se relever. Mais c'est beau.",
    gauche: { label: "Reprendre des armures normales", effets: { armee: +5, peuple: +5 } },
    droite: { label: "Garder les dorées", effets: { armee: +15, peuple: -10, incomprehension: +5 } },
  },
  {
    id: "langue", perso: "incomprehension",
    texte: "Sire ! J'ai inventé une nouvelle langue officielle ! Elle a que trois mots : « truc », « machin » et « bidule ». On peut tout dire avec ! Enfin, je crois. Truc, non ? Machin !",
    gauche: { label: "Garder le français", effets: { incomprehension: -15, peuple: +5 } },
    droite: { label: "« Bidule ! »", effets: { incomprehension: +25, peuple: -5 } },
  },
  {
    id: "rats", perso: "peuple",
    texte: "M'sire, le château est envahi de rats ! On a engagé un joueur de flûte pour les chasser. Il a emmené les rats... et aussi tous les enfants. Et trois adultes distraits. On récupère qui en priorité ?",
    gauche: { label: "Les enfants d'abord", effets: { peuple: +10, armee: -5 } },
    droite: { label: "« Gardez les rats partis »", effets: { peuple: -15, incomprehension: +15 } },
  },
  {
    id: "statue", perso: "foi",
    texte: "Mon roi ! On a sculpté votre statue ! Elle est... ressemblante. Trop, peut-être. On vous a fait le double menton ET la calvitie. C'est de l'art réaliste. Très réaliste. Trop réaliste, diraient certains.",
    gauche: { label: "Exiger des retouches", effets: { foi: -5, incomprehension: +5, peuple: -5 } },
    droite: { label: "Assumer le double menton", effets: { peuple: +15, foi: +5 } },
  },
  {
    id: "tournoi_persil", persoCustom: { nom: "Persil le Val", emoji: "🤷", role: "L'Incompréhension" },
    texte: "Sire, je me suis inscrit au tournoi de joute. J'ai mis l'armure. À l'envers. Je vois rien. Je tiens la lance par le mauvais bout. Je suis monté sur une chèvre au lieu d'un cheval. Je suis prêt !",
    gauche: { label: "L'en empêcher", effets: { incomprehension: -10, peuple: +5 } },
    droite: { label: "« Bonne chance Persil »", effets: { incomprehension: +20, peuple: +10, armee: -5 } },
  },
  {
    id: "ours", perso: "armee",
    texte: "Sire ! Un ours s'est introduit dans la salle du trône ! Gontran propose de le combattre. L'ours propose rien, il mange juste le rideau. Honnêtement l'ours a l'air plus posé que Gontran.",
    gauche: { label: "Laisser sortir l'ours", effets: { peuple: +5, incomprehension: +10 } },
    droite: { label: "Lâcher Gontran dessus", effets: { armee: +10, incomprehension: +15, peuple: -5 } },
  },
  {
    id: "taxe_chat", perso: "peuple",
    texte: "M'sire, proposition : taxer les chats. Y'en a partout. Ils payent pas d'impôts. Ils dorment 20 heures par jour. C'est limite provocant. On les taxe ou on continue à se faire dominer par eux ?",
    gauche: { label: "Ne pas taxer les chats", effets: { peuple: +10, incomprehension: +5 } },
    droite: { label: "Taxer les chats", effets: { peuple: -10, incomprehension: +15 } },
  },
  {
    id: "pont", perso: "incomprehension",
    texte: "Sire, on a construit un pont ! Il est magnifique ! Il relie... rien à rien. Y'a pas de rivière. On a construit un pont au milieu d'un champ. Les gens marchent dessus juste pour le plaisir, ceci dit.",
    gauche: { label: "Le démolir", effets: { incomprehension: -10, peuple: -5 } },
    droite: { label: "« Un pont récréatif »", effets: { incomprehension: +15, peuple: +10 } },
  },

  // ===== FOURNÉE "REIGN A LOT" =====
  {
    id: "ra_peste", perso: "peuple",
    texte: "M'sire ! La peste au village ! Ou un gros rhume. Mais personne veut bosser. On fait quoi ?",
    gauche: { label: "Confiner tout le monde", effets: { peuple: -10, foi: +10, incomprehension: +5 } },
    droite: { label: "« C'est qu'un rhume »", effets: { peuple: +5, armee: -10 } },
  },
  {
    id: "ra_impot_chapeaux", perso: "foi",
    texte: "Sire, une taxe sur les chapeaux ? Plus c'est haut, plus on paye. L'évêque est devenu tout silencieux.",
    gauche: { label: "Pas de taxe", effets: { foi: +10, peuple: -5 } },
    droite: { label: "Taxer les chapeaux", effets: { foi: -15, peuple: +10 } },
  },
  {
    id: "ra_licorne", persoCustom: { nom: "Un Paysan Émerveillé", emoji: "🦄", role: "Le peuple" },
    texte: "M'SIRE ! J'ai vu une licorne ! Bon, un cheval avec une carotte sur le front. Mais j'y crois !",
    gauche: { label: "« C'est une carotte »", effets: { incomprehension: -10, peuple: -5 } },
    droite: { label: "Licorne nationale !", effets: { incomprehension: +20, peuple: +10 } },
  },
  {
    id: "ra_gontran_retraite", perso: "armee",
    texte: "Sire, je songe à la retraite. Mais avant : UNE dernière guerre. Pour partir sur une belle défaite.",
    gauche: { label: "Lui refuser sa guerre", effets: { armee: -15 } },
    droite: { label: "Une dernière pour la route", effets: { armee: +15, peuple: -15, foi: -5 } },
  },
  {
    id: "ra_persil_roi", perso: "incomprehension",
    texte: "Sire, si vous êtes roi et que je vous conseille... c'est un peu moi le roi, non ? Je me suis auto-couronné.",
    gauche: { label: "« Non, Persil. »", effets: { incomprehension: -10, armee: +5 } },
    droite: { label: "« ...Logique. »", effets: { incomprehension: +25 } },
  },
  {
    id: "ra_ours_maire", persoCustom: { nom: "Un Ours", emoji: "🐻", role: "La forêt" },
    texte: "*Un ours grogne.* Il s'est présenté aux élections du village. Et il a gagné. Il est maire.",
    gauche: { label: "Annuler l'élection", effets: { peuple: -10, incomprehension: +5 } },
    droite: { label: "Respecter la démocratie", effets: { peuple: +15, incomprehension: +15 } },
  },
  {
    id: "ra_voisin_cadeau", persoCustom: { nom: "Roi Crétin III", emoji: "🤴", role: "Royaume voisin" },
    texte: "Cher voisin ! Je vous offre un cheval de bois géant ! Ne regardez SURTOUT pas dedans. Faites-le entrer.",
    gauche: { label: "Refuser le cheval louche", effets: { armee: +10, incomprehension: -5 } },
    droite: { label: "Faire entrer le cheval", effets: { armee: -20, peuple: -10 } },
  },
  {
    id: "ra_biere_eau", perso: "peuple",
    texte: "M'sire, la rivière est polluée. Du coup tout le monde boit que d'la cervoise. Tout le monde est joyeux.",
    gauche: { label: "Nettoyer la rivière", effets: { peuple: -5, foi: +10, incomprehension: -5 } },
    droite: { label: "« Vive la cervoise »", effets: { peuple: +15, incomprehension: +10, armee: -5 } },
  },
  {
    id: "ra_prophete", persoCustom: { nom: "Un Prophète de Rue", emoji: "🧎", role: "La frange illuminée" },
    texte: "ÔÔÔ ROI ! La fin du monde est pour mardi ! Donnez-moi vos biens, ça aide à se préparer !",
    gauche: { label: "Le faire taire", effets: { foi: +5, peuple: +5, incomprehension: -10 } },
    droite: { label: "Donner ses biens", effets: { foi: -10, peuple: -15, incomprehension: +20 } },
  },
  {
    id: "ra_merlan_potion", perso: "foi",
    texte: "Mon roi ! Ma potion d'immortalité ! Le premier testeur a explosé, mais c'était un souci de dosage.",
    gauche: { label: "« Surtout pas »", effets: { foi: -5, incomprehension: -5 } },
    droite: { label: "Tester la potion", effets: { foi: +10, peuple: -10, incomprehension: +20 } },
  },
  {
    id: "ra_taxe_sourire", perso: "incomprehension",
    texte: "Sire, on taxe les gens qui sourient. S'ils sourient, c'est qu'ils ont les moyens. Implacable, non ?",
    gauche: { label: "Abandonner l'idée", effets: { incomprehension: -10, peuple: +10 } },
    droite: { label: "Taxer les sourires", effets: { incomprehension: +20, peuple: -15 } },
  },
  {
    id: "ra_chateau_fort", perso: "armee",
    texte: "Sire, nos murailles sont faibles. On bâtit en pierre ? Le château actuel est en bois. Et un peu en feu.",
    gauche: { label: "« On a pas les sous »", effets: { armee: -10, peuple: +5 } },
    droite: { label: "Construire en pierre", effets: { armee: +15, peuple: -10 } },
  },
  {
    id: "ra_festin", perso: "peuple",
    texte: "M'sire ! Un festin géant pour votre anniversaire ! En votre honneur ! Vous payez, évidemment.",
    gauche: { label: "Festin modeste", effets: { peuple: +5, foi: +5 } },
    droite: { label: "FESTIN GÉANT", effets: { peuple: +20, armee: -10, foi: -5 } },
  },
  {
    id: "ra_relique_fausse", perso: "foi",
    texte: "Sire, un pèlerin vend « un cheveu de saint Machin ». Il en a 4000 en stock. Les fidèles adorent.",
    gauche: { label: "Dénoncer l'arnaque", effets: { foi: -10, incomprehension: -5, peuple: +5 } },
    droite: { label: "Acheter des cheveux", effets: { foi: +15, peuple: -10 } },
  },
  {
    id: "ra_dragon_facture", persoCustom: { nom: "Le Dragon", emoji: "🐉", role: "La colline" },
    texte: "*Le dragon pose un parchemin.* Je garde votre colline depuis 3 ans. Gratos. Maintenant, je veux des moutons.",
    gauche: { label: "Refuser de payer", effets: { armee: +5, peuple: -10, incomprehension: +5 } },
    droite: { label: "Payer en moutons", effets: { peuple: -10, armee: +10 } },
  },
  {
    id: "ra_reine_complot", persoCustom: { nom: "La Reine", emoji: "👸", role: "Vos appartements" },
    texte: "Mon cher époux... mangez donc ce bon petit plat. Entièrement. Ne le donnez pas au chien. Mangez.",
    gauche: { label: "Donner au chien d'abord", effets: { incomprehension: +10, peuple: +5 } },
    droite: { label: "Manger sans réfléchir", effets: { peuple: -10, foi: +5, incomprehension: +10 } },
  },
  {
    id: "ra_bouffon_verite", persoCustom: { nom: "Triboulet le Bouffon", emoji: "🤡", role: "La Cour" },
    texte: "Sire ! Le peuple rigole déjà rien qu'à vous voir gouverner. Du coup mon métier de bouffon est menacé.",
    gauche: { label: "Le renvoyer", effets: { peuple: -5, foi: +5 } },
    droite: { label: "En rire", effets: { peuple: +15, incomprehension: +5 } },
  },
  {
    id: "ra_invention", perso: "incomprehension",
    texte: "Sire, une « machine à penser à votre place » ! Elle répond n'importe quoi avec assurance. On l'installe ?",
    gauche: { label: "« On réfléchit nous-mêmes »", effets: { incomprehension: -10 } },
    droite: { label: "Installer la machine", effets: { incomprehension: +25, armee: -5, foi: -5 } },
  },
  {
    id: "ra_armee_greve", perso: "armee",
    texte: "Sire, l'armée fait grève. Ils veulent des week-ends. Et une pause goûter. Gontran négocie.",
    gauche: { label: "Refuser les revendications", effets: { armee: -15, peuple: +5 } },
    droite: { label: "Accepter (goûter inclus)", effets: { armee: +15, peuple: -10 } },
  },
  {
    id: "ra_eclipse", perso: "foi",
    texte: "Mon roi ! Le soleil a disparu ! Le peuple croit que vous avez fâché le Ciel ! Vite, une explication !",
    gauche: { label: "Expliquer l'éclipse", effets: { foi: -10, incomprehension: -10, peuple: +5 } },
    droite: { label: "« J'ai rangé le soleil »", effets: { foi: +15, incomprehension: +20, peuple: +5 } },
  },

  // ===== CARTES QUI OCTROIENT DES PROTECTIONS =====
  {
    id: "garde_devoue", perso: "armee",
    texte: "Sire, un jeune garde s'est porté volontaire pour vous protéger jour et nuit. Il est un peu trop zélé — il a déjà plaqué au sol deux ambassadeurs et un buffet. Mais il est loyal.",
    gauche: { label: "« Non merci »", effets: { armee: -10 } },
    droite: { label: "Accepter sa garde", effets: { armee: +10, peuple: -5 }, gagneProtection: "garde_fidele" },
  },
  {
    id: "benediction_speciale", perso: "foi",
    texte: "Mon roi, en échange d'un petit don à l'Église, je peux vous accorder une bénédiction spéciale. Le Ciel veillera sur vous. Enfin, « veillera »... disons qu'il jettera un œil de temps en temps.",
    gauche: { label: "Refuser", effets: { foi: -10, peuple: +5 } },
    droite: { label: "Recevoir la bénédiction", effets: { foi: +15, peuple: -10 }, gagneProtection: "faveur_eglise" },
  },
  {
    id: "tresorier_prudent", perso: "peuple",
    texte: "M'sire, le vieux trésorier propose de cacher une réserve d'or secrète « au cas où ». Pour les mauvais jours. Il dit que tout bon royaume a un magot planqué quelque part.",
    gauche: { label: "« Dépensons tout »", effets: { peuple: +15, foi: -5 } },
    droite: { label: "Cacher un trésor", effets: { peuple: -10, armee: +5 }, gagneProtection: "tresor_cache" },
  },
  {
    id: "rencontre_mort", persoCustom: { nom: "La Mort en personne", emoji: "💀", role: "La Faucheuse" },
    texte: "Bonjour. Non, je viens pas vous chercher. Pas encore. Je m'ennuie, en fait. On fait une partie de dés ? Si vous gagnez, je vous accorde une faveur. Si vous perdez... bon, vous voyez le genre.",
    gauche: { label: "Refuser de jouer", effets: { incomprehension: +10, foi: +5 } },
    droite: { label: "Jouer aux dés avec la Mort", effets: { incomprehension: +15, foi: -10 }, gagneProtection: "pacte_mort" },
  },
];

// Index rapide par id
export const CARTES_PAR_ID = Object.fromEntries(CARTES.map(c => [c.id, c]));
// Cartes tirables au hasard (hors suites)
export const CARTES_ALEATOIRES = CARTES.filter(c => !c.suiteOnly);
