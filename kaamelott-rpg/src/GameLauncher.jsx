import { useState } from "react";
import CamelotRPG from "./App";
import CamelotReigns from "./CamelotReigns";

// ============================================================
//  MENU D'ACCUEIL — choisit entre les deux jeux Camelot
//  1. La Quête du Graal (le RPG d'origine)
//  2. Le Trône (le mode Reigns-like)
// ============================================================

export default function GameLauncher() {
  const [jeu, setJeu] = useState(null); // null = menu, "rpg" | "reigns"

  if (jeu === "rpg") return <CamelotRPG />;
  if (jeu === "reigns") return <CamelotReigns onQuit={() => setJeu(null)} />;

  return (
    <div className="parchment-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" }}>
      <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 4, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Une production Camelot Studios</div>
      <h1 className="glow-anim" style={{ fontFamily: "'Cinzel', serif", fontSize: 42, fontWeight: 900, color: "#D4A843", letterSpacing: -1, lineHeight: 1.05, marginBottom: 6, animation: "glow 3s infinite" }}>CAMELOT, C'EST NUL.</h1>
      <p style={{ color: "#cbb68f", fontSize: 14, fontStyle: "italic", marginBottom: 40 }}>Choisis ton aventure.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", maxWidth: 380 }}>
        {/* Jeu 1 : le RPG */}
        <button onClick={() => setJeu("rpg")} className="parchment-panel" style={{ border: "1px solid rgba(212,168,67,0.3)", borderRadius: 14, padding: "22px 20px", cursor: "pointer", textAlign: "left", color: "#e0c89a", transition: "all 0.15s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,168,67,0.7)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(212,168,67,0.3)"; }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 38 }}>⚔️</div>
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>La Quête du Graal</div>
              <div style={{ fontSize: 12, color: "#cbb68f", lineHeight: 1.5 }}>Le RPG original. 4 chapitres, combats, romances, un Graal qui fuit. L'aventure complète.</div>
            </div>
          </div>
        </button>

        {/* Jeu 2 : Reigns-like */}
        <button onClick={() => setJeu("reigns")} className="parchment-panel" style={{ border: "1px solid rgba(212,168,67,0.3)", borderRadius: 14, padding: "22px 20px", cursor: "pointer", textAlign: "left", color: "#e0c89a", transition: "all 0.15s", position: "relative" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,168,67,0.7)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(212,168,67,0.3)"; }}>
          <div style={{ position: "absolute", top: 10, right: 10, fontSize: 9, color: "#0d0a06", background: "#D4A843", padding: "2px 8px", borderRadius: 100, fontWeight: 700, letterSpacing: 1, fontFamily: "'Cinzel', serif" }}>NOUVEAU</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 38 }}>👑</div>
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Le Trône</div>
              <div style={{ fontSize: 12, color: "#cbb68f", lineHeight: 1.5 }}>Règne en swipant des cartes. Garde tes conseillers contents... ou meurs. Jusqu'où ira ta lignée ?</div>
            </div>
          </div>
        </button>
      </div>

      <div style={{ color: "#5a4a2a", fontSize: 11, marginTop: 32, fontStyle: "italic" }}>Deux jeux, un royaume également nul.</div>
    </div>
  );
}
