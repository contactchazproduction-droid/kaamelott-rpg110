import { useState, useRef, useEffect } from "react";

// ============================================================
//  CAMELOT, C'EST NUL — LE TRÔNE (mode Reigns-like)
//  Tu règnes en swipant des cartes. 4 jauges incarnées par
//  des personnages. Une jauge à 0 ou au max = mort.
//  Lignée : un nouvel héritier hérite à chaque mort.
//  Score : années de règne cumulées sur toute la lignée.
// ============================================================

// Les 4 jauges, incarnées par nos personnages
const JAUGES = {
  eglise:  { nom: "Merlan le Frit",   role: "Le Clergé",  emoji: "⛪", color: "#C9A0DC" },
  armee:   { nom: "Gontran",          role: "L'Armée",    emoji: "🪖", color: "#C0392B" },
  peuple:  { nom: "Bertille",         role: "Le Peuple",  emoji: "👥", color: "#52A86B" },
  incomp:  { nom: "Persil le Val",    role: "Incompréhension", emoji: "🤷", color: "#D4A843" },
};
const CLES = ["eglise", "armee", "peuple", "incomp"];

// Morts parodiques selon la jauge et l'extrême (0 = vide, 100 = plein)
const MORTS = {
  eglise:   { bas: "Merlan le Frit vous déclare hérétique. Vous finissez sur un bûcher, en marmonnant que vous aviez pourtant été sympa.",
              haut: "Le clergé a tellement de pouvoir qu'on vous remplace par une relique. Une vraie. Un fémur. Le peuple ne voit pas la différence." },
  armee:    { bas: "L'armée déserte. Le premier voisin venu envahit le royaume pendant votre sieste.",
              haut: "Gontran, gonflé à bloc, fait un coup d'État « pour le bien du royaume ». Vous finissez aux oubliettes, lui sur le trône (il perdra tout en deux semaines)." },
  peuple:   { bas: "Le peuple se révolte. On vous court après avec des fourches. Vous courez moins vite qu'eux.",
              haut: "Le peuple vous adore tellement qu'il ne fait plus rien. Personne ne cultive, personne ne paie l'impôt. Vous mourez de faim, très aimé." },
  incomp:   { bas: "Le royaume est devenu si logique et organisé que tout le monde vous trouve suspect. On vous destitue pour « comportement anormalement compétent ».",
              haut: "Plus personne ne comprend rien à rien. Les ordres se perdent, les routes mènent nulle part, on a oublié comment ouvrir les portes. Le royaume sombre dans l'absurde total." },
};

// Prénoms d'héritiers (souvent pires que le précédent)
const HERITIERS = [
  { nom: "Robert Ier", desc: "qui croit que gouverner, c'est comme garder des moutons." },
  { nom: "Mathilde la Distraite", desc: "qui a déjà oublié qu'elle était reine." },
  { nom: "Eudes le Bref", desc: "couronné par erreur, mais bon, c'est fait." },
  { nom: "Gisèle II", desc: "qui ne voulait pas du trône mais personne d'autre ne s'est porté volontaire." },
  { nom: "Thibault le Mou", desc: "dont la principale qualité est d'être encore en vie." },
  { nom: "Adélaïde la Bruyante", desc: "qui compte régner à coups de hurlements." },
  { nom: "Gontran Jr.", desc: "aucun lien avec le maréchal. Enfin, peut-être." },
  { nom: "Côme le Vague", desc: "qui n'a pas d'avis sur grand-chose." },
];

// LE DECK DE CARTES
// effets: variation de chaque jauge selon le choix (gauche=non / droite=oui)
// Valeurs typiques : -20 à +20
const CARTES = [
  {
    perso: "armee", emoji: "🪖", nom: "Maréchal Gontran",
    texte: "Sire ! Le royaume voisin nous a regardés de travers. On les attaque ?",
    gauche: { label: "Non, on respire", eff: { armee: -12, peuple: +8, incomp: +5 } },
    droite: { label: "On les attaque", eff: { armee: +14, peuple: -8, eglise: -5 } },
  },
  {
    perso: "eglise", emoji: "⛪", nom: "Merlan le Frit",
    texte: "Mon roi, il nous faut une grande cathédrale. Pour... la gloire divine. Et un peu pour moi.",
    gauche: { label: "Pas les moyens", eff: { eglise: -14, peuple: +6 } },
    droite: { label: "Qu'on la bâtisse", eff: { eglise: +15, peuple: -10, incomp: +4 } },
  },
  {
    perso: "peuple", emoji: "👥", nom: "Bertille la Bouseuse",
    texte: "Les impôts nous étranglent, Sire ! On peut plus se payer un navet !",
    gauche: { label: "Baisser l'impôt", eff: { peuple: +14, armee: -8, eglise: -6 } },
    droite: { label: "C'est comme ça", eff: { peuple: -14, armee: +5 } },
  },
  {
    perso: "incomp", emoji: "🤷", nom: "Persil le Val",
    texte: "Sire, j'ai une question. C'est quoi, en fait, un roi ? Genre... concrètement ?",
    gauche: { label: "Lui expliquer", eff: { incomp: -12, peuple: +4 } },
    droite: { label: "Faire semblant aussi", eff: { incomp: +14, eglise: +3 } },
  },
  {
    perso: "eglise", emoji: "⛪", nom: "Merlan le Frit",
    texte: "Une comète a été vue dans le ciel. C'est un présage ! Du bien ? Du mal ? Aucune idée, mais c'est un présage.",
    gauche: { label: "On ignore", eff: { eglise: -10, incomp: +6 } },
    droite: { label: "Journée de prière", eff: { eglise: +12, peuple: -5, incomp: +8 } },
  },
  {
    perso: "armee", emoji: "🪖", nom: "Maréchal Gontran",
    texte: "J'ai inventé une nouvelle arme : la catapulte à fromage. C'est cher, mais ça pue terriblement.",
    gauche: { label: "Non merci", eff: { armee: -8, incomp: +4 } },
    droite: { label: "Génial, finance !", eff: { armee: +10, peuple: -6, incomp: +6 } },
  },
  {
    perso: "peuple", emoji: "👥", nom: "Bertille la Bouseuse",
    texte: "On veut une fête ! Ça fait trois ans qu'on a pas dansé autour d'un feu en buvant de la cervoise.",
    gauche: { label: "Pas le moment", eff: { peuple: -10, armee: +4 } },
    droite: { label: "Que la fête commence", eff: { peuple: +14, eglise: -6, incomp: +5 } },
  },
  {
    perso: "incomp", emoji: "🤷", nom: "Persil le Val",
    texte: "J'ai apporté un cadeau pour vous : ce caillou. Il s'appelle Gérard. Soyez gentil avec lui.",
    gauche: { label: "Refuser poliment", eff: { incomp: -8, peuple: -4 } },
    droite: { label: "Accueillir Gérard", eff: { incomp: +12, peuple: +6 } },
  },
  {
    perso: "eglise", emoji: "⛪", nom: "Merlan le Frit",
    texte: "Le druide du village pratique une magie... concurrente. Je veux dire, païenne. Je veux dire, mauvaise.",
    gauche: { label: "Laisser tranquille", eff: { eglise: -10, peuple: +6, incomp: +4 } },
    droite: { label: "L'interdire", eff: { eglise: +12, peuple: -8 } },
  },
  {
    perso: "armee", emoji: "🪖", nom: "Maréchal Gontran",
    texte: "Mes soldats s'ennuient. Un soldat qui s'ennuie, ça fait des bêtises. On organise un tournoi ?",
    gauche: { label: "Trop dangereux", eff: { armee: -8, peuple: +4 } },
    droite: { label: "Grand tournoi !", eff: { armee: +12, peuple: +6, eglise: -4 } },
  },
  {
    perso: "peuple", emoji: "👥", nom: "Bertille la Bouseuse",
    texte: "Y'a un dragon qui squatte la colline. Il fait rien de mal mais il fait peur aux vaches. Le lait tourne.",
    gauche: { label: "On cohabite", eff: { peuple: -6, incomp: +8 } },
    droite: { label: "Envoyer l'armée", eff: { armee: +8, peuple: +6, eglise: -4 } },
  },
  {
    perso: "incomp", emoji: "🤷", nom: "Persil le Val",
    texte: "Sire, je crois que j'ai perdu le royaume. Enfin, la carte du royaume. Enfin, je sais plus où on est.",
    gauche: { label: "Le rassurer", eff: { incomp: -10, peuple: +4 } },
    droite: { label: "Paniquer avec lui", eff: { incomp: +14, armee: -5 } },
  },
];

function clamp(v) { return Math.max(0, Math.min(100, v)); }

export default function CamelotReigns({ onQuit }) {
  const [stats, setStats] = useState({ eglise: 50, armee: 50, peuple: 50, incomp: 40 });
  const [carte, setCarte] = useState(() => CARTES[Math.floor(Math.random() * CARTES.length)]);
  const [annees, setAnnees] = useState(0);          // années du roi actuel
  const [anneesTotal, setAnneesTotal] = useState(0); // cumul lignée
  const [roiIdx, setRoiIdx] = useState(0);
  const [roi, setRoi] = useState({ nom: "Vous", desc: "le premier de la lignée. Que Dieu nous aide." });
  const [mort, setMort] = useState(null);   // { texte } si game over du roi
  const [drag, setDrag] = useState(0);      // décalage horizontal de la carte
  const [preview, setPreview] = useState(null); // "gauche" | "droite" pour montrer l'impact
  const startX = useRef(null);

  const choixCourant = preview === "gauche" ? carte.gauche : preview === "droite" ? carte.droite : null;

  const piocherCarte = () => {
    setCarte(CARTES[Math.floor(Math.random() * CARTES.length)]);
  };

  const appliquer = (sens) => {
    const choix = sens === "gauche" ? carte.gauche : carte.droite;
    const next = { ...stats };
    Object.entries(choix.eff).forEach(([k, v]) => { next[k] = clamp((next[k] || 50) + v); });

    // Vérifier les morts
    let causeMort = null;
    for (const k of CLES) {
      if (next[k] <= 0) causeMort = MORTS[k].bas;
      else if (next[k] >= 100) causeMort = MORTS[k].haut;
      if (causeMort) break;
    }

    setStats(next);
    setDrag(0); setPreview(null);

    if (causeMort) {
      const reignFinal = annees + 1;
      setAnneesTotal(t => t + reignFinal);
      setAnnees(reignFinal);
      setTimeout(() => setMort({ texte: causeMort }), 350);
    } else {
      setAnnees(a => a + 1);
      setTimeout(piocherCarte, 120);
    }
  };

  // Roi suivant (lignée)
  const roiSuivant = () => {
    const h = HERITIERS[roiIdx % HERITIERS.length];
    setRoi(h);
    setRoiIdx(i => i + 1);
    setStats({ eglise: 50, armee: 50, peuple: 50, incomp: 40 });
    setAnnees(0);
    setMort(null);
    piocherCarte();
  };

  // Drag tactile / souris
  const onDown = (x) => { startX.current = x; };
  const onMove = (x) => {
    if (startX.current == null) return;
    const d = x - startX.current;
    setDrag(d);
    setPreview(d > 40 ? "droite" : d < -40 ? "gauche" : null);
  };
  const onUp = () => {
    if (startX.current == null) return;
    if (drag > 90) appliquer("droite");
    else if (drag < -90) appliquer("gauche");
    else { setDrag(0); setPreview(null); }
    startX.current = null;
  };

  // ---- ÉCRAN DE MORT ----
  if (mort) {
    return (
      <div className="parchment-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" }}>
        <div className="parchment-panel" style={{ maxWidth: 460, width: "100%", borderRadius: 14, border: "1px solid rgba(212,168,67,0.3)", padding: 30 }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>💀</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", color: "#C0392B", fontSize: 22, marginBottom: 16, letterSpacing: 1 }}>Fin du règne</h2>
          <p style={{ color: "#e8d4a8", fontSize: 15, lineHeight: 1.7, fontFamily: "serif", fontStyle: "italic", marginBottom: 20 }}>{mort.texte}</p>
          <div style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 10, padding: 16, marginBottom: 22 }}>
            <div style={{ color: "#cbb68f", fontSize: 13, marginBottom: 6 }}>{roi.nom} a régné <strong style={{ color: "#F0D080" }}>{annees} ans</strong></div>
            <div style={{ color: "#D4A843", fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif" }}>👑 Lignée : {anneesTotal} années de règne cumulées</div>
          </div>
          <button onClick={roiSuivant} style={{ width: "100%", background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "14px", borderRadius: 8, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>
            Couronner l'héritier ▶
          </button>
          <button onClick={onQuit} style={{ width: "100%", background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#8a7a5a", padding: "10px", borderRadius: 8, fontSize: 12, cursor: "pointer", fontFamily: "serif" }}>
            Retour au menu
          </button>
        </div>
      </div>
    );
  }

  // ---- ÉCRAN DE JEU ----
  const rot = drag / 18;
  return (
    <div className="parchment-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px", userSelect: "none" }}>
      {/* En-tête : jauges */}
      <div style={{ width: "100%", maxWidth: 460, marginBottom: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <button onClick={onQuit} style={{ background: "none", border: "none", color: "#8a7a5a", fontSize: 13, cursor: "pointer", fontFamily: "serif" }}>‹ Menu</button>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 14, fontWeight: 700 }}>{roi.nom}</div>
            <div style={{ color: "#8a7a5a", fontSize: 10 }}>An {annees} du règne · Lignée : {anneesTotal} ans</div>
          </div>
          <div style={{ width: 40 }} />
        </div>
        {/* Les 4 jauges */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          {CLES.map(k => {
            const j = JAUGES[k];
            const v = stats[k];
            const danger = v <= 20 || v >= 80;
            const surligne = choixCourant && choixCourant.eff[k] != null;
            return (
              <div key={k} style={{ flex: 1, textAlign: "center", opacity: surligne || !choixCourant ? 1 : 0.5, transition: "opacity 0.15s" }}>
                <div style={{ fontSize: 20, filter: danger ? "drop-shadow(0 0 5px #C0392B)" : "none" }}>{j.emoji}</div>
                <div style={{ height: 6, background: "rgba(0,0,0,0.4)", borderRadius: 100, marginTop: 4, overflow: "hidden", border: danger ? "1px solid rgba(192,57,43,0.6)" : "1px solid rgba(212,168,67,0.15)" }}>
                  <div style={{ width: `${v}%`, height: "100%", background: j.color, transition: "width 0.4s ease", borderRadius: 100 }} />
                </div>
                {surligne && (
                  <div style={{ fontSize: 10, fontWeight: 700, marginTop: 2, color: choixCourant.eff[k] > 0 ? "#52C878" : "#E84040" }}>
                    {choixCourant.eff[k] > 0 ? "▲" : "▼"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* La carte */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%", maxWidth: 460, position: "relative" }}>
        {/* Indices gauche / droite */}
        <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", color: preview === "gauche" ? "#F0D080" : "#5a4a2a", fontSize: 12, fontWeight: 700, fontFamily: "'Cinzel', serif", maxWidth: 70, textAlign: "center", transition: "color 0.15s" }}>
          ‹ {carte.gauche.label}
        </div>
        <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", color: preview === "droite" ? "#F0D080" : "#5a4a2a", fontSize: 12, fontWeight: 700, fontFamily: "'Cinzel', serif", maxWidth: 70, textAlign: "center", transition: "color 0.15s" }}>
          {carte.droite.label} ›
        </div>

        <div
          onMouseDown={e => onDown(e.clientX)}
          onMouseMove={e => onMove(e.clientX)}
          onMouseUp={onUp}
          onMouseLeave={onUp}
          onTouchStart={e => onDown(e.touches[0].clientX)}
          onTouchMove={e => onMove(e.touches[0].clientX)}
          onTouchEnd={onUp}
          className="parchment-card"
          style={{
            width: 250, minHeight: 320, background: "#1a1208", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 16,
            boxShadow: `0 10px 40px rgba(0,0,0,0.6), 0 0 ${Math.abs(drag) / 4}px ${preview === "droite" ? "rgba(82,200,120,0.4)" : preview === "gauche" ? "rgba(232,64,64,0.4)" : "transparent"}`,
            transform: `translateX(${drag}px) rotate(${rot}deg)`, transition: startX.current == null ? "transform 0.3s ease" : "none",
            cursor: "grab", padding: 22, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 10 }}>{carte.emoji}</div>
          <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 15, fontWeight: 700, marginBottom: 16 }}>{carte.nom}</div>
          <p style={{ color: "#e8d4a8", fontSize: 15, lineHeight: 1.6, fontFamily: "serif", fontStyle: "italic" }}>« {carte.texte} »</p>
        </div>
      </div>

      {/* Boutons (alternative au swipe) */}
      <div style={{ display: "flex", gap: 12, width: "100%", maxWidth: 460, marginTop: 8 }}>
        <button onClick={() => appliquer("gauche")}
          onMouseEnter={() => setPreview("gauche")} onMouseLeave={() => setPreview(null)}
          style={{ flex: 1, background: "rgba(192,57,43,0.12)", border: "1px solid rgba(192,57,43,0.35)", color: "#e0b0a0", padding: "14px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontFamily: "serif", fontWeight: 600 }}>
          ‹ {carte.gauche.label}
        </button>
        <button onClick={() => appliquer("droite")}
          onMouseEnter={() => setPreview("droite")} onMouseLeave={() => setPreview(null)}
          style={{ flex: 1, background: "rgba(82,168,107,0.12)", border: "1px solid rgba(82,168,107,0.35)", color: "#b0d8c0", padding: "14px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontFamily: "serif", fontWeight: 600 }}>
          {carte.droite.label} ›
        </button>
      </div>
      <div style={{ color: "#5a4a2a", fontSize: 11, marginTop: 10, fontStyle: "italic" }}>Glisse la carte ou utilise les boutons</div>
    </div>
  );
}
