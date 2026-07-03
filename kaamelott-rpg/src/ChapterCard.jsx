import { useEffect, useState } from "react";

// ============================================================
//  GÉNÉRIQUE D'OUVERTURE & TITRES DE CHAPITRE
//  - type="opening" : petit générique au lancement d'une partie
//  - type="chapitre" : carton titre animé à chaque nouveau chapitre
//  Style sobre et cinéma : fond noir, texte doré, ornements.
// ============================================================

const CHAPITRES_TITRES = {
  1: { num: "Chapitre I", titre: "La Quête commence", sous: "Où l'on découvre que le héros n'était pas le premier choix." },
  2: { num: "Chapitre II", titre: "Le SAV du Graal", sous: "Où l'on apprend que même les reliques ont un service après-vente." },
  3: { num: "Chapitre III", titre: "Le Contre-Rituel", sous: "Où les choses sérieuses commencent. Enfin, presque." },
  4: { num: "Chapitre IV", titre: "Le Complot des Cendres", sous: "Où quelqu'un, à Camelot, veut la mort du roi." },
  5: { num: "Chapitre V", titre: "Le Siège de la Horde", sous: "Où dix mille cavaliers ont quelque chose à dire. En quelle langue, mystère." },
};

export default function ChapterCard({ type = "chapitre", chapitre = 1, onDone }) {
  const [skip, setSkip] = useState(false);
  const data = CHAPITRES_TITRES[chapitre] || CHAPITRES_TITRES[1];
  const duree = type === "opening" ? 5200 : 4200;

  useEffect(() => {
    const t = setTimeout(() => { if (!skip) onDone && onDone(); }, duree);
    return () => clearTimeout(t);
  }, [skip, onDone, duree]);

  return (
    <div onClick={() => { setSkip(true); onDone && onDone(); }}
      style={{ position: "fixed", inset: 0, zIndex: 3200, background: "#070604", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", overflow: "hidden" }}>
      <style>{`
        @keyframes ccFadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes ccLineGrow { 0% { width: 0; opacity: 0; } 100% { width: 120px; opacity: 1; } }
        @keyframes ccTitleIn { 0% { opacity: 0; transform: translateY(16px); letter-spacing: 10px; } 100% { opacity: 1; transform: translateY(0); letter-spacing: 2px; } }
        @keyframes ccGlow { 0%,100% { text-shadow: 0 0 24px rgba(212,168,67,0.35); } 50% { text-shadow: 0 0 44px rgba(212,168,67,0.6); } }
        @keyframes ccVign { 0% { opacity: 0; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01s !important; } }
      `}</style>

      {/* Léger halo central */}
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 500, height: 500, marginLeft: -250, marginTop: -250, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,168,67,0.09), transparent 65%)", animation: "ccFadeIn 2s ease forwards" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)", animation: "ccVign 2s ease forwards" }} />

      <div style={{ textAlign: "center", padding: "0 28px", position: "relative", zIndex: 2 }}>
        {type === "opening" ? (
          <>
            <div style={{ fontSize: 34, marginBottom: 14, animation: "ccFadeIn 1.2s ease 0.3s backwards" }}>👑</div>
            <div style={{ fontSize: 12, color: "#9a7f52", letterSpacing: 5, textTransform: "uppercase", fontFamily: "'Cinzel', serif", animation: "ccFadeIn 1.2s ease 0.6s backwards" }}>Camelot Studios présente</div>
            <div style={{ height: 1, width: 120, margin: "18px auto", background: "linear-gradient(90deg, transparent, #8B6914, transparent)", animation: "ccLineGrow 1s ease 1.2s backwards" }} />
            <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(26px, 7vw, 42px)", fontWeight: 900, color: "#E8CC90", margin: 0, animation: "ccTitleIn 1.4s cubic-bezier(.2,.7,.2,1) 1.6s backwards, ccGlow 3.5s ease-in-out 3s infinite" }}>
              Une aventure dont<br />vous êtes le boulet
            </h1>
            <p style={{ fontFamily: "serif", fontStyle: "italic", color: "#8a7350", fontSize: 14, marginTop: 20, animation: "ccFadeIn 1.4s ease 3s backwards" }}>
              Basée sur une histoire pas vraie du tout.
            </p>
          </>
        ) : (
          <>
            <div style={{ fontSize: 12, color: "#9a7f52", letterSpacing: 6, textTransform: "uppercase", fontFamily: "'Cinzel', serif", animation: "ccFadeIn 1s ease 0.3s backwards" }}>{data.num}</div>
            <div style={{ height: 1, width: 120, margin: "16px auto", background: "linear-gradient(90deg, transparent, #8B6914, transparent)", animation: "ccLineGrow 1s ease 0.8s backwards" }} />
            <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 7.5vw, 46px)", fontWeight: 900, color: "#E8CC90", margin: 0, animation: "ccTitleIn 1.3s cubic-bezier(.2,.7,.2,1) 1.1s backwards, ccGlow 3.5s ease-in-out 2.6s infinite" }}>
              {data.titre}
            </h1>
            <p style={{ fontFamily: "serif", fontStyle: "italic", color: "#8a7350", fontSize: 14, marginTop: 18, maxWidth: 420, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6, animation: "ccFadeIn 1.4s ease 2.4s backwards" }}>
              {data.sous}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
