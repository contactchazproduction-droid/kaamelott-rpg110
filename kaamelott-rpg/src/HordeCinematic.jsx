import { useEffect, useState } from "react";

// ============================================================
//  CINÉMATIQUE "L'ARMÉE ARRIVE" (Chapitre 5)
//  Une horde déferle sur la plaine devant Camelot. Silhouettes
//  de cavaliers à l'horizon, étendards, nuage de poussière,
//  Camelot menacé au premier plan. Style épique. SVG + CSS.
// ============================================================

export default function HordeCinematic({ onDone }) {
  const [skip, setSkip] = useState(false);

  // Lignes de cavaliers qui avancent (vagues successives)
  const cavaliers = Array.from({ length: 18 }, (_, i) => ({
    left: 4 + (i * 5.4) % 92,
    delay: 1 + (i % 9) * 0.25,
    scale: 0.7 + (i % 4) * 0.15,
    dur: 4 + (i % 3),
  }));

  // Étendards qui flottent
  const etendards = Array.from({ length: 6 }, (_, i) => ({
    left: 12 + i * 14,
    delay: 1.8 + (i % 5) * 0.3,
    h: 70 + (i % 3) * 20,
  }));

  useEffect(() => {
    const t = setTimeout(() => { if (!skip) onDone && onDone(); }, 10000);
    return () => clearTimeout(t);
  }, [skip, onDone]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#0a0908", animation: "hcZoom 10s ease-out forwards" }}
      onClick={() => { setSkip(true); onDone && onDone(); }}>
      <style>{`
        @keyframes hcZoom { 0% { transform: scale(1); } 100% { transform: scale(1.1); } }
        @keyframes hcSkyIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes hcDust { 0% { opacity: 0; transform: translateX(0); } 30% { opacity: 0.5; } 100% { opacity: 0.7; transform: translateX(-20px); } }
        @keyframes hcRiderIn { 0% { transform: translateY(30px) scale(0.4); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
        @keyframes hcRiderMarch { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @keyframes hcBannerWave { 0%,100% { transform: skewX(-4deg) scaleX(1); } 50% { transform: skewX(5deg) scaleX(0.92); } }
        @keyframes hcCastleIn { 0% { transform: translateY(40px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes hcTextIn { 0% { opacity: 0; transform: translateY(18px); letter-spacing: 8px; } 100% { opacity: 1; transform: translateY(0); letter-spacing: 2px; } }
        @keyframes hcFadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes hcShake { 0%,100% { transform: translate(0,0); } 20% { transform: translate(-2px,1px); } 40% { transform: translate(2px,-1px); } 60% { transform: translate(-1px,2px); } 80% { transform: translate(1px,-2px); } }
        @keyframes hcSunDim { 0% { opacity: 0.6; } 100% { opacity: 0.25; } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01s !important; } }
      `}</style>

      {/* Ciel orageux / menaçant */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1a1d2e 0%, #3a3142 38%, #6a4a3a 68%, #8a5a3a 100%)", animation: "hcSkyIn 2s ease forwards" }} />

      {/* Soleil voilé qui faiblit (présage) */}
      <div style={{ position: "absolute", left: "62%", top: "20%", width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,220,160,0.7), rgba(220,150,90,0.2) 70%, transparent)", animation: "hcSunDim 6s ease forwards", pointerEvents: "none" }} />

      {/* Nuage de poussière au-dessus de la horde */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "32%", height: 160, background: "radial-gradient(ellipse at 40% 60%, rgba(120,90,60,0.5), transparent 70%)", filter: "blur(20px)", animation: "hcDust 5s ease 1s forwards", pointerEvents: "none" }} />

      {/* HORDE : lignes de cavaliers qui déferlent à l'horizon */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "42%", height: "26%" }}>
        {cavaliers.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: `${c.left}%`, bottom: 0, animation: `hcRiderIn 1.2s cubic-bezier(.2,.7,.2,1) ${c.delay}s backwards`, transformOrigin: "bottom center" }}>
            <div style={{ animation: `hcRiderMarch ${c.dur}s ease-in-out ${c.delay}s infinite` }}>
              <svg width={34 * c.scale} height={40 * c.scale} viewBox="0 0 34 40" xmlns="http://www.w3.org/2000/svg">
                {/* cheval */}
                <path d="M2 30 L2 22 Q4 18 10 18 L24 18 Q30 18 31 24 L31 30 L27 30 L27 24 L7 24 L7 30 Z" fill="#0e0c14" />
                <rect x="4" y="28" width="3" height="9" fill="#0e0c14" /><rect x="10" y="28" width="3" height="9" fill="#0e0c14" />
                <rect x="22" y="28" width="3" height="9" fill="#0e0c14" /><rect x="28" y="28" width="3" height="9" fill="#0e0c14" />
                <path d="M2 22 L0 16 L4 18 Z" fill="#0e0c14" /> {/* tête cheval */}
                {/* cavalier */}
                <circle cx="16" cy="9" r="3.5" fill="#0e0c14" />
                <rect x="13" y="12" width="6" height="9" rx="2" fill="#0e0c14" />
                {/* lance */}
                <line x1="20" y1="14" x2="26" y2="2" stroke="#1a1620" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Étendards de la horde qui flottent au-dessus */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "36%", height: 100 }}>
        {etendards.map((e, i) => (
          <div key={i} style={{ position: "absolute", left: `${e.left}%`, bottom: 0, animation: `hcRiderIn 1s ease ${e.delay}s backwards` }}>
            <div style={{ width: 2, height: e.h, background: "#1a1620", position: "relative" }}>
              <div style={{ position: "absolute", top: 0, left: 2, width: 22, height: 16, background: "#7a2a2a", animation: `hcBannerWave 2.5s ease-in-out ${e.delay}s infinite`, transformOrigin: "left center", clipPath: "polygon(0 0, 100% 0, 80% 50%, 100% 100%, 0 100%)" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Plaine sombre au premier plan */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(180deg, #2a1d14 0%, #0d0805 100%)", animation: "hcFadeIn 2s ease 0.5s backwards" }} />

      {/* CAMELOT au premier plan (petit, menacé, vu de dos) */}
      <div style={{ position: "absolute", bottom: "20%", left: "50%", transform: "translateX(-50%)", animation: "hcCastleIn 2s cubic-bezier(.2,.7,.2,1) 0.3s backwards" }}>
        <svg width="180" height="120" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" style={{ animation: "hcShake 0.5s ease 5s 3" }}>
          <g fill="#0a0810">
            <rect x="30" y="55" width="120" height="65" />
            <rect x="20" y="40" width="24" height="80" />
            <rect x="136" y="40" width="24" height="80" />
            <rect x="78" y="28" width="24" height="92" />
            <rect x="20" y="34" width="6" height="8" /><rect x="32" y="34" width="6" height="8" />
            <rect x="138" y="34" width="6" height="8" /><rect x="150" y="34" width="6" height="8" />
            <rect x="78" y="22" width="6" height="8" /><rect x="90" y="22" width="6" height="8" />
          </g>
          {/* fenêtres encore allumées (la résistance) */}
          <rect x="28" y="60" width="8" height="12" fill="#F0D080" style={{ animation: "hcFadeIn 1s ease 2s backwards" }} />
          <rect x="144" y="60" width="8" height="12" fill="#F0D080" style={{ animation: "hcFadeIn 1s ease 2.3s backwards" }} />
          <rect x="85" y="45" width="10" height="14" fill="#FFE9A0" style={{ animation: "hcFadeIn 1s ease 2.6s backwards" }} />
          {/* drapeau de Camelot, encore debout */}
          <line x1="90" y1="22" x2="90" y2="10" stroke="#D4A843" strokeWidth="2" />
          <polygon points="90,11 102,15 90,19" fill="#D4A843" />
        </svg>
      </div>

      {/* Vignettage */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)", animation: "hcFadeIn 3s ease forwards", pointerEvents: "none" }} />

      {/* Texte */}
      <div style={{ position: "absolute", top: "9%", left: 0, right: 0, textAlign: "center", padding: "0 26px", pointerEvents: "none" }}>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(26px, 6.5vw, 44px)", fontWeight: 900, color: "#F5E0C0", textShadow: "0 2px 18px rgba(0,0,0,0.9), 0 0 36px rgba(180,60,40,0.5)", margin: 0, animation: "hcTextIn 1.4s cubic-bezier(.2,.7,.2,1) 4s backwards" }}>
          La Horde est là
        </h1>
        <p style={{ fontFamily: "'Cinzel', serif", color: "#c88", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginTop: 10, fontWeight: 700, animation: "hcFadeIn 1.5s ease 4.8s backwards" }}>
          Dix mille cavaliers devant Camelot
        </p>
      </div>

      {/* Cri de guerre incompréhensible en bas */}
      <div style={{ position: "absolute", bottom: "13%", left: 0, right: 0, textAlign: "center", padding: "0 32px", pointerEvents: "none" }}>
        <p style={{ fontFamily: "serif", fontStyle: "italic", color: "#e8c8b8", fontSize: 16, textShadow: "0 2px 12px rgba(0,0,0,0.9)", animation: "hcFadeIn 2s ease 5.5s backwards" }}>
          — KAZAK ! BORDÜR NASHKA TÖLÖ ! GRÜMTZ KAMELÜK DAVAÏ !!
        </p>
      </div>

      {/* Bouton passer */}
      <button onClick={(e) => { e.stopPropagation(); setSkip(true); onDone && onDone(); }}
        style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", background: "rgba(10,8,8,0.6)", border: "1px solid rgba(245,224,192,0.4)", color: "#F5E0C0", padding: "11px 30px", borderRadius: 100, fontSize: 13, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, fontWeight: 700, backdropFilter: "blur(4px)", animation: "hcFadeIn 1s ease 6s backwards", zIndex: 5 }}>
        Continuer ▶
      </button>
    </div>
  );
}
