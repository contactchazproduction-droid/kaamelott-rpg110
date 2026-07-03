import { useState, useEffect } from "react";
import CamelotRPG from "./App";
import Reigns from "./Reigns";

// Écran d'accueil épique : le joueur choisit entre les deux jeux de l'univers Camelot.
export default function Root() {
  // ── Mode Reigns mis de côté pour l'instant : on lance directement le RPG. ──
  // Tout le code du sélecteur et de Reigns reste en place ci-dessous,
  // il suffira de retirer cette ligne pour réactiver le menu de choix.
  return <CamelotRPG />;
}

// eslint-disable-next-line no-unused-vars
function RootAvecSelecteur() {
  const [mode, setMode] = useState(null);
  const [hover, setHover] = useState(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => { const t = setTimeout(() => setEntered(true), 50); return () => clearTimeout(t); }, []);

  if (mode === "rpg") return <CamelotRPG />;
  if (mode === "reigns") return <Reigns onQuit={() => setMode(null)} />;

  // Braises flottantes
  const embers = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i * 5.5 + (i % 3) * 7) % 100}%`,
    delay: `${(i * 0.7) % 6}s`,
    dur: `${5 + (i % 4) * 1.5}s`,
    size: 2 + (i % 3),
  }));

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden", background: "radial-gradient(ellipse at 50% 0%, #2a1d0a 0%, #1a1208 45%, #0d0a06 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#e8d4a8", fontFamily: "Georgia, serif", padding: "40px 20px" }}>
      <style>{`
        @keyframes emberRise { 0% { transform: translateY(0) translateX(0); opacity: 0; } 15% { opacity: 0.8; } 100% { transform: translateY(-90vh) translateX(30px); opacity: 0; } }
        @keyframes titleShimmer { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes crownFloat { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-10px) rotate(2deg); } }
        @keyframes raysSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes pulseGlow { 0%,100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.08); } }
        @keyframes cardRise { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .game-card { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
      `}</style>

      {/* Braises qui montent */}
      {embers.map((e, i) => (
        <div key={i} style={{ position: "absolute", bottom: 0, left: e.left, width: e.size, height: e.size, borderRadius: "50%", background: i % 2 ? "#F0C040" : "#E8704080", boxShadow: "0 0 6px #F0C040", animation: `emberRise ${e.dur} linear ${e.delay} infinite`, pointerEvents: "none" }} />
      ))}

      {/* Halo de rayons derrière le titre */}
      <div style={{ position: "absolute", top: "8%", width: 600, height: 600, maxWidth: "120vw", maxHeight: "60vh", background: "conic-gradient(from 0deg, transparent, rgba(212,168,67,0.08), transparent, rgba(212,168,67,0.08), transparent)", animation: "raysSpin 40s linear infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "10%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,168,67,0.18), transparent 70%)", animation: "pulseGlow 4s ease-in-out infinite", pointerEvents: "none" }} />

      {/* Couronne */}
      <div style={{ position: "relative", marginBottom: 10, animation: "crownFloat 5s ease-in-out infinite", opacity: entered ? 1 : 0, transition: "opacity 1s ease" }}>
        <svg width="90" height="70" viewBox="0 0 90 70" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 0 12px rgba(240,192,64,0.6))" }}>
          <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE9A0"/><stop offset="55%" stop-color="#D4A843"/><stop offset="100%" stop-color="#8B6914"/></linearGradient></defs>
          <path d="M10 55 L8 22 L26 40 L45 12 L64 40 L82 22 L80 55 Z" fill="url(#cg)" stroke="#5a4410" strokeWidth="1.5"/>
          <rect x="10" y="54" width="70" height="10" rx="2" fill="url(#cg)" stroke="#5a4410" strokeWidth="1.5"/>
          <circle cx="8" cy="20" r="5" fill="#C0392B"/><circle cx="45" cy="10" r="6" fill="#C0392B"/><circle cx="82" cy="20" r="5" fill="#C0392B"/>
          <circle cx="26" cy="58" r="3" fill="#2a7a4a"/><circle cx="45" cy="58" r="3" fill="#3a5aa0"/><circle cx="64" cy="58" r="3" fill="#2a7a4a"/>
        </svg>
      </div>

      {/* Sur-titre */}
      <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 6, textTransform: "uppercase", marginBottom: 14, fontFamily: "'Cinzel', serif", opacity: entered ? 1 : 0, transform: entered ? "translateY(0)" : "translateY(10px)", transition: "all .8s ease .2s" }}>⚜ L'univers de ⚜</div>

      {/* Titre géant avec shimmer doré */}
      <h1 style={{
        fontFamily: "'Cinzel', serif", fontSize: "clamp(38px, 9vw, 64px)", fontWeight: 900, letterSpacing: -1, lineHeight: 1, textAlign: "center", margin: "0 0 8px",
        background: "linear-gradient(90deg, #8B6914, #F0D080, #FFF6D8, #F0D080, #8B6914)", backgroundSize: "200% auto",
        WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
        animation: "titleShimmer 4s linear infinite", filter: "drop-shadow(0 2px 12px rgba(212,168,67,0.4))",
        opacity: entered ? 1 : 0, transform: entered ? "scale(1)" : "scale(0.9)", transition: "opacity 1s ease, transform 1s cubic-bezier(.2,.8,.2,1)",
      }}>CAMELOT,<br/>C'EST NUL.</h1>

      <p style={{ color: "#b89048", fontSize: 15, marginBottom: 40, fontStyle: "italic", letterSpacing: 1, opacity: entered ? 1 : 0, transition: "opacity 1s ease .5s" }}>Choisis ton aventure, ô futur bras cassé</p>

      {/* Les deux jeux */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", maxWidth: 440, position: "relative", zIndex: 2 }}>
        {[
          { id: "rpg", emoji: "🏰", titre: "La Quête du Graal", desc: "Le RPG complet. 4 chapitres, combats, romances, 6 fins et un donjon bonus aux Enfers.", badge: null, accent: "#D4A843" },
          { id: "reigns", emoji: "👑", titre: "Le Roi, c'est nul", desc: "Règne en swipant tes décisions. 80 cartes, 4 conseillers, des reliques, et meurs en bouffon.", badge: "NOUVEAU", accent: "#E87040" },
        ].map((g, i) => (
          <button key={g.id}
            className="game-card"
            onMouseEnter={() => setHover(g.id)} onMouseLeave={() => setHover(null)}
            onClick={() => setMode(g.id)}
            style={{
              display: "flex", alignItems: "center", gap: 18, textAlign: "left", width: "100%", cursor: "pointer",
              background: hover === g.id ? "linear-gradient(180deg, #2a1d0d, #1a130b)" : "linear-gradient(180deg, #1d1409, #14100a)",
              border: `1px solid ${hover === g.id ? g.accent : "rgba(212,168,67,0.25)"}`,
              borderRadius: 16, padding: "20px 22px",
              transform: hover === g.id ? "translateY(-3px) scale(1.015)" : "translateY(0)",
              boxShadow: hover === g.id ? `0 10px 30px rgba(0,0,0,0.5), 0 0 24px ${g.accent}33` : "0 4px 16px rgba(0,0,0,0.4)",
              animation: `cardRise .7s ease ${0.6 + i * 0.15}s both`,
            }}>
            <div style={{ fontSize: 44, filter: hover === g.id ? `drop-shadow(0 0 10px ${g.accent})` : "none", transition: "filter .25s" }}>{g.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 19, fontWeight: 700, marginBottom: 5, display: "flex", alignItems: "center", gap: 8 }}>
                {g.titre}
                {g.badge && <span style={{ fontSize: 9, color: "#fff", background: g.accent, padding: "2px 7px", borderRadius: 100, letterSpacing: 1 }}>{g.badge}</span>}
              </div>
              <div style={{ fontSize: 12.5, color: "#cbb68f", lineHeight: 1.5 }}>{g.desc}</div>
            </div>
            <div style={{ fontSize: 20, color: g.accent, opacity: hover === g.id ? 1 : 0.4, transition: "opacity .25s, transform .25s", transform: hover === g.id ? "translateX(3px)" : "translateX(0)" }}>▶</div>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 40, fontSize: 11, color: "#6a5a3a", textAlign: "center", letterSpacing: 1, opacity: entered ? 1 : 0, transition: "opacity 1s ease 1s" }}>⚜ Une production Camelot Studios ⚜</div>
    </div>
  );
}
