import { useEffect, useState } from "react";

// ============================================================
//  CINÉMATIQUE GÉNÉRIQUE PARAMÉTRABLE
//  Un seul composant pour les "moments forts" restants :
//  descente aux Enfers, bataille du siège (triomphe/chute),
//  démasquage du complot. Chaque thème définit décor + couleurs
//  + éléments animés + texte. SVG/CSS, skippable.
// ============================================================

const THEMES = {
  enfers: {
    titre: "La Descente",
    sousTitre: "Les Enfers de Kaamelott",
    ciel: "linear-gradient(180deg, #1a0505 0%, #3a0a0a 40%, #6a1505 75%, #b03808 100%)",
    halo: "rgba(255,100,30,0.55)",
    accent: "#FF6B2A",
    legende: "— On ne revient pas indemne des Enfers. Si on revient.",
    scene: "gouffre", // décor spécial
    particules: { emoji: "🔥", sens: "up", n: 20 },
  },
  triomphe: {
    titre: "VICTOIRE",
    sousTitre: "La Horde est repoussée",
    ciel: "linear-gradient(180deg, #1a2440 0%, #3a5a7a 45%, #d4a85a 80%, #f0d080 100%)",
    halo: "rgba(255,220,120,0.6)",
    accent: "#F0D080",
    legende: "— Camelot tient debout. Grâce à vous, Maître de la Défense.",
    scene: "remparts_victoire",
    particules: { emoji: "✨", sens: "up", n: 16 },
  },
  chute: {
    titre: "La Chute",
    sousTitre: "Camelot est tombé",
    ciel: "linear-gradient(180deg, #0a0a14 0%, #2a1818 45%, #5a2510 78%, #7a3008 100%)",
    halo: "rgba(200,60,30,0.5)",
    accent: "#C0392B",
    legende: "— On reviendra. On reconstruira. Un jour.",
    scene: "remparts_chute",
    particules: { emoji: "🔥", sens: "up", n: 22 },
  },
  complot: {
    titre: "Démasqué",
    sousTitre: "Le complot dévoilé",
    ciel: "linear-gradient(180deg, #14101f 0%, #2a1d3a 48%, #4a2d3a 100%)",
    halo: "rgba(180,120,200,0.45)",
    accent: "#B478C8",
    legende: "— Vingt ans de trahison, éventés par un Limier. Justice est faite.",
    scene: "trone",
    particules: { emoji: "🕯️", sens: "down", n: 10 },
  },
};

export default function SceneCinematic({ onDone, type }) {
  const [skip, setSkip] = useState(false);
  const theme = THEMES[type] || THEMES.enfers;

  const parts = Array.from({ length: theme.particules.n }, (_, i) => ({
    left: (i * 6.7) % 96,
    delay: (i % 8) * 0.4,
    dur: 4 + (i % 5),
    size: 12 + (i % 3) * 8,
  }));

  useEffect(() => {
    const t = setTimeout(() => { if (!skip) onDone && onDone(); }, 9000);
    return () => clearTimeout(t);
  }, [skip, onDone]);

  const up = theme.particules.sens === "up";

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#08060a", animation: "scZoom 9s ease-out forwards" }}
      onClick={() => { setSkip(true); onDone && onDone(); }}>
      <style>{`
        @keyframes scZoom { 0% { transform: scale(1.1); } 100% { transform: scale(1); } }
        @keyframes scFadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes scHaloPulse { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.9; transform: scale(1.12); } }
        @keyframes scPartUp { 0% { transform: translateY(0) scale(1); opacity: 0; } 12% { opacity: 0.9; } 100% { transform: translateY(-${up ? 420 : -420}px) scale(0.3); opacity: 0; } }
        @keyframes scPartDown { 0% { transform: translateY(-40px); opacity: 0; } 12% { opacity: 0.85; } 100% { transform: translateY(520px) rotate(40deg); opacity: 0; } }
        @keyframes scRise { 0% { transform: translateY(50px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes scTextIn { 0% { opacity: 0; transform: translateY(18px); letter-spacing: 8px; } 100% { opacity: 1; transform: translateY(0); letter-spacing: 2px; } }
        @keyframes scTitlePulse { 0%,100% { text-shadow: 0 2px 18px var(--g), 0 0 36px var(--g); } 50% { text-shadow: 0 2px 30px var(--g), 0 0 60px var(--g); } }
        @keyframes scSink { 0% { transform: translateY(0); } 100% { transform: translateY(40px); opacity: 0.4; } }
        @keyframes scFlameFlick { 0%,100% { transform: scaleY(1) scaleX(1); opacity: 0.85; } 50% { transform: scaleY(1.15) scaleX(0.92); opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01s !important; } }
      `}</style>

      {/* Ciel d'ambiance */}
      <div style={{ position: "absolute", inset: 0, background: theme.ciel, animation: "scFadeIn 2s ease forwards" }} />

      {/* Halo central */}
      <div style={{ position: "absolute", left: "50%", top: "52%", width: 480, height: 480, marginLeft: -240, marginTop: -240, borderRadius: "50%", background: `radial-gradient(circle, ${theme.halo} 0%, transparent 65%)`, animation: "scHaloPulse 4s ease-in-out 1s infinite, scFadeIn 2.5s ease forwards", pointerEvents: "none" }} />

      {/* Particules */}
      {parts.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: `${p.left}%`, [up ? "bottom" : "top"]: up ? "20%" : 0, fontSize: p.size, animation: `${up ? "scPartUp" : "scPartDown"} ${p.dur}s ${up ? "ease-out" : "linear"} ${p.delay}s infinite`, pointerEvents: "none" }}>{theme.particules.emoji}</div>
      ))}

      {/* DÉCOR selon le thème */}
      {theme.scene === "gouffre" && (
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55%", animation: "scRise 2.5s cubic-bezier(.2,.7,.2,1) 0.5s backwards" }}>
          {/* Parois du gouffre qui plongent vers le centre */}
          <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="none">
            <polygon points="0,300 0,40 150,160 150,300" fill="#1a0808" />
            <polygon points="400,300 400,40 250,160 250,300" fill="#1a0808" />
            <polygon points="150,300 150,160 200,200 250,160 250,300" fill="#0d0404" />
            {/* lueur au fond */}
            <ellipse cx="200" cy="220" rx="60" ry="30" fill="#FF6B2A" opacity="0.5" style={{ animation: "scFlameFlick 2s ease-in-out infinite" }} />
          </svg>
          {/* silhouette du héros qui descend */}
          <div style={{ position: "absolute", bottom: "30%", left: "50%", transform: "translateX(-50%)", animation: "scSink 4s ease 2s forwards" }}>
            <svg width="50" height="90" viewBox="0 0 50 90"><g fill="#0a0508"><ellipse cx="25" cy="18" rx="8" ry="9"/><rect x="18" y="26" width="14" height="32" rx="5"/><rect x="20" y="56" width="5" height="32"/><rect x="26" y="56" width="5" height="32"/></g><path d="M18 28 Q10 55 16 85 L22 85 Q18 55 22 30 Z" fill="#3a0a0a"/></svg>
          </div>
        </div>
      )}

      {(theme.scene === "remparts_victoire" || theme.scene === "remparts_chute") && (
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "45%", animation: "scRise 2.5s cubic-bezier(.2,.7,.2,1) 0.5s backwards" }}>
          {/* Remparts de Camelot */}
          <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none">
            <rect x="0" y="80" width="400" height="120" fill={theme.scene === "remparts_chute" ? "#1a0e0a" : "#1a1620"} />
            {/* créneaux */}
            {[0,40,80,120,160,200,240,280,320,360].map(x => <rect key={x} x={x} y="68" width="24" height="16" fill={theme.scene === "remparts_chute" ? "#1a0e0a" : "#1a1620"} />)}
            {theme.scene === "remparts_victoire" && <>
              {/* drapeaux dressés */}
              <line x1="80" y1="68" x2="80" y2="40" stroke="#D4A843" strokeWidth="2"/><polygon points="80,41 96,46 80,51" fill="#D4A843"/>
              <line x1="320" y1="68" x2="320" y2="40" stroke="#D4A843" strokeWidth="2"/><polygon points="320,41 336,46 320,51" fill="#D4A843"/>
            </>}
            {theme.scene === "remparts_chute" && <>
              {/* brèches + fumée */}
              <polygon points="160,84 200,180 140,180" fill="#0d0404"/>
              <ellipse cx="180" cy="60" rx="40" ry="24" fill="#3a1808" opacity="0.6" style={{ animation: "scFlameFlick 2s ease-in-out infinite" }}/>
            </>}
          </svg>
        </div>
      )}

      {theme.scene === "trone" && (
        <div style={{ position: "absolute", bottom: "18%", left: "50%", transform: "translateX(-50%)", animation: "scRise 2.2s cubic-bezier(.2,.7,.2,1) 0.6s backwards" }}>
          {/* Trône + silhouette accusée à genoux */}
          <svg width="200" height="150" viewBox="0 0 200 150">
            {/* trône */}
            <rect x="80" y="20" width="40" height="90" fill="#2a1d3a"/>
            <rect x="72" y="10" width="56" height="18" fill="#3a2d4a"/>
            <polygon points="100,0 90,12 110,12" fill="#D4A843"/>
            {/* roi assis */}
            <circle cx="100" cy="40" r="9" fill="#0a0810"/><rect x="91" y="48" width="18" height="30" rx="5" fill="#0a0810"/>
            {/* accusé à genoux, gardes de part et d'autre */}
            <g fill="#1a1018"><ellipse cx="100" cy="120" rx="8" ry="9"/><path d="M92 128 Q90 140 96 148 L104 148 Q110 140 108 128 Z"/></g>
            <rect x="55" y="95" width="6" height="50" fill="#0a0810"/><rect x="139" y="95" width="6" height="50" fill="#0a0810"/>
            <circle cx="58" cy="90" r="6" fill="#0a0810"/><circle cx="142" cy="90" r="6" fill="#0a0810"/>
          </svg>
        </div>
      )}

      {/* Sol/ombre */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.7))", animation: "scFadeIn 2s ease 0.8s backwards", pointerEvents: "none" }} />

      {/* Vignettage */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)", animation: "scFadeIn 3s ease forwards", pointerEvents: "none" }} />

      {/* Texte */}
      <div style={{ position: "absolute", top: "12%", left: 0, right: 0, textAlign: "center", padding: "0 26px", pointerEvents: "none", "--g": theme.halo }}>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 7vw, 46px)", fontWeight: 900, color: "#FFF4E8", margin: 0, textShadow: `0 2px 18px ${theme.halo}, 0 0 36px ${theme.halo}`, animation: "scTextIn 1.4s cubic-bezier(.2,.7,.2,1) 3.6s backwards, scTitlePulse 3.5s ease-in-out 5s infinite" }}>
          {theme.titre}
        </h1>
        <p style={{ fontFamily: "'Cinzel', serif", color: theme.accent, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginTop: 10, fontWeight: 700, animation: "scFadeIn 1.5s ease 4.4s backwards" }}>
          {theme.sousTitre}
        </p>
      </div>

      {/* Légende */}
      <div style={{ position: "absolute", bottom: "13%", left: 0, right: 0, textAlign: "center", padding: "0 32px", pointerEvents: "none" }}>
        <p style={{ fontFamily: "serif", fontStyle: "italic", color: "#f0e4d8", fontSize: 15, lineHeight: 1.5, textShadow: "0 2px 12px rgba(0,0,0,0.9)", animation: "scFadeIn 2s ease 5.2s backwards" }}>
          {theme.legende}
        </p>
      </div>

      {/* Bouton */}
      <button onClick={(e) => { e.stopPropagation(); setSkip(true); onDone && onDone(); }}
        style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", background: "rgba(8,6,10,0.6)", border: `1px solid ${theme.accent}`, color: "#FFF4E8", padding: "11px 30px", borderRadius: 100, fontSize: 13, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, fontWeight: 700, backdropFilter: "blur(4px)", animation: "scFadeIn 1s ease 5.8s backwards", zIndex: 5 }}>
        Continuer ▶
      </button>
    </div>
  );
}
