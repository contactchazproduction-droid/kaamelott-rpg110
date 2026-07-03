import { useEffect, useState } from "react";

// ============================================================
//  CINÉMATIQUE DE ROMANCE
//  Une scène-tableau animée par romance (Demetra, Dame du Lac,
//  Guenièvre). Chaque thème a sa palette et ses éléments.
//  SVG + CSS pur, dans l'esprit de VictoryCinematic.
// ============================================================

const THEMES = {
  demetra: {
    titre: "Demetra",
    sousTitre: "L'amour de la taverne",
    emoji: "💖",
    ciel: "linear-gradient(180deg, #2a1810 0%, #4a2818 45%, #6a3820 100%)",
    halo: "rgba(255,180,90,0.5)",
    coeurColor: "#FF8C5A",
    legende: "— Alors restez. Cette fois, restez vraiment.",
    particules: "🍺",
  },
  dameLac: {
    titre: "La Dame du Lac",
    sousTitre: "Libre, enfin",
    emoji: "💧",
    ciel: "linear-gradient(180deg, #0a1a2e 0%, #16395c 50%, #2a5a7a 100%)",
    halo: "rgba(130,200,255,0.5)",
    coeurColor: "#7FD8FF",
    legende: "— Et je te choisis. Si tu veux bien de moi, chevalier.",
    particules: "✨",
  },
  guenievre: {
    titre: "Guenièvre",
    sousTitre: "L'amour interdit",
    emoji: "👑",
    ciel: "linear-gradient(180deg, #1a0f1f 0%, #3a1d35 48%, #5a2d45 100%)",
    halo: "rgba(255,150,190,0.45)",
    coeurColor: "#FF9ABE",
    legende: "— C'est très imprudent. Et c'est pour ça que j'aime ça.",
    particules: "🌹",
  },
};

export default function RomanceCinematic({ onDone, type }) {
  const [skip, setSkip] = useState(false);
  const theme = THEMES[type] || THEMES.demetra;

  // Pétales / particules qui tombent doucement
  const petals = Array.from({ length: 14 }, (_, i) => ({
    left: (i * 7.1) % 96,
    delay: (i % 8) * 0.5,
    dur: 5 + (i % 5),
    size: 12 + (i % 3) * 6,
  }));

  // Petits cœurs qui montent
  const hearts = Array.from({ length: 10 }, (_, i) => ({
    left: 20 + (i * 6.3) % 60,
    delay: 1 + (i % 6) * 0.5,
    dur: 4 + (i % 4),
    size: 10 + (i % 3) * 5,
  }));

  useEffect(() => {
    const t = setTimeout(() => { if (!skip) onDone && onDone(); }, 9500);
    return () => clearTimeout(t);
  }, [skip, onDone]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#0a0608", animation: "rcZoom 9.5s ease-out forwards" }}
      onClick={() => { setSkip(true); onDone && onDone(); }}>
      <style>{`
        @keyframes rcZoom { 0% { transform: scale(1.12); } 100% { transform: scale(1); } }
        @keyframes rcSkyIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes rcHaloPulse { 0%,100% { opacity: 0.55; transform: scale(1); } 50% { opacity: 0.95; transform: scale(1.12); } }
        @keyframes rcBigHeart { 0% { transform: scale(0) rotate(-12deg); opacity: 0; } 55% { transform: scale(1.18) rotate(4deg); opacity: 1; } 70% { transform: scale(0.96) rotate(0deg); } 100% { transform: scale(1) rotate(0deg); opacity: 1; } }
        @keyframes rcHeartBeat { 0%,100% { transform: scale(1); } 14% { transform: scale(1.12); } 28% { transform: scale(1); } 42% { transform: scale(1.08); } }
        @keyframes rcSilhouettesIn { 0% { opacity: 0; transform: translateY(24px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes rcLean { 0% { transform: rotate(0deg); } 100% { transform: rotate(-7deg); } }
        @keyframes rcLeanR { 0% { transform: rotate(0deg); } 100% { transform: rotate(7deg); } }
        @keyframes rcPetalFall { 0% { transform: translateY(-40px) rotate(0deg); opacity: 0; } 12% { opacity: 0.8; } 100% { transform: translateY(640px) rotate(320deg); opacity: 0; } }
        @keyframes rcHeartRise { 0% { transform: translateY(0) scale(1); opacity: 0; } 15% { opacity: 0.9; } 100% { transform: translateY(-260px) scale(0.4); opacity: 0; } }
        @keyframes rcTextIn { 0% { opacity: 0; transform: translateY(18px); letter-spacing: 7px; } 100% { opacity: 1; transform: translateY(0); letter-spacing: 2px; } }
        @keyframes rcFadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01s !important; } }
      `}</style>

      {/* Ciel d'ambiance */}
      <div style={{ position: "absolute", inset: 0, background: theme.ciel, animation: "rcSkyIn 2s ease forwards" }} />

      {/* Halo lumineux central qui pulse */}
      <div style={{ position: "absolute", left: "50%", top: "54%", width: 460, height: 460, marginLeft: -230, marginTop: -230, borderRadius: "50%", background: `radial-gradient(circle, ${theme.halo} 0%, transparent 65%)`, animation: "rcHaloPulse 4s ease-in-out 1s infinite, rcSkyIn 2.5s ease forwards", pointerEvents: "none" }} />

      {/* Pétales / particules qui tombent */}
      {petals.map((p, i) => (
        <div key={"p" + i} style={{ position: "absolute", left: `${p.left}%`, top: 0, fontSize: p.size, animation: `rcPetalFall ${p.dur}s linear ${p.delay}s infinite`, pointerEvents: "none", opacity: 0.8 }}>{theme.particules}</div>
      ))}

      {/* Cœurs qui montent */}
      {hearts.map((h, i) => (
        <div key={"h" + i} style={{ position: "absolute", left: `${h.left}%`, bottom: "30%", fontSize: h.size, color: theme.coeurColor, animation: `rcHeartRise ${h.dur}s ease-out ${h.delay}s infinite`, pointerEvents: "none" }}>❤</div>
      ))}

      {/* Deux silhouettes qui se rapprochent */}
      <div style={{ position: "absolute", bottom: "26%", left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "flex-end", gap: 2, animation: "rcSilhouettesIn 2.2s cubic-bezier(.2,.7,.2,1) 0.8s backwards" }}>
        {/* silhouette gauche (héros) */}
        <svg width="70" height="150" viewBox="0 0 70 150" style={{ transformOrigin: "bottom right", animation: "rcLean 3s ease 1.6s forwards" }}>
          <g fill="#0c0810">
            <ellipse cx="42" cy="28" rx="11" ry="12" />
            <rect x="33" y="38" width="18" height="44" rx="6" />
            <rect x="35" y="80" width="6" height="50" />
            <rect x="44" y="80" width="6" height="50" />
          </g>
          <path d="M33 40 Q22 80 30 122 L38 122 Q33 80 37 44 Z" fill="#2a1525" opacity="0.85" />
        </svg>
        {/* silhouette droite (l'aimé·e) */}
        <svg width="70" height="144" viewBox="0 0 70 144" style={{ transformOrigin: "bottom left", animation: "rcLeanR 3s ease 1.6s forwards" }}>
          <g fill="#0c0810">
            <ellipse cx="28" cy="30" rx="10" ry="11" />
            <rect x="20" y="40" width="17" height="42" rx="7" />
            <path d="M20 80 Q18 110 22 140 L37 140 Q35 110 37 80 Z" />
          </g>
          {/* chevelure / voile */}
          <path d="M18 26 Q28 14 38 26 Q40 44 34 58 L33 40 Q28 34 23 40 L22 56 Q16 44 18 26 Z" fill="#1a1018" opacity="0.9" />
        </svg>
      </div>

      {/* Sol / ombre douce */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "28%", background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.6))", animation: "rcFadeIn 2s ease 0.8s backwards", pointerEvents: "none" }} />

      {/* Gros cœur emblématique */}
      <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", fontSize: 64, animation: "rcBigHeart 1.6s cubic-bezier(.2,.7,.2,1) 2.6s backwards", filter: `drop-shadow(0 0 24px ${theme.halo})`, pointerEvents: "none" }}>
        <span style={{ display: "inline-block", animation: "rcHeartBeat 1.6s ease-in-out 4.2s infinite" }}>{theme.emoji}</span>
      </div>

      {/* Vignettage */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.6) 100%)", animation: "rcFadeIn 3s ease forwards", pointerEvents: "none" }} />

      {/* Texte */}
      <div style={{ position: "absolute", top: "11%", left: 0, right: 0, textAlign: "center", padding: "0 26px", pointerEvents: "none" }}>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(26px, 6.5vw, 42px)", fontWeight: 900, color: "#FFF0F4", textShadow: `0 2px 18px ${theme.halo}, 0 0 36px ${theme.halo}`, margin: 0, animation: "rcTextIn 1.4s cubic-bezier(.2,.7,.2,1) 3.4s backwards" }}>
          {theme.titre}
        </h1>
        <p style={{ fontFamily: "'Cinzel', serif", color: theme.coeurColor, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginTop: 10, fontWeight: 700, animation: "rcFadeIn 1.5s ease 4.2s backwards" }}>
          {theme.sousTitre}
        </p>
      </div>

      {/* Légende romantique en bas */}
      <div style={{ position: "absolute", bottom: "13%", left: 0, right: 0, textAlign: "center", padding: "0 32px", pointerEvents: "none" }}>
        <p style={{ fontFamily: "serif", fontStyle: "italic", color: "#f0e0e8", fontSize: 15, lineHeight: 1.5, textShadow: "0 2px 12px rgba(0,0,0,0.8)", animation: "rcFadeIn 2s ease 5s backwards" }}>
          {theme.legende}
        </p>
      </div>

      {/* Bouton continuer */}
      <button onClick={(e) => { e.stopPropagation(); setSkip(true); onDone && onDone(); }}
        style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", background: "rgba(10,6,10,0.6)", border: `1px solid ${theme.coeurColor}`, color: "#FFF0F4", padding: "11px 30px", borderRadius: 100, fontSize: 13, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, fontWeight: 700, backdropFilter: "blur(4px)", animation: "rcFadeIn 1s ease 5.5s backwards", zIndex: 5 }}>
        Continuer ▶
      </button>
    </div>
  );
}
