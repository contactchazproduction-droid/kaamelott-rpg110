// Illustrations SVG maison par lieu — zéro dépendance réseau, style gravure médiévale
const ART = {
  table_ronde: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1208"/>
    <rect x="60" y="40" width="280" height="90" rx="6" fill="#2a1d10"/>
    <ellipse cx="200" cy="130" rx="150" ry="40" fill="#3a2818" stroke="#5a4028" stroke-width="3"/>
    <ellipse cx="200" cy="125" rx="120" ry="30" fill="#2a1d10"/>
    <rect x="190" y="20" width="20" height="40" fill="#8B6914"/>
    <circle cx="200" cy="15" r="12" fill="#D4A843"/>
    <rect x="100" y="70" width="14" height="60" fill="#4a3520"/><circle cx="107" cy="65" r="9" fill="#c8a87a"/>
    <rect x="180" y="65" width="14" height="65" fill="#4a3520"/><circle cx="187" cy="60" r="9" fill="#c8a87a"/>
    <rect x="260" y="70" width="14" height="60" fill="#4a3520"/><circle cx="267" cy="65" r="9" fill="#c8a87a"/>
    <text x="200" y="185" text-anchor="middle" fill="#5a4028" font-size="13" font-family="serif" font-style="italic">La Table Ronde</text>
  </svg>`,
  route: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="120" fill="#2a2438"/>
    <rect y="120" width="400" height="80" fill="#3a3018"/>
    <circle cx="330" cy="45" r="22" fill="#D4A843" opacity="0.8"/>
    <polygon points="200,120 160,200 240,200" fill="#4a3d20"/>
    <polygon points="200,120 185,200 215,200" fill="#5a4d28"/>
    <polygon points="60,90 80,120 40,120" fill="#1a3a1a"/>
    <polygon points="100,70 125,120 75,120" fill="#1a4a1a"/>
    <polygon points="320,80 345,120 295,120" fill="#1a3a1a"/>
    <rect x="150" y="60" width="6" height="60" fill="#2a1d10"/>
    <rect x="135" y="58" width="36" height="14" fill="#4a3520"/>
    <text x="200" y="190" text-anchor="middle" fill="#7a6035" font-size="12" font-family="serif" font-style="italic">La Route</text>
  </svg>`,
  foret: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a3322"/><stop offset="100%" stop-color="#0a1a0f"/></linearGradient></defs>
    <rect width="400" height="200" fill="url(#fsky)"/>
    <!-- rayons de lumière -->
    <polygon points="180,0 140,200 220,200" fill="#D4A843" opacity="0.06"/>
    <polygon points="240,0 210,200 280,200" fill="#D4A843" opacity="0.04"/>
    <!-- arbres arrière (brume) -->
    <polygon points="40,200 70,80 100,200" fill="#0f2818" opacity="0.7"/>
    <polygon points="300,200 330,75 360,200" fill="#0f2818" opacity="0.7"/>
    <!-- arbres avant -->
    <polygon points="70,200 105,55 140,200" fill="#143a1f"/>
    <polygon points="55,200 90,95 125,200" fill="#1a4a28"/>
    <polygon points="255,200 290,48 325,200" fill="#143a1f"/>
    <polygon points="285,200 320,88 355,200" fill="#1a4a28"/>
    <polygon points="165,200 200,38 235,200" fill="#0f2e18"/>
    <rect x="194" y="120" width="12" height="80" fill="#2a1d10"/>
    <rect x="96" y="150" width="10" height="50" fill="#241808"/>
    <rect x="300" y="150" width="10" height="50" fill="#241808"/>
    <!-- lucioles -->
    <circle cx="150" cy="90" r="3" fill="#F0D080" opacity="0.8"/>
    <circle cx="250" cy="70" r="2.5" fill="#F0D080" opacity="0.6"/>
    <circle cx="200" cy="110" r="2.5" fill="#F0D080" opacity="0.7"/>
    <circle cx="120" cy="130" r="2" fill="#F0D080" opacity="0.5"/>
    <text x="200" y="192" text-anchor="middle" fill="#6aaa78" font-size="12" font-family="serif" font-style="italic">La Forêt de Brocéliande</text>
  </svg>`,
  lac: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a2a44"/><stop offset="100%" stop-color="#2a4a5e"/></linearGradient>
      <linearGradient id="lwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#23415a"/><stop offset="100%" stop-color="#15303f"/></linearGradient>
    </defs>
    <rect width="400" height="108" fill="url(#lsky)"/>
    <rect y="108" width="400" height="92" fill="url(#lwater)"/>
    <circle cx="200" cy="48" r="26" fill="#F0E8C0" opacity="0.85"/>
    <circle cx="200" cy="48" r="38" fill="#F0E8C0" opacity="0.15"/>
    <!-- reflet lune -->
    <ellipse cx="200" cy="150" rx="12" ry="40" fill="#F0E8C0" opacity="0.18"/>
    <!-- brume -->
    <ellipse cx="200" cy="112" rx="190" ry="12" fill="#5a7a8a" opacity="0.3"/>
    <!-- Excalibur -->
    <rect x="196" y="78" width="7" height="56" fill="#d8dce4"/>
    <polygon points="199,68 191,82 207,82" fill="#eef2f8"/>
    <rect x="186" y="92" width="27" height="6" rx="2" fill="#D4A843"/>
    <circle cx="199" cy="76" r="9" fill="#F0E8C0" opacity="0.4"/>
    <!-- ondulations -->
    <line x1="110" y1="138" x2="290" y2="138" stroke="#3a5a6a" stroke-width="2" opacity="0.5"/>
    <line x1="90" y1="160" x2="310" y2="160" stroke="#3a5a6a" stroke-width="2" opacity="0.4"/>
    <line x1="130" y1="178" x2="270" y2="178" stroke="#3a5a6a" stroke-width="2" opacity="0.3"/>
    <text x="200" y="192" text-anchor="middle" fill="#8ab0c4" font-size="12" font-family="serif" font-style="italic">Le Lac Sacré</text>
  </svg>`,
  grotte: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="grot" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#2a2018"/><stop offset="100%" stop-color="#080606"/></radialGradient></defs>
    <rect width="400" height="200" fill="#080606"/>
    <ellipse cx="200" cy="100" rx="150" ry="95" fill="url(#grot)"/>
    <!-- stalactites -->
    <polygon points="150,20 162,55 174,20" fill="#1f1810"/>
    <polygon points="190,18 202,60 214,18" fill="#251c12"/>
    <polygon points="230,22 242,52 254,22" fill="#1f1810"/>
    <!-- stalagmites -->
    <polygon points="155,182 167,150 179,182" fill="#1f1810"/>
    <polygon points="225,184 237,148 249,184" fill="#1f1810"/>
    <!-- Graal lumineux au centre -->
    <ellipse cx="200" cy="105" rx="55" ry="45" fill="#D4A843" opacity="0.12"/>
    <ellipse cx="200" cy="78" rx="16" ry="6" fill="#F0E8C0" opacity="0.9"/>
    <path d="M188 80 L190 104 Q200 114 210 104 L212 80 Z" fill="#D4A843"/>
    <rect x="196" y="104" width="8" height="14" fill="#B8901F"/>
    <ellipse cx="200" cy="122" rx="14" ry="4" fill="#8B6914"/>
    <circle cx="200" cy="95" r="30" fill="#F0E8C0" opacity="0.1"/>
    <text x="200" y="192" text-anchor="middle" fill="#a08660" font-size="12" font-family="serif" font-style="italic">La Grotte du Graal</text>
  </svg>`,
  village: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4a5a72"/><stop offset="100%" stop-color="#8a7a6a"/></linearGradient></defs>
    <rect width="400" height="135" fill="url(#vsky)"/>
    <rect y="135" width="400" height="65" fill="#4a3d28"/>
    <circle cx="335" cy="38" r="20" fill="#F0D080" opacity="0.85"/>
    <circle cx="335" cy="38" r="28" fill="#F0D080" opacity="0.2"/>
    <!-- collines arrière -->
    <ellipse cx="100" cy="140" rx="140" ry="40" fill="#3a4a3a" opacity="0.5"/>
    <ellipse cx="320" cy="145" rx="120" ry="35" fill="#3a4a3a" opacity="0.4"/>
    <!-- maison gauche -->
    <rect x="45" y="82" width="72" height="53" fill="#6a5238"/>
    <rect x="45" y="82" width="72" height="10" fill="#7a6248"/>
    <polygon points="40,82 81,52 122,82" fill="#8a3320"/>
    <polygon points="40,82 81,58 122,82" fill="#9a4330" opacity="0.6"/>
    <rect x="68" y="104" width="22" height="31" fill="#2a1d10"/>
    <rect x="52" y="96" width="13" height="13" fill="#D4A843" opacity="0.7"/>
    <!-- maison centre (grande) -->
    <rect x="158" y="68" width="84" height="67" fill="#6a5238"/>
    <rect x="158" y="68" width="84" height="11" fill="#7a6248"/>
    <polygon points="152,68 200,36 248,68" fill="#8a3320"/>
    <polygon points="152,68 200,44 248,68" fill="#9a4330" opacity="0.6"/>
    <rect x="188" y="100" width="24" height="35" fill="#2a1d10"/>
    <rect x="166" y="84" width="14" height="14" fill="#D4A843" opacity="0.7"/>
    <rect x="220" y="84" width="14" height="14" fill="#D4A843" opacity="0.7"/>
    <!-- maison droite -->
    <rect x="282" y="88" width="68" height="47" fill="#6a5238"/>
    <polygon points="277,88 316,60 355,88" fill="#8a3320"/>
    <rect x="304" y="108" width="20" height="27" fill="#2a1d10"/>
    <!-- pavés -->
    <ellipse cx="200" cy="175" rx="170" ry="18" fill="#3a3020" opacity="0.5"/>
    <text x="200" y="192" text-anchor="middle" fill="#cbb68f" font-size="12" font-family="serif" font-style="italic">Le Village</text>
  </svg>`,
  taverne: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="tav-warm" cx="50%" cy="60%" r="60%"><stop offset="0%" stop-color="#5a3d1e"/><stop offset="100%" stop-color="#241608"/></radialGradient></defs>
    <rect width="400" height="200" fill="url(#tav-warm)"/>
    <!-- poutres -->
    <rect x="30" y="30" width="340" height="12" fill="#3a2814"/>
    <rect x="40" y="42" width="14" height="140" fill="#3a2814"/>
    <rect x="346" y="42" width="14" height="140" fill="#3a2814"/>
    <!-- comptoir -->
    <rect x="70" y="120" width="260" height="50" fill="#4a3520"/>
    <rect x="70" y="118" width="260" height="8" fill="#6a4d2e"/>
    <!-- tonneaux -->
    <ellipse cx="120" cy="110" rx="18" ry="22" fill="#5a3d22"/>
    <rect x="104" y="104" width="32" height="6" fill="#7a5a30"/>
    <rect x="104" y="116" width="32" height="6" fill="#7a5a30"/>
    <ellipse cx="280" cy="110" rx="18" ry="22" fill="#5a3d22"/>
    <rect x="264" y="104" width="32" height="6" fill="#7a5a30"/>
    <!-- chopes -->
    <rect x="180" y="104" width="13" height="16" rx="2" fill="#caa84a"/>
    <rect x="210" y="106" width="13" height="14" rx="2" fill="#caa84a"/>
    <!-- lanterne suspendue -->
    <line x1="200" y1="30" x2="200" y2="50" stroke="#3a2814" stroke-width="2"/>
    <circle cx="200" cy="58" r="13" fill="#8B6914"/>
    <circle cx="200" cy="58" r="8" fill="#F0D080" opacity="0.9"/>
    <circle cx="200" cy="58" r="22" fill="#F0D080" opacity="0.18"/>
    <text x="200" y="192" text-anchor="middle" fill="#e0b87a" font-size="12" font-family="serif" font-style="italic">Le Sanglier Triste</text>
  </svg>`,
  montagne: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#2a3344"/>
    <polygon points="0,200 120,60 240,200" fill="#3a4456"/>
    <polygon points="120,60 100,90 140,90" fill="#e8e8f0"/>
    <polygon points="160,200 280,40 400,200" fill="#2e3849"/>
    <polygon points="280,40 258,75 302,75" fill="#e8e8f0"/>
    <circle cx="340" cy="50" r="20" fill="#D4A843" opacity="0.6"/>
    <text x="200" y="190" text-anchor="middle" fill="#6a7488" font-size="12" font-family="serif" font-style="italic">La Montagne</text>
  </svg>`,
  sanctuaire: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a0a2a"/>
    <rect x="60" y="40" width="20" height="130" fill="#2a1d3a"/>
    <rect x="150" y="40" width="20" height="130" fill="#2a1d3a"/>
    <rect x="230" y="40" width="20" height="130" fill="#2a1d3a"/>
    <rect x="320" y="40" width="20" height="130" fill="#2a1d3a"/>
    <circle cx="200" cy="90" r="40" fill="#D4A843" opacity="0.15"/>
    <circle cx="200" cy="90" r="25" fill="#D4A843" opacity="0.3"/>
    <rect x="192" y="78" width="16" height="26" rx="3" fill="#FFD700"/>
    <ellipse cx="200" cy="74" rx="14" ry="6" fill="#FFD700"/>
    <text x="200" y="190" text-anchor="middle" fill="#7a5a9a" font-size="12" font-family="serif" font-style="italic">Le Sanctuaire</text>
  </svg>`,
  leodagan: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1612"/>
    <rect x="80" y="60" width="240" height="110" fill="#2a2420"/>
    <rect x="80" y="50" width="40" height="120" fill="#3a3026"/>
    <rect x="280" y="50" width="40" height="120" fill="#3a3026"/>
    <polygon points="80,50 100,30 120,50" fill="#3a3026"/>
    <polygon points="280,50 300,30 320,50" fill="#3a3026"/>
    <rect x="180" y="90" width="40" height="80" fill="#1a1410"/>
    <rect x="100" y="80" width="16" height="24" fill="#1a1410"/>
    <rect x="284" y="80" width="16" height="24" fill="#1a1410"/>
    <text x="200" y="190" text-anchor="middle" fill="#6a5d4a" font-size="12" font-family="serif" font-style="italic">Les Terres de Léodagan</text>
  </svg>`,
  village_hante: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#0a0a14"/>
    <rect x="60" y="80" width="70" height="60" fill="#1a1a24" transform="skewX(-3)"/>
    <polygon points="55,80 95,55 135,80" fill="#14141c"/>
    <rect x="260" y="75" width="70" height="65" fill="#1a1a24" transform="skewX(2)"/>
    <polygon points="255,75 295,48 335,75" fill="#14141c"/>
    <rect x="85" y="105" width="18" height="35" fill="#000"/>
    <rect x="285" y="100" width="18" height="40" fill="#000"/>
    <circle cx="200" cy="90" r="22" fill="#88aacc" opacity="0.25"/>
    <ellipse cx="200" cy="90" rx="12" ry="20" fill="#aaccee" opacity="0.4"/>
    <circle cx="195" cy="82" r="2.5" fill="#000"/><circle cx="205" cy="82" r="2.5" fill="#000"/>
    <text x="200" y="190" text-anchor="middle" fill="#4a4a6a" font-size="12" font-family="serif" font-style="italic">Le Village Hanté</text>
  </svg>`,
  arene: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="130" fill="#3a4a2a"/>
    <rect y="130" width="400" height="70" fill="#5a4a28"/>
    <ellipse cx="200" cy="150" rx="160" ry="35" fill="#6a5530"/>
    <ellipse cx="200" cy="148" rx="130" ry="26" fill="#7a6538"/>
    <rect x="70" y="70" width="8" height="60" fill="#4a3520"/>
    <polygon points="74,70 74,55 95,62" fill="#C0392B"/>
    <rect x="322" y="70" width="8" height="60" fill="#4a3520"/>
    <polygon points="326,70 326,55 305,62" fill="#1a6b8a"/>
    <text x="200" y="190" text-anchor="middle" fill="#8a7548" font-size="12" font-family="serif" font-style="italic">L'Arène du Tournoi</text>
  </svg>`,
  sav: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1d24"/>
    <rect x="60" y="50" width="280" height="120" fill="#2a2d36"/>
    <rect x="80" y="70" width="240" height="50" fill="#1a1d24"/>
    <rect x="90" y="80" width="60" height="32" fill="#3a3d48"/>
    <text x="120" y="100" text-anchor="middle" fill="#D4A843" font-size="10" font-family="monospace">N°847</text>
    <rect x="170" y="80" width="140" height="32" fill="#2a2d36"/>
    <text x="240" y="100" text-anchor="middle" fill="#7a8090" font-size="9" font-family="serif">GUICHET 7</text>
    <circle cx="280" cy="55" r="10" fill="#D4A843" opacity="0.5"/>
    <polygon points="280,48 282,53 287,53 283,56 285,61 280,58 275,61 277,56 273,53 278,53" fill="#FFD700" opacity="0.7"/>
    <text x="200" y="155" text-anchor="middle" fill="#5a6070" font-size="11" font-family="serif" font-style="italic">Service Après-Vente des Objets Sacrés</text>
  </svg>`,
  caverne_rouge: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#2a0a08"/>
    <ellipse cx="200" cy="100" rx="140" ry="95" fill="#3a1210"/>
    <ellipse cx="200" cy="105" rx="100" ry="68" fill="#1a0806"/>
    <ellipse cx="200" cy="140" rx="90" ry="20" fill="#D4A843" opacity="0.3"/>
    <circle cx="160" cy="140" r="6" fill="#FFD700" opacity="0.7"/>
    <circle cx="190" cy="148" r="5" fill="#FFD700" opacity="0.6"/>
    <circle cx="225" cy="142" r="7" fill="#FFD700" opacity="0.8"/>
    <circle cx="250" cy="150" r="4" fill="#FFD700" opacity="0.5"/>
    <ellipse cx="240" cy="90" rx="28" ry="20" fill="#2a4a1a"/>
    <circle cx="230" cy="85" r="4" fill="#F0C040"/><circle cx="250" cy="85" r="4" fill="#F0C040"/>
    <circle cx="230" cy="85" r="1.5" fill="#000"/><circle cx="250" cy="85" r="1.5" fill="#000"/>
    <polygon points="225,75 230,68 235,75" fill="#2a4a1a"/>
    <polygon points="245,75 250,68 255,75" fill="#2a4a1a"/>
    <text x="200" y="190" text-anchor="middle" fill="#8a4a3a" font-size="11" font-family="serif" font-style="italic">La Caverne Rouge</text>
  </svg>`,
  forge_naine: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1208"/>
    <rect x="40" y="80" width="320" height="90" fill="#2a1d12"/>
    <rect x="150" y="100" width="100" height="70" fill="#3a2818"/>
    <ellipse cx="200" cy="130" rx="36" ry="28" fill="#C0392B" opacity="0.5"/>
    <ellipse cx="200" cy="130" rx="22" ry="18" fill="#F0C040" opacity="0.8"/>
    <ellipse cx="200" cy="130" rx="10" ry="8" fill="#FFF080"/>
    <rect x="280" y="110" width="50" height="50" fill="#1a1208"/>
    <rect x="290" y="120" width="30" height="20" fill="#4a3520"/>
    <circle cx="100" cy="125" r="14" fill="#5a4530"/>
    <rect x="92" y="120" width="16" height="20" fill="#6a5540"/>
    <circle cx="320" cy="60" r="3" fill="#F0C040" opacity="0.6"/>
    <circle cx="290" cy="50" r="2" fill="#F0C040" opacity="0.5"/>
    <circle cx="180" cy="90" r="2.5" fill="#F0C040" opacity="0.7"/>
    <text x="200" y="190" text-anchor="middle" fill="#7a5a35" font-size="11" font-family="serif" font-style="italic">La Forge des Nains</text>
  </svg>`,
  tour_merlin: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#14101c"/>
    <rect x="160" y="40" width="80" height="130" fill="#2a2438"/>
    <polygon points="155,40 200,8 245,40" fill="#3a2a5a"/>
    <rect x="180" y="70" width="16" height="24" fill="#D4A843" opacity="0.6"/>
    <rect x="204" y="70" width="16" height="24" fill="#D4A843" opacity="0.6"/>
    <rect x="180" y="110" width="40" height="30" fill="#1a1424"/>
    <circle cx="120" cy="80" r="3" fill="#9a7aca" opacity="0.6"/>
    <circle cx="280" cy="100" r="3" fill="#9a7aca" opacity="0.5"/>
    <circle cx="300" cy="60" r="2.5" fill="#9a7aca" opacity="0.7"/>
    <circle cx="100" cy="120" r="2.5" fill="#9a7aca" opacity="0.5"/>
    <polygon points="200,18 203,28 213,28 205,34 208,44 200,38 192,44 195,34 187,28 197,28" fill="#FFD700" opacity="0.5"/>
    <text x="200" y="190" text-anchor="middle" fill="#6a5a8a" font-size="11" font-family="serif" font-style="italic">La Tour de Merlin</text>
  </svg>`,
  cercle_druides: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#15281a"/>
    <ellipse cx="200" cy="170" rx="160" ry="30" fill="#1a3a20"/>
    <rect x="70" y="80" width="24" height="80" rx="4" fill="#4a4a42" transform="rotate(-6 82 120)"/>
    <rect x="150" y="60" width="28" height="100" rx="4" fill="#5a5a52"/>
    <rect x="220" y="60" width="28" height="100" rx="4" fill="#5a5a52"/>
    <rect x="306" y="80" width="24" height="80" rx="4" fill="#4a4a42" transform="rotate(6 318 120)"/>
    <rect x="180" y="44" width="60" height="18" rx="4" fill="#6a6a60"/>
    <ellipse cx="200" cy="150" rx="40" ry="12" fill="#2a5a30" opacity="0.6"/>
    <circle cx="200" cy="40" r="20" fill="#D4A843" opacity="0.3"/>
    <circle cx="200" cy="40" r="12" fill="#FFD700" opacity="0.2"/>
    <circle cx="120" cy="50" r="2" fill="#aef" opacity="0.6"/>
    <circle cx="290" cy="44" r="2.5" fill="#aef" opacity="0.5"/>
    <text x="200" y="190" text-anchor="middle" fill="#5a8a5a" font-size="11" font-family="serif" font-style="italic">Le Cercle des Druides</text>
  </svg>`,
  graal_maudit: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#0a1a14"/>
    <circle cx="200" cy="100" r="90" fill="#52F8A8" opacity="0.08"/>
    <circle cx="200" cy="100" r="60" fill="#52F8A8" opacity="0.1"/>
    <path d="M170 70 Q200 58 230 70 L222 120 Q200 134 178 120 Z" fill="#1a5a3a"/>
    <path d="M170 70 Q200 62 230 70 L228 84 Q200 76 172 84 Z" fill="#2a7a4a"/>
    <rect x="192" y="130" width="16" height="34" fill="#1a5a3a"/>
    <ellipse cx="200" cy="168" rx="28" ry="8" fill="#1a5a3a"/>
    <circle cx="186" cy="92" r="5" fill="#7FFFD4"/><circle cx="214" cy="92" r="5" fill="#7FFFD4"/>
    <circle cx="100" cy="60" r="3" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="300" cy="70" r="3.5" fill="#7FFFD4" opacity="0.5"/>
    <circle cx="120" cy="140" r="2.5" fill="#7FFFD4" opacity="0.5"/>
    <circle cx="290" cy="150" r="3" fill="#7FFFD4" opacity="0.6"/>
    <text x="200" y="192" text-anchor="middle" fill="#3a9a6a" font-size="11" font-family="serif" font-style="italic">Le Graal Maudit</text>
  </svg>`,
  vallee_echos: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="vcielech" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a4a6a"/><stop offset="100%" stop-color="#6a7a8a"/></linearGradient></defs>
    <rect width="400" height="200" fill="url(#vcielech)"/>
    <polygon points="0,130 90,60 160,120 0,170" fill="#2a3a4a"/>
    <polygon points="400,130 310,55 230,120 400,170" fill="#2a3a4a"/>
    <polygon points="80,135 160,70 240,135" fill="#3a4a5a" opacity="0.8"/>
    <polygon points="160,140 250,75 330,140" fill="#34445a" opacity="0.7"/>
    <rect x="0" y="150" width="400" height="50" fill="#222d3a"/>
    <path d="M150 110 Q170 95 190 110" stroke="#F0C040" stroke-width="2" fill="none" opacity="0.7"/>
    <path d="M140 110 Q170 85 200 110" stroke="#F0C040" stroke-width="1.5" fill="none" opacity="0.45"/>
    <path d="M130 110 Q170 75 210 110" stroke="#F0C040" stroke-width="1" fill="none" opacity="0.25"/>
    <text x="200" y="148" text-anchor="middle" fill="#F0C040" font-size="13" font-family="serif" opacity="0.55">))) (((</text>
    <text x="200" y="192" text-anchor="middle" fill="#9ab0c0" font-size="11" font-family="serif" font-style="italic">La Vallée des Échos</text>
  </svg>`,
  trone_maudit: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="tmaudit" cx="50%" cy="40%" r="70%"><stop offset="0%" stop-color="#1a3a2a"/><stop offset="100%" stop-color="#0a0a0a"/></radialGradient></defs>
    <rect width="400" height="200" fill="url(#tmaudit)"/>
    <polygon points="160,170 160,80 175,60 225,60 240,80 240,170" fill="#1a1a1a"/>
    <polygon points="175,60 175,45 185,45 185,60" fill="#2a2a2a"/>
    <polygon points="215,60 215,45 225,45 225,60" fill="#2a2a2a"/>
    <rect x="170" y="90" width="60" height="60" fill="#0f0f0f"/>
    <ellipse cx="200" cy="100" rx="22" ry="26" fill="#2a7a4a" opacity="0.55"/>
    <ellipse cx="200" cy="100" rx="12" ry="16" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="120" cy="150" r="3" fill="#2a7a4a" opacity="0.5"/>
    <circle cx="280" cy="155" r="3.5" fill="#2a7a4a" opacity="0.45"/>
    <path d="M60 180 Q100 150 140 180" stroke="#2a3a2a" stroke-width="2" fill="none" opacity="0.6"/>
    <path d="M260 180 Q300 150 340 180" stroke="#2a3a2a" stroke-width="2" fill="none" opacity="0.6"/>
    <text x="200" y="192" text-anchor="middle" fill="#4a8a6a" font-size="11" font-family="serif" font-style="italic">Le Trône de Givre</text>
  </svg>`,
  default: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1208"/>
    <circle cx="200" cy="90" r="40" fill="#D4A843" opacity="0.15"/>
    <polygon points="200,55 210,80 237,80 215,97 223,123 200,108 177,123 185,97 163,80 190,80" fill="#D4A843" opacity="0.5"/>
    <text x="200" y="190" text-anchor="middle" fill="#5a4028" font-size="12" font-family="serif" font-style="italic">Camelot</text>
  </svg>`,
};

// Mappe un sceneId/lieu vers une illustration
export function getSceneArt(sceneId, lieu = "") {
  const s = (sceneId + " " + lieu).toLowerCase();
  if (s.includes("table ronde") || sceneId === "intro" || sceneId.includes("graal_quoi") || sceneId.includes("dors") || sceneId.includes("lancelot") || sceneId.includes("guen") || sceneId.includes("blaise") || sceneId.includes("conseils") || sceneId === "retour_kaamelott") return ART.table_ronde;
  if (s.includes("route") || sceneId === "depart") return ART.route;
  if (s.includes("forêt") || s.includes("foret") || s.includes("druide")) return ART.foret;
  if (s.includes("lac") || s.includes("dame")) return ART.lac;
  if (s.includes("sanctuaire") || sceneId.includes("boss") || sceneId.includes("graal_final")) return ART.sanctuaire;
  if (s.includes("grotte") || s.includes("gardien") || s.includes("merlin")) return ART.grotte;
  if (s.includes("taverne") || s.includes("demetra") || s.includes("cervoise") || s.includes("bourre") || s.includes("homme_cape") || s.includes("ennuis")) return ART.taverne;
  if (s.includes("arène") || s.includes("arene") || s.includes("tournoi")) return ART.arene;
  if (s.includes("village abandonné") || s.includes("hanté") || s.includes("spectre") || s.includes("gloomsbury")) return ART.village_hante;
  if (s.includes("village") || s.includes("vieille") || s.includes("forge") || s.includes("marchand") || s.includes("bohort")) return ART.village;
  if (s.includes("montagne") || s.includes("ermite") || s.includes("sommet")) return ART.montagne;
  if (s.includes("vallée des échos") || s.includes("vallee des échos") || sceneId.includes("ch2_vallee")) return ART.vallee_echos;
  if (s.includes("règne des cendres") || s.includes("cœur du graal") || s.includes("coeur du graal") || sceneId.includes("ch3_regne") || sceneId.includes("ch3_fin_tyran") || sceneId.includes("ch3_pacte") || sceneId.includes("ch3_corruption") || sceneId.includes("ch3_redemption") || sceneId.includes("ch3_arrachement")) return ART.trone_maudit;
  if (s.includes("sav") || s.includes("guichet") || s.includes("vallée des échos") || s.includes("écho") || sceneId.includes("ch2_sav") || sceneId.includes("ch2_guichet") || sceneId.includes("ch2_attente") || sceneId.includes("ch2_negocier") || sceneId.includes("ch2_charme") || sceneId.includes("ch2_diagnostic") || sceneId.includes("ch2_retour") || sceneId.includes("ch2_inspecteur")) return ART.sav;
  if (s.includes("caverne rouge") || s.includes("dragon") || sceneId.includes("ch2_dragon")) return ART.caverne_rouge;
  if (s.includes("forge") || s.includes("nain") || sceneId.includes("ch2_forge")) return ART.forge_naine;
  if (s.includes("tour de merlin") || sceneId.includes("ch2_merlin") || sceneId.includes("ch3_hub")) return ART.tour_merlin;
  if (s.includes("cercle des druides") || sceneId.includes("ch3_druides")) return ART.cercle_druides;
  if (sceneId.includes("ch3_intro") || sceneId.includes("ch3_revelation") || sceneId.includes("ch3_tentative") || sceneId.includes("ch3_rituel") || sceneId.includes("ch3_victoire") || sceneId.includes("ch3_epilogue") || sceneId.includes("ch3_complication")) return ART.graal_maudit;
  if (sceneId.includes("ch3_lac")) return ART.lac;
  if (sceneId.includes("ch3_forge") || sceneId.includes("ch3_excalibur") || sceneId.includes("ch3_lame")) return ART.forge_naine;
  if (s.includes("léodagan") || s.includes("leodagan")) return ART.leodagan;
  return ART.default;
}
