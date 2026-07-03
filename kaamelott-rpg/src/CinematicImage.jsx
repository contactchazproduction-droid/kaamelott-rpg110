import { useEffect, useRef, useState } from "react";

// ============================================================
//  CINEMATIC IMAGE — moteur de cinématique à base d'images
//  Prend une liste de "plans" (image + texte + mouvement) et les
//  enchaîne avec un vrai traitement cinéma :
//   - effet Ken Burns (zoom/pan lent sur l'image)
//   - fondu enchaîné entre les plans
//   - vignettage + bandes noires cinéma
//   - texte animé par plan, son optionnel
//   - barre de progression + bouton passer
//
//  USAGE :
//    <CinematicImage plans={[
//      { src: "/cinematics/intro_1.jpg", texte: "...", move: "zoomIn" },
//      { src: "/cinematics/intro_2.jpg", texte: "...", move: "panRight" },
//    ]} onDone={...} />
//
//  Les images vont dans public/cinematics/ (voir README généré).
//  Si une image est absente, un fond dégradé + le texte s'affichent
//  quand même (le jeu ne casse jamais).
// ============================================================

const MOVES = {
  zoomIn:   { from: "scale(1.0) translate(0,0)",     to: "scale(1.18) translate(0,0)" },
  zoomOut:  { from: "scale(1.18) translate(0,0)",    to: "scale(1.0) translate(0,0)" },
  panRight: { from: "scale(1.14) translate(-4%,0)",  to: "scale(1.14) translate(4%,0)" },
  panLeft:  { from: "scale(1.14) translate(4%,0)",   to: "scale(1.14) translate(-4%,0)" },
  panUp:    { from: "scale(1.16) translate(0,4%)",   to: "scale(1.16) translate(0,-4%)" },
  descend:  { from: "scale(1.0) translate(0,-3%)",   to: "scale(1.2) translate(0,3%)" },
};

// Ambiance animée affichée par-dessus le dégradé quand il n'y a pas d'image.
// Rend les cinématiques sans photo beaucoup moins vides.
function Ambiance({ type }) {
  if (!type || type === "none") return null;
  const presets = {
    heart:   { emojis: ["❤️", "💗", "🌹"], n: 14, sens: "up",   glow: "rgba(220,80,140,0.22)" },
    ember:   { emojis: ["🔥", "✦", "•"],   n: 22, sens: "up",   glow: "rgba(240,90,30,0.28)" },
    sparkle: { emojis: ["✦", "✧", "⋆"],   n: 16, sens: "up",   glow: "rgba(140,180,220,0.22)" },
    snow:    { emojis: ["❄️", "•", "✦"],   n: 16, sens: "down", glow: "rgba(200,220,240,0.18)" },
    army:    { emojis: ["▲", "△", "•"],    n: 20, sens: "side", glow: "rgba(160,40,30,0.22)" },
    holy:    { emojis: ["✦", "✧", "⋆"],   n: 18, sens: "down", glow: "rgba(240,210,130,0.28)" },
  };
  const cfg = presets[type] || presets.sparkle;
  const parts = Array.from({ length: cfg.n }, (_, i) => ({
    left: (i * 37) % 100,
    top: (i * 53) % 100,
    delay: (i % 7) * 0.6,
    dur: 5 + (i % 5) * 1.4,
    size: 10 + (i % 4) * 5,
    emoji: cfg.emojis[i % cfg.emojis.length],
    drift: ((i % 5) - 2) * 14,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <style>{`
        @keyframes ambUp   { 0%{transform:translateY(20px) translateX(0);opacity:0} 15%{opacity:.7} 85%{opacity:.5} 100%{transform:translateY(-105%) translateX(var(--dx));opacity:0} }
        @keyframes ambDown { 0%{transform:translateY(-20%) translateX(0) rotate(0);opacity:0} 15%{opacity:.7} 85%{opacity:.5} 100%{transform:translateY(105%) translateX(var(--dx)) rotate(160deg);opacity:0} }
        @keyframes ambSide { 0%{transform:translateX(-10%);opacity:0} 20%{opacity:.6} 80%{opacity:.5} 100%{transform:translateX(110%);opacity:0} }
        @keyframes ambGlow { 0%,100%{opacity:.5} 50%{opacity:.85} }
        @media (prefers-reduced-motion: reduce){ .amb-p{animation:none!important;opacity:.3!important} }
      `}</style>
      {/* lueur centrale douce qui pulse */}
      <div style={{ position: "absolute", left: "50%", top: "50%", width: "70%", height: "70%", transform: "translate(-50%,-50%)", background: `radial-gradient(ellipse, ${cfg.glow}, transparent 70%)`, animation: "ambGlow 4s ease-in-out infinite" }} />
      {parts.map((p, i) => (
        <div key={i} className="amb-p" style={{
          position: "absolute", left: `${p.left}%`,
          [cfg.sens === "down" ? "top" : cfg.sens === "side" ? "top" : "bottom"]: cfg.sens === "side" ? `${p.top}%` : "0%",
          fontSize: p.size, "--dx": `${p.drift}px`,
          animation: `${cfg.sens === "up" ? "ambUp" : cfg.sens === "down" ? "ambDown" : "ambSide"} ${p.dur}s linear ${p.delay}s infinite`,
          filter: "drop-shadow(0 0 6px rgba(0,0,0,0.3))",
        }}>{p.emoji}</div>
      ))}
    </div>
  );
}

export default function CinematicImage({ plans = [], onDone, sound }) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("in"); // in → hold → out
  const [skip, setSkip] = useState(false);
  const startRef = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [imgOk, setImgOk] = useState({}); // { src: true } si l'image a chargé avec succès

  // Pré-charge chaque image pour savoir si elle existe vraiment.
  // On précharge chaque image. Elle n'est utilisée QUE si son chargement réussit (onload).
  // Par défaut on affiche le dégradé de secours → jamais d'écran noir, même si l'image
  // est absente, lente, ou cassée.
  useEffect(() => {
    plans.forEach(p => {
      if (!p.src) return;
      const img = new Image();
      img.onload = () => setImgOk(o => ({ ...o, [p.src]: true }));
      img.onerror = () => setImgOk(o => ({ ...o, [p.src]: false }));
      img.src = p.src;
    });
  }, [plans]);

  const plan = plans[idx] || {};
  const move = MOVES[plan.move] || MOVES.zoomIn;
  const dur = plan.dur || 4600; // durée d'un plan (ms)
  // L'image est utilisée seulement si son chargement a été confirmé (sinon : dégradé de secours)
  const hasImage = plan.src && imgOk[plan.src] === true;

  // Progression globale (barre)
  const totalDur = plans.reduce((s, p) => s + (p.dur || 4600), 0);
  useEffect(() => {
    const iv = setInterval(() => setElapsed(Date.now() - startRef.current), 100);
    return () => clearInterval(iv);
  }, []);

  // Son au démarrage
  useEffect(() => { if (sound) { try { sound(); } catch (e) {} } }, []);

  // Enchaînement des plans
  useEffect(() => {
    if (skip) return;
    setPhase("in");
    const tHold = setTimeout(() => setPhase("out"), dur - 700);
    const tNext = setTimeout(() => {
      if (idx < plans.length - 1) { setIdx(idx + 1); }
      else { setSkip(true); onDone && onDone(); }
    }, dur);
    return () => { clearTimeout(tHold); clearTimeout(tNext); };
  }, [idx, skip]);

  const finish = () => { if (!skip) { setSkip(true); onDone && onDone(); } };

  const progress = Math.min(100, (elapsed / totalDur) * 100);

  return (
    <div onClick={finish}
      style={{ position: "fixed", inset: 0, zIndex: 3500, background: "#050403", overflow: "hidden", cursor: "pointer" }}>
      <style>{`
        @keyframes ciKen { from { transform: var(--from); } to { transform: var(--to); } }
        @keyframes ciFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ciTextUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { .ci-img { animation: none !important; } }
      `}</style>

      {/* Couche de fond dégradé TOUJOURS présente (anti écran noir, même le temps que l'image charge) */}
      <div style={{ position: "absolute", inset: 0, background: plan.bg || "linear-gradient(180deg,#1a2448,#3a3a5a 45%,#6a4a3a 100%)" }} />

      {/* Couche image avec effet Ken Burns */}
      <div key={idx} className="ci-img"
        style={{
          position: "absolute", inset: 0,
          backgroundImage: hasImage ? `url(${plan.src})` : "none",
          backgroundColor: hasImage ? "transparent" : (plan.bg || "#1a1220"),
          backgroundSize: "cover", backgroundPosition: "center",
          "--from": move.from, "--to": move.to,
          animation: `ciKen ${dur}ms ease-out both, ciFadeIn 0.7s ease ${phase === "out" ? "reverse" : "normal"} ${phase === "out" ? "forwards" : "both"}`,
          opacity: phase === "out" ? 0 : 1,
          transition: "opacity 0.7s ease",
        }}
      >
        {/* Fallback dégradé + ambiance animée si pas d'image (évite l'écran vide) */}
        {!hasImage && (
          <>
            <div style={{ position: "absolute", inset: 0, background: plan.bg || "linear-gradient(180deg,#1a2448,#3a3a5a 45%,#6a4a3a 100%)" }} />
            <Ambiance type={plan.ambiance} />
          </>
        )}
      </div>

      {/* Vignettage cinéma */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.62) 100%)", pointerEvents: "none" }} />
      {/* Grain léger */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

      {/* Bandes noires cinéma */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "8%", background: "#000", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "8%", background: "#000", pointerEvents: "none" }} />

      {/* Texte du plan */}
      {plan.texte && phase !== "out" && (
        <div style={{ position: "absolute", bottom: "13%", left: 0, right: 0, textAlign: "center", padding: "0 34px", pointerEvents: "none" }}>
          <p key={idx} style={{
            color: plan.titre ? "#F5E8C8" : "#f0e0c0",
            fontSize: plan.titre ? "clamp(22px,6vw,40px)" : "clamp(16px,4.5vw,23px)",
            fontFamily: plan.titre ? "'Cinzel', serif" : "'IM Fell English', Georgia, serif",
            fontWeight: plan.titre ? 900 : 400,
            fontStyle: plan.titre ? "normal" : "italic",
            letterSpacing: plan.titre ? 2 : 0.3,
            lineHeight: 1.4,
            textShadow: plan.titre ? "0 2px 20px rgba(0,0,0,0.9), 0 0 40px rgba(212,168,67,0.4)" : "0 2px 16px rgba(0,0,0,0.95)",
            margin: 0,
            animation: "ciTextUp 1.2s ease backwards",
          }}>
            {plan.texte}
          </p>
        </div>
      )}

      {/* Titre du jeu sur le dernier plan si demandé */}
      {plan.showTitle && phase !== "out" && (
        <div style={{ position: "absolute", top: "15%", left: 0, right: 0, textAlign: "center", pointerEvents: "none", animation: "ciTextUp 1.4s ease 0.4s backwards" }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(24px,7vw,42px)", fontWeight: 900, background: "linear-gradient(90deg,#8B6914,#F0D080 50%,#8B6914)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textShadow: "0 0 34px rgba(240,168,67,0.35)" }}>
            CAMELOT, C'EST NUL.
          </div>
        </div>
      )}

      {/* Bouton passer */}
      <button onClick={(e) => { e.stopPropagation(); finish(); }}
        style={{ position: "absolute", bottom: 20, right: 20, background: "rgba(10,8,6,0.6)", border: "1px solid rgba(240,224,192,0.35)", color: "#f0e0c0", padding: "8px 18px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, fontWeight: 700, backdropFilter: "blur(4px)", zIndex: 5 }}>
        Passer ▶▶
      </button>

      {/* Points de plan (comme un carrousel) */}
      <div style={{ position: "absolute", bottom: 24, left: 20, display: "flex", gap: 6, pointerEvents: "none" }}>
        {plans.map((_, i) => (
          <div key={i} style={{ width: i === idx ? 18 : 6, height: 6, borderRadius: 100, background: i === idx ? "#F0D080" : "rgba(240,224,192,0.3)", transition: "width 0.3s" }} />
        ))}
      </div>

      {/* Barre de progression */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, width: `${progress}%`, background: "linear-gradient(90deg,#8B6914,#F0D080)", pointerEvents: "none" }} />
    </div>
  );
}
