// Système de réactivité des PNJ : petites répliques injectées dans les scènes
// selon les "faits marquants" du parcours du joueur. Ton : vannes Kaamelott.
//
// Chaque réaction a :
//  - condition(ctx) : renvoie true si la réplique s'applique (ctx = { inventaire, stats, affection, history, cervoiseCount, chapitre, niveau })
//  - lieux : tableau de mots-clés de lieu/sceneId où la réplique peut apparaître (vide = partout)
//  - texte : la réplique ajoutée (string)
//  - id : identifiant unique (pour éviter de répéter la même trop souvent)

export const PNJ_REACTIONS = [
  // === RÉACTIONS À LA RÉPUTATION (les choix qui te suivent) ===
  {
    id: "rep_couard",
    condition: (c) => ((c.reputation?.bravoure) || 0) <= -4,
    lieux: ["taverne", "village", "camelot", "sanglier"],
    texte: "Un garde vous reconnaît et ricane à votre passage : — Ah, c'est vous le fameux héros qui court plus vite que son ombre ? On raconte des choses, à Camelot. Des choses pas très glorieuses.",
  },
  {
    id: "rep_brave",
    condition: (c) => ((c.reputation?.bravoure) || 0) >= 5,
    lieux: ["taverne", "village", "camelot", "sanglier"],
    texte: "Un gamin vous montre du doigt, admiratif : — M'man ! C'est le brave chevalier ! Sa mère vous jauge : — Ouais, ou l'inconscient. Les deux se ressemblent beaucoup, à la fin.",
  },
  {
    id: "rep_fourbe",
    condition: (c) => ((c.reputation?.fourberie) || 0) >= 4,
    lieux: ["taverne", "village", "camelot", "marche"],
    texte: "Le marchand serre ses affaires en vous voyant : — Je vous ai à l'œil, vous. On dit que votre parole vaut pas un clou rouillé. Touchez à rien.",
  },
  {
    id: "rep_loyal",
    condition: (c) => ((c.reputation?.loyaute) || 0) >= 5,
    lieux: ["village", "taverne", "camelot"],
    texte: "Une villageoise vous glisse un quignon de pain : — Tenez. Pour ce que vous avez fait pour les gens d'ici. On oublie pas, nous autres. C'est bien la seule chose qu'on a : la mémoire.",
  },
  {
    id: "rep_egoiste",
    condition: (c) => ((c.reputation?.loyaute) || 0) <= -4,
    lieux: ["village", "taverne"],
    texte: "Les villageois se détournent sur votre passage. L'un crache par terre : — Chacun pour soi, hein ? On s'en souviendra, le jour où VOUS aurez besoin d'un coup de main.",
  },
  {
    id: "rep_devot",
    condition: (c) => ((c.reputation?.piete) || 0) >= 4,
    lieux: ["camelot", "village", "eglise", "chapelle"],
    texte: "Le Père Blaise vous bénit chaleureusement : — Ah, une âme pieuse dans ce monde de brutes ! Vous vous signez même devant les poules, m'a-t-on dit. C'est... beaucoup, mais c'est de la dévotion sincère.",
  },
  {
    id: "rep_mecreant",
    condition: (c) => ((c.reputation?.piete) || 0) <= -4,
    lieux: ["camelot", "village", "eglise", "chapelle"],
    texte: "Le Père Blaise vous fusille du regard : — On m'a rapporté que vous riez pendant les bénédictions. Mécréant. Le Graal, vous croyez que c'est un jouet peut-être ?",
  },

  // === EXCALIBUR RENDUE ===
  {
    id: "excalibur_rendue_bohort",
    condition: (c) => c.inventaire.some(i => i.includes("Respect de la Table Ronde")),
    lieux: ["camelot", "table_ronde", "sav", "guichet"],
    texte: "— C'est vous qui avez rendu Excalibur, murmure un témoin admiratif. Bohort en parle encore. Il en pleure, même.",
  },
  {
    id: "excalibur_rendue_leodagan",
    condition: (c) => c.inventaire.some(i => i.includes("Respect de la Table Ronde")),
    lieux: ["leodagan", "domaine", "village"],
    texte: "— Rendre une épée magique. Volontairement. Faut être sacrément naïf, grommelle un soldat de Léodagan. Ou sacrément noble. J'arrive pas à décider.",
  },

  // === EXCALIBUR GARDÉE ===
  {
    id: "excalibur_gardee",
    condition: (c) => c.inventaire.some(i => i.includes("Excalibur")) && !c.inventaire.some(i => i.includes("Respect de la Table Ronde")),
    lieux: ["village", "taverne", "guichet"],
    texte: "— Il se balade avec Excalibur comme si de rien n'était, chuchote quelqu'un. Y'en a qui ont du culot.",
  },

  // === CERVOISES (ivrogne) ===
  {
    id: "cervoise_demetra",
    condition: (c) => c.cervoiseCount >= 2,
    lieux: ["taverne", "demetra", "sanglier"],
    texte: "— Encore vous ? lance Demetra. À ce rythme, je vais vous facturer un abonnement.",
  },
  {
    id: "cervoise_general",
    condition: (c) => c.cervoiseCount >= 3,
    lieux: ["village", "camelot"],
    texte: "Un villageois vous reconnaît : — Ah, c'est le chevalier qui tient pas l'alcool ! On parle de vous à la taverne.",
  },

  // === FUITE (lâcheté élevée) ===
  {
    id: "lachete_surnom",
    condition: (c) => (c.stats.lachete || 0) >= 10,
    lieux: ["village", "camelot", "taverne"],
    texte: "— Tiens, 'Jambes-de-Lièvre' ! lance un gamin. C'est comme ça qu'on vous appelle, maintenant. À cause de toutes vos fuites.",
  },

  // === ÉNIGME MERLIN RÉSOLUE ===
  {
    id: "merlin_vexe",
    condition: (c) => c.history.includes("merlin_reussi"),
    lieux: ["merlin", "tour", "sav", "grotte"],
    texte: "— Ah, le petit malin qui a résolu mon énigme, marmonne Merlin. J'avais pas fini de l'expliquer, hein. C'était de la triche.",
  },

  // === ROMANCE DEMETRA ===
  {
    id: "romance_demetra_lancelot",
    condition: (c) => (c.affection.demetra || 0) >= 4,
    lieux: ["taverne", "village", "camelot"],
    texte: "Lancelot vous croise et vous fait un clin d'œil : — Alors, Demetra ? Au moins l'un de nous deux ose. Moi j'en suis toujours aux regards.",
  },

  // === ROMANCE GUENIÈVRE ===
  {
    id: "romance_gueni_danger",
    condition: (c) => (c.affection.guenievre || 0) >= 4,
    lieux: ["camelot", "table_ronde"],
    texte: "Lancelot vous fixe d'un regard noir. Lui aussi a remarqué vos coups d'œil vers la Reine. La concurrence est rude.",
  },

  // === BEAUCOUP DE COMBATS ===
  {
    id: "guerrier_reputation",
    condition: (c) => (c.gameStats?.combatsGagnes || 0) >= 3,
    lieux: ["village", "taverne", "camelot"],
    texte: "— On dit que vous avez la main lourde, glisse un villageois. Les bandits du coin évitent la route depuis votre passage.",
  },

  // === NIVEAU ÉLEVÉ ===
  {
    id: "niveau_legende",
    condition: (c) => (c.niveau || 1) >= 5,
    lieux: ["camelot", "village", "sav"],
    texte: "Les gens se retournent sur votre passage. Votre réputation vous précède désormais. Vous êtes devenu quelqu'un.",
  },

  // === CUISINIER ===
  {
    id: "cuisinier_vanne",
    condition: (c) => c.selectedClass === "cuisinier",
    lieux: ["taverne", "village", "guichet"],
    texte: "— Un chevalier-cuisinier, ricane un passant. Vous comptez vaincre le mal à coups de louche ?",
  },

  // ========================================================
  // ===== TSATSAPI L'INTOUCHABLE (familier récurrent) ======
  // Chat magique hautain. N'apparaît QUE si le joueur l'a adopté
  // (objet "🐱 Tsatsapi" dans l'inventaire). Commente tout avec
  // un mépris souverain. Fil rouge comique de l'aventure.
  // ========================================================
  {
    id: "tsatsapi_general_1",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["village", "camelot", "route", "foret"],
    texte: "Tsatsapi bâille depuis votre épaule : — Oh, on marche encore. Fascinant. Prévenez-moi quand il se passe quelque chose d'à ma hauteur. Ça n'arrivera pas, mais prévenez quand même.",
  },
  {
    id: "tsatsapi_combat_gagnes",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && (c.gameStats?.combatsGagnes || 0) >= 2,
    lieux: ["village", "taverne", "camelot"],
    texte: "— Vous avez gagné quelques combats, concède Tsatsapi en se léchant la patte. Moi j'aurais réglé ça d'un regard. Mais je réservais mon regard pour des causes plus dignes. Comme cette sieste.",
  },
  {
    id: "tsatsapi_taverne",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["taverne", "sanglier", "demetra"],
    texte: "Tsatsapi renifle une chope avec dédain : — De la cervoise. Vous vous abrutissez à la cervoise pendant que je porte l'intelligence de ce duo. Servez-moi de la crème. La bonne. Pas celle du fond.",
  },
  {
    id: "tsatsapi_foret",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["foret", "route", "montagne"],
    texte: "— Une forêt. Boueuse. Humide. Pleine de choses qui grouillent, observe Tsatsapi. Vous savez que j'ai renoncé à un trône de coussins en velours pour VOUS suivre là-dedans ? Je me pose des questions. Beaucoup.",
  },
  {
    id: "tsatsapi_enfers",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["enfers", "abysse", "damné"],
    texte: "Tsatsapi observe les flammes des Enfers, imperturbable : — C'est censé m'impressionner ? J'ai connu des cheminées plus intimidantes. Bon, on la trouve, cette sortie ? J'ai un pelage à entretenir.",
  },
  {
    id: "tsatsapi_lac",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["lac"],
    texte: "Tsatsapi fixe l'eau avec horreur : — De l'eau. Beaucoup d'eau. Approchez-moi de ça et je vous transforme en descente de lit. Je peux le faire. Enfin, je crois. On n'a jamais essayé. Ne tentez pas.",
  },
  {
    id: "tsatsapi_merlin",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["merlin", "tour", "grotte"],
    texte: "— Ah, Merlin, soupire Tsatsapi. Mon ancien 'maître'. Il croit m'avoir dressé. Adorable. C'est moi qui l'ai laissé croire ça. Un chat n'a pas de maître. Un chat a du personnel.",
  },
  {
    id: "tsatsapi_leodagan",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["leodagan", "domaine"],
    texte: "Tsatsapi toise Léodagan : — Celui-là veut tout résoudre à l'épée. Un esprit simple. J'aime les esprits simples : ils ne posent pas de questions et ils ouvrent les boîtes de sardines sans discuter.",
  },
  {
    id: "tsatsapi_niveau",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && (c.niveau || 1) >= 5,
    lieux: ["camelot", "village"],
    texte: "— Vous devenez presque compétent, note Tsatsapi. C'est troublant. J'avais parié sur votre échec total. Vous me faites perdre de la crédibilité auprès des autres chats. Ressaisissez-vous. Ou pas.",
  },
  {
    id: "tsatsapi_lachete",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && (c.stats.lachete || 0) >= 6,
    lieux: ["village", "camelot", "taverne"],
    texte: "Tsatsapi hoche la tête avec une rare approbation : — Vous fuyez beaucoup. ENFIN un trait de caractère que je respecte. Survivre, c'est un art. Les héros morts sont des héros idiots. Continuez de courir.",
  },
  {
    id: "tsatsapi_romance",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && Math.max(c.affection?.demetra || 0, c.affection?.dameLac || 0, c.affection?.guenievre || 0) >= 3,
    lieux: ["taverne", "camelot", "lac"],
    texte: "Tsatsapi lève les yeux au ciel : — Oh, des sentiments. Comme c'est... humain. Vous roucoulez pendant qu'un royaume s'effondre. Cela dit, si ça vous rapporte de la crème, je ne dis pas non. Poursuivez.",
  },
  {
    id: "tsatsapi_siege",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["ch5", "siege", "horde", "conseil"],
    texte: "Tsatsapi observe l'armée à l'horizon : — Dix mille cavaliers. Pour vous. Quel honneur. Moi, on m'aurait envoyé cent mille. Cela dit, je vais superviser depuis l'arrière. Très loin. Sur un coussin.",
  },

  // === LE DUO : Tsatsapi (diva) + Poganou (glouton) se chamaillent ===
  {
    id: "duo_tsatsapi_poganou_1",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && c.inventaire.some(i => i.includes("Poganou dans le Bidou")),
    lieux: ["village", "taverne", "camelot", "route"],
    texte: "Poganou tente de renifler Tsatsapi, qui recule avec horreur. — Éloignez CETTE chose de moi, siffle Tsatsapi. Il bave. Il pue le pâté. Il n'a AUCUNE conversation. Poganou, lui, s'en fiche : il a trouvé une miette par terre. Le bonheur.",
  },
  {
    id: "duo_tsatsapi_poganou_2",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && c.inventaire.some(i => i.includes("Poganou dans le Bidou")),
    lieux: ["taverne", "sanglier", "village"],
    texte: "— Regardez-le s'empiffrer, soupire Tsatsapi avec dégoût. C'est indigne de notre espèce. Poganou lève les yeux de son écuelle, vous fixe, et rote paisiblement. Tsatsapi ferme les yeux : — Je vis un cauchemar. Un cauchemar gras.",
  },
  {
    id: "duo_tsatsapi_poganou_3",
    condition: (c) => c.inventaire.some(i => i.includes("Tsatsapi")) && c.inventaire.some(i => i.includes("Poganou dans le Bidou")),
    lieux: ["foret", "route", "camelot"],
    texte: "Étrangement, vous surprenez Tsatsapi et Poganou endormis l'un contre l'autre. Dès qu'elle vous voit regarder, Tsatsapi se redresse : — Ce n'est pas ce que vous croyez. Il était sur MON passage. Je le tolérais. Par charité. N'en parlez à personne.",
  },

  // === POGANOU seul (sans Tsatsapi) : le glouton attachant ===
  {
    id: "poganou_seul_bouffe",
    condition: (c) => c.inventaire.some(i => i.includes("Poganou dans le Bidou")) && !c.inventaire.some(i => i.includes("Tsatsapi")),
    lieux: ["taverne", "village", "sanglier"],
    texte: "Poganou disparaît trois secondes et revient avec une saucisse plus grosse que lui, l'air fier. Vous préférez ne pas savoir à qui elle appartenait.",
  },
  {
    id: "poganou_trouvaille",
    condition: (c) => c.inventaire.some(i => i.includes("Poganou dans le Bidou")),
    lieux: ["foret", "grotte", "route"],
    texte: "En fouinant pour trouver à manger, Poganou déterre un vieux truc brillant et vous le dépose aux pieds, très fier. C'est une pièce. Couverte de bave, mais une pièce. Bon chat.",
  },


  // --- NAHEULBEUK : le râleur de service ---
  {
    id: "naheulbeuk_temps",
    condition: () => true,
    lieux: ["foret", "route", "montagne"],
    texte: "Un aventurier croisé sur le chemin soupire : — Moi je dis qu'on devrait faire une pause. On fait QUE marcher dans ce jeu. J'ai mal aux pieds, j'ai faim, et personne m'écoute jamais.",
  },
  {
    id: "naheulbeuk_nain",
    condition: () => true,
    lieux: ["forge", "grotte", "caverne"],
    texte: "Un nain bougon vous toise : — Toi aussi tu viens piller des trucs ? Tout le monde vient piller des trucs. Y'a plus de respect pour le travail honnête du minerai.",
  },
  {
    id: "naheulbeuk_elfe",
    condition: () => true,
    lieux: ["foret", "lac", "sanctuaire"],
    texte: "Une voix flûtée résonne : — Personnellement, MOI, je trouve que la nature est merveilleuse. Un autre voyageur grogne : — Ta gueule l'elfe.",
  },
  {
    id: "naheulbeuk_statistiques",
    condition: (c) => (c.niveau || 1) >= 3,
    lieux: ["taverne", "village"],
    texte: "Un type avec un grimoire vous arrête : — Vous avez lancé combien de dés depuis le début ? Parce que statistiquement, vous devriez être mort. Plusieurs fois.",
  },
  {
    id: "naheulbeuk_inventaire",
    condition: (c) => c.inventaire.length >= 6,
    lieux: ["village", "taverne", "guichet"],
    texte: "— Vous trimballez TOUT ça ? s'étonne un marchand. Vous avez un sac sans fond ou quoi ? C'est pas réaliste, votre histoire.",
  },

  // --- KAAMELOTT : les bras cassés de la Table Ronde ---
  {
    id: "kaamelott_perceval",
    condition: () => true,
    lieux: ["camelot", "table_ronde", "village"],
    texte: "Perceval vous arrête, l'air grave : — C'est pas faux. Vous le fixez. — ...J'ai rien dit. — Ah. Bah c'est pas faux quand même.",
  },
  {
    id: "kaamelott_karadoc",
    condition: () => true,
    lieux: ["taverne", "sanglier", "village"],
    texte: "Un gros chevalier attablé lève le nez de son assiette : — Le gras, c'est la vie. Vous voulez du pâté ? J'ai du pâté. J'ai toujours du pâté.",
  },
  {
    id: "kaamelott_leodagan_guerre",
    condition: (c) => (c.gameStats?.combatsGagnes || 0) >= 2,
    lieux: ["camelot", "leodagan", "domaine"],
    texte: "Léodagan vous tape dans le dos : — Enfin quelqu'un qui tape avant de discuter ! Moi je dis qu'on règle 90% des problèmes à l'épée. Les 10% restants, à la hache.",
  },
  {
    id: "kaamelott_arthur_desespoir",
    condition: (c) => (c.stats.incomprehension || 0) >= 8,
    lieux: ["camelot", "table_ronde"],
    texte: "Arthur se masse les tempes : — J'ai l'impression de gérer un royaume de bras cassés. Vous comprenez quelque chose à ce que vous faites, au moins ? — Pas vraiment Sire. — Voilà. VOILÀ.",
  },
  {
    id: "kaamelott_bohort_peur",
    condition: (c) => (c.stats.lachete || 0) >= 7,
    lieux: ["camelot", "table_ronde", "village"],
    texte: "Bohort accourt vers vous : — Enfin quelqu'un de prudent ! On me traite de couard, mais fuir c'est juste... de la stratégie défensive avancée ! N'est-ce pas ?",
  },
  {
    id: "kaamelott_dame_lac_blasee",
    condition: () => true,
    lieux: ["lac"],
    texte: "Une voix mystique monte des eaux : — Encore un chevalier au bord de mon lac. Vous savez que je suis pas un guichet d'accueil touristique, hein ?",
  },

  // --- Vannes méta / quatrième mur (esprit des deux) ---
  {
    id: "meta_pnj_figurant",
    condition: () => true,
    lieux: ["village", "taverne"],
    texte: "Un villageois sans nom vous fixe : — Moi je suis juste un PNJ de décor. J'ai même pas de réplique prévue. Enfin... j'en avais pas. Jusqu'à maintenant. C'est troublant.",
  },
  {
    id: "meta_richesse",
    condition: (c) => c.inventaire.some(i => i.includes("pièces")),
    lieux: ["taverne", "village", "guichet"],
    texte: "— Vous avez trois pièces et demi ? glisse un voleur déçu. C'est même pas la peine de vous détrousser. Gardez votre misère, l'ami.",
  },
];

// Pioche UNE réaction pertinente pour la scène courante (ou null)
// On évite de répéter une réaction déjà montrée (via reactionsShown).
// Les réactions "spécifiques" au parcours sont prioritaires sur les génériques.
export function getPnjReaction(sceneId, lieu, ctx, reactionsShown = []) {
  const key = (sceneId + " " + (lieu || "")).toLowerCase();
  const candidates = PNJ_REACTIONS.filter(r => {
    if (reactionsShown.includes(r.id)) return false;
    if (!r.condition(ctx)) return false;
    if (r.lieux && r.lieux.length > 0) {
      return r.lieux.some(l => key.includes(l));
    }
    return true;
  });
  if (candidates.length === 0) return null;

  // Priorité : les réactions spécifiques (condition non triviale) passent avant les génériques.
  // On détecte le générique en testant la condition avec un contexte vide.
  const emptyCtx = { inventaire: [], stats: {}, affection: {}, history: [], cervoiseCount: 0, chapitre: 1, niveau: 1, selectedClass: null, gameStats: {} };
  const specifiques = candidates.filter(r => {
    try { return !r.condition(emptyCtx); } catch { return true; }
  });
  const pool = specifiques.length > 0 ? specifiques : candidates;

  // Si on n'a QUE des génériques (pas de réaction spécifique au parcours),
  // on n'en affiche qu'environ 1 scène sur 2 pour ne pas saturer le joueur.
  if (specifiques.length === 0) {
    if (Math.abs(hashString(sceneId)) % 2 !== 0) return null;
  }

  // Déterministe selon la scène (pas de clignotement au re-render)
  const idx = Math.abs(hashString(sceneId)) % pool.length;
  return pool[idx];
}

// Petit hash déterministe pour choisir une réaction stable par scène
function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return h;
}
