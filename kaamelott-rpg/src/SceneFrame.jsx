import { getSceneArt } from "./SceneArt";

// Enrobe l'illustration SVG d'une scène dans un "tableau vivant" façon Yes Your Grace :
// cadre doré ornementé, atmosphère (dégradé + vignettage + grain), lumière douce.
// On garde les illustrations existantes mais on les sublime.

export function getSceneTableau(sceneId, lieu) {
  const inner = getSceneArt(sceneId, lieu);
  // On extrait le contenu interne du <svg> existant pour le réinjecter dans notre cadre
  const match = inner.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
  const innerContent = match ? match[1] : "";

  // Couleur d'ambiance selon le lieu
  const l = (lieu || "").toLowerCase();
  let glow = "#D4A843", atmo = "rgba(212,168,67,0.10)";
  if (l.includes("lac")) { glow = "#5a9ad8"; atmo = "rgba(90,154,216,0.12)"; }
  else if (l.includes("forêt") || l.includes("foret")) { glow = "#52a060"; atmo = "rgba(82,160,96,0.12)"; }
  else if (l.includes("grotte") || l.includes("caverne")) { glow = "#a06a4a"; atmo = "rgba(160,106,74,0.10)"; }
  else if (l.includes("graal") || l.includes("maudit")) { glow = "#52F8A8"; atmo = "rgba(82,248,168,0.10)"; }
  else if (l.includes("taverne") || l.includes("sanglier")) { glow = "#F0A040"; atmo = "rgba(240,160,64,0.12)"; }

  return `
  <svg viewBox="0 0 440 248" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;">
    <defs>
      <radialGradient id="atmo-glow" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stop-color="${atmo}"/>
        <stop offset="100%" stop-color="transparent"/>
      </radialGradient>
      <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
        <stop offset="55%" stop-color="transparent"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0.55)"/>
      </radialGradient>
      <linearGradient id="frame-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8B6914"/>
        <stop offset="25%" stop-color="#F0D080"/>
        <stop offset="50%" stop-color="#D4A843"/>
        <stop offset="75%" stop-color="#F0D080"/>
        <stop offset="100%" stop-color="#8B6914"/>
      </linearGradient>
      <clipPath id="scene-clip"><rect x="20" y="20" width="400" height="200" rx="4"/></clipPath>
    </defs>

    <!-- Cadre extérieur doré ornementé -->
    <rect x="4" y="4" width="432" height="240" rx="10" fill="url(#frame-gold)"/>
    <rect x="10" y="10" width="420" height="228" rx="7" fill="#1a140c"/>
    <rect x="13" y="13" width="414" height="222" rx="6" fill="none" stroke="#8B6914" stroke-width="1" opacity="0.6"/>

    <!-- Illustration de la scène (réutilisée), recadrée -->
    <g clip-path="url(#scene-clip)">
      <g transform="translate(20,20) scale(1.0)">
        ${innerContent}
      </g>
      <!-- Atmosphère : lueur + vignettage -->
      <rect x="20" y="20" width="400" height="200" fill="url(#atmo-glow)"/>
      <rect x="20" y="20" width="400" height="200" fill="url(#vignette)"/>
    </g>

    <!-- Coins ornementaux du cadre -->
    ${corner(20, 20, 0, glow)}
    ${corner(420, 20, 90, glow)}
    ${corner(420, 220, 180, glow)}
    ${corner(20, 220, 270, glow)}

    <!-- Reflet de lumière en haut -->
    <rect x="20" y="20" width="400" height="60" fill="url(#atmo-glow)" opacity="0.4"/>
  </svg>`;
}

// Petit ornement de coin (volute dorée)
function corner(x, y, rot, glow) {
  return `<g transform="translate(${x},${y}) rotate(${rot})">
    <path d="M0 18 Q0 0 18 0" fill="none" stroke="${glow}" stroke-width="2" opacity="0.9"/>
    <path d="M4 22 Q4 4 22 4" fill="none" stroke="#F0D080" stroke-width="1" opacity="0.7"/>
    <circle cx="3" cy="3" r="2.5" fill="${glow}"/>
  </g>`;
}
