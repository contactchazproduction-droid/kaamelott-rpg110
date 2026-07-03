import { useState } from "react";
import { ACTIONS_SIEGE, calculerScoreDefense, bonusAllies } from "./story/siege";

// ============================================================
//  TABLEAU DE BORD DU SIÈGE (Chapitre 5)
//  Le joueur dispose de points d'action sur 3 jours pour faire
//  monter ses jauges de défense, puis lance l'assaut.
// ============================================================

const POINTS_TOTAL = 6; // nombre d'actions disponibles sur les 3 jours

export default function SiegePanel({ inventaire, affection, onAction, onEspionner, onLancerAssaut, etatInitial }) {
  const [jauges, setJauges] = useState(etatInitial?.jauges || { remparts: 10, troupes: 10, vivres: 10, moral: 10 });
  const [pointsUtilises, setPointsUtilises] = useState(etatInitial?.points || 0);
  const [renseignement, setRenseignement] = useState(etatInitial?.renseignement || 0);
  const [dernierMsg, setDernierMsg] = useState("");
  const [actionsLog, setActionsLog] = useState([]);

  const allies = bonusAllies(inventaire, affection);
  const pointsRestants = POINTS_TOTAL - pointsUtilises;
  const score = calculerScoreDefense(jauges);
  const jourActuel = Math.min(3, Math.floor(pointsUtilises / 2) + 1);

  const faireAction = (action) => {
    if (pointsRestants <= 0) return;

    // Espionnage : déclenche une scène narrative spéciale
    if (action.cle === "espionnage") {
      onEspionner && onEspionner({ jauges, points: pointsUtilises + 1, renseignement: renseignement + 1 });
      return;
    }

    let effet = { ...action.effet };
    // Bonus d'alliés selon l'histoire du joueur
    if (action.bonusSelonHistoire) {
      const boost = allies.length * 10;
      effet = { troupes: (effet.troupes || 0) + boost, moral: (effet.moral || 0) + Math.round(boost / 2) };
    }

    setJauges(prev => {
      const next = { ...prev };
      Object.entries(effet).forEach(([k, v]) => {
        if (k === "renseignement") setRenseignement(r => r + v);
        else next[k] = Math.min(100, (next[k] || 0) + v);
      });
      return next;
    });
    setPointsUtilises(p => p + 1);
    setDernierMsg(action.rep + (action.bonusSelonHistoire && allies.length ? ` (${allies.length} allié(s) rallié(s) !)` : ""));
    setActionsLog(prev => [...prev, action.emoji]);
  };

  const Jauge = ({ label, emoji, valeur, couleur }) => (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
        <span style={{ color: "#c8b890" }}>{emoji} {label}</span>
        <span style={{ color: couleur, fontWeight: 700 }}>{valeur}</span>
      </div>
      <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 100, overflow: "hidden" }}>
        <div style={{ width: `${valeur}%`, height: "100%", background: couleur, borderRadius: 100, transition: "width 0.5s cubic-bezier(.3,.8,.3,1)" }} />
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 540, margin: "0 auto", padding: "20px 16px 40px" }}>
      {/* En-tête */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Cinzel', serif" }}>Conseil de Défense — Jour {jourActuel}/3</div>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 24, margin: "4px 0 0" }}>Préparer le Siège</h2>
      </div>

      {/* Jauges de défense */}
      <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 12, padding: "16px 18px", marginBottom: 14 }}>
        <Jauge label="Remparts" emoji="🧱" valeur={jauges.remparts} couleur="#8a9aa8" />
        <Jauge label="Troupes" emoji="⚔️" valeur={jauges.troupes} couleur="#C0392B" />
        <Jauge label="Vivres" emoji="🍖" valeur={jauges.vivres} couleur="#D4A843" />
        <Jauge label="Moral" emoji="🍺" valeur={jauges.moral} couleur="#52C878" />
        <div style={{ borderTop: "1px solid rgba(212,168,67,0.15)", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#c8b890", fontFamily: "'Cinzel', serif" }}>Score de défense</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: score >= 75 ? "#52C878" : score >= 45 ? "#D4A843" : "#C0392B", fontFamily: "'Cinzel', serif" }}>{score}%</span>
        </div>
      </div>

      {/* Points d'action restants */}
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: "#c9a55f" }}>Actions restantes : </span>
        {Array.from({ length: POINTS_TOTAL }).map((_, i) => (
          <span key={i} style={{ fontSize: 18, opacity: i < pointsRestants ? 1 : 0.25 }}>⏳</span>
        ))}
      </div>

      {/* Dernier message */}
      {dernierMsg && (
        <div style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#e0c89a", fontStyle: "italic", textAlign: "center" }}>
          {dernierMsg}
        </div>
      )}

      {/* Actions disponibles */}
      {pointsRestants > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
          {ACTIONS_SIEGE.map(action => {
            const estEspion = action.cle === "espionnage";
            return (
              <button key={action.id} onClick={() => faireAction(action)}
                style={{ display: "flex", alignItems: "center", gap: 12, textAlign: "left", width: "100%", padding: "12px 14px", borderRadius: 10, cursor: "pointer",
                  background: estEspion ? "rgba(123,94,167,0.1)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${estEspion ? "rgba(123,94,167,0.4)" : "rgba(212,168,67,0.18)"}`, transition: "all 0.15s" }}>
                <span style={{ fontSize: 26 }}>{action.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: estEspion ? "#cbb6e0" : "#e0c89a", fontFamily: "'Cinzel', serif" }}>{action.nom}</div>
                  <div style={{ fontSize: 11.5, color: "#a89878", lineHeight: 1.4, marginTop: 2 }}>{action.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: "center", color: "#c9a55f", fontSize: 13, marginBottom: 18, fontStyle: "italic" }}>
          Les trois jours sont écoulés. La Horde va attaquer. Il est temps.
        </div>
      )}

      {/* Lancer l'assaut */}
      <button onClick={() => onLancerAssaut({ jauges, renseignement, points: pointsUtilises })}
        style={{ width: "100%", background: "linear-gradient(135deg, #C0392B, #6a1a10)", border: "none", color: "#fff", padding: "16px", borderRadius: 12, cursor: "pointer", fontSize: 15, fontWeight: 900, fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase", boxShadow: "0 4px 24px rgba(192,57,43,0.4)" }}>
        ⚔️ Affronter la Horde {pointsRestants > 0 ? `(${pointsRestants} action(s) non utilisée(s))` : ""}
      </button>

      {allies.length > 0 && (
        <div style={{ marginTop: 16, padding: "12px 14px", background: "rgba(82,200,120,0.06)", border: "1px solid rgba(82,200,120,0.2)", borderRadius: 10 }}>
          <div style={{ fontSize: 11, color: "#7BD89B", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, fontFamily: "'Cinzel', serif" }}>🤝 Alliés potentiels (selon votre aventure)</div>
          {allies.map((a, i) => (
            <div key={i} style={{ fontSize: 12, color: "#b8d8c0", marginBottom: 3 }}>• <b>{a.nom}</b> — {a.desc}</div>
          ))}
          <div style={{ fontSize: 10.5, color: "#7a9a82", marginTop: 4, fontStyle: "italic" }}>Utilisez l'action « Faire appel à vos alliés » pour les rallier.</div>
        </div>
      )}
    </div>
  );
}
