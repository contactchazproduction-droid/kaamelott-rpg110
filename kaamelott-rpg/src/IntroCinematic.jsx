import { useEffect, useRef, useState } from "react";

// ============================================================
//  CINÉMATIQUE D'OUVERTURE — "L'APPEL DE CAMELOT"
//  Travelling en 3 plans enchaînés en fondu :
//   1. Camelot au loin (lever de soleil, brume)
//   2. Approche des remparts (bannières)
//   3. La salle de la Table Ronde (vitraux, Arthur)
//  Ton : solennel qui monte... puis vanne finale (Kaamelott).
//  Chaque plan est composé d'un bloc, avec caméra lente.
//  SVG + CSS. Skippable. ~14s.
// ============================================================

const PLANS = [
  { at: 0,    dur: 4200 },  // Camelot au loin
  { at: 4200, dur: 4200 },  // Approche
  { at: 8400, dur: 6000 },  // Table Ronde + vanne
];
const TOTAL = 14400;

export default function IntroCinematic({ onDone }) {
  const [t, setT] = useState(0);        // temps écoulé (ms)
  const [skip, setSkip] = useState(false);
  const rafRef = useRef();
  const startRef = useRef(null);

  useEffect(() => {
    const loop = (ts) => {
      if (startRef.current == null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      setT(elapsed);
      if (elapsed < TOTAL && !skip) rafRef.current = requestAnimationFrame(loop);
      else if (!skip) finish();
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [skip]);

  const finish = () => { if (!skip) { setSkip(true); onDone && onDone(); } };

  // Quel plan est actif + progression 0→1 dans ce plan
  const planIdx = t < PLANS[1].at ? 0 : t < PLANS[2].at ? 1 : 2;
  const plan = PLANS[planIdx];
  const p = Math.min(1, (t - plan.at) / plan.dur); // progression du plan courant
  // Opacité de fondu entre plans (fade in/out aux jointures)
  const fade = Math.min(1, p / 0.14) * Math.min(1, (1 - p) / 0.14 + (planIdx === 2 ? 1 : 0));

  return (
    <div onClick={finish}
      style={{ position: "fixed", inset: 0, zIndex: 3500, background: "#050403", overflow: "hidden", cursor: "pointer", fontFamily: "'IM Fell English', Georgia, serif" }}>
      <style>{`
        @keyframes icBirds { 0% { transform: translate(0,0); } 100% { transform: translate(40px,-14px); } }
        @keyframes icBanner { 0%,100% { transform: skewX(-3deg) scaleX(1); } 50% { transform: skewX(4deg) scaleX(0.94); } }
        @keyframes icDust2 { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: 0.5; } 100% { transform: translateY(-60px); opacity: 0; } }
        @keyframes icRayFlick { 0%,100% { opacity: 0.55; } 50% { opacity: 0.8; } }
        @keyframes icFlameFlick { 0%,100% { transform: scaleY(1); opacity: 0.9; } 50% { transform: scaleY(1.18); opacity: 1; } }
        @keyframes icTextUp { 0% { opacity: 0; transform: translateY(16px); } 100% { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01s !important; } }
      `}</style>

      {/* ============ PLAN 1 — CAMELOT AU LOIN ============ */}
      {planIdx === 0 && (
        <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + p * 0.14})`, transition: "opacity 0.3s", transformOrigin: "50% 55%" }}>
          {/* ciel aube */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1a2448 0%, #3a3a5a 30%, #8a6a5a 58%, #e0a860 78%, #f5c878 100%)" }} />
          {/* soleil levant */}
          <div style={{ position: "absolute", left: "50%", top: "58%", width: 130, height: 130, marginLeft: -65, borderRadius: "50%", background: "radial-gradient(circle, #fff2d0, #ffca70 55%, rgba(255,180,90,0.3) 80%, transparent)", boxShadow: "0 0 80px 30px rgba(255,200,120,0.4)" }} />
          {/* collines */}
          <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style={{ position: "absolute", inset: 0 }}>
            <path d="M0 300 L0 210 Q100 175 200 195 Q300 212 400 185 L400 300 Z" fill="#2a2a40" opacity="0.9" />
            <path d="M0 300 L0 250 Q120 225 240 245 Q330 258 400 238 L400 300 Z" fill="#1a1a2c" />
            {/* château sur la colline (petit, majestueux) */}
            <g transform="translate(170,150)" fill="#14121f">
              <rect x="10" y="20" width="44" height="42" />
              <rect x="2" y="10" width="14" height="52" /><rect x="48" y="10" width="14" height="52" />
              <rect x="26" y="0" width="12" height="62" />
              <polygon points="2,10 9,-2 16,10" fill="#241a30" /><polygon points="48,10 55,-2 62,10" fill="#241a30" />
              <polygon points="26,0 32,-12 38,0" fill="#2a1e38" />
            </g>
            {/* reflet doré sur le château */}
            <rect x="196" y="150" width="12" height="10" fill="#F0D080" opacity="0.5" />
          </svg>
          {/* brume */}
          <div style={{ position: "absolute", bottom: "18%", left: 0, right: 0, height: 80, background: "linear-gradient(180deg, transparent, rgba(220,200,180,0.25), transparent)", filter: "blur(8px)" }} />
          {/* oiseaux */}
          <div style={{ position: "absolute", left: "30%", top: "28%", animation: "icBirds 8s linear infinite", color: "#2a2438", fontSize: 13, letterSpacing: 8, opacity: 0.6 }}>ᵛ ᵛ ᵛ</div>
        </div>
      )}

      {/* ============ PLAN 2 — APPROCHE DES REMPARTS ============ */}
      {planIdx === 1 && (
        <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1.05 + p * 0.22})`, transformOrigin: "50% 50%" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #24284a 0%, #4a4260 40%, #6a5460 70%, #8a6858 100%)" }} />
          {/* halo de lumière derrière le château */}
          <div style={{ position: "absolute", left: "50%", top: "36%", width: 300, height: 300, marginLeft: -150, marginTop: -150, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,220,150,0.35), transparent 65%)", animation: "icRayFlick 4s ease-in-out infinite" }} />
          {/* remparts qui grandissent */}
          <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style={{ position: "absolute", inset: 0 }}>
            <g fill="#161320">
              <rect x="40" y="120" width="320" height="180" />
              <rect x="20" y="80" width="60" height="220" /><rect x="320" y="80" width="60" height="220" />
              <rect x="170" y="45" width="60" height="255" />
              {/* créneaux */}
              {[20,44,320,344].map(x => <rect key={x} x={x} y="70" width="16" height="12" />)}
              {[170,194,206].map(x => <rect key={"t"+x} x={x} y="36" width="14" height="12" />)}
            </g>
            {/* grande porte */}
            <path d="M175 300 L175 235 Q200 205 225 235 L225 300 Z" fill="#0a0812" />
            {/* fenêtres éclairées */}
            <rect x="40" y="110" width="12" height="18" rx="2" fill="#F0C060" /><rect x="348" y="110" width="12" height="18" rx="2" fill="#F0C060" />
            <rect x="192" y="80" width="16" height="24" rx="2" fill="#FFDE90" />
          </svg>
          {/* bannières de Camelot */}
          {[130, 268].map((x, i) => (
            <div key={i} style={{ position: "absolute", left: `${(x/400)*100}%`, top: "24%" }}>
              <div style={{ width: 3, height: 70, background: "#1a1620" }} />
              <div style={{ position: "absolute", top: 0, left: 3, width: 34, height: 24, background: "linear-gradient(135deg, #C0392B, #7a1a10)", animation: "icBanner 3s ease-in-out infinite", transformOrigin: "left center", clipPath: "polygon(0 0,100% 0,82% 50%,100% 100%,0 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 13 }}>👑</span>
              </div>
            </div>
          ))}
          {/* poussières lumineuses */}
          {[20,45,70,55,80].map((l, i) => (
            <div key={i} style={{ position: "absolute", left: `${l}%`, bottom: "20%", width: 3, height: 3, borderRadius: "50%", background: "#ffe0a0", animation: `icDust2 ${3+i}s ease-in ${i*0.6}s infinite` }} />
          ))}
        </div>
      )}

      {/* ============ PLAN 3 — LA TABLE RONDE ============ */}
      {planIdx === 2 && (
        <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + p * 0.1})`, transformOrigin: "50% 60%" }}>
          {/* mur de pierre + ambiance chaude */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1a1220 0%, #2a1e28 45%, #3a2a24 100%)" }} />
          {/* vitraux qui projettent la lumière */}
          <div style={{ position: "absolute", left: "50%", top: 0, width: 160, height: "55%", marginLeft: -80, background: "linear-gradient(180deg, rgba(120,80,180,0.3), rgba(80,140,200,0.2), transparent)", clipPath: "polygon(30% 0, 70% 0, 60% 100%, 40% 100%)", animation: "icRayFlick 5s ease-in-out infinite" }} />
          <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style={{ position: "absolute", inset: 0 }}>
            {/* grande rosace / vitrail au fond */}
            <circle cx="200" cy="55" r="34" fill="none" stroke="#3a2d1a" strokeWidth="4" />
            <circle cx="200" cy="55" r="34" fill="url(#vitrail)" opacity="0.6" />
            <defs>
              <radialGradient id="vitrail"><stop offset="0%" stopColor="#F0D080" /><stop offset="50%" stopColor="#8a68d8" /><stop offset="100%" stopColor="#4a6aa8" /></radialGradient>
            </defs>
            <line x1="200" y1="21" x2="200" y2="89" stroke="#3a2d1a" strokeWidth="2" />
            <line x1="166" y1="55" x2="234" y2="55" stroke="#3a2d1a" strokeWidth="2" />
            {/* colonnes */}
            <rect x="30" y="60" width="20" height="180" fill="#1a1218" /><rect x="350" y="60" width="20" height="180" fill="#1a1218" />
            {/* LA TABLE RONDE (ellipse en perspective) */}
            <ellipse cx="200" cy="235" rx="150" ry="52" fill="#3a2416" stroke="#5a3a1e" strokeWidth="4" />
            <ellipse cx="200" cy="230" rx="150" ry="52" fill="#4a2f1a" />
            <ellipse cx="200" cy="228" rx="110" ry="36" fill="#3a2414" opacity="0.6" />
            {/* emblème doré au centre */}
            <text x="200" y="236" fontSize="30" textAnchor="middle" fill="#D4A843" opacity="0.85">⚔️</text>
            {/* sièges autour (petits dossiers) */}
            {Array.from({ length: 9 }).map((_, i) => {
              const ang = Math.PI + (i / 8) * Math.PI; // demi-cercle du fond
              const cx = 200 + Math.cos(ang) * 150;
              const cy = 230 + Math.sin(ang) * 52;
              const estArthur = i === 4; // au fond, centre
              return <rect key={i} x={cx - 7} y={cy - 30} width="14" height="30" rx="3" fill={estArthur ? "#5a1a1a" : "#241a12"} opacity={estArthur ? 1 : 0.55} />;
            })}
          </svg>
          {/* Arthur assis au fond, sur son trône */}
          <div style={{ position: "absolute", left: "50%", top: "52%", transform: "translateX(-50%)", textAlign: "center" }}>
            <svg width="60" height="80" viewBox="0 0 60 80">
              {/* trône */}
              <rect x="16" y="10" width="28" height="60" fill="#3a1a1a" />
              <polygon points="30,2 22,14 38,14" fill="#D4A843" />
              {/* Arthur */}
              <circle cx="30" cy="30" r="9" fill="#e8c8a0" />
              <path d="M21 30 Q30 20 39 30 L38 24 Q30 16 22 24 Z" fill="#4a3520" /> {/* cheveux */}
              <rect x="22" y="38" width="16" height="26" rx="4" fill="#6a1a1a" /> {/* cape rouge */}
              <polygon points="26,26 30,22 34,26 30,29" fill="#F0D080" /> {/* couronne */}
            </svg>
          </div>
          {/* torches */}
          {["18%","78%"].map((l, i) => (
            <div key={i} style={{ position: "absolute", left: l, top: "30%", fontSize: 22, animation: "icFlameFlick 0.8s ease-in-out infinite", filter: "drop-shadow(0 0 12px rgba(255,140,40,0.6))" }}>🔥</div>
          ))}
          {/* poussière dans les rais de lumière */}
          {[42,50,58].map((l, i) => (
            <div key={i} style={{ position: "absolute", left: `${l}%`, top: "20%", width: 3, height: 3, borderRadius: "50%", background: "#ffe8b0", animation: `icDust2 ${4+i}s ease-in ${i}s infinite`, opacity: 0.7 }} />
          ))}
        </div>
      )}

      {/* ============ VIGNETTAGE CINÉMA + bandes noires ============ */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.6) 100%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "8%", background: "#000", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "8%", background: "#000", pointerEvents: "none" }} />

      {/* ============ TEXTES (un par plan, en fondu) ============ */}
      <div style={{ position: "absolute", bottom: "13%", left: 0, right: 0, textAlign: "center", padding: "0 34px", pointerEvents: "none" }}>
        {planIdx === 0 && p > 0.15 && (
          <p key="t0" style={{ color: "#f0e0c0", fontSize: "clamp(16px,4.5vw,22px)", fontStyle: "italic", textShadow: "0 2px 16px rgba(0,0,0,0.9)", animation: "icTextUp 1.4s ease backwards" }}>
            En des temps anciens, un royaume brillait au-dessus de tous les autres...
          </p>
        )}
        {planIdx === 1 && p > 0.12 && (
          <p key="t1" style={{ color: "#f0e0c0", fontSize: "clamp(17px,4.8vw,24px)", fontFamily: "'Cinzel', serif", fontWeight: 700, letterSpacing: 2, textShadow: "0 2px 18px rgba(0,0,0,0.9), 0 0 30px rgba(212,168,67,0.4)", animation: "icTextUp 1.4s ease backwards" }}>
            CAMELOT
            <span style={{ display: "block", fontSize: "0.6em", fontWeight: 400, fontFamily: "'IM Fell English', serif", letterSpacing: 1, marginTop: 8, fontStyle: "italic", color: "#d8c4a0" }}>Terre de légende, de bravoure et de chevalerie.</span>
          </p>
        )}
        {planIdx === 2 && p > 0.1 && p < 0.62 && (
          <p key="t2" style={{ color: "#f0e0c0", fontSize: "clamp(16px,4.5vw,22px)", fontStyle: "italic", textShadow: "0 2px 16px rgba(0,0,0,0.95)", animation: "icTextUp 1.4s ease backwards" }}>
            Ici siégeaient les plus grands chevaliers que la Terre ait portés.
          </p>
        )}
        {/* LA VANNE */}
        {planIdx === 2 && p >= 0.62 && (
          <p key="t3" style={{ color: "#F0D080", fontSize: "clamp(16px,4.6vw,23px)", fontStyle: "italic", textShadow: "0 2px 16px rgba(0,0,0,0.95)", animation: "icTextUp 1s ease backwards" }}>
            — Bon. Ils sont où, là ? <br />Y'en a UN qui a répondu à l'appel. <span style={{ color: "#e0a860" }}>Un seul.</span>
          </p>
        )}
      </div>

      {/* Titre du jeu qui apparaît tout à la fin */}
      {planIdx === 2 && p >= 0.82 && (
        <div style={{ position: "absolute", top: "16%", left: 0, right: 0, textAlign: "center", pointerEvents: "none", animation: "icTextUp 1.2s ease backwards" }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(24px,7vw,40px)", fontWeight: 900, background: "linear-gradient(90deg,#8B6914,#F0D080 50%,#8B6914)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textShadow: "0 0 30px rgba(240,168,67,0.3)" }}>
            CAMELOT, C'EST NUL.
          </div>
        </div>
      )}

      {/* Bouton passer */}
      <button onClick={(e) => { e.stopPropagation(); finish(); }}
        style={{ position: "absolute", bottom: 20, right: 20, background: "rgba(10,8,6,0.6)", border: "1px solid rgba(240,224,192,0.35)", color: "#f0e0c0", padding: "8px 18px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, fontWeight: 700, backdropFilter: "blur(4px)", zIndex: 5 }}>
        Passer ▶▶
      </button>

      {/* Barre de progression discrète */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, width: `${(t / TOTAL) * 100}%`, background: "linear-gradient(90deg, #8B6914, #F0D080)", pointerEvents: "none" }} />
    </div>
  );
}
