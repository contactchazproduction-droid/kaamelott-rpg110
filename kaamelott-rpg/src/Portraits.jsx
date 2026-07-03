// Portraits SVG détaillés des personnages — affichés quand ils parlent (style cohérent avec les sprites)
const PORTRAITS = {
  arthur: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#2a2418"/>
    <circle cx="50" cy="58" r="30" fill="#d4a87a"/>
    <path d="M24 54 Q50 30 76 54 L76 48 Q50 26 24 48 Z" fill="#6a5030"/>
    <path d="M28 70 Q50 86 72 70 L70 80 Q50 90 30 80 Z" fill="#5a4028"/>
    <path d="M34 72 Q50 82 66 72" fill="#4a3520"/>
    <rect x="26" y="22" width="48" height="16" rx="3" fill="#D4A843"/>
    <polygon points="30,22 34,10 38,22" fill="#FFD700"/>
    <polygon points="44,22 50,8 56,22" fill="#FFD700"/>
    <polygon points="62,22 66,10 70,22" fill="#FFD700"/>
    <circle cx="50" cy="14" r="3" fill="#E84040"/>
    <circle cx="40" cy="54" r="3.5" fill="#fff"/><circle cx="60" cy="54" r="3.5" fill="#fff"/>
    <circle cx="40" cy="54" r="1.8" fill="#3a2a1a"/><circle cx="60" cy="54" r="1.8" fill="#3a2a1a"/>
    <path d="M34 46 Q40 43 46 46" stroke="#5a4030" stroke-width="2" fill="none"/>
    <path d="M54 46 Q60 43 66 46" stroke="#5a4030" stroke-width="2" fill="none"/>
    <path d="M44 66 Q50 69 56 66" stroke="#8a6050" stroke-width="2" fill="none"/>
  </svg>`,
  merlin: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#1a2818"/>
    <polygon points="50,4 30,40 70,40" fill="#2a6a3a"/>
    <polygon points="50,4 44,40 56,40" fill="#1a5a2a"/>
    <circle cx="50" cy="54" r="28" fill="#d4b896"/>
    <path d="M30 64 Q50 96 70 64 L70 96 L30 96 Z" fill="#e8e8e0"/>
    <path d="M34 60 Q50 88 66 60" fill="#f0f0e8"/>
    <ellipse cx="41" cy="52" rx="5" ry="4" fill="#fff"/><ellipse cx="59" cy="52" rx="5" ry="4" fill="#fff"/>
    <circle cx="41" cy="52" r="2.5" fill="#2a5a2a"/><circle cx="59" cy="52" r="2.5" fill="#2a5a2a"/>
    <path d="M32 44 Q40 38 48 43" stroke="#bbb" stroke-width="2.5" fill="none"/>
    <path d="M52 43 Q60 38 68 44" stroke="#bbb" stroke-width="2.5" fill="none"/>
    <circle cx="30" cy="30" r="2" fill="#FFD700" opacity="0.7"/>
    <circle cx="72" cy="26" r="2.5" fill="#FFD700" opacity="0.6"/>
    <circle cx="68" cy="40" r="1.5" fill="#FFD700" opacity="0.5"/>
  </svg>`,
  gerard: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#1a0a2a"/>
    <circle cx="50" cy="60" r="42" fill="#D4A843" opacity="0.07"/>
    <circle cx="50" cy="54" r="26" fill="#e8d4b8"/>
    <path d="M28 52 Q50 30 72 52 Q72 40 50 36 Q28 40 28 52 Z" fill="#e0e0e0"/>
    <path d="M32 64 Q50 92 68 64 L66 80 Q50 88 34 80 Z" fill="#f0f0f0"/>
    <path d="M36 62 Q50 82 64 62" fill="#f8f8f8"/>
    <ellipse cx="41" cy="54" rx="6" ry="5" fill="#fff"/><ellipse cx="59" cy="54" rx="6" ry="5" fill="#fff"/>
    <circle cx="41" cy="54" r="2.8" fill="#3a5a7a"/><circle cx="59" cy="54" r="2.8" fill="#3a5a7a"/>
    <circle cx="41" cy="54" r="7" fill="none" stroke="#aaa" stroke-width="1.5"/>
    <circle cx="59" cy="54" r="7" fill="none" stroke="#aaa" stroke-width="1.5"/>
    <line x1="47" y1="54" x2="53" y2="54" stroke="#aaa" stroke-width="1.5"/>
    <path d="M32 44 Q40 40 47 43" stroke="#ccc" stroke-width="2.5" fill="none"/>
    <path d="M53 43 Q60 40 68 44" stroke="#ccc" stroke-width="2.5" fill="none"/>
    <circle cx="80" cy="24" r="6" fill="#FFD700" opacity="0.5"/>
  </svg>`,
  demetra: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#2a1d18"/>
    <path d="M22 50 Q50 16 78 50 L74 76 Q50 88 26 76 Z" fill="#8a4a2a"/>
    <path d="M26 48 Q50 22 74 48 L72 40 Q50 26 28 40 Z" fill="#9a5a32"/>
    <circle cx="50" cy="54" r="24" fill="#e8c0a0"/>
    <ellipse cx="41" cy="52" rx="4.5" ry="4" fill="#fff"/><ellipse cx="59" cy="52" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="41" cy="52" r="2.3" fill="#5a3a1a"/><circle cx="59" cy="52" r="2.3" fill="#5a3a1a"/>
    <path d="M35 44 Q41 41 47 44" stroke="#6a4a2a" stroke-width="2" fill="none"/>
    <path d="M53 44 Q59 41 65 44" stroke="#6a4a2a" stroke-width="2" fill="none"/>
    <path d="M42 64 Q50 70 58 64" stroke="#b0506a" stroke-width="2.5" fill="none"/>
    <circle cx="32" cy="60" r="4" fill="#d08090" opacity="0.4"/><circle cx="68" cy="60" r="4" fill="#d08090" opacity="0.4"/>
  </svg>`,
  dame_lac: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#0a2030"/>
    <circle cx="50" cy="58" r="42" fill="#1a4a5a" opacity="0.4"/>
    <path d="M24 52 Q50 22 76 52 L72 80 Q50 92 28 80 Z" fill="#5a8a9a"/>
    <path d="M26 50 Q50 26 74 50 L72 42 Q50 30 28 42 Z" fill="#6a9aaa"/>
    <circle cx="50" cy="54" r="23" fill="#b0d0d8"/>
    <ellipse cx="41" cy="52" rx="4.5" ry="4" fill="#fff"/><ellipse cx="59" cy="52" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="41" cy="52" r="2.3" fill="#1a3a4a"/><circle cx="59" cy="52" r="2.3" fill="#1a3a4a"/>
    <path d="M36 45 Q41 42 46 45" stroke="#4a6a7a" stroke-width="2" fill="none"/>
    <path d="M54 45 Q59 42 64 45" stroke="#4a6a7a" stroke-width="2" fill="none"/>
    <path d="M44 64 Q50 67 56 64" stroke="#3a6a7a" stroke-width="2" fill="none"/>
    <circle cx="30" cy="34" r="2" fill="#aef" opacity="0.6"/><circle cx="72" cy="40" r="2.5" fill="#aef" opacity="0.5"/>
  </svg>`,
  gueni: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#2a1828"/>
    <path d="M22 52 Q50 20 78 52 L74 80 Q50 90 26 80 Z" fill="#3a2a4a"/>
    <path d="M26 50 Q50 26 74 50 L72 42 Q50 28 28 42 Z" fill="#4a3a5a"/>
    <circle cx="50" cy="56" r="23" fill="#e8c8b0"/>
    <rect x="30" y="22" width="40" height="10" rx="2" fill="#D4A843"/>
    <polygon points="36,22 40,12 44,22" fill="#FFD700"/>
    <polygon points="46,22 50,10 54,22" fill="#FFD700"/>
    <polygon points="56,22 60,12 64,22" fill="#FFD700"/>
    <circle cx="50" cy="16" r="2.5" fill="#9a4aca"/>
    <ellipse cx="42" cy="54" rx="4.5" ry="4" fill="#fff"/><ellipse cx="58" cy="54" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="42" cy="54" r="2.3" fill="#4a2a3a"/><circle cx="58" cy="54" r="2.3" fill="#4a2a3a"/>
    <path d="M37 47 Q42 44 47 47" stroke="#9a6a7a" stroke-width="2" fill="none"/>
    <path d="M53 47 Q58 44 63 47" stroke="#9a6a7a" stroke-width="2" fill="none"/>
    <path d="M44 65 Q50 68 56 65" stroke="#b0607a" stroke-width="2.5" fill="none"/>
  </svg>`,
  lancelot: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#1a2030"/>
    <circle cx="50" cy="56" r="28" fill="#d8b090"/>
    <path d="M24 50 Q50 22 76 50 L74 42 Q50 26 26 42 Z" fill="#3a2a1a"/>
    <path d="M24 50 Q26 40 32 38 L30 56 Z" fill="#3a2a1a"/>
    <path d="M76 50 Q74 40 68 38 L70 56 Z" fill="#3a2a1a"/>
    <ellipse cx="41" cy="54" rx="4.5" ry="4" fill="#fff"/><ellipse cx="59" cy="54" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="41" cy="54" r="2.3" fill="#2a3a4a"/><circle cx="59" cy="54" r="2.3" fill="#2a3a4a"/>
    <path d="M35 46 Q41 43 47 46" stroke="#5a4030" stroke-width="2" fill="none"/>
    <path d="M53 46 Q59 43 65 46" stroke="#5a4030" stroke-width="2" fill="none"/>
    <path d="M42 64 Q50 68 58 64" stroke="#8a6050" stroke-width="2" fill="none"/>
    <path d="M44 70 Q50 73 56 70" stroke="#5a4030" stroke-width="1.5" fill="none"/>
  </svg>`,
  bohort: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#1d2a1d"/>
    <circle cx="50" cy="58" r="27" fill="#e0c0a0"/>
    <ellipse cx="50" cy="40" rx="20" ry="8" fill="#c0a060" opacity="0.4"/>
    <path d="M30 48 Q50 38 70 48" fill="none" stroke="#9a8a6a" stroke-width="2"/>
    <ellipse cx="41" cy="56" rx="5" ry="4.5" fill="#fff"/><ellipse cx="59" cy="56" rx="5" ry="4.5" fill="#fff"/>
    <circle cx="41" cy="57" r="2.5" fill="#3a3a2a"/><circle cx="59" cy="57" r="2.5" fill="#3a3a2a"/>
    <path d="M34 49 Q41 45 48 49" stroke="#9a8a6a" stroke-width="2" fill="none"/>
    <path d="M52 49 Q59 45 66 49" stroke="#9a8a6a" stroke-width="2" fill="none"/>
    <path d="M44 67 Q50 70 56 67" stroke="#8a6a5a" stroke-width="2" fill="none"/>
    <path d="M42 54 Q44 52 46 54" stroke="#8a7a5a" stroke-width="1" fill="none"/>
  </svg>`,
  leodagan: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#2a1d12"/>
    <circle cx="50" cy="56" r="29" fill="#d0a880"/>
    <path d="M22 50 Q50 28 78 50 L76 40 Q50 28 24 40 Z" fill="#6a5540"/>
    <path d="M30 70 Q50 84 70 70 L68 82 Q50 90 32 82 Z" fill="#7a6550"/>
    <path d="M36 74 L64 74" stroke="#5a4530" stroke-width="3"/>
    <ellipse cx="40" cy="54" rx="4" ry="3.5" fill="#fff"/><ellipse cx="60" cy="54" rx="4" ry="3.5" fill="#fff"/>
    <circle cx="40" cy="54" r="2" fill="#3a2a1a"/><circle cx="60" cy="54" r="2" fill="#3a2a1a"/>
    <path d="M33 47 Q40 42 47 47" stroke="#5a4530" stroke-width="2.5" fill="none"/>
    <path d="M53 47 Q60 42 67 47" stroke="#5a4530" stroke-width="2.5" fill="none"/>
    <path d="M42 64 L58 64" stroke="#6a4a3a" stroke-width="2"/>
  </svg>`,
  druide: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#15281a"/>
    <path d="M22 48 Q50 14 78 48 L74 82 Q50 92 26 82 Z" fill="#2a5a30"/>
    <circle cx="50" cy="54" r="23" fill="#d4b896"/>
    <path d="M30 66 Q50 92 70 66 L68 92 L32 92 Z" fill="#d8d8d0"/>
    <ellipse cx="42" cy="52" rx="4.5" ry="4" fill="#fff"/><ellipse cx="58" cy="52" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="42" cy="52" r="2.3" fill="#1a3a1a"/><circle cx="58" cy="52" r="2.3" fill="#1a3a1a"/>
    <path d="M36 45 Q42 42 48 45" stroke="#7a6a4a" stroke-width="2" fill="none"/>
    <path d="M52 45 Q58 42 64 45" stroke="#7a6a4a" stroke-width="2" fill="none"/>
    <circle cx="50" cy="30" r="3" fill="#FFD700" opacity="0.5"/>
  </svg>`,
  spectre: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#0a0a18"/>
    <path d="M50 16 Q80 16 78 56 Q76 84 70 92 L62 84 L54 92 L46 84 L38 92 L30 84 Q24 84 22 56 Q20 16 50 16 Z" fill="#aaccee" opacity="0.45"/>
    <ellipse cx="42" cy="48" rx="5" ry="6" fill="#1a1a3a"/><ellipse cx="58" cy="48" rx="5" ry="6" fill="#1a1a3a"/>
    <circle cx="42" cy="47" r="2" fill="#aef" opacity="0.8"/><circle cx="58" cy="47" r="2" fill="#aef" opacity="0.8"/>
    <ellipse cx="50" cy="64" rx="5" ry="8" fill="#1a1a3a" opacity="0.6"/>
    <circle cx="30" cy="30" r="2" fill="#aef" opacity="0.4"/><circle cx="72" cy="34" r="2" fill="#aef" opacity="0.4"/>
  </svg>`,
  paysan: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#2a2418"/>
    <circle cx="50" cy="56" r="27" fill="#d0a878"/>
    <path d="M22 50 Q50 16 78 50 L80 42 Q50 24 20 42 Z" fill="#8a6a3a"/>
    <ellipse cx="50" cy="40" rx="30" ry="8" fill="#9a7a4a"/>
    <ellipse cx="41" cy="55" rx="4.5" ry="4" fill="#fff"/><ellipse cx="59" cy="55" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="41" cy="55" r="2.3" fill="#3a2a1a"/><circle cx="59" cy="55" r="2.3" fill="#3a2a1a"/>
    <path d="M36 48 Q41 45 46 48" stroke="#7a5a3a" stroke-width="2" fill="none"/>
    <path d="M54 48 Q59 45 64 48" stroke="#7a5a3a" stroke-width="2" fill="none"/>
    <path d="M43 66 Q50 70 57 66" stroke="#8a6050" stroke-width="2" fill="none"/>
  </svg>`,
  ermite: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#1a1814"/>
    <circle cx="50" cy="52" r="25" fill="#d4b896"/>
    <path d="M28 60 Q50 96 72 60 L72 96 L28 96 Z" fill="#d8d8d0"/>
    <path d="M32 56 Q50 90 68 56" fill="#e0e0d8"/>
    <path d="M26 42 Q50 28 74 42" fill="none" stroke="#ccc" stroke-width="2.5"/>
    <ellipse cx="42" cy="50" rx="4.5" ry="4" fill="#fff"/><ellipse cx="58" cy="50" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="42" cy="50" r="2.3" fill="#2a2a1a"/><circle cx="58" cy="50" r="2.3" fill="#2a2a1a"/>
    <path d="M36 43 Q42 39 48 43" stroke="#bbb" stroke-width="2" fill="none"/>
    <path d="M52 43 Q58 39 64 43" stroke="#bbb" stroke-width="2" fill="none"/>
  </svg>`,
  fee: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#1a2a24"/>
    <path d="M30 50 Q10 30 18 60 Q24 54 32 60 Z" fill="#aef" opacity="0.3"/>
    <path d="M70 50 Q90 30 82 60 Q76 54 68 60 Z" fill="#aef" opacity="0.3"/>
    <circle cx="50" cy="54" r="24" fill="#d8e8d0"/>
    <path d="M26 48 Q50 24 74 48 L72 40 Q50 26 28 40 Z" fill="#3a6a4a"/>
    <ellipse cx="41" cy="52" rx="4.5" ry="4" fill="#fff"/><ellipse cx="59" cy="52" rx="4.5" ry="4" fill="#fff"/>
    <circle cx="41" cy="52" r="2.3" fill="#2a5a3a"/><circle cx="59" cy="52" r="2.3" fill="#2a5a3a"/>
    <path d="M36 45 Q41 42 46 45" stroke="#5a8a6a" stroke-width="2" fill="none"/>
    <path d="M54 45 Q59 42 64 45" stroke="#5a8a6a" stroke-width="2" fill="none"/>
    <path d="M44 63 Q50 60 56 63" stroke="#7a9a8a" stroke-width="2" fill="none"/>
  </svg>`,
  graal_entite: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#0a1a14"/>
    <circle cx="50" cy="54" r="40" fill="#52F8A8" opacity="0.1"/>
    <path d="M32 38 Q50 28 68 38 L62 64 Q50 74 38 64 Z" fill="#1a5a3a"/>
    <path d="M32 38 Q50 32 68 38 L66 46 Q50 40 34 46 Z" fill="#2a7a4a"/>
    <rect x="44" y="72" width="12" height="18" fill="#1a5a3a"/>
    <ellipse cx="50" cy="92" rx="18" ry="5" fill="#1a5a3a"/>
    <circle cx="42" cy="50" r="5" fill="#7FFFD4"/><circle cx="58" cy="50" r="5" fill="#7FFFD4"/>
    <circle cx="42" cy="50" r="2.5" fill="#000"/><circle cx="58" cy="50" r="2.5" fill="#000"/>
    <path d="M38 60 Q50 54 62 60 Q56 66 50 64 Q44 66 38 60 Z" fill="#0a2a1a"/>
    <circle cx="26" cy="36" r="2.5" fill="#7FFFD4" opacity="0.7"/>
    <circle cx="74" cy="40" r="3" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="30" cy="68" r="2" fill="#7FFFD4" opacity="0.5"/>
  </svg>`,
  dragon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="10" fill="#2a0a08"/>
    <ellipse cx="50" cy="56" rx="32" ry="30" fill="#3a6a1a"/>
    <ellipse cx="50" cy="54" rx="24" ry="22" fill="#4a7a2a"/>
    <polygon points="34,30 40,14 46,32" fill="#2a5a12"/>
    <polygon points="54,32 60,14 66,30" fill="#2a5a12"/>
    <circle cx="40" cy="52" r="8" fill="#F0C040"/><circle cx="60" cy="52" r="8" fill="#F0C040"/>
    <circle cx="40" cy="52" r="3.5" fill="#000"/><circle cx="60" cy="52" r="3.5" fill="#000"/>
    <circle cx="40" cy="52" r="8" fill="none" stroke="#888" stroke-width="1.5"/>
    <circle cx="60" cy="52" r="8" fill="none" stroke="#888" stroke-width="1.5"/>
    <line x1="48" y1="52" x2="52" y2="52" stroke="#888" stroke-width="1.5"/>
    <ellipse cx="50" cy="70" rx="12" ry="8" fill="#3a6a1a"/>
    <circle cx="45" cy="70" r="1.5" fill="#000"/><circle cx="55" cy="70" r="1.5" fill="#000"/>
    <path d="M40 78 Q50 84 60 78" stroke="#1a3a0a" stroke-width="2" fill="none"/>
  </svg>`,
};

export function getPortrait(sceneId, texte = "") {
  const s = (sceneId + " " + texte).toLowerCase();
  if (s.includes("merlin")) return { svg: PORTRAITS.merlin, nom: "Merlin" };
  if (s.includes("gérard") || s.includes("gerard") || sceneId.includes("boss") || sceneId.includes("graal_final")) return { svg: PORTRAITS.gerard, nom: "Gérard" };
  if (s.includes("demetra")) return { svg: PORTRAITS.demetra, nom: "Demetra" };
  if (sceneId.includes("dame") || (sceneId.includes("lac") && !sceneId.includes("village"))) return { svg: PORTRAITS.dame_lac, nom: "Dame du Lac" };
  if (sceneId.includes("guen")) return { svg: PORTRAITS.gueni, nom: "Guenièvre" };
  if (sceneId.includes("lancelot")) return { svg: PORTRAITS.lancelot, nom: "Lancelot" };
  if (sceneId.includes("bohort")) return { svg: PORTRAITS.bohort, nom: "Bohort" };
  if (sceneId.includes("blaise")) return { svg: PORTRAITS.bohort, nom: "Père Blaise" };
  if (sceneId.includes("leodagan") || sceneId.includes("mdp") || sceneId.includes("bluff") || sceneId.includes("domaine") || sceneId.includes("raccourci") || sceneId.includes("vin")) return { svg: PORTRAITS.leodagan, nom: "Léodagan" };
  if (sceneId.includes("druide")) return { svg: PORTRAITS.druide, nom: "Le Druide" };
  if (sceneId.includes("spectre")) return { svg: PORTRAITS.spectre, nom: "Le Spectre" };
  if (sceneId.includes("ermite")) return { svg: PORTRAITS.ermite, nom: "L'Ermite" };
  if (sceneId.includes("vieille")) return { svg: PORTRAITS.paysan, nom: "La Vieille Dame" };
  if (sceneId.includes("dragon")) return { svg: PORTRAITS.dragon, nom: "Dragon Myope" };
  if (sceneId.includes("ch3_revelation") || sceneId.includes("ch3_tentative") || sceneId.includes("ch3_rituel")) return { svg: PORTRAITS.graal_entite, nom: "L'Entité du Graal" };
  if (sceneId.includes("guichet") || sceneId.includes("sav") || sceneId.includes("attente") || sceneId.includes("negocier") || sceneId.includes("charme") || sceneId.includes("diagnostic")) return { svg: PORTRAITS.fee, nom: "La Fée du SAV" };
  if (sceneId === "intro" || sceneId.includes("graal_quoi") || sceneId.includes("dors") || sceneId.includes("vire") || sceneId === "retour_kaamelott" || sceneId.includes("rendre_excalibur") || sceneId.includes("ch2_intro") || sceneId.includes("ch2_sav_explication") || sceneId.includes("ch2_paye") || sceneId.includes("ch2_fin")) return { svg: PORTRAITS.arthur, nom: "Arthur" };
  if (sceneId.includes("paysan")) return { svg: PORTRAITS.paysan, nom: "Un Paysan" };
  return null;
}

// Récupère un portrait directement par son id (utilisé par le Codex)
export function getPortraitById(portraitId) {
  return PORTRAITS[portraitId] || null;
}

// ===== GRANDS PORTRAITS DE CLASSE (écran de sélection, façon cartes à collectionner) =====
const CLASS_PORTRAITS = {
  chevalier: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chev-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3a4a6a"/><stop offset="100%" stop-color="#1a2438"/>
      </linearGradient>
    </defs>
    <rect width="200" height="240" fill="url(#chev-bg)"/>
    <circle cx="100" cy="120" r="90" fill="#4a5a7a" opacity="0.3"/>
    <!-- corps / armure -->
    <path d="M55 240 L55 150 Q100 130 145 150 L145 240 Z" fill="#8a95a8"/>
    <path d="M55 150 Q100 130 145 150 L138 175 Q100 158 62 175 Z" fill="#a8b4c8"/>
    <rect x="92" y="155" width="16" height="85" fill="#6a7488"/>
    <!-- épaulières -->
    <ellipse cx="58" cy="155" rx="20" ry="16" fill="#9aa6ba"/>
    <ellipse cx="142" cy="155" rx="20" ry="16" fill="#9aa6ba"/>
    <!-- tête / heaume -->
    <circle cx="100" cy="95" r="40" fill="#d4a87a"/>
    <path d="M60 95 Q100 50 140 95 L140 80 Q100 48 60 80 Z" fill="#aab4c8"/>
    <rect x="62" y="88" width="76" height="10" rx="3" fill="#8a95a8"/>
    <!-- visage -->
    <ellipse cx="84" cy="92" rx="6" ry="5" fill="#fff"/><ellipse cx="116" cy="92" rx="6" ry="5" fill="#fff"/>
    <circle cx="84" cy="93" r="3" fill="#3a2a1a"/><circle cx="116" cy="93" r="3" fill="#3a2a1a"/>
    <path d="M74 84 Q84 80 92 84" stroke="#5a4030" stroke-width="2.5" fill="none"/>
    <path d="M108 84 Q116 80 126 84" stroke="#5a4030" stroke-width="2.5" fill="none"/>
    <path d="M88 110 Q100 116 112 110" stroke="#8a6050" stroke-width="2.5" fill="none"/>
    <!-- plumet -->
    <path d="M100 50 Q108 28 100 20 Q92 28 100 50 Z" fill="#C0392B"/>
    <!-- épée -->
    <rect x="158" y="120" width="6" height="90" fill="#c8d0dc"/>
    <rect x="150" y="118" width="22" height="6" fill="#D4A843"/>
    <polygon points="158,120 164,120 161,110" fill="#e8eef5"/>
  </svg>`,
  mage: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mage-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2a5a3a"/><stop offset="100%" stop-color="#16281c"/>
      </linearGradient>
    </defs>
    <rect width="200" height="240" fill="url(#mage-bg)"/>
    <circle cx="100" cy="120" r="90" fill="#3a7a4a" opacity="0.25"/>
    <!-- robe -->
    <path d="M50 240 L70 140 Q100 125 130 140 L150 240 Z" fill="#2a6a3a"/>
    <path d="M70 140 Q100 125 130 140 L124 165 Q100 150 76 165 Z" fill="#3a8a4a"/>
    <!-- tête -->
    <circle cx="100" cy="100" r="38" fill="#d4b896"/>
    <!-- chapeau pointu -->
    <polygon points="100,18 62,80 138,80" fill="#2a6a3a"/>
    <polygon points="100,18 86,80 114,80" fill="#1a5a2a"/>
    <ellipse cx="100" cy="80" rx="44" ry="8" fill="#3a7a4a"/>
    <circle cx="100" cy="30" r="4" fill="#FFD700" opacity="0.7"/>
    <!-- barbe -->
    <path d="M70 110 Q100 175 130 110 L128 140 Q100 165 72 140 Z" fill="#e8e8e0"/>
    <path d="M76 108 Q100 155 124 108" fill="#f0f0e8"/>
    <!-- visage -->
    <ellipse cx="86" cy="100" rx="5" ry="4" fill="#fff"/><ellipse cx="114" cy="100" rx="5" ry="4" fill="#fff"/>
    <circle cx="86" cy="100" r="2.5" fill="#2a5a2a"/><circle cx="114" cy="100" r="2.5" fill="#2a5a2a"/>
    <path d="M78 92 Q86 87 94 91" stroke="#bbb" stroke-width="2.5" fill="none"/>
    <path d="M106 91 Q114 87 122 92" stroke="#bbb" stroke-width="2.5" fill="none"/>
    <!-- bâton + étincelles -->
    <rect x="150" y="90" width="6" height="120" fill="#6a4a2a"/>
    <circle cx="153" cy="84" r="12" fill="#7FFFD4" opacity="0.5"/>
    <circle cx="153" cy="84" r="6" fill="#aef" opacity="0.8"/>
    <circle cx="40" cy="70" r="3" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="165" cy="130" r="2.5" fill="#7FFFD4" opacity="0.5"/>
  </svg>`,
  barde: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="barde-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7a3a6a"/><stop offset="100%" stop-color="#2a1828"/>
      </linearGradient>
    </defs>
    <rect width="200" height="240" fill="url(#barde-bg)"/>
    <circle cx="100" cy="120" r="90" fill="#9a4a8a" opacity="0.25"/>
    <!-- tenue colorée -->
    <path d="M55 240 L60 145 Q100 128 140 145 L145 240 Z" fill="#8a4a7a"/>
    <path d="M60 145 Q100 128 140 145 L134 168 Q100 152 66 168 Z" fill="#aa5a9a"/>
    <!-- col bouffant -->
    <path d="M72 150 Q100 140 128 150 Q128 162 100 160 Q72 162 72 150 Z" fill="#D4A843"/>
    <!-- tête -->
    <circle cx="100" cy="98" r="38" fill="#e8c8b0"/>
    <!-- chapeau à plume -->
    <path d="M62 80 Q100 56 138 80 L138 72 Q100 52 62 72 Z" fill="#6a2a5a"/>
    <ellipse cx="100" cy="80" rx="42" ry="7" fill="#7a3a6a"/>
    <path d="M135 72 Q160 50 150 78 Q145 66 135 72 Z" fill="#F0C040"/>
    <!-- cheveux -->
    <path d="M62 95 Q62 70 100 64 Q138 70 138 95 L138 88 Q100 74 62 88 Z" fill="#6a4530"/>
    <!-- visage -->
    <ellipse cx="86" cy="98" rx="5" ry="4.5" fill="#fff"/><ellipse cx="114" cy="98" rx="5" ry="4.5" fill="#fff"/>
    <circle cx="86" cy="98" r="2.5" fill="#3a2a3a"/><circle cx="114" cy="98" r="2.5" fill="#3a2a3a"/>
    <path d="M78 90 Q86 86 94 90" stroke="#7a5a4a" stroke-width="2" fill="none"/>
    <path d="M106 90 Q114 86 122 90" stroke="#7a5a4a" stroke-width="2" fill="none"/>
    <path d="M88 112 Q100 120 112 112" stroke="#b0607a" stroke-width="2.5" fill="none"/>
    <!-- luth -->
    <ellipse cx="55" cy="180" rx="26" ry="32" fill="#8a5a2a"/>
    <ellipse cx="55" cy="180" rx="18" ry="24" fill="#a06a3a"/>
    <circle cx="55" cy="180" r="7" fill="#2a1808"/>
    <rect x="52" y="120" width="6" height="50" fill="#6a4a2a"/>
    <line x1="50" y1="150" x2="50" y2="205" stroke="#D4A843" stroke-width="1"/>
    <line x1="55" y1="148" x2="55" y2="208" stroke="#D4A843" stroke-width="1"/>
    <line x1="60" y1="150" x2="60" y2="205" stroke="#D4A843" stroke-width="1"/>
    <!-- notes de musique -->
    <text x="150" y="100" font-size="22" fill="#F0C040" opacity="0.7">♪</text>
    <text x="165" y="130" font-size="16" fill="#F0C040" opacity="0.5">♫</text>
  </svg>`,
  cuisinier: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cuis-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9a6a3a"/><stop offset="100%" stop-color="#2a1d10"/>
      </linearGradient>
    </defs>
    <rect width="200" height="240" fill="url(#cuis-bg)"/>
    <circle cx="100" cy="120" r="90" fill="#b58a4a" opacity="0.22"/>
    <!-- tablier -->
    <path d="M55 240 L60 150 Q100 132 140 150 L145 240 Z" fill="#e8e0d4"/>
    <path d="M78 150 L78 240 L122 240 L122 150 Q100 142 78 150 Z" fill="#f5f0e8"/>
    <rect x="78" y="185" width="44" height="2" fill="#c8b89a"/>
    <!-- tête -->
    <circle cx="100" cy="100" r="38" fill="#e0bc98"/>
    <!-- toque de cuisinier -->
    <rect x="68" y="58" width="64" height="26" rx="4" fill="#f8f8f8"/>
    <ellipse cx="78" cy="56" rx="16" ry="18" fill="#fcfcfc"/>
    <ellipse cx="100" cy="52" rx="18" ry="20" fill="#fcfcfc"/>
    <ellipse cx="122" cy="56" rx="16" ry="18" fill="#fcfcfc"/>
    <!-- visage joufflu -->
    <ellipse cx="86" cy="100" rx="5" ry="4.5" fill="#fff"/><ellipse cx="114" cy="100" rx="5" ry="4.5" fill="#fff"/>
    <circle cx="86" cy="100" r="2.5" fill="#3a2a1a"/><circle cx="114" cy="100" r="2.5" fill="#3a2a1a"/>
    <path d="M78 93 Q86 89 94 93" stroke="#9a7a5a" stroke-width="2" fill="none"/>
    <path d="M106 93 Q114 89 122 93" stroke="#9a7a5a" stroke-width="2" fill="none"/>
    <circle cx="74" cy="108" r="5" fill="#e0a080" opacity="0.5"/><circle cx="126" cy="108" r="5" fill="#e0a080" opacity="0.5"/>
    <path d="M86 114 Q100 122 114 114" stroke="#a06a4a" stroke-width="2.5" fill="none"/>
    <!-- louche -->
    <rect x="150" y="110" width="5" height="95" fill="#8a6a3a"/>
    <ellipse cx="152" cy="108" rx="16" ry="12" fill="#c8a86a"/>
    <ellipse cx="152" cy="108" rx="10" ry="7" fill="#a08850"/>
    <!-- vapeur -->
    <path d="M40 90 Q36 80 42 74 Q38 84 44 90" stroke="#fff" stroke-width="2" fill="none" opacity="0.4"/>
  </svg>`,
};

export function getClassPortrait(classId) {
  return CLASS_PORTRAITS[classId] || CLASS_PORTRAITS.chevalier;
}
