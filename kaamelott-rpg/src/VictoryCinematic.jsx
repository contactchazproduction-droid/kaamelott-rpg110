import { useEffect, useState } from "react";

// ============================================================
//  CINÉMATIQUE DE VICTOIRE — "Camelot Sauvé"
//  Une grande scène-tableau animée qui se déploie par couches :
//  lever de soleil, château qui s'illumine, éclats du Graal qui
//  se dissipent, héros qui lève son épée. SVG + CSS pur.
// ============================================================

export default function VictoryCinematic({ onDone, titre, emoji }) {
  const [skip, setSkip] = useState(false);

  // Étincelles dorées qui montent (éclats du Graal qui se dissipent)
  const shards = Array.from({ length: 22 }, (_, i) => ({
    left: 30 + (i * 1.9) % 42,
    delay: 0.8 + (i % 7) * 0.35,
    dur: 3 + (i % 5) * 0.7,
    size: 2 + (i % 3),
    drift: (i % 2 ? 1 : -1) * (8 + (i % 4) * 6),
  }));

  // Petites étoiles/oiseaux qui traversent le ciel
  const birds = Array.from({ length: 5 }, (_, i) => ({
    top: 12 + i * 7,
    delay: 1.5 + i * 0.6,
    dur: 6 + (i % 3),
  }));

  useEffect(() => {
    // Auto-fin après la séquence (sauf si on a déjà skippé)
    const t = setTimeout(() => { if (!skip) onDone && onDone(); }, 11000);
    return () => clearTimeout(t);
  }, [skip, onDone]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000, background: "#05060f", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", animation: "vcZoomOut 11s ease-out forwards" }}
      onClick={() => { setSkip(true); onDone && onDone(); }}>
      <style>{`
        @keyframes vcSunRise { 0% { transform: translateY(220px) scale(0.7); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
        @keyframes vcSkyShift { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes vcRaySpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes vcCastleRise { 0% { transform: translateY(60px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes vcWindow { 0%,100% { opacity: 0.45; } 50% { opacity: 1; } }
        @keyframes vcShardRise { 0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; } 12% { opacity: 1; } 100% { transform: translateY(-340px) translateX(var(--drift)) scale(0.2); opacity: 0; } }
        @keyframes vcHero { 0% { transform: translateY(40px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes vcSword { 0% { transform: rotate(-8deg); } 60% { transform: rotate(-8deg); } 78% { transform: rotate(4deg); } 100% { transform: rotate(0deg); } }
        @keyframes vcGleam { 0%,55% { opacity: 0; transform: scale(0); } 70% { opacity: 1; transform: scale(1.4); } 100% { opacity: 0; transform: scale(2); } }
        @keyframes vcBird { from { transform: translateX(-60px); opacity: 0; } 10% { opacity: 0.7; } 90% { opacity: 0.7; } to { transform: translateX(105vw); opacity: 0; } }
        @keyframes vcTextIn { 0% { opacity: 0; transform: translateY(20px); letter-spacing: 8px; } 100% { opacity: 1; transform: translateY(0); letter-spacing: 2px; } }
        @keyframes vcSubIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes vcFlash { 0%,68% { opacity: 0; } 72% { opacity: 0.9; } 100% { opacity: 0; } }
        @keyframes vcZoomOut { 0% { transform: scale(1.18); } 100% { transform: scale(1); } }
        @keyframes vcFog { 0% { transform: translateX(-8%); opacity: 0; } 30% { opacity: 0.5; } 100% { transform: translateX(8%); opacity: 0.35; } }
        @keyframes vcFlarePulse { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.9; transform: scale(1.15); } }
        @keyframes vcTitlePulse { 0%,100% { text-shadow: 0 2px 20px rgba(255,200,110,0.7), 0 0 40px rgba(240,168,67,0.5); } 50% { text-shadow: 0 2px 30px rgba(255,220,140,0.95), 0 0 60px rgba(240,168,67,0.8); } }
        @keyframes vcVignette { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes vcGround { 0% { opacity: 0; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01s !important; } }
      `}</style>

      {/* CIEL dégradé qui apparaît */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0a1130 0%, #243a6b 35%, #c9663a 72%, #f0a850 88%, #f5c878 100%)", animation: "vcSkyShift 2.5s ease forwards" }} />

      {/* RAYONS de soleil qui tournent lentement */}
      <div style={{ position: "absolute", left: "50%", top: "62%", width: 1200, height: 1200, marginLeft: -600, marginTop: -600, background: "conic-gradient(from 0deg, transparent 0deg, rgba(255,220,140,0.12) 10deg, transparent 20deg, rgba(255,220,140,0.12) 30deg, transparent 40deg, rgba(255,220,140,0.12) 50deg, transparent 60deg, rgba(255,220,140,0.10) 70deg, transparent 80deg, rgba(255,220,140,0.12) 90deg, transparent 100deg)", animation: "vcRaySpin 60s linear infinite, vcSkyShift 3s ease forwards", pointerEvents: "none" }} />

      {/* SOLEIL qui se lève */}
      <div style={{ position: "absolute", left: "50%", top: "52%", width: 180, height: 180, marginLeft: -90, borderRadius: "50%", background: "radial-gradient(circle, #fff6d8 0%, #ffd97a 40%, #f0a850 100%)", boxShadow: "0 0 80px 30px rgba(255,200,110,0.6)", animation: "vcSunRise 3s cubic-bezier(.2,.7,.2,1) forwards" }} />

      {/* LENS FLARE (halo lumineux qui pulse autour du soleil) */}
      <div style={{ position: "absolute", left: "50%", top: "52%", width: 420, height: 420, marginLeft: -210, marginTop: -120, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,230,160,0.35) 0%, rgba(255,200,110,0.12) 30%, transparent 65%)", animation: "vcFlarePulse 4s ease-in-out 2s infinite, vcSkyShift 3s ease forwards", pointerEvents: "none" }} />

      {/* BRUME qui dérive au sol (couches) */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: "20%", height: 90, background: "linear-gradient(180deg, transparent, rgba(220,210,190,0.18))", filter: "blur(8px)", animation: "vcFog 9s ease-in-out 1s infinite alternate", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: "24%", height: 60, background: "linear-gradient(180deg, transparent, rgba(220,210,190,0.12))", filter: "blur(10px)", animation: "vcFog 11s ease-in-out 2.5s infinite alternate-reverse", pointerEvents: "none" }} />

      {/* OISEAUX/étincelles qui traversent */}
      {birds.map((b, i) => (
        <div key={i} style={{ position: "absolute", top: `${b.top}%`, left: 0, fontSize: 16, color: "rgba(40,30,20,0.6)", animation: `vcBird ${b.dur}s ease-in ${b.delay}s infinite`, pointerEvents: "none" }}>ᵕ</div>
      ))}

      {/* CHÂTEAU DE CAMELOT (silhouette qui s'illumine) */}
      <div style={{ position: "absolute", left: "50%", bottom: "20%", transform: "translateX(-50%)", animation: "vcCastleRise 2.5s cubic-bezier(.2,.7,.2,1) 0.6s backwards" }}>
        <svg width="340" height="240" viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg">
          {/* corps du château */}
          <g fill="#1a1426">
            <rect x="60" y="120" width="220" height="110" />
            <rect x="40" y="90" width="40" height="140" />
            <rect x="260" y="90" width="40" height="140" />
            <rect x="150" y="70" width="40" height="160" />
            {/* créneaux */}
            <rect x="40" y="82" width="10" height="12" /><rect x="58" y="82" width="10" height="12" />
            <rect x="262" y="82" width="10" height="12" /><rect x="280" y="82" width="10" height="12" />
            <rect x="150" y="62" width="10" height="12" /><rect x="168" y="62" width="10" height="12" /><rect x="180" y="62" width="10" height="12" />
            {/* toits pointus */}
          </g>
          <polygon points="40,90 60,60 80,90" fill="#3a1f2e" />
          <polygon points="260,90 280,60 300,90" fill="#3a1f2e" />
          <polygon points="150,70 170,34 190,70" fill="#4a2535" />
          {/* drapeau */}
          <line x1="170" y1="34" x2="170" y2="20" stroke="#D4A843" strokeWidth="2" />
          <polygon points="170,21 186,26 170,31" fill="#C0392B" />
          {/* fenêtres qui s'allument une par une */}
          <rect x="54" y="140" width="11" height="18" rx="2" fill="#F0D080" style={{ animation: "vcWindow 2s ease-in-out 2.4s infinite" }} />
          <rect x="274" y="140" width="11" height="18" rx="2" fill="#F0D080" style={{ animation: "vcWindow 2s ease-in-out 2.7s infinite" }} />
          <rect x="163" y="110" width="13" height="20" rx="2" fill="#FFE9A0" style={{ animation: "vcWindow 2.2s ease-in-out 3s infinite" }} />
          <rect x="100" y="155" width="12" height="20" rx="2" fill="#F0D080" style={{ animation: "vcWindow 2s ease-in-out 3.3s infinite" }} />
          <rect x="160" y="160" width="14" height="22" rx="2" fill="#F0D080" style={{ animation: "vcWindow 2s ease-in-out 3.5s infinite" }} />
          <rect x="220" y="155" width="12" height="20" rx="2" fill="#F0D080" style={{ animation: "vcWindow 2s ease-in-out 3.7s infinite" }} />
          {/* porte */}
          <path d="M155 230 L155 195 Q170 178 185 195 L185 230 Z" fill="#0d0a18" />
        </svg>
      </div>

      {/* ÉCLATS DU GRAAL qui montent et se dissipent */}
      {shards.map((s, i) => (
        <div key={i} style={{ position: "absolute", left: `${s.left}%`, bottom: "34%", width: s.size, height: s.size + 2, borderRadius: 1, background: i % 3 === 0 ? "#fff6d8" : "#F0D080", boxShadow: "0 0 8px #FFD97A", "--drift": `${s.drift}px`, animation: `vcShardRise ${s.dur}s ease-out ${s.delay}s infinite`, pointerEvents: "none" }} />
      ))}

      {/* SOL / colline en avant-plan */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "22%", background: "linear-gradient(180deg, #1a2410 0%, #0d1408 100%)", animation: "vcGround 2s ease 0.8s backwards", borderTopLeftRadius: "50% 40px", borderTopRightRadius: "50% 40px" }} />

      {/* HÉROS en silhouette qui lève son épée */}
      <div style={{ position: "absolute", bottom: "20%", left: "50%", transform: "translateX(-50%)", animation: "vcHero 2s cubic-bezier(.2,.7,.2,1) 1.4s backwards", transformOrigin: "bottom center" }}>
        <svg width="80" height="150" viewBox="0 0 80 150" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
          {/* corps */}
          <g fill="#0a0a12">
            <ellipse cx="40" cy="30" rx="11" ry="12" /> {/* tête */}
            <rect x="31" y="40" width="18" height="42" rx="6" /> {/* torse */}
            <rect x="34" y="80" width="6" height="48" /> {/* jambe */}
            <rect x="42" y="80" width="6" height="48" /> {/* jambe */}
            <rect x="28" y="46" width="6" height="30" rx="3" /> {/* bras gauche */}
          </g>
          {/* cape */}
          <path d="M31 42 Q18 80 26 120 L34 120 Q30 80 35 46 Z" fill="#3a1525" opacity="0.9" />
          {/* bras droit + épée levée */}
          <g style={{ transformOrigin: "50px 48px", animation: "vcSword 2.5s ease 1.8s forwards" }}>
            <rect x="48" y="20" width="5" height="32" rx="2" fill="#0a0a12" /> {/* bras */}
            <rect x="47" y="-22" width="7" height="46" rx="2" fill="#cfd6e0" /> {/* lame */}
            <rect x="43" y="22" width="15" height="5" rx="2" fill="#8B6914" /> {/* garde */}
            <rect x="49" y="26" width="3" height="10" rx="1" fill="#5a4410" /> {/* poignée */}
            {/* éclat au bout de l'épée */}
            <circle cx="50" cy="-22" r="10" fill="#fff6d8" style={{ transformOrigin: "50px -22px", animation: "vcGleam 2.5s ease 2s forwards" }} />
          </g>
        </svg>
      </div>

      {/* FLASH lumineux quand l'épée s'illumine */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 55%, rgba(255,250,230,0.95), rgba(255,240,200,0.3) 40%, transparent 70%)", animation: "vcFlash 5.2s ease forwards", pointerEvents: "none" }} />

      {/* VIGNETTAGE cinéma (bords assombris) */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)", animation: "vcVignette 3s ease forwards", pointerEvents: "none" }} />

      {/* TEXTE ÉPIQUE */}
      <div style={{ position: "absolute", top: "12%", left: 0, right: 0, textAlign: "center", padding: "0 24px", pointerEvents: "none" }}>
        <div style={{ fontSize: 52, marginBottom: 8, animation: "vcSubIn 1s ease 4.2s backwards" }}>{emoji || "🏆"}</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 7vw, 46px)", fontWeight: 900, color: "#FFF6D8", textShadow: "0 2px 20px rgba(255,200,110,0.7), 0 0 40px rgba(240,168,67,0.5)", margin: 0, animation: "vcTextIn 1.4s cubic-bezier(.2,.7,.2,1) 4s backwards, vcTitlePulse 3.5s ease-in-out 5.4s infinite" }}>
          {titre || "Camelot est sauvé"}
        </h1>
        <p style={{ fontFamily: "'Cinzel', serif", color: "#1a1020", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginTop: 12, fontWeight: 700, animation: "vcSubIn 1.5s ease 5s backwards" }}>
          La quête est achevée
        </p>
      </div>

      {/* Bouton passer / continuer */}
      <button onClick={(e) => { e.stopPropagation(); setSkip(true); onDone && onDone(); }}
        style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", background: "rgba(10,8,16,0.6)", border: "1px solid rgba(255,246,216,0.4)", color: "#FFF6D8", padding: "12px 32px", borderRadius: 100, fontSize: 13, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, fontWeight: 700, backdropFilter: "blur(4px)", animation: "vcSubIn 1s ease 5.5s backwards", zIndex: 5 }}>
        Continuer ▶
      </button>
    </div>
  );
}
