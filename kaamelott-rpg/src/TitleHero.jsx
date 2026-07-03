// ============================================================
//  DÉCOR D'ÉCRAN TITRE ÉPIQUE (arrière-plan animé plein écran)
//  Grand château de Camelot en silhouette, ciel nocturne étoilé,
//  lune, brume, braises qui montent, éclairs lointains. Donne une
//  vraie claque dès l'arrivée sur le jeu. SVG/CSS pur, léger.
// ============================================================

export default function TitleHero() {
  // Étoiles scintillantes
  const stars = Array.from({ length: 40 }, (_, i) => ({
    left: (i * 2.6) % 100,
    top: (i * 7.3) % 55,
    delay: (i % 10) * 0.4,
    size: 1 + (i % 3),
  }));
  // Braises qui montent
  const embers = Array.from({ length: 14 }, (_, i) => ({
    left: 5 + (i * 7) % 90,
    delay: (i % 8) * 0.7,
    dur: 5 + (i % 5),
    size: 2 + (i % 3),
  }));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      <style>{`
        @keyframes thStar { 0%,100% { opacity: 0.25; } 50% { opacity: 1; } }
        @keyframes thEmber { 0% { transform: translateY(0) translateX(0); opacity: 0; } 12% { opacity: 0.9; } 100% { transform: translateY(-360px) translateX(20px); opacity: 0; } }
        @keyframes thMoonGlow { 0%,100% { opacity: 0.85; filter: blur(0px); } 50% { opacity: 1; filter: blur(1px); } }
        @keyframes thFog { 0% { transform: translateX(-6%); opacity: 0.3; } 100% { transform: translateX(6%); opacity: 0.5; } }
        @keyframes thFlicker { 0%,100% { opacity: 0.7; } 45% { opacity: 1; } 55% { opacity: 0.5; } }
        @keyframes thLightning { 0%,93%,100% { opacity: 0; } 94%,96% { opacity: 0.5; } 95% { opacity: 0; } }
        @keyframes thRise { 0% { transform: translateY(30px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { div[data-anim] { animation: none !important; } }
      `}</style>

      {/* Ciel nocturne dégradé */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0a0e1f 0%, #141a33 35%, #2a2240 62%, #3a2838 82%, #4a2d2a 100%)" }} />

      {/* Éclair lointain (rare) */}
      <div data-anim style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 25% 20%, rgba(180,200,255,0.5), transparent 50%)", animation: "thLightning 12s ease-in-out infinite", pointerEvents: "none" }} />

      {/* Étoiles */}
      {stars.map((s, i) => (
        <div key={i} data-anim style={{ position: "absolute", left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, borderRadius: "50%", background: "#fff", animation: `thStar ${2 + (i % 4)}s ease-in-out ${s.delay}s infinite`, pointerEvents: "none" }} />
      ))}

      {/* Lune avec halo */}
      <div data-anim style={{ position: "absolute", right: "14%", top: "12%", width: 90, height: 90, borderRadius: "50%", background: "radial-gradient(circle at 38% 38%, #fdf6e3, #e8dcc0 60%, #c9bda0)", boxShadow: "0 0 60px 20px rgba(240,230,200,0.35)", animation: "thMoonGlow 6s ease-in-out infinite", pointerEvents: "none" }} />

      {/* GRAND CHÂTEAU DE CAMELOT en silhouette (plein largeur, en bas) */}
      <div data-anim style={{ position: "absolute", bottom: 0, left: 0, right: 0, animation: "thRise 1.6s cubic-bezier(.2,.7,.2,1) forwards" }}>
        <svg width="100%" height="auto" viewBox="0 0 800 360" preserveAspectRatio="xMidYMax meet" style={{ display: "block", width: "100%" }}>
          {/* collines en fond */}
          <path d="M0 280 Q200 240 400 270 Q600 295 800 255 L800 360 L0 360 Z" fill="#1a1426" />
          {/* corps du château */}
          <g fill="#0e0b18">
            <rect x="250" y="180" width="300" height="180" />
            {/* tours latérales */}
            <rect x="180" y="140" width="70" height="220" />
            <rect x="550" y="140" width="70" height="220" />
            {/* tours extérieures */}
            <rect x="90" y="190" width="55" height="170" />
            <rect x="655" y="190" width="55" height="170" />
            {/* donjon central */}
            <rect x="360" y="95" width="80" height="265" />
            {/* créneaux */}
            <g>
              <rect x="180" y="128" width="16" height="14"/><rect x="206" y="128" width="16" height="14"/><rect x="232" y="128" width="16" height="14"/>
              <rect x="550" y="128" width="16" height="14"/><rect x="576" y="128" width="16" height="14"/><rect x="602" y="128" width="16" height="14"/>
              <rect x="360" y="83" width="16" height="14"/><rect x="386" y="83" width="16" height="14"/><rect x="412" y="83" width="16" height="14"/>
            </g>
          </g>
          {/* toits coniques */}
          <polygon points="180,140 215,90 250,140" fill="#3a1a2a" />
          <polygon points="550,140 585,90 620,140" fill="#3a1a2a" />
          <polygon points="90,190 117,150 145,190" fill="#3a1a2a" />
          <polygon points="655,190 682,150 710,190" fill="#3a1a2a" />
          <polygon points="360,95 400,40 440,95" fill="#4a2030" />
          {/* drapeau du donjon */}
          <line x1="400" y1="40" x2="400" y2="18" stroke="#D4A843" strokeWidth="3" />
          <polygon points="400,19 426,26 400,33" fill="#C0392B" />
          {/* fenêtres éclairées (vacillantes) */}
          <g fill="#F0D080">
            <rect data-anim x="200" y="200" width="13" height="22" rx="2" style={{ animation: "thFlicker 3s ease-in-out infinite" }}/>
            <rect data-anim x="588" y="200" width="13" height="22" rx="2" style={{ animation: "thFlicker 3.5s ease-in-out 0.5s infinite" }}/>
            <rect data-anim x="392" y="130" width="16" height="26" rx="2" fill="#FFE9A0" style={{ animation: "thFlicker 2.6s ease-in-out 1s infinite" }}/>
            <rect data-anim x="300" y="230" width="14" height="24" rx="2" style={{ animation: "thFlicker 3.2s ease-in-out 0.8s infinite" }}/>
            <rect data-anim x="486" y="230" width="14" height="24" rx="2" style={{ animation: "thFlicker 2.9s ease-in-out 1.4s infinite" }}/>
            <rect data-anim x="106" y="215" width="11" height="20" rx="2" style={{ animation: "thFlicker 3.4s ease-in-out 0.3s infinite" }}/>
            <rect data-anim x="672" y="215" width="11" height="20" rx="2" style={{ animation: "thFlicker 3.1s ease-in-out 1.2s infinite" }}/>
          </g>
          {/* grande porte */}
          <path d="M375 360 L375 300 Q400 270 425 300 L425 360 Z" fill="#1a0f08" />
          <path d="M375 300 Q400 270 425 300" fill="none" stroke="#2a1810" strokeWidth="3" />
        </svg>
      </div>

      {/* Brume au pied du château */}
      <div data-anim style={{ position: "absolute", bottom: "8%", left: 0, right: 0, height: 70, background: "linear-gradient(180deg, transparent, rgba(180,170,190,0.16))", filter: "blur(12px)", animation: "thFog 12s ease-in-out infinite alternate", pointerEvents: "none" }} />

      {/* Braises qui montent */}
      {embers.map((e, i) => (
        <div key={i} data-anim style={{ position: "absolute", left: `${e.left}%`, bottom: "10%", width: e.size, height: e.size, borderRadius: "50%", background: i % 2 ? "#FFB070" : "#FF8040", boxShadow: "0 0 6px #FF8040", animation: `thEmber ${e.dur}s ease-out ${e.delay}s infinite`, pointerEvents: "none" }} />
      ))}

      {/* Vignettage doux */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center 40%, transparent 45%, rgba(0,0,0,0.55) 100%)", pointerEvents: "none" }} />
    </div>
  );
}
