import { useState } from "react";
import { calculerDeniers, BOUTIQUE_ENFERS } from "./enfers-boutique";

// ============================================================
//  ÉCRAN BOUTIQUE DES ENFERS
//  S'affiche avant la descente. Le joueur voit ses deniers
//  (gagnés via ses accomplissements) et achète son équipement.
// ============================================================

export default function EnfersBoutique({ gameStats, nbSucces, chapsFinis, finsVues, onDescendre }) {
  const { total, base, details } = calculerDeniers({ gameStats, nbSucces, chapsFinis, finsVues });
  const [achats, setAchats] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  const depense = BOUTIQUE_ENFERS.filter(o => achats.includes(o.id)).reduce((s, o) => s + o.prix, 0);
  const reste = total - depense;

  const toggleAchat = (o) => {
    setAchats(prev => {
      if (prev.includes(o.id)) return prev.filter(id => id !== o.id);
      if (reste < o.prix) return prev; // pas assez de deniers
      return [...prev, o.id];
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #2a0d0d 0%, #1a0808 45%, #0d0505 100%)", color: "#e8d4a8", fontFamily: "Georgia, serif", padding: "30px 18px 40px" }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        {/* En-tête */}
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{ fontSize: 40, marginBottom: 4 }}>🔥</div>
          <div style={{ fontSize: 11, color: "#e0915a", letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Cinzel', serif" }}>Avant la descente</div>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: "#F0A850", fontSize: 26, margin: "4px 0 0", textShadow: "0 0 20px rgba(240,100,40,0.4)" }}>La Forge des Damnés</h1>
          <p style={{ fontSize: 13, color: "#c99", lineHeight: 1.5, marginTop: 10, fontStyle: "italic" }}>
            Un marchand squelette vous accueille. — « Les Enfers ne pardonnent pas aux mal-équipés. Vos exploits valent de l'or, ici. Dépensez-les bien. »
          </p>
        </div>

        {/* Bourse */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, margin: "18px 0", padding: "14px", background: "rgba(240,168,67,0.08)", border: "1px solid rgba(240,168,67,0.3)", borderRadius: 12 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: "#FFD700", fontFamily: "'Cinzel', serif" }}>💰 {reste}</div>
            <div style={{ fontSize: 10, color: "#b89048", textTransform: "uppercase", letterSpacing: 1 }}>Deniers restants</div>
          </div>
          <div style={{ width: 1, height: 36, background: "rgba(240,168,67,0.2)" }} />
          <button onClick={() => setShowDetails(s => !s)} style={{ background: "none", border: "1px solid rgba(240,168,67,0.3)", color: "#D4A843", padding: "6px 14px", borderRadius: 100, fontSize: 11, cursor: "pointer", fontFamily: "serif" }}>
            {showDetails ? "Masquer" : "D'où vient mon or ?"}
          </button>
        </div>

        {/* Détail des deniers gagnés */}
        {showDetails && (
          <div style={{ marginBottom: 18, padding: "12px 16px", background: "rgba(0,0,0,0.3)", borderRadius: 10, fontSize: 12.5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#9a8a6a", marginBottom: 5 }}><span>🎁 Pécule de base</span><span>+{base}</span></div>
            {details.filter(d => d.nombre > 0).map(d => (
              <div key={d.label} style={{ display: "flex", justifyContent: "space-between", color: "#c8b890", marginBottom: 5 }}>
                <span>{d.emoji} {d.label} ({d.nombre} × {d.parUnite})</span><span style={{ color: "#D4A843" }}>+{d.total}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(240,168,67,0.2)", marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between", fontWeight: 700, color: "#FFD700" }}>
              <span>Total gagné</span><span>💰 {total}</span>
            </div>
          </div>
        )}

        {/* Boutique */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {BOUTIQUE_ENFERS.map(o => {
            const achete = achats.includes(o.id);
            const tropCher = !achete && reste < o.prix;
            return (
              <button key={o.id} onClick={() => toggleAchat(o)} disabled={tropCher}
                style={{
                  display: "flex", alignItems: "center", gap: 12, textAlign: "left", width: "100%",
                  padding: "12px 14px", borderRadius: 10, cursor: tropCher ? "not-allowed" : "pointer",
                  background: achete ? "rgba(82,200,120,0.12)" : tropCher ? "rgba(255,255,255,0.015)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${achete ? "rgba(82,200,120,0.5)" : o.type === "legendaire" ? "rgba(212,168,67,0.5)" : "rgba(240,168,67,0.18)"}`,
                  opacity: tropCher ? 0.45 : 1, transition: "all 0.15s",
                }}>
                <span style={{ fontSize: 28, filter: achete ? "none" : "saturate(0.85)" }}>{o.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: o.type === "legendaire" ? "#F0D080" : "#e0c89a", fontFamily: "'Cinzel', serif" }}>
                    {o.nom} {achete && <span style={{ color: "#52C878", fontSize: 12 }}>✓ acheté</span>}
                  </div>
                  <div style={{ fontSize: 11.5, color: "#a89878", lineHeight: 1.4, marginTop: 2 }}>{o.desc}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: achete ? "#52C878" : tropCher ? "#8a6a4a" : "#FFD700", whiteSpace: "nowrap" }}>💰 {o.prix}</div>
              </button>
            );
          })}
        </div>

        {/* Descendre */}
        <button onClick={() => onDescendre(achats)} style={{ width: "100%", background: "linear-gradient(135deg, #C0392B, #6a1a10)", border: "none", color: "#fff", padding: "16px", borderRadius: 12, cursor: "pointer", fontSize: 16, fontWeight: 900, fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase", boxShadow: "0 4px 24px rgba(192,57,43,0.4)" }}>
          🔥 Descendre aux Enfers
        </button>
        <div style={{ textAlign: "center", fontSize: 11, color: "#8a6a5a", marginTop: 10, fontStyle: "italic" }}>
          {achats.length === 0 ? "Tu peux descendre les mains nues... courage." : `${achats.length} objet(s) en poche. Que les damnés tremblent.`}
        </div>
      </div>
    </div>
  );
}
