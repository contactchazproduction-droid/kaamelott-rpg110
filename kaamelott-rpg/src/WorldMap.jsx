// Carte interactive de Bretagne — hub central pour voyager entre les lieux débloqués
const LOCATIONS = [
  { id: "camelot", nom: "Camelot", scene: "hub_camelot", x: 50, y: 78, emoji: "🏰", desc: "Le château du Roi Arthur", always: true },
  { id: "village", nom: "Village de Broceli", scene: "village", x: 28, y: 60, emoji: "🏘️", desc: "Marché, taverne, forge et tournoi" },
  { id: "montagne", nom: "La Montagne", scene: "montagne", x: 72, y: 38, emoji: "⛰️", desc: "Un ermite y médite" },
  { id: "leodagan", nom: "Terres de Léodagan", scene: "terres_leodagan", x: 76, y: 70, emoji: "🛡️", desc: "Domaine fortifié, raccourci secret" },
  { id: "village_hante", nom: "Village Hanté", scene: "village_hante", x: 20, y: 35, emoji: "👻", desc: "Gloomsbury, hanté depuis 300 ans" },
  { id: "foret", nom: "Forêt de Brocéliande", scene: "foret", x: 44, y: 40, emoji: "🌲", desc: "Le druide garde le passage" },
  { id: "lac", nom: "Le Lac Sacré", scene: "lac", x: 40, y: 22, emoji: "💧", desc: "La Dame du Lac y réside", needs: "foret" },
  { id: "grotte", nom: "La Grotte du Graal", scene: "merlin_epreuve", x: 58, y: 12, emoji: "🕳️", desc: "Le Graal s'y trouverait...", needs: "lac", danger: true },
  { id: "vallee_echos", nom: "Vallée des Échos", scene: "ch2_guichet", x: 14, y: 78, emoji: "🏔️", desc: "Le SAV des Objets Sacrés", chapitre: 2 },
  { id: "caverne_rouge", nom: "Caverne Rouge", scene: "ch2_dragon_intro", x: 88, y: 45, emoji: "🐉", desc: "Le repaire du Dragon myope", chapitre: 2, danger: true },
  { id: "forge_naine", nom: "Forge des Nains", scene: "ch2_forge_intro", x: 30, y: 88, emoji: "⚒️", desc: "Les Nains forgerons, durs en affaires", chapitre: 2 },
  { id: "tour_merlin", nom: "Tour de Merlin", scene: "ch2_merlin_intro", x: 62, y: 88, emoji: "🔮", desc: "La tour du magicien le plus instable", chapitre: 2 },
];

export { LOCATIONS };

export default function WorldMap({ unlockedLocations, onTravel, currentLocation, playerPv, pvMax, onClose, canCloseMap }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 400, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "'Cinzel', serif" }}>
      <div style={{ maxWidth: 640, width: "100%", background: "#12100a", border: "2px solid rgba(212,168,67,0.4)", borderRadius: 16, padding: "20px", maxHeight: "92vh", overflow: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ color: "#D4A843", fontSize: 18, fontWeight: 900, letterSpacing: 1 }}>🗺️ Bretagne</div>
            <div style={{ color: "#c9a55f", fontSize: 11, fontStyle: "italic" }}>Choisissez votre destination</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "#cbb68f" }}>❤️ {playerPv}/{pvMax} PV</div>
            {canCloseMap && <button onClick={onClose} style={{ marginTop: 6, background: "none", border: "1px solid rgba(212,168,67,0.3)", color: "#c9a55f", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif" }}>Fermer</button>}
          </div>
        </div>

        {/* CARTE VISUELLE */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/10", background: "linear-gradient(135deg, #1a2a3a 0%, #1a3a2a 50%, #2a3a1a 100%)", borderRadius: 12, border: "1px solid rgba(212,168,67,0.2)", overflow: "hidden", marginBottom: 16 }}>
          {/* Décor : mer, reliefs */}
          <svg viewBox="0 0 100 62" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} preserveAspectRatio="none">
            <rect width="100" height="62" fill="#16241f"/>
            <path d="M0,50 Q25,45 50,50 T100,48 L100,62 L0,62 Z" fill="#1a2a3a" opacity="0.6"/>
            <circle cx="20" cy="35" r="8" fill="#1a3520" opacity="0.5"/>
            <circle cx="44" cy="40" r="10" fill="#1a3520" opacity="0.5"/>
            <polygon points="72,38 78,28 84,38" fill="#2a3548" opacity="0.6"/>
            {/* Routes reliant les lieux */}
            <g stroke="#D4A843" strokeWidth="0.4" strokeDasharray="1.5 1.5" opacity="0.3" fill="none">
              <line x1="50" y1="78" x2="28" y2="60"/>
              <line x1="28" y1="60" x2="44" y2="40"/>
              <line x1="44" y1="40" x2="40" y2="22"/>
              <line x1="40" y1="22" x2="58" y2="12"/>
              <line x1="50" y1="78" x2="76" y2="70"/>
              <line x1="44" y1="40" x2="72" y2="38"/>
              <line x1="44" y1="40" x2="20" y2="35"/>
            </g>
          </svg>

          {/* Marqueurs de lieux */}
          {LOCATIONS.map(loc => {
            const unlocked = loc.always || unlockedLocations.includes(loc.id);
            const isCurrent = currentLocation === loc.id;
            const locked = !unlocked;
            return (
              <button key={loc.id}
                onClick={() => unlocked && !isCurrent && onTravel(loc)}
                disabled={locked || isCurrent}
                title={locked ? "Lieu non découvert" : loc.desc}
                style={{
                  position: "absolute", left: `${loc.x}%`, top: `${loc.y}%`, transform: "translate(-50%, -50%)",
                  background: "none", border: "none", cursor: unlocked && !isCurrent ? "pointer" : "default",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                  opacity: locked ? 0.35 : 1, transition: "all 0.2s",
                }}
                onMouseEnter={e => { if (unlocked && !isCurrent) e.currentTarget.style.transform = "translate(-50%, -50%) scale(1.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translate(-50%, -50%) scale(1)"; }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: isCurrent ? "#D4A843" : loc.danger ? "rgba(192,57,43,0.3)" : "rgba(0,0,0,0.6)",
                  border: `2px solid ${isCurrent ? "#FFD700" : loc.danger ? "#C0392B" : "#D4A843"}`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
                  boxShadow: isCurrent ? "0 0 12px #D4A843" : "none",
                }}>
                  {locked ? "🔒" : loc.emoji}
                </div>
                <div style={{ fontSize: 8, color: isCurrent ? "#FFD700" : "#e8d4a8", fontWeight: 700, textShadow: "0 1px 3px #000", whiteSpace: "nowrap", background: "rgba(0,0,0,0.5)", padding: "1px 4px", borderRadius: 3 }}>
                  {locked ? "???" : loc.nom}
                </div>
              </button>
            );
          })}
        </div>

        {/* LISTE DES LIEUX (menu voyager) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 10, color: "#b89048", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Voyager vers</div>
          {LOCATIONS.filter(loc => loc.always || unlockedLocations.includes(loc.id)).map(loc => {
            const isCurrent = currentLocation === loc.id;
            return (
              <button key={loc.id}
                onClick={() => !isCurrent && onTravel(loc)}
                disabled={isCurrent}
                style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "10px 14px",
                  background: isCurrent ? "rgba(212,168,67,0.12)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isCurrent ? "rgba(212,168,67,0.4)" : loc.danger ? "rgba(192,57,43,0.25)" : "rgba(212,168,67,0.12)"}`,
                  borderRadius: 8, cursor: isCurrent ? "default" : "pointer", textAlign: "left",
                  fontFamily: "'Cinzel', serif", transition: "all 0.15s",
                }}
                onMouseEnter={e => { if (!isCurrent) e.currentTarget.style.background = "rgba(212,168,67,0.08)"; }}
                onMouseLeave={e => { if (!isCurrent) e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
              >
                <span style={{ fontSize: 20 }}>{loc.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: loc.danger ? "#C0392B" : "#D4A843", fontWeight: 700 }}>
                    {loc.nom} {isCurrent && <span style={{ fontSize: 10, color: "#c9a55f" }}>(vous êtes ici)</span>}
                    {loc.danger && <span style={{ fontSize: 10, color: "#C0392B" }}> ⚠️ danger</span>}
                  </div>
                  <div style={{ fontSize: 10, color: "#c9a55f" }}>{loc.desc}</div>
                </div>
                {!isCurrent && <span style={{ color: "#b89048", fontSize: 16 }}>→</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
