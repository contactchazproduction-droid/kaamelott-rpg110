// ============================================================
//  DÉCORS D'AMBIANCE PAR LIEU
//  Un fond animé derrière la carte de dialogue, qui change selon
//  le lieu courant (déduit par goToScene). Dégradés + silhouettes
//  SVG discrètes + particules d'ambiance. Léger et non intrusif.
// ============================================================

const DECORS = {
  camelot: {
    ciel: "linear-gradient(180deg, #10142a 0%, #1c2140 45%, #2e2438 75%, #3a2a30 100%)",
    part: { emoji: "✨", n: 6, sens: "up" },
    svg: `<svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:38%;opacity:0.5"><g fill="#0c0a18"><rect x="130" y="60" width="140" height="80"/><rect x="100" y="40" width="34" height="100"/><rect x="266" y="40" width="34" height="100"/><rect x="180" y="20" width="40" height="120"/></g><polygon points="100,40 117,16 134,40" fill="#241226"/><polygon points="266,40 283,16 300,40" fill="#241226"/><polygon points="180,20 200,-8 220,20" fill="#2e1830"/><rect x="190" y="50" width="9" height="14" rx="2" fill="#F0D080" opacity="0.8"/><rect x="112" y="70" width="8" height="12" rx="2" fill="#F0D080" opacity="0.6"/><rect x="278" y="70" width="8" height="12" rx="2" fill="#F0D080" opacity="0.6"/></svg>`,
  },
  village: {
    ciel: "linear-gradient(180deg, #1a1626 0%, #2e2438 50%, #4a3428 80%, #5a3e28 100%)",
    part: { emoji: "🔥", n: 4, sens: "up" },
    svg: `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:32%;opacity:0.5"><g fill="#140e1a"><rect x="60" y="60" width="70" height="60"/><rect x="170" y="50" width="80" height="70"/><rect x="290" y="65" width="60" height="55"/></g><polygon points="55,60 95,30 135,60" fill="#221426"/><polygon points="163,50 210,16 257,50" fill="#26162a"/><polygon points="285,65 320,40 355,65" fill="#221426"/><rect x="85" y="80" width="10" height="14" rx="2" fill="#F0B860" opacity="0.85"/><rect x="200" y="72" width="12" height="16" rx="2" fill="#F0B860" opacity="0.9"/><rect x="310" y="82" width="9" height="13" rx="2" fill="#F0B860" opacity="0.7"/></svg>`,
  },
  foret: {
    ciel: "linear-gradient(180deg, #0a1810 0%, #12281a 50%, #1a3822 80%, #204028 100%)",
    part: { emoji: "🍃", n: 6, sens: "down" },
    svg: `<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:40%;opacity:0.55"><g fill="#08120c"><polygon points="40,130 70,20 100,130"/><polygon points="110,130 145,0 180,130"/><polygon points="200,130 235,25 270,130"/><polygon points="290,130 320,10 350,130"/><polygon points="0,130 20,50 55,130"/><polygon points="350,130 380,45 400,130"/></g></svg>`,
  },
  lac: {
    ciel: "linear-gradient(180deg, #0a1424 0%, #12253e 48%, #1a3a55 78%, #234a68 100%)",
    part: { emoji: "✨", n: 7, sens: "up" },
    svg: `<svg viewBox="0 0 400 100" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:30%;opacity:0.6"><rect x="0" y="40" width="400" height="60" fill="#0e2438"/><ellipse cx="200" cy="42" rx="200" ry="7" fill="#2a5878" opacity="0.5"/><circle cx="310" cy="14" r="18" fill="#e8e0c8" opacity="0.75"/><ellipse cx="310" cy="52" rx="20" ry="4" fill="#e8e0c8" opacity="0.25"/></svg>`,
  },
  montagne: {
    ciel: "linear-gradient(180deg, #101425 0%, #1e2438 50%, #323048 80%, #423a50 100%)",
    part: { emoji: "❄️", n: 6, sens: "down" },
    svg: `<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:42%;opacity:0.55"><polygon points="0,130 90,20 190,130" fill="#141020"/><polygon points="140,130 250,0 360,130" fill="#1a1428"/><polygon points="230,130 330,45 400,130" fill="#100c1a"/><polygon points="238,16 250,0 262,16 250,26" fill="#d8d4e0" opacity="0.85"/><polygon points="80,34 90,20 100,34 90,44" fill="#c8c4d4" opacity="0.7"/></svg>`,
  },
  leodagan: {
    ciel: "linear-gradient(180deg, #180e12 0%, #2a1620 52%, #40202a 82%, #4a2830 100%)",
    part: { emoji: "🔥", n: 5, sens: "up" },
    svg: `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:34%;opacity:0.5"><g fill="#12080c"><rect x="120" y="40" width="160" height="80"/><rect x="90" y="25" width="36" height="95"/><rect x="274" y="25" width="36" height="95"/><rect x="94" y="16" width="8" height="10"/><rect x="110" y="16" width="8" height="10"/><rect x="278" y="16" width="8" height="10"/><rect x="294" y="16" width="8" height="10"/></g><rect x="150" y="62" width="10" height="14" rx="2" fill="#e07040" opacity="0.85"/><rect x="240" y="62" width="10" height="14" rx="2" fill="#e07040" opacity="0.85"/></svg>`,
  },
  village_hante: {
    ciel: "linear-gradient(180deg, #0c0a16 0%, #181228 52%, #241a36 82%, #2c2040 100%)",
    part: { emoji: "👻", n: 3, sens: "up" },
    svg: `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:34%;opacity:0.5"><g fill="#0a0812"><rect x="80" y="55" width="65" height="65" transform="rotate(-2 112 87)"/><rect x="190" y="48" width="75" height="72" transform="rotate(1.5 227 84)"/><rect x="300" y="60" width="55" height="60" transform="rotate(-1 327 90)"/></g><polygon points="73,56 112,26 152,58" fill="#140e20"/><polygon points="182,50 227,14 272,52" fill="#160f22"/><circle cx="330" cy="18" r="15" fill="#c8c0d8" opacity="0.5"/><rect x="215" y="70" width="10" height="14" rx="2" fill="#7a68a8" opacity="0.7"/></svg>`,
  },
  grotte: {
    ciel: "linear-gradient(180deg, #0c0a10 0%, #16121e 50%, #221a2c 82%, #2a2034 100%)",
    part: { emoji: "✨", n: 5, sens: "down" },
    svg: `<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:44%;opacity:0.6"><polygon points="0,0 60,130 0,130" fill="#0a0710"/><polygon points="400,0 340,130 400,130" fill="#0a0710"/><polygon points="80,0 100,60 120,0" fill="#0e0a16"/><polygon points="280,0 300,75 320,0" fill="#0e0a16"/><polygon points="180,0 200,50 220,0" fill="#100c18"/><ellipse cx="200" cy="120" rx="70" ry="16" fill="#c89840" opacity="0.28"/></svg>`,
  },
  vallee_echos: {
    ciel: "linear-gradient(180deg, #12101e 0%, #221c30 52%, #363048 82%, #423a52 100%)",
    part: { emoji: "🌫️", n: 4, sens: "up" },
    svg: `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:38%;opacity:0.5"><polygon points="0,120 60,25 130,120" fill="#120e1e"/><polygon points="270,120 340,20 400,120" fill="#120e1e"/><rect x="150" y="70" width="100" height="50" fill="#0e0a18"/><rect x="188" y="50" width="24" height="70" fill="#120e1c"/></svg>`,
  },
  caverne_rouge: {
    ciel: "linear-gradient(180deg, #180808 0%, #2c0e0a 50%, #481810 80%, #582010 100%)",
    part: { emoji: "🔥", n: 7, sens: "up" },
    svg: `<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:42%;opacity:0.55"><polygon points="0,0 55,130 0,130" fill="#140606"/><polygon points="400,0 345,130 400,130" fill="#140606"/><polygon points="120,0 140,70 160,0" fill="#180808"/><polygon points="250,0 270,60 290,0" fill="#180808"/><ellipse cx="200" cy="122" rx="90" ry="18" fill="#e05820" opacity="0.3"/></svg>`,
  },
  forge_naine: {
    ciel: "linear-gradient(180deg, #140e0a 0%, #241810 50%, #3a2412 80%, #482c14 100%)",
    part: { emoji: "✨", n: 6, sens: "up" },
    svg: `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:36%;opacity:0.55"><rect x="120" y="50" width="160" height="70" fill="#100a06"/><polygon points="110,52 200,10 290,52" fill="#160e08"/><rect x="185" y="80" width="30" height="40" rx="3" fill="#e08830" opacity="0.55"/><rect x="240" y="20" width="14" height="34" fill="#100a06"/><ellipse cx="247" cy="14" rx="9" ry="6" fill="#888" opacity="0.4"/></svg>`,
  },
  tour_merlin: {
    ciel: "linear-gradient(180deg, #0e0c20 0%, #1c1636 52%, #2e2450 82%, #383060 100%)",
    part: { emoji: "✨", n: 8, sens: "up" },
    svg: `<svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:44%;opacity:0.55"><rect x="175" y="30" width="50" height="110" fill="#0e0a1c"/><polygon points="165,32 200,-14 235,32" fill="#181030"/><rect x="192" y="55" width="16" height="22" rx="8" fill="#8a68d8" opacity="0.8"/><circle cx="140" cy="30" r="2.5" fill="#a888e8" opacity="0.8"/><circle cx="260" cy="45" r="2" fill="#a888e8" opacity="0.7"/><circle cx="240" cy="15" r="2.5" fill="#c8a8f8" opacity="0.8"/></svg>`,
  },
};

// Décor spécial Enfers (utilisé quand le lieu contient "enfers"/"damnés")
const DECOR_ENFERS = {
  ciel: "linear-gradient(180deg, #180404 0%, #300a06 45%, #501408 78%, #682008 100%)",
  part: { emoji: "🔥", n: 9, sens: "up" },
  svg: `<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" style="position:absolute;bottom:0;left:0;width:100%;height:44%;opacity:0.6"><polygon points="0,0 65,130 0,130" fill="#100303"/><polygon points="400,0 335,130 400,130" fill="#100303"/><polygon points="100,0 122,80 145,0" fill="#140404"/><polygon points="260,0 282,70 305,0" fill="#140404"/><ellipse cx="200" cy="124" rx="110" ry="20" fill="#f06018" opacity="0.35"/></svg>`,
};

export function getDecor(currentLocation, lieu = "") {
  const l = (lieu || "").toLowerCase();
  if (l.includes("enfers") || l.includes("damné") || l.includes("abysse") || l.includes("trône des")) return DECOR_ENFERS;
  return DECORS[currentLocation] || DECORS.camelot;
}

export default function SceneBackdrop({ currentLocation, lieu }) {
  const decor = getDecor(currentLocation, lieu);
  const parts = Array.from({ length: decor.part.n }, (_, i) => ({
    left: 5 + (i * 13.7) % 90,
    delay: (i % 6) * 1.2,
    dur: 7 + (i % 4) * 2,
    size: 10 + (i % 3) * 4,
  }));
  const up = decor.part.sens === "up";

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none", transition: "opacity 0.8s ease" }}>
      <style>{`
        @keyframes bdPartUp { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 0.5; } 85% { opacity: 0.35; } 100% { transform: translateY(-55vh); opacity: 0; } }
        @keyframes bdPartDown { 0% { transform: translateY(-5vh) rotate(0deg); opacity: 0; } 15% { opacity: 0.5; } 85% { opacity: 0.35; } 100% { transform: translateY(60vh) rotate(200deg); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .bd-part { animation: none !important; opacity: 0 !important; } }
      `}</style>
      {/* Fond dégradé du lieu */}
      <div key={currentLocation} style={{ position: "absolute", inset: 0, background: decor.ciel, animation: "none" }} />
      {/* Silhouette du décor */}
      <div dangerouslySetInnerHTML={{ __html: decor.svg }} style={{ position: "absolute", inset: 0 }} />
      {/* Particules d'ambiance */}
      {parts.map((p, i) => (
        <div key={i} className="bd-part" style={{ position: "absolute", left: `${p.left}%`, [up ? "bottom" : "top"]: up ? "8%" : 0, fontSize: p.size, opacity: 0, animation: `${up ? "bdPartUp" : "bdPartDown"} ${p.dur}s linear ${p.delay}s infinite` }}>{decor.part.emoji}</div>
      ))}
      {/* Voile sombre pour garder la lisibilité du texte */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,6,4,0.55)" }} />
    </div>
  );
}
