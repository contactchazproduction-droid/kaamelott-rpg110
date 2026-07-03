// ============================================================
//  MÉTA DU MODE "LE ROI, C'EST NUL"
//  Succès, cartes-protection, et fins spéciales.
// ============================================================

// ----- CARTES PROTECTION -----
// Gagnées via certains choix (champ "gagneProtection" sur un choix).
// Sauvent d'UNE mort, puis sont consommées.
// transmet:true → passe à l'héritier ; sinon perdue à la mort du roi.
export const PROTECTIONS = {
  dragon_ami: { id: "dragon_ami", nom: "Le Dragon Reconnaissant", emoji: "🐉", desc: "Tu l'as épargné. Il déboule pour te sauver d'une mort... en mangeant le problème.", transmet: false },
  garde_fidele: { id: "garde_fidele", nom: "Le Garde Fidèle", emoji: "💂", desc: "Un garde dévoué prend un coup à ta place. Une fois.", transmet: false },
  faveur_eglise: { id: "faveur_eglise", nom: "La Faveur de l'Église", emoji: "✝️", desc: "Merlan le Frit intercède auprès du Ciel. Une excommunication annulée.", transmet: true },
  tresor_cache: { id: "tresor_cache", nom: "Le Trésor Caché", emoji: "💰", desc: "Une réserve d'or secrète sauve le royaume d'une révolte de misère. Une fois.", transmet: true },
  pacte_mort: { id: "pacte_mort", nom: "Le Pacte avec la Mort", emoji: "💀", desc: "La Mort t'accorde une seconde chance. Elle déteste ça. Une seule fois.", transmet: false },
};

// ----- SUCCÈS -----
// check(ctx) reçoit : { anneesRegne, anneesTotal, roiNum, cause, jauge, stats, protections }
export const SUCCES = [
  { id: "premier_mort", emoji: "💀", nom: "Première Couronne, Premier Cercueil", desc: "Perdre ton premier roi", check: (c) => c.roiNum >= 1 && c.estMort },
  { id: "regne_long", emoji: "⏳", nom: "Vieux Sage", desc: "Régner 15 ans avec un seul roi", check: (c) => c.anneesRegne >= 15 },
  { id: "regne_epique", emoji: "👑", nom: "Roi Légendaire", desc: "Régner 25 ans avec un seul roi", check: (c) => c.anneesRegne >= 25 },
  { id: "dynastie", emoji: "🏰", nom: "La Dynastie", desc: "Cumuler 50 ans sur toute la lignée", check: (c) => c.anneesTotal >= 50 },
  { id: "dynastie_eternelle", emoji: "♾️", nom: "Dynastie Éternelle", desc: "Cumuler 100 ans sur toute la lignée", check: (c) => c.anneesTotal >= 100 },
  { id: "lignee_maudite", emoji: "🥀", nom: "Lignée Maudite", desc: "Voir mourir 5 rois", check: (c) => c.roiNum >= 5 },
  { id: "mort_foi", emoji: "⛪", nom: "Hérétique ou Pantin", desc: "Mourir à cause de Merlan le Frit", check: (c) => c.estMort && c.jauge === "foi" },
  { id: "mort_armee", emoji: "🪖", nom: "Coup d'État", desc: "Mourir à cause de Gontran", check: (c) => c.estMort && c.jauge === "armee" },
  { id: "mort_peuple", emoji: "👥", nom: "Le Peuple a Tranché", desc: "Mourir à cause de Bertille et du peuple", check: (c) => c.estMort && c.jauge === "peuple" },
  { id: "mort_incomprehension", emoji: "🤷", nom: "Royaume de l'Absurde", desc: "Mourir à cause de Persil le Val", check: (c) => c.estMort && c.jauge === "incomprehension" },
  { id: "protege", emoji: "🛡️", nom: "Sauvé in extremis", desc: "Survivre grâce à une carte protection", check: (c) => c.protectionUtilisee },
  { id: "collectionneur", emoji: "🎁", nom: "Le Collectionneur", desc: "Avoir 3 protections en même temps", check: (c) => (c.protections?.length || 0) >= 3 },
];

// ----- FINS SPÉCIALES -----
// Déclenchées à la place d'une mort normale si la condition est remplie.
// Vérifiées AVANT les morts classiques.
export const FINS_SPECIALES = [
  {
    id: "abdication", emoji: "🕊️", titre: "L'Abdication Sereine",
    condition: (c) => c.anneesRegne >= 30,
    texte: "Après 30 ans d'un règne incroyablement long pour un bras cassé pareil, vous décidez d'abdiquer. Vous partez élever des moutons. Le royaume vous regrette déjà. Une fin digne, pour une fois.",
  },
  {
    id: "equilibre_parfait", emoji: "⚖️", titre: "L'Équilibre Parfait",
    condition: (c) => Object.values(c.gauges).every(v => v >= 45 && v <= 55) && c.anneesRegne >= 10,
    texte: "Vous avez maintenu les quatre conseillers dans un équilibre parfait pendant 10 ans. Personne n'a jamais vu ça. On murmure que vous êtes soit un génie, soit un coup de bol monumental. Probablement le second.",
  },
];
