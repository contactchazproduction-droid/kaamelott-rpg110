import { useEffect, useRef, useState } from "react";

// ============================================================
//  MINI TOWER DEFENSE — LA BATAILLE DU SIÈGE (Chapitre 5)
//  Format "lignes" (façon plantes vs morts-vivants) : 4 lignes,
//  le château à gauche, la Horde déferle depuis la droite.
//  3 vagues. La préparation du siège (jauges) donne l'or de
//  départ et les PV du château. Simple, fun, ~5 minutes.
// ============================================================

const COLS = 8; // colonnes de placement (0 = près du château)
const ROWS = 4;
const TICK_MS = 420;

const DEFENSES = {
  archer: { id: "archer", nom: "Archer", emoji: "🏹", cout: 30, pv: 30, degats: 6, cooldown: 2, portee: COLS, desc: "Tire sur toute la ligne." },
  barricade: { id: "barricade", nom: "Barricade", emoji: "🧱", cout: 20, pv: 90, degats: 0, cooldown: 0, portee: 0, desc: "Bloque la Horde. Solide." },
  chaudron: { id: "chaudron", nom: "Chaudron d'huile", emoji: "🛢️", cout: 50, pv: 40, degats: 14, cooldown: 4, portee: 2, desc: "Gros dégâts, courte portée." },
  merlin: { id: "merlin", nom: "Merlin", emoji: "🔮", cout: 80, pv: 25, degats: 22, cooldown: 5, portee: COLS, desc: "Dévastateur. Rate 1 fois sur 3." },
};

const ENNEMIS = {
  cavalier: { nom: "Cavalier", emoji: "🐎", pv: 20, degats: 6, vitesse: 2, or: 8 },   // avance toutes les 2 ticks
  lancier: { nom: "Lancier", emoji: "🗡️", pv: 38, degats: 9, vitesse: 3, or: 12 },
  belier: { nom: "Bélier", emoji: "🪵", pv: 110, degats: 22, vitesse: 4, or: 25 },
  chef: { nom: "Chef de Horde", emoji: "👺", pv: 160, degats: 30, vitesse: 4, or: 50 },
};

// Composition des 3 vagues : [tick d'apparition, type]
const VAGUES = [
  { nom: "Vague 1 — Les éclaireurs", spawns: [[2,"cavalier"],[5,"cavalier"],[8,"cavalier"],[11,"cavalier"],[14,"cavalier"],[17,"cavalier"]] },
  { nom: "Vague 2 — L'avant-garde", spawns: [[2,"cavalier"],[4,"lancier"],[7,"cavalier"],[9,"lancier"],[12,"lancier"],[15,"cavalier"],[17,"lancier"],[20,"lancier"]] },
  { nom: "Vague 3 — L'assaut final", spawns: [[2,"lancier"],[4,"cavalier"],[6,"belier"],[9,"lancier"],[11,"cavalier"],[13,"lancier"],[16,"belier"],[20,"chef"]] },
];

let nextId = 1;

export default function SiegeTD({ siegeEtat, onFin, onAuto }) {
  const jauges = siegeEtat?.jauges || { remparts: 10, troupes: 10, vivres: 10, moral: 10 };
  const pvChateauMax = 60 + Math.round(jauges.remparts * 0.9); // 60→150
  const orDepart = 60 + Math.round((jauges.troupes + jauges.vivres + jauges.moral) / 2); // 60→210

  const [pvChateau, setPvChateau] = useState(pvChateauMax);
  const [or, setOr] = useState(orDepart);
  const [vague, setVague] = useState(0); // index de vague
  const [enCours, setEnCours] = useState(false); // vague en cours ?
  const [tick, setTick] = useState(0);
  const [defenses, setDefenses] = useState({}); // "r-c" -> {type, pv, cd}
  const [ennemis, setEnnemis] = useState([]); // {id, row, col(float), type, pv}
  const [selection, setSelection] = useState("archer");
  const [msg, setMsg] = useState("Placez vos défenses, puis sonnez la charge !");
  const [fini, setFini] = useState(null); // "victoire" | "defaite"
  const stateRef = useRef({});
  stateRef.current = { defenses, ennemis, pvChateau, vague, tick, enCours, fini };

  // Boucle de jeu
  useEffect(() => {
    if (!enCours || fini) return;
    const iv = setInterval(() => {
      const S = stateRef.current;
      const t = S.tick + 1;
      let newEnnemis = [...S.ennemis];
      let newDefenses = { ...S.defenses };
      let degatsChateau = 0;
      let orGagne = 0;

      // 1. Spawns de la vague
      VAGUES[S.vague].spawns.forEach(([st, type]) => {
        if (st === t) {
          newEnnemis.push({ id: nextId++, row: Math.floor(Math.random() * ROWS), col: COLS - 0.01, type, pv: ENNEMIS[type].pv });
        }
      });

      // 2. Les défenses tirent
      Object.entries(newDefenses).forEach(([key, d]) => {
        const def = DEFENSES[d.type];
        if (!def.degats) return;
        d.cd = (d.cd || 0) - 1;
        if (d.cd > 0) return;
        const [r, c] = key.split("-").map(Number);
        // cible : l'ennemi le plus proche sur la ligne, dans la portée
        const cibles = newEnnemis.filter(e => e.row === r && e.col >= c && e.col - c <= def.portee && e.pv > 0).sort((a, b) => a.col - b.col);
        if (cibles.length) {
          let dmg = def.degats;
          if (d.type === "merlin" && Math.random() < 0.33) { dmg = 0; } // Merlin rate (le gag)
          if (dmg > 0) { cibles[0].pv -= dmg; d.cd = def.cooldown; }
          else d.cd = 2; // raté : re-tente vite
        }
      });

      // 3. Or pour les morts + purge
      newEnnemis.forEach(e => { if (e.pv <= 0) orGagne += ENNEMIS[e.type].or; });
      newEnnemis = newEnnemis.filter(e => e.pv > 0);

      // 4. Les ennemis avancent ou attaquent
      newEnnemis.forEach(e => {
        const spec = ENNEMIS[e.type];
        if (t % spec.vitesse !== 0) return;
        const prochaine = Math.floor(e.col) - 1;
        const key = `${e.row}-${prochaine}`;
        if (prochaine >= 0 && newDefenses[key]) {
          // tape la défense
          newDefenses[key].pv -= spec.degats;
          if (newDefenses[key].pv <= 0) delete newDefenses[key];
        } else if (prochaine < 0) {
          // atteint le château
          degatsChateau += spec.degats;
          e.pv = 0;
        } else {
          e.col = prochaine;
        }
      });
      newEnnemis = newEnnemis.filter(e => e.pv > 0);

      // 5. Appliquer
      setTick(t);
      setEnnemis(newEnnemis);
      setDefenses(newDefenses);
      if (orGagne) setOr(o => o + orGagne);
      if (degatsChateau) {
        setPvChateau(pv => {
          const npv = Math.max(0, pv - degatsChateau);
          if (npv <= 0) { setFini("defaite"); setEnCours(false); }
          return npv;
        });
      }

      // 6. Fin de vague ?
      const dernierSpawn = Math.max(...VAGUES[S.vague].spawns.map(s => s[0]));
      if (t > dernierSpawn && newEnnemis.length === 0 && S.pvChateau - degatsChateau > 0) {
        setEnCours(false);
        if (S.vague >= VAGUES.length - 1) {
          setFini("victoire");
        } else {
          setVague(v => v + 1);
          setTick(0);
          setOr(o => o + 40); // prime de fin de vague
          setMsg(`✅ ${VAGUES[S.vague].nom} repoussée ! +40 or. Renforcez vos défenses.`);
        }
      }
    }, TICK_MS);
    return () => clearInterval(iv);
  }, [enCours, fini]);

  // Fin de partie → on remonte le résultat après un court délai
  useEffect(() => {
    if (!fini) return;
    const t = setTimeout(() => {
      if (fini === "defaite") onFin("defaite");
      else onFin(pvChateau >= pvChateauMax * 0.6 ? "triomphe" : "couteuse");
    }, 2200);
    return () => clearTimeout(t);
  }, [fini]);

  const placer = (r, c) => {
    if (enCours || fini) return; // placement uniquement entre les vagues
    const key = `${r}-${c}`;
    if (defenses[key]) { // retirer (remboursé à moitié)
      const d = DEFENSES[defenses[key].type];
      setOr(o => o + Math.floor(d.cout / 2));
      setDefenses(prev => { const n = { ...prev }; delete n[key]; return n; });
      return;
    }
    const def = DEFENSES[selection];
    if (or < def.cout) { setMsg("Pas assez d'or, mon brave."); return; }
    setOr(o => o - def.cout);
    setDefenses(prev => ({ ...prev, [key]: { type: selection, pv: def.pv, cd: 0 } }));
  };

  const lancerVague = () => {
    setMsg(`⚔️ ${VAGUES[vague].nom} !`);
    setTick(0);
    setEnCours(true);
  };

  const pctChateau = Math.round((pvChateau / pvChateauMax) * 100);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2900, backgroundImage: "linear-gradient(rgba(16,10,18,0.72), rgba(20,14,20,0.78)), url('/cinematics/siege_bataille_fond.jpg')", backgroundSize: "cover", backgroundPosition: "center", overflowY: "auto", fontFamily: "serif" }}>
      <div style={{ maxWidth: 620, margin: "0 auto", padding: "14px 10px 30px" }}>
        {/* En-tête */}
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{ fontSize: 10, color: "#c9a55f", letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Cinzel', serif" }}>La Bataille de Camelot — {VAGUES[Math.min(vague, 2)].nom}</div>
        </div>

        {/* Barre château + or */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, background: "rgba(0,0,0,0.4)", borderRadius: 10, padding: "8px 12px", border: "1px solid rgba(212,168,67,0.25)" }}>
          <span style={{ fontSize: 20 }}>🏰</span>
          <div style={{ flex: 1 }}>
            <div style={{ height: 10, background: "rgba(255,255,255,0.1)", borderRadius: 100, overflow: "hidden" }}>
              <div style={{ width: `${pctChateau}%`, height: "100%", background: pctChateau > 60 ? "#52C878" : pctChateau > 30 ? "#F0C040" : "#C0392B", borderRadius: 100, transition: "width 0.4s" }} />
            </div>
          </div>
          <span style={{ fontSize: 11, color: "#e0c89a", fontFamily: "monospace" }}>{pvChateau}/{pvChateauMax}</span>
          <span style={{ fontSize: 13, color: "#FFD700", fontWeight: 800, marginLeft: 6 }}>💰 {or}</span>
        </div>

        {/* Message */}
        <div style={{ textAlign: "center", fontSize: 12, color: "#e0c89a", fontStyle: "italic", marginBottom: 8, minHeight: 16 }}>{fini === "victoire" ? "🏆 LA HORDE EST REPOUSSÉE !" : fini === "defaite" ? "💀 Le château est tombé..." : msg}</div>

        {/* GRILLE DE BATAILLE */}
        <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: 6, border: "1px solid rgba(212,168,67,0.2)" }}>
          {Array.from({ length: ROWS }).map((_, r) => (
            <div key={r} style={{ display: "flex", gap: 3, marginBottom: 3 }}>
              {/* Château au bout de la ligne */}
              <div style={{ width: 26, height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, background: "rgba(212,168,67,0.1)", borderRadius: 4 }}>🏰</div>
              {Array.from({ length: COLS }).map((_, c) => {
                const key = `${r}-${c}`;
                const d = defenses[key];
                const ennemisIci = ennemis.filter(e => e.row === r && Math.floor(e.col) === c);
                return (
                  <div key={c} onClick={() => placer(r, c)}
                    style={{ flex: 1, height: 44, background: d ? "rgba(82,200,120,0.12)" : "rgba(255,255,255,0.03)", border: `1px solid ${d ? "rgba(82,200,120,0.35)" : "rgba(255,255,255,0.06)"}`, borderRadius: 4, cursor: enCours ? "default" : "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {d && (
                      <div style={{ textAlign: "center", lineHeight: 1 }}>
                        <div style={{ fontSize: 17 }}>{DEFENSES[d.type].emoji}</div>
                        <div style={{ height: 3, width: 20, background: "rgba(255,255,255,0.15)", borderRadius: 2, margin: "2px auto 0" }}>
                          <div style={{ height: "100%", width: `${(d.pv / DEFENSES[d.type].pv) * 100}%`, background: "#52C878", borderRadius: 2 }} />
                        </div>
                      </div>
                    )}
                    {ennemisIci.map(e => (
                      <div key={e.id} style={{ position: "absolute", right: 2, top: 2, fontSize: 17, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.8))" }}>
                        {ENNEMIS[e.type].emoji}
                        <div style={{ height: 2.5, width: 16, background: "rgba(0,0,0,0.5)", borderRadius: 2 }}>
                          <div style={{ height: "100%", width: `${(e.pv / ENNEMIS[e.type].pv) * 100}%`, background: "#C0392B", borderRadius: 2 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* BOUTIQUE DE DÉFENSES */}
        <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
          {Object.values(DEFENSES).map(def => (
            <button key={def.id} onClick={() => setSelection(def.id)} disabled={enCours}
              style={{ flex: "1 1 22%", minWidth: 120, background: selection === def.id ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.04)", border: `1px solid ${selection === def.id ? "#D4A843" : "rgba(212,168,67,0.2)"}`, borderRadius: 8, padding: "8px 6px", cursor: "pointer", textAlign: "center", opacity: enCours ? 0.5 : 1 }}>
              <div style={{ fontSize: 20 }}>{def.emoji}</div>
              <div style={{ fontSize: 11, color: "#e0c89a", fontWeight: 700 }}>{def.nom} <span style={{ color: "#FFD700" }}>💰{def.cout}</span></div>
              <div style={{ fontSize: 9, color: "#a89878", lineHeight: 1.3, marginTop: 2 }}>{def.desc}</div>
            </button>
          ))}
        </div>

        {/* ACTIONS */}
        {!enCours && !fini && (
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <button onClick={lancerVague} style={{ width: "100%", background: "linear-gradient(135deg, #C0392B, #6a1a10)", border: "none", color: "#fff", padding: "14px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 900, fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
              ⚔️ Sonner la charge (vague {vague + 1}/3)
            </button>
            <div style={{ textAlign: "center", fontSize: 10.5, color: "#9a7a5a" }}>Touchez une case pour placer « {DEFENSES[selection].nom} » · touchez une défense pour la retirer (remboursée à moitié)</div>
            {onAuto && vague === 0 && Object.keys(defenses).length === 0 && (
              <button onClick={onAuto} style={{ background: "none", border: "1px solid rgba(212,168,67,0.3)", color: "#c9a55f", padding: "10px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif" }}>
                🎖️ Laisser les capitaines gérer la bataille (résolution selon votre préparation)
              </button>
            )}
          </div>
        )}
        {enCours && <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "#c9a55f", fontStyle: "italic" }}>La bataille fait rage...</div>}
      </div>
    </div>
  );
}
