// ============================================================
//  LA CHRONIQUE DU RÈGNE — sagas de fond du mode "Le Roi, c'est nul"
//  Une saga est tirée au hasard à chaque règne. Ses étapes
//  s'intercalent entre les cartes normales (toutes les 2-3 cartes).
//  Chaque choix mène à une étape suivante (champ "va") selon une
//  logique de conséquences. "va: null" = la saga se termine.
// ============================================================

export const SAGAS = [
  // ===== ⚔️ LA GUERRE QUI COUVE =====
  {
    id: "guerre", titre: "La Guerre qui couve", emoji: "⚔️", depart: "g1",
    etapes: {
      g1: {
        perso: "armee",
        texte: "Sire, le royaume voisin masse des troupes à la frontière. Le Maréchal Gontran trépigne. « On les attaque AVANT qu'ils nous attaquent ! C'est de la stratégie ! »",
        gauche: { label: "Apaiser les tensions", effets: { armee: -8, peuple: +5 }, va: "g_paix" },
        droite: { label: "Montrer les muscles", effets: { armee: +10, peuple: -5 }, va: "g_muscle" },
      },
      g_paix: {
        persoCustom: { nom: "Émissaire du Voisin", emoji: "📜", role: "Royaume voisin" },
        texte: "Votre geste de paix a été reçu ! Le voisin propose un traité. Lisez les petites lignes... « Le roi cède la moitié de ses terres, ses moutons, et son dessert. » C'est... généreux. Pour eux.",
        gauche: { label: "Refuser ce traité", effets: { armee: +5, peuple: +5 }, va: "g_final_tension" },
        droite: { label: "Signer (adieu dessert)", effets: { armee: -10, peuple: -8 }, va: "g_fin_vassal" },
      },
      g_muscle: {
        perso: "armee",
        texte: "Le voisin a pris votre démonstration de force comme une insulte. Des escarmouches éclatent. Gontran jubile : « ÇA, c'est de la diplomatie ! » Une vache a déjà été blessée.",
        gauche: { label: "Calmer le jeu", effets: { armee: -8, peuple: +8 }, va: "g_final_tension" },
        droite: { label: "Escalader", effets: { armee: +12, peuple: -10 }, va: "g_bataille" },
      },
      g_final_tension: {
        persoCustom: { nom: "Émissaire du Voisin", emoji: "📜", role: "Royaume voisin" },
        texte: "Dernière chance d'éviter la guerre : le voisin propose un mariage d'alliance entre vos royaumes. Le promis a un physique... « de personnalité ». Mais ça scellerait la paix pour de bon.",
        gauche: { label: "Accepter l'alliance", effets: { peuple: +12, armee: -5 }, va: "g_fin_paix" },
        droite: { label: "« Plutôt la guerre »", effets: { armee: +10, peuple: -8 }, va: "g_bataille" },
      },
      g_bataille: {
        perso: "armee",
        texte: "C'EST LA GUERRE ! Gontran a dressé son plan de bataille (sur une nappe, avec des miettes). Le sort du royaume se joue maintenant. Que donne-t-on comme ordre ?",
        gauche: { label: "Charger héroïquement", effets: { armee: +15, peuple: -12 }, va: "g_fin_guerre", gagneProtection: "garde_fidele" },
        droite: { label: "Se rendre dignement", effets: { armee: -15, peuple: +5 }, va: "g_fin_vassal" },
      },
      g_fin_paix: {
        persoCustom: { nom: "Le Royaume", emoji: "🕊️", role: "Épilogue" },
        texte: "ÉPILOGUE — La paix est signée ! Le mariage fut... une épreuve, mais le royaume est sauf. On vous surnomme désormais « le Diplomate ». Gontran boude dans son coin. Vous avez bien manœuvré.",
        gauche: { label: "Savourer la paix", effets: { peuple: +10, foi: +5 }, va: null },
        droite: { label: "Rester sur vos gardes", effets: { armee: +8 }, va: null },
      },
      g_fin_guerre: {
        persoCustom: { nom: "Le Royaume", emoji: "🔥", role: "Épilogue" },
        texte: "ÉPILOGUE — Contre toute attente (surtout celle de Gontran), vous avez gagné la guerre ! Bon, c'est surtout que l'ennemi s'est perdu en chemin. Mais une victoire est une victoire. Gloire au roi !",
        gauche: { label: "Triomphe !", effets: { armee: +12, peuple: +8 }, va: null },
        droite: { label: "Honorer les morts (3 vaches)", effets: { peuple: +10, foi: +5 }, va: null },
      },
      g_fin_vassal: {
        persoCustom: { nom: "Le Royaume", emoji: "🏳️", role: "Épilogue" },
        texte: "ÉPILOGUE — Vous voilà vassal du voisin. C'est humiliant, mais vous êtes vivant. Vous devez payer un tribut annuel en moutons. Et en dessert. Le peuple vous regarde de travers, mais bon.",
        gauche: { label: "Accepter votre sort", effets: { peuple: -8, armee: -5 }, va: null },
        droite: { label: "Jurer une revanche", effets: { armee: +10, incomprehension: +8 }, va: null },
      },
    },
  },

  // ===== 🔮 LA PROPHÉTIE DE PERSIL =====
  {
    id: "prophetie", titre: "La Prophétie de Persil", emoji: "🔮", depart: "p1",
    etapes: {
      p1: {
        perso: "incomprehension",
        texte: "Sire ! J'ai fait un rêve prophétique ! J'ai vu... un poulet géant qui gouvernait le royaume ! C'est un signe ! Enfin je crois. Ou alors j'ai trop mangé. Mais c'est sûrement un signe.",
        gauche: { label: "« C'est le dîner, Persil »", effets: { incomprehension: -8, peuple: +5 }, va: "p_doute" },
        droite: { label: "Prendre ça au sérieux", effets: { incomprehension: +12 }, va: "p_croire" },
      },
      p_croire: {
        perso: "incomprehension",
        texte: "Sire, INCROYABLE : un poulet particulièrement imposant est apparu au marché ! Persil est en transe : « LA PROPHÉTIE ! » Le peuple commence à s'incliner devant la volaille. On fait quoi ?",
        gauche: { label: "Manger le poulet", effets: { incomprehension: -10, foi: +8, peuple: -5 }, va: "p_final_raison" },
        droite: { label: "Le couronner conseiller", effets: { incomprehension: +18, peuple: -5 }, va: "p_poulet" },
      },
      p_doute: {
        perso: "incomprehension",
        texte: "Persil revient, vexé que vous ayez douté. « D'accord, le poulet c'était le dîner. MAIS j'ai fait un NOUVEAU rêve. Cette fois, c'est une chèvre qui parle latin. Vous allez pas encore dire que c'est le dîner ?! »",
        gauche: { label: "« C'est encore le dîner »", effets: { incomprehension: -8, peuple: +8 }, va: "p_final_raison" },
        droite: { label: "« ...Montre-moi la chèvre »", effets: { incomprehension: +15 }, va: "p_poulet" },
      },
      p_poulet: {
        persoCustom: { nom: "Le Poulet (ou la Chèvre)", emoji: "🐔", role: "Conseiller prophétique" },
        texte: "L'animal prophétique siège désormais au conseil. Étonnamment, ses « décisions » (il picore une carte au hasard) marchent mieux que les vôtres. Persil propose de lui céder le trône « comme prévu par la prophétie ».",
        gauche: { label: "Reprendre le pouvoir", effets: { incomprehension: -12, armee: +8 }, va: "p_fin_sage" },
        droite: { label: "Abdiquer pour l'animal", effets: { incomprehension: +20, peuple: -10 }, va: "p_fin_absurde" },
      },
      p_final_raison: {
        perso: "incomprehension",
        texte: "ÉPILOGUE — Vous avez gardé la tête froide. Persil est déçu mais s'est trouvé un nouveau hobby : interpréter les nuages. « Celui-là ressemble à un impôt. C'est un signe ! » Au moins le royaume tourne à peu près droit.",
        gauche: { label: "« Bravo Persil »", effets: { incomprehension: +5, peuple: +5 }, va: null },
        droite: { label: "Lui cacher les nuages", effets: { incomprehension: -8 }, va: null },
      },
      p_fin_sage: {
        persoCustom: { nom: "Le Royaume", emoji: "👑", role: "Épilogue" },
        texte: "ÉPILOGUE — Vous avez repris les rênes juste à temps. La « prophétie » est oubliée (sauf par Persil, qui a tout noté dans un grand cahier). Le poulet a été gracié et coule des jours heureux dans la basse-cour royale.",
        gauche: { label: "Reprendre le règne", effets: { incomprehension: -5, armee: +5 }, va: null },
        droite: { label: "Garder le poulet en mascotte", effets: { peuple: +10 }, va: null },
      },
      p_fin_absurde: {
        persoCustom: { nom: "Le Poulet Roi", emoji: "👑", role: "Épilogue" },
        texte: "ÉPILOGUE — Le poulet règne désormais. Vous êtes son « conseiller humain ». Bizarrement, le royaume ne s'est jamais aussi bien porté. Persil pleure de joie : « JE L'AVAIS DIT ! » Personne ne comprend rien, mais tout le monde est content.",
        gauche: { label: "Servir Sa Majesté Plumée", effets: { incomprehension: +10, peuple: +8 }, va: null },
        droite: { label: "Méditer sur votre vie", effets: { incomprehension: +15 }, va: null },
      },
    },
  },

  // ===== 💰 LA DETTE ROYALE =====
  {
    id: "dette", titre: "La Dette Royale", emoji: "💰", depart: "d1",
    etapes: {
      d1: {
        persoCustom: { nom: "Le Trésorier", emoji: "🧮", role: "Les comptes" },
        texte: "Sire, mauvaise nouvelle : les caisses sont vides. Vous avez un peu trop dépensé en banquets, statues de vous, et une fontaine qui crache de la cervoise. Un créancier réclame son dû.",
        gauche: { label: "Rembourser (ça pique)", effets: { peuple: -10, armee: -5 }, va: "d_fin_honnete" },
        droite: { label: "Gagner du temps", effets: { incomprehension: +8 }, va: "d_relance" },
      },
      d_relance: {
        persoCustom: { nom: "Le Créancier", emoji: "💼", role: "À qui vous devez de l'or" },
        texte: "Le créancier revient. Moins souriant. « Sire, ça fait deux fois que vous oubliez de payer. J'ai des amis. Des gros. Qui cassent des trucs. Vous voulez vraiment qu'on en arrive là ? »",
        gauche: { label: "Payer maintenant", effets: { peuple: -12 }, va: "d_fin_honnete" },
        droite: { label: "Inventer une taxe", effets: { peuple: -8, incomprehension: +10 }, va: "d_taxe" },
      },
      d_taxe: {
        perso: "peuple",
        texte: "M'sire, votre nouvelle taxe pour rembourser vos dettes... le peuple la trouve un peu raide. Genre « taxe sur le fait d'avoir deux jambes ». Bertille mène une délégation très remontée. Très, très remontée.",
        gauche: { label: "Annuler la taxe", effets: { peuple: +12, incomprehension: +5 }, va: "d_fin_fauche" },
        droite: { label: "Maintenir la taxe", effets: { peuple: -15, armee: +5 }, va: "d_fin_revolte" },
      },
      d_fin_honnete: {
        persoCustom: { nom: "Le Royaume", emoji: "💸", role: "Épilogue" },
        texte: "ÉPILOGUE — Vous avez payé vos dettes comme un roi honnête. Vous êtes fauché, mais respecté. La fontaine de cervoise a été revendue. Le peuple boit de l'eau, en râlant, mais vit en paix.",
        gauche: { label: "Vivre modestement", effets: { peuple: +8, foi: +5 }, va: null },
        droite: { label: "Promettre d'économiser", effets: { peuple: +5 }, va: null },
      },
      d_fin_fauche: {
        persoCustom: { nom: "Le Royaume", emoji: "🪙", role: "Épilogue" },
        texte: "ÉPILOGUE — Vous avez annulé la taxe et trouvé un arrangement avec le créancier : vous lui avez cédé la fontaine de cervoise. Il est ravi. Le peuple aussi (ils ont gardé l'eau ET leurs jambes). Tout est bien.",
        gauche: { label: "Soulagement général", effets: { peuple: +10 }, va: null },
        droite: { label: "Jurer de plus jamais s'endetter", effets: { peuple: +5, incomprehension: -5 }, va: null },
      },
      d_fin_revolte: {
        persoCustom: { nom: "Le Royaume", emoji: "🔥", role: "Épilogue" },
        texte: "ÉPILOGUE — La taxe a tenu, mais de justesse. Bertille a organisé trois manifestations et un jet d'œufs mémorable sur votre statue. Vous avez remboursé le créancier, au prix d'un peuple qui vous déteste cordialement.",
        gauche: { label: "Assumer l'impopularité", effets: { peuple: -8, armee: +5 }, va: null },
        droite: { label: "Tenter de vous racheter", effets: { peuple: +8, foi: -5 }, va: null },
      },
    },
  },

  // ===== 🐀 LA GRANDE PESTE =====
  {
    id: "peste", titre: "La Grande Peste (ou pas)", emoji: "🐀", depart: "pe1",
    etapes: {
      pe1: {
        perso: "peuple",
        texte: "M'sire, des rats partout et des gens qui toussent. Ça pourrait être la peste ! Ou un gros rhume collectif. Merlan le Frit veut prier, le médecin veut saigner les malades. Vous penchez pour quoi ?",
        gauche: { label: "Mesures d'hygiène", effets: { peuple: +8, foi: -5, incomprehension: -5 }, va: "pe_hygiene" },
        droite: { label: "Laisser Merlan prier", effets: { foi: +12, peuple: -8 }, va: "pe_prieres" },
      },
      pe_hygiene: {
        perso: "peuple",
        texte: "M'sire, vos mesures d'hygiène marchent ! Moins de malades. Mais les gens râlent : « Se laver les mains ? C'est contre nature ! De mon temps on était crades et heureux ! » Faut-il insister ?",
        gauche: { label: "Imposer la propreté", effets: { peuple: -5, incomprehension: -8 }, va: "pe_fin_science" },
        droite: { label: "Lâcher l'affaire", effets: { peuple: +8, incomprehension: +5 }, va: "pe_fin_moyenne" },
      },
      pe_prieres: {
        perso: "foi",
        texte: "Mon roi, les prières n'ont pas... arrêté la maladie. Mais Merlan a une explication : « C'est qu'on prie MAL ! » Il propose une grande procession. Pieds nus. Sous la pluie. Avec les malades. Ça semble contre-productif.",
        gauche: { label: "Annuler, appeler un médecin", effets: { foi: -10, peuple: +12 }, va: "pe_fin_science" },
        droite: { label: "Grande procession !", effets: { foi: +12, peuple: -15 }, va: "pe_fin_catastrophe" },
      },
      pe_fin_science: {
        persoCustom: { nom: "Le Royaume", emoji: "🧼", role: "Épilogue" },
        texte: "ÉPILOGUE — La maladie recule grâce au bon sens et à un peu de savon. C'était bien un gros rhume, finalement. Le royaume est sain. Merlan affirme que c'est grâce à ses prières. Laissez-le croire.",
        gauche: { label: "Remercier le médecin", effets: { peuple: +10, incomprehension: -5 }, va: null },
        droite: { label: "Laisser Merlan triompher", effets: { foi: +8 }, va: null },
      },
      pe_fin_moyenne: {
        persoCustom: { nom: "Le Royaume", emoji: "🤧", role: "Épilogue" },
        texte: "ÉPILOGUE — Le royaume a survécu, tant bien que mal. Les gens reniflent encore, mais sont vivants et libres de rester crasseux. Un compromis très médiéval. On retient la leçon : c'était probablement un rhume.",
        gauche: { label: "Tourner la page", effets: { peuple: +5 }, va: null },
        droite: { label: "Stocker du savon, au cas où", effets: { peuple: +5, incomprehension: -5 }, va: null },
      },
      pe_fin_catastrophe: {
        persoCustom: { nom: "Le Royaume", emoji: "⛈️", role: "Épilogue" },
        texte: "ÉPILOGUE — La procession sous la pluie a donné un VRAI rhume à tout le monde, Merlan compris. Le royaume est un grand mouchoir géant. Mais personne n'est mort (à part deux rats). Merlan jure que « le Ciel testait notre foi ».",
        gauche: { label: "Distribuer des mouchoirs", effets: { peuple: +10, foi: -5 }, va: null },
        droite: { label: "Ne plus écouter Merlan", effets: { foi: -10, incomprehension: +5 }, va: null },
      },
    },
  },
];

export const SAGAS_PAR_ID = Object.fromEntries(SAGAS.map(s => [s.id, s]));

// ============================================================
//  ARTHUR L'ANCIEN — le fil conducteur incarné
//  Ancien roi déchu, grandiloquent et complètement à l'ouest, qui
//  refuse d'admettre qu'il n'est plus roi. Il revient sans cesse
//  (toutes les ~5-6 cartes) avec des plans de plus en plus délirants
//  pour "récupérer SON trône". Ses apparitions s'enchaînent et
//  référencent les précédentes : c'est le vrai fil rouge du règne.
//  persoCustom commun à toutes ses cartes.
// ============================================================
const ARTHUR = { nom: "Arthur l'Ancien", emoji: "👴", role: "Ancien roi (selon lui)" };

export const ARTHUR_CARTES = [
  {
    id: "arthur_1", persoCustom: ARTHUR,
    texte: "Bonjour ! Arthur. ANCIEN roi de ces terres. Le vrai, le grand, le légendaire. Je passais voir comment vous saccagiez MON royaume. Alors, ce trône, on me le rend quand ?",
    gauche: { label: "« C'est mon trône »", effets: { incomprehension: +5, armee: +5 } },
    droite: { label: "« Euh... bientôt ? »", effets: { incomprehension: +10, peuple: -5 } },
  },
  {
    id: "arthur_2", persoCustom: ARTHUR,
    texte: "C'est ENCORE moi, Arthur ! Deuxième visite. J'ai bien réfléchi : je vous propose une cogestion du royaume. Moi je décide, et vous... vous m'apportez des raisins. C'est équitable, non ?",
    gauche: { label: "Refuser la « cogestion »", effets: { incomprehension: +5, armee: +5 } },
    droite: { label: "Apporter des raisins", effets: { incomprehension: +15, peuple: -5 } },
  },
  {
    id: "arthur_3", persoCustom: ARTHUR,
    texte: "Arthur, troisième ! J'ai retrouvé ma vieille épée magique ! Bon, c'est une louche. Mais je SENS la magie dedans. Avec ça, je vais reconquérir le trône. Vous voulez vous rendre tout de suite ?",
    gauche: { label: "« C'est une louche, Arthur »", effets: { incomprehension: -5, peuple: +5 } },
    droite: { label: "Faire semblant d'avoir peur", effets: { incomprehension: +15 } },
  },
  {
    id: "arthur_4", persoCustom: ARTHUR,
    texte: "Re-Arthur ! J'ai monté une armée pour reprendre le trône ! Elle se compose de : moi, mon cousin, et une chèvre très motivée. Nous attaquons à l'aube. Sauf si vous avez du fromage, là on négocie.",
    gauche: { label: "Offrir du fromage", effets: { peuple: -5, incomprehension: +10 } },
    droite: { label: "« Attaquez donc »", effets: { armee: +10, incomprehension: +5 } },
  },
  {
    id: "arthur_5", persoCustom: ARTHUR,
    texte: "Sire ! Arthur ! J'ai consulté Merlan le Frit, il dit que les astres sont favorables à mon retour ! Il a aussi dit que les astres lui devaient de l'argent, mais concentrons-nous sur MON retour.",
    gauche: { label: "« Merlan dit n'importe quoi »", effets: { foi: -10, incomprehension: -5 } },
    droite: { label: "« Les astres, hein... »", effets: { foi: +5, incomprehension: +15 } },
  },
  {
    id: "arthur_6", persoCustom: ARTHUR,
    texte: "Bon. Sixième visite. Soyons honnêtes entre rois : vous fatiguez pas un peu de gouverner ? C'est épuisant, hein ? Donnez-moi le trône, allez vous reposer. Je vous le garde au chaud. Promis-juré.",
    gauche: { label: "« Jamais de la vie »", effets: { armee: +8, incomprehension: +5 } },
    droite: { label: "Hésiter dangereusement", effets: { incomprehension: +15, peuple: -8 } },
  },
  {
    id: "arthur_7", persoCustom: ARTHUR,
    texte: "ARTHUR, RETOUR ! Cette fois j'ai un parchemin officiel prouvant que le trône m'appartient ! ...Bon, c'est écrit au crayon, et la signature c'est « Arthur le plus beau », mais ça compte, non ?",
    gauche: { label: "Déchirer le parchemin", effets: { incomprehension: -8, armee: +5 } },
    droite: { label: "« Impressionnant document »", effets: { incomprehension: +18 } },
  },
  {
    id: "arthur_8", persoCustom: ARTHUR,
    texte: "Sire... Arthur. Huitième fois. Je commence à croire que vous m'aimez bien, vu que vous me laissez toujours entrer. On pourrait être amis ? Les meilleurs amis ? Et entre meilleurs amis, on partage un trône, non ?",
    gauche: { label: "« On n'est pas amis »", effets: { peuple: +5, incomprehension: -5 } },
    droite: { label: "« D'accord, l'ami »", effets: { incomprehension: +15, armee: -5 } },
  },
  {
    id: "arthur_9", persoCustom: ARTHUR,
    texte: "C'EST ARTHUR ! Neuvième ! J'ai décidé un truc : je vais m'autoproclamer « Roi d'à côté ». Mon royaume sera le couloir devant votre château. J'ai déjà planté un drapeau. Reconnaissez-vous le Royaume du Couloir ?",
    gauche: { label: "« Non. »", effets: { incomprehension: +5, armee: +5 } },
    droite: { label: "Reconnaître le Couloir", effets: { incomprehension: +20, peuple: -5 } },
  },
  {
    id: "arthur_10", persoCustom: ARTHUR,
    texte: "Dixième visite, Sire. Bon. J'avoue. J'ai plus vraiment de plan. J'aime juste venir vous embêter, ça occupe ma retraite. Vous me laisseriez revenir de temps en temps ? Même sans complot ? Juste pour le plaisir ?",
    gauche: { label: "« Bien sûr, Arthur »", effets: { peuple: +10, incomprehension: +5 } },
    droite: { label: "Faire changer les serrures", effets: { incomprehension: -10, armee: +5 } },
  },
];

