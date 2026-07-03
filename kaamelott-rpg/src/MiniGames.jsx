import { useState, useEffect, useRef } from "react";
import { SFX } from "./Sounds";

// ============================================================
//  MINI-JEUX — "Camelot, c'est nul."
//  1. Les dés à la Perceval (règles absurdes)
//  2. Le Bonneteau (retrouve la coupe)
//  3. Le Concours de bouffe avec Karadoc
//  4. Les énigmes de Merlin (devinettes absurdes, ton Kassos soft)
// ============================================================

const card = { background: "#1d1409", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 12, padding: 24, maxWidth: 460, width: "100%", boxShadow: "0 8px 30px rgba(0,0,0,0.6)" };
const btn = { background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#1a140c", padding: "12px 22px", borderRadius: 6, cursor: "pointer", fontWeight: 800, fontFamily: "'Cinzel', serif", letterSpacing: 1, fontSize: 13 };
const btnGhost = { background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.35)", color: "#D4A843", padding: "10px 18px", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontFamily: "'Cinzel', serif", fontSize: 12 };

function Overlay({ children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      {children}
    </div>
  );
}

// ====================== 1. DÉS À LA PERCEVAL ======================
function DesPerceval({ onClose, onResult }) {
  const [phase, setPhase] = useState("intro"); // intro, regles, jeu, fin
  const [d1, setD1] = useState(1);
  const [d2, setD2] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [verdict, setVerdict] = useState(null);
  const [gagne, setGagne] = useState(false);

  // Règles totalement absurdes, à la Perceval (le Sloubi, le Pelloche...)
  const evaluerLancer = (a, b) => {
    const somme = a + b;
    // Logique volontairement incompréhensible et comique
    if (a === b && a === 3) return { ok: true, nom: "LE SLOUBI TRIPLE !", desc: "Perceval explose de joie. Vous ne comprenez pas pourquoi. Lui non plus." };
    if (a === 6 && b === 1) return { ok: true, nom: "LA PELLOCHE INVERSÉE", desc: "— Ça, c'est une Pelloche ! La vraie ! Pas la fausse de l'année dernière." };
    if (somme === 7) return { ok: false, nom: "LE CONTRE-SLOUBI", desc: "— Ah non, 7 c'est le Contre-Sloubi. Vous perdez. Enfin... je crois. Faut vérifier dans le livre." };
    if (a === b) return { ok: true, nom: "UN DOUBLE FROMAGE", desc: "— Double ! Ça vaut des points au Sloubi. Beaucoup de points. Ou pas. J'ai un doute." };
    if (somme >= 10) return { ok: true, nom: "LA GRANDE OYE", desc: "— La Grande Oye ! Mon grand-père gagnait toujours avec ça. Il trichait, mais bon." };
    if (somme <= 4) return { ok: false, nom: "LE PETIT BÉCOT", desc: "— Le Petit Bécot... c'est pas terrible ça. Faut relancer. Ou pas. Les règles sont floues." };
    return { ok: Math.random() > 0.5, nom: "UN LANCER NORMAL", desc: "— Alors là, normalement, ça dépend de la lune. On va dire que ça passe. Ou pas." };
  };

  const lancer = () => {
    setRolling(true);
    SFX.dice();
    let ticks = 0;
    const iv = setInterval(() => {
      setD1(1 + Math.floor(Math.random() * 6));
      setD2(1 + Math.floor(Math.random() * 6));
      ticks++;
      if (ticks > 10) {
        clearInterval(iv);
        const a = 1 + Math.floor(Math.random() * 6);
        const b = 1 + Math.floor(Math.random() * 6);
        setD1(a); setD2(b);
        const res = evaluerLancer(a, b);
        setVerdict(res);
        setGagne(res.ok);
        setRolling(false);
        setPhase("fin");
        if (res.ok) SFX.good(); else SFX.evil();
      }
    }, 80);
  };

  const pip = (n) => {
    const dots = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n] || [4];
    return (
      <div style={{ width: 56, height: 56, background: "#f0e8d8", borderRadius: 10, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "repeat(3,1fr)", padding: 6, gap: 2, boxShadow: "0 3px 8px rgba(0,0,0,0.4)" }}>
        {[...Array(9)].map((_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            {dots.includes(i) && <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#2a1d10" }} />}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Overlay>
      <div style={card}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18, marginBottom: 4, textAlign: "center" }}>🎲 Le Jeu de Dés de Perceval</h2>
        {phase === "intro" && (
          <>
            <p style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>
              Perceval vous tend deux dés avec un grand sourire.<br />
              — On va jouer au Sloubi ! C'est très simple. Bon, après, faut connaître les règles. Et moi je les connais. Enfin, à peu près. Allez, lancez !
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btn} onClick={() => setPhase("jeu")}>Jouer au Sloubi</button>
              <button style={btnGhost} onClick={onClose}>Pas le temps</button>
            </div>
          </>
        )}
        {(phase === "jeu" || phase === "fin") && (
          <>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", margin: "24px 0" }}>
              {pip(d1)}{pip(d2)}
            </div>
            {phase === "jeu" && (
              <div style={{ textAlign: "center" }}>
                <button style={btn} onClick={lancer} disabled={rolling}>{rolling ? "..." : "🎲 Lancer les dés"}</button>
              </div>
            )}
            {phase === "fin" && verdict && (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cinzel', serif", color: gagne ? "#52C878" : "#C0392B", fontSize: 18, fontWeight: 900, marginBottom: 8 }}>{verdict.nom}</div>
                <p style={{ color: "#cbb68f", fontSize: 13, lineHeight: 1.6, marginBottom: 8, fontStyle: "italic" }}>{verdict.desc}</p>
                <p style={{ color: gagne ? "#52C878" : "#C0392B", fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
                  {gagne ? "🏆 Vous avez gagné ! (même si vous ne savez pas comment)" : "💀 Vous avez perdu ! (même si vous ne savez pas pourquoi)"}
                </p>
                <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                  <button style={btnGhost} onClick={() => { setPhase("jeu"); setVerdict(null); }}>Rejouer</button>
                  <button style={btn} onClick={() => onResult(gagne)}>Terminer</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Overlay>
  );
}

// ====================== 2. BONNETEAU ======================
function Bonneteau({ onClose, onResult }) {
  const [phase, setPhase] = useState("intro"); // intro, melange, choix, fin
  // slots[g] = position visuelle (0,1,2) du gobelet g. La coupe est toujours sous le gobelet 0.
  const [slots, setSlots] = useState([0, 1, 2]);
  const [revele, setRevele] = useState(false);
  const [choisi, setChoisi] = useState(null);
  const [gagne, setGagne] = useState(false);
  const [vitesse, setVitesse] = useState(420);
  const timers = useRef([]);

  const POS_X = [0, 96, 192]; // positions horizontales en px

  const clearTimers = () => { timers.current.forEach(t => clearTimeout(t)); timers.current = []; };
  useEffect(() => () => clearTimers(), []);

  const demarrer = () => {
    clearTimers();
    setPhase("melange");
    setRevele(true);
    setChoisi(null);
    setSlots([0, 1, 2]);
    // Montrer la coupe 1.4s, puis enchaîner des échanges visibles
    timers.current.push(setTimeout(() => {
      setRevele(false);
      const nbEchanges = 6 + Math.floor(Math.random() * 4); // 6 à 9 échanges
      let cur = [0, 1, 2];
      for (let k = 0; k < nbEchanges; k++) {
        timers.current.push(setTimeout(() => {
          // Choisir deux positions visuelles à permuter
          const a = Math.floor(Math.random() * 3);
          let b = Math.floor(Math.random() * 3);
          while (b === a) b = Math.floor(Math.random() * 3);
          cur = cur.map(p => p === a ? b : (p === b ? a : p));
          setSlots([...cur]);
          SFX.click && SFX.click();
          if (k === nbEchanges - 1) {
            timers.current.push(setTimeout(() => setPhase("choix"), 480));
          }
        }, 500 + k * 480));
      }
    }, 1400));
  };

  const choisir = (visualPos) => {
    if (phase !== "choix") return;
    setChoisi(visualPos);
    const win = slots[0] === visualPos; // le gobelet 0 (avec la coupe) est-il à la position cliquée ?
    setGagne(win);
    setRevele(true);
    setPhase("fin");
    if (win) SFX.good(); else SFX.evil();
  };

  return (
    <Overlay>
      <div style={card}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18, marginBottom: 4, textAlign: "center" }}>🥤 Le Bonneteau</h2>
        {phase === "intro" && (
          <>
            <p style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>
              Un bonimenteur louche pose trois gobelets sur un tonneau.<br />
              — Suivez bien la coupe des yeux, noble chevalier ! Si vous la retrouvez, vous gagnez. Sinon... eh bien, vous perdez. C'est le principe.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btn} onClick={demarrer}>Tenter ma chance</button>
              <button style={btnGhost} onClick={onClose}>Filer discrètement</button>
            </div>
          </>
        )}
        {(phase === "melange" || phase === "choix" || phase === "fin") && (
          <>
            <p style={{ color: "#cbb68f", fontSize: 13, textAlign: "center", marginBottom: 18, fontStyle: "italic", minHeight: 20 }}>
              {phase === "melange" && (revele ? "👀 Mémorisez bien la coupe..." : "Suivez la coupe des yeux !")}
              {phase === "choix" && "Où est la coupe ? Cliquez un gobelet !"}
              {phase === "fin" && (gagne ? "🏆 Bien vu !" : "💀 Raté ! Le bonimenteur ricane.")}
            </p>
            <div style={{ position: "relative", height: 100, width: 272, margin: "10px auto 24px" }}>
              {[0, 1, 2].map(gobelet => {
                const visualPos = slots[gobelet];
                const aLaCoupe = gobelet === 0;
                const montrer = revele && aLaCoupe;
                const souleve = revele && aLaCoupe; // on soulève le gobelet qui cache la coupe quand on révèle
                return (
                  <div key={gobelet} onClick={() => choisir(visualPos)}
                    style={{ position: "absolute", left: POS_X[visualPos], top: 0, width: 80, textAlign: "center", cursor: phase === "choix" ? "pointer" : "default", transition: "left 0.45s cubic-bezier(0.45,0,0.55,1)" }}>
                    {/* la coupe (visible si on soulève le gobelet) */}
                    {montrer && <div style={{ position: "absolute", top: 18, left: 0, right: 0, fontSize: 36 }}>🏆</div>}
                    {/* le gobelet */}
                    <div style={{ fontSize: 54, transform: souleve ? "translateY(-26px)" : (choisi === visualPos ? "translateY(-10px)" : "none"), transition: "transform 0.4s", filter: phase === "choix" ? "drop-shadow(0 0 6px rgba(212,168,67,0.4))" : "none" }}>
                      🥤
                    </div>
                  </div>
                );
              })}
            </div>
            {phase === "fin" && (
              <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <button style={btnGhost} onClick={demarrer}>Rejouer</button>
                <button style={btn} onClick={() => onResult(gagne)}>Terminer</button>
              </div>
            )}
          </>
        )}
      </div>
    </Overlay>
  );
}

// ====================== 3. CONCOURS DE BOUFFE KARADOC (3 manches) ======================
function ConcoursKaradoc({ onClose, onResult }) {
  const [phase, setPhase] = useState("intro"); // intro, jeu, manche_fin, fin
  const [joueur, setJoueur] = useState(0);
  const [karadoc, setKaradoc] = useState(0);
  const [temps, setTemps] = useState(8);
  const [manche, setManche] = useState(1);
  const [victoires, setVictoires] = useState(0); // manches gagnées par le joueur
  const [gagne, setGagne] = useState(false);
  const [dernierResultat, setDernierResultat] = useState(null);
  const tRef = useRef(null);
  const kRef = useRef(null);

  // Difficulté par manche : Karadoc mange de plus en plus vite
  const MANCHES = {
    1: { intervalle: 650, label: "Manche 1 — L'échauffement", phrase: "— Bon, je vais y aller doucement. Pour vous laisser une chance." },
    2: { intervalle: 480, label: "Manche 2 — Ça se corse", phrase: "— Maintenant, j'ai faim POUR DE VRAI." },
    3: { intervalle: 340, label: "Manche 3 — La Faim Ultime", phrase: "— LE GRAS EST EN MOI. VOUS NE POUVEZ PAS GAGNER." },
  };

  const clearAll = () => { clearInterval(tRef.current); clearInterval(kRef.current); };
  useEffect(() => () => clearAll(), []);

  const lancerManche = (numManche) => {
    setPhase("jeu");
    setJoueur(0); setKaradoc(0); setTemps(8);
    setManche(numManche);
    const conf = MANCHES[numManche];
    kRef.current = setInterval(() => setKaradoc(k => k + 1 + Math.floor(Math.random() * 2)), conf.intervalle);
    tRef.current = setInterval(() => {
      setTemps(t => {
        if (t <= 1) { clearAll(); return 0; }
        return t - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (phase === "jeu" && temps === 0) {
      clearAll();
      setJoueur(j => {
        setKaradoc(k => {
          const win = j >= k;
          setDernierResultat(win);
          if (win) { setVictoires(v => v + 1); SFX.good(); } else SFX.evil();
          return k;
        });
        return j;
      });
      setPhase("manche_fin");
    }
  }, [temps, phase]);

  const manger = () => {
    if (phase !== "jeu") return;
    setJoueur(j => j + 1);
    SFX.click && SFX.click();
  };

  const continuer = () => {
    if (manche >= 3) {
      // Fin du concours : il faut avoir gagné au moins 2 manches sur 3
      const won = victoires >= 2;
      setGagne(won);
      if (won) SFX.victory(); else SFX.defeat();
      setPhase("fin");
    } else {
      lancerManche(manche + 1);
    }
  };

  const conf = MANCHES[manche];

  return (
    <Overlay>
      <div style={card}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18, marginBottom: 4, textAlign: "center" }}>🍖 Concours de Bouffe vs Karadoc</h2>
        {phase === "intro" && (
          <>
            <p style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>
              Karadoc s'attable face à une montagne de pâté.<br />
              — Le gras, c'est la vie ! On fait ça en TROIS manches. Le premier à en gagner deux a gagné. Je préviens : je deviens plus rapide à chaque tour. C'est physiologique.
            </p>
            <p style={{ color: "#D4A843", fontSize: 12, marginBottom: 16, textAlign: "center" }}>👉 Martèle le bouton MANGER le plus vite possible !</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btn} onClick={() => { setVictoires(0); lancerManche(1); }}>Relever le défi</button>
              <button style={btnGhost} onClick={onClose}>Pas faim</button>
            </div>
          </>
        )}
        {(phase === "jeu" || phase === "manche_fin") && (
          <>
            <div style={{ textAlign: "center", marginBottom: 6 }}>
              <span style={{ color: "#D4A843", fontFamily: "'Cinzel', serif", fontSize: 13 }}>{conf.label}</span>
              <div style={{ color: "#9a7a4a", fontSize: 11, marginTop: 2 }}>Manches gagnées : {victoires} • Manche {manche}/3</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", margin: "12px 0" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32 }}>🧑‍🦰</div>
                <div style={{ color: "#52C878", fontSize: 24, fontWeight: 900, fontFamily: "monospace" }}>{joueur}</div>
                <div style={{ color: "#cbb68f", fontSize: 11 }}>Vous</div>
              </div>
              <div style={{ textAlign: "center", alignSelf: "center" }}>
                <div style={{ color: "#D4A843", fontSize: 28, fontWeight: 900, fontFamily: "'Cinzel', serif" }}>{temps}s</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32 }}>🧔</div>
                <div style={{ color: "#C0392B", fontSize: 24, fontWeight: 900, fontFamily: "monospace" }}>{karadoc}</div>
                <div style={{ color: "#cbb68f", fontSize: 11 }}>Karadoc</div>
              </div>
            </div>
            {phase === "jeu" && (
              <div style={{ textAlign: "center", marginTop: 12 }}>
                <button onClick={manger} style={{ ...btn, fontSize: 20, padding: "20px 40px", borderRadius: 12 }}>🍖 MANGER !</button>
              </div>
            )}
            {phase === "manche_fin" && (
              <div style={{ textAlign: "center", marginTop: 12 }}>
                <p style={{ color: dernierResultat ? "#52C878" : "#C0392B", fontSize: 15, fontWeight: 800, marginBottom: 6 }}>
                  {dernierResultat ? "🏆 Manche remportée !" : "💀 Karadoc remporte la manche !"}
                </p>
                <p style={{ color: "#cbb68f", fontSize: 12, fontStyle: "italic", marginBottom: 16 }}>
                  {manche < 3 ? MANCHES[manche + 1].phrase : "— On va voir qui a le plus de gras dans les veines..."}
                </p>
                <button style={btn} onClick={continuer}>{manche >= 3 ? "Voir le verdict" : "Manche suivante"}</button>
              </div>
            )}
          </>
        )}
        {phase === "fin" && (
          <div style={{ textAlign: "center", marginTop: 12 }}>
            <p style={{ color: gagne ? "#52C878" : "#C0392B", fontSize: 16, fontWeight: 800, marginBottom: 6 }}>
              {gagne ? `🏆 Vous battez Karadoc ${victoires}-${3 - victoires} !` : `💀 Karadoc gagne ${3 - victoires}-${victoires}. Évidemment.`}
            </p>
            <p style={{ color: "#cbb68f", fontSize: 13, fontStyle: "italic", marginBottom: 16 }}>
              {gagne ? "— Bon. Vous mangez bien, pour un maigre. Respect." : "— Le gras gagne toujours, mon ami. TOUJOURS."}
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btnGhost} onClick={() => { setVictoires(0); lancerManche(1); }}>Revanche</button>
              <button style={btn} onClick={() => onResult(gagne)}>Terminer</button>
            </div>
          </div>
        )}
      </div>
    </Overlay>
  );
}

// ====================== 4. ÉNIGMES DE MERLIN (ton Kassos soft) ======================
const ENIGMES_MERLIN = [
  {
    q: "Qu'est-ce qui est petit, marron, et qui pue ? J'ai la réponse, hein. Vas-y devine.",
    options: ["Un nain mal lavé", "Une crotte de sanglier", "Ton avenir"],
    bonne: 1,
    reac: ["— Pfff, n'importe quoi.", "— OUI ! Bravo ! Enfin quelqu'un de cultivé !", "— ...Alors ça c'est méchant. Drôle, mais méchant."],
  },
  {
    q: "Devinette de haut niveau : je monte, je descends, mais je bouge jamais. Qui suis-je ?",
    options: ["Un escalier", "Léodagan après trois chopes", "La motivation d'Arthur"],
    bonne: 0,
    reac: ["— EXACT ! L'escalier ! Ahah, magique celle-là.", "— ...Bon, c'est pas faux non plus.", "— Mouais. Techniquement c'est zéro depuis longtemps."],
  },
  {
    q: "Question piège, accroche-toi : combien de mages faut-il pour allumer une bougie ?",
    options: ["Un seul, c'est de la magie", "Zéro, la bougie a peur toute seule", "Trois, et ça marche jamais"],
    bonne: 2,
    reac: ["— Naaan, trop facile, c'est jamais aussi simple avec moi.", "— Original, mais non.", "— VOILÀ ! Trois, et ça foire ! C'est tout moi, ça !"],
  },
  {
    q: "Réfléchis bien : qu'est-ce qui est invisible et qui sent le poisson ?",
    options: ["La Dame du Lac qui se planque", "Mon dernier sort raté", "Le talent de Perceval"],
    bonne: 0,
    reac: ["— HAHA ! Elle se croit discrète mais on la sent à dix lieues !", "— Bon, c'est vrai que mes sorts puent. Mais non.", "— Perceval a aucun talent, donc ça compte pas."],
  },
  {
    q: "Dernière, et elle est costaude : qu'est-ce qui est rond, doré, et fout le bordel partout ?",
    options: ["Une pièce d'or", "Le Graal, évidemment", "Le soleil un lundi"],
    bonne: 1,
    reac: ["— Mais non enfin, réfléchis deux secondes.", "— LE GRAAL ! Tout ce bazar pour une coupe ! On est bien d'accord !", "— ...Poétique. Mais hors-sujet."],
  },
  {
    q: "Allez, celle-là je l'ai inventée hier : plus j'enlève, plus je suis grand. Qui suis-je ?",
    options: ["Un trou", "Le respect que j'ai pour Perceval", "Ta dette à la taverne"],
    bonne: 0,
    reac: ["— EXACT ! Un trou ! Génie, hein ?", "— ...Bon, ça aussi c'est vrai. Mais non.", "— Aïe. Touché. Mais non."],
  },
  {
    q: "Qu'est-ce qui parle toutes les langues sans jamais rien dire d'intelligent ?",
    options: ["Un perroquet", "Un écho", "Le Roi Arthur en réunion"],
    bonne: 1,
    reac: ["— Presque ! Mais non.", "— UN ÉCHO ! Comme dans la grotte ! Vous suivez, bravo !", "— ...Faut pas dire ça trop fort, il est juste derrière."],
  },
  {
    q: "Je suis toujours devant toi mais tu peux jamais me voir. Quoi donc ?",
    options: ["L'avenir", "Ton nez quand tu louches", "Mon prochain sort foireux"],
    bonne: 0,
    reac: ["— OUI ! L'avenir ! Profond, non ? J'ai pleuré en l'écrivant.", "— ...Techniquement vrai. Mais c'est dégueulasse comme réponse.", "— Ça aussi malheureusement. Mais non."],
  },
  {
    q: "Plus c'est gros, moins ça pèse. C'est quoi ?",
    options: ["Un nuage", "Une bulle", "Les promesses de Léodagan"],
    bonne: 1,
    reac: ["— Pas bête ! Mais non.", "— UNE BULLE ! Pof ! Disparue ! Comme votre crédibilité si vous aviez raté.", "— Ahah ! Méchant ! Mais non."],
  },
  {
    q: "On me jette quand on en a besoin, on me ramasse quand on n'en a plus besoin. Quoi ?",
    options: ["Une ancre", "Ma baguette quand elle marche pas", "Bohort dans une bagarre"],
    bonne: 0,
    reac: ["— L'ANCRE ! Voilà ! Vous êtes pas si bête finalement.", "— ...Bon, ça m'arrive, oui. Mais non.", "— Hahaha ! Pauvre Bohort ! Mais non."],
  },
];

function EnigmesMerlin({ onClose, onResult }) {
  const [phase, setPhase] = useState("intro");
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [reponse, setReponse] = useState(null);
  const [pool] = useState(() => [...ENIGMES_MERLIN].sort(() => Math.random() - 0.5).slice(0, 3));

  const repondre = (i) => {
    if (reponse !== null) return;
    setReponse(i);
    const bon = i === pool[idx].bonne;
    if (bon) { setScore(s => s + 1); SFX.good(); } else SFX.evil();
  };

  const suivant = () => {
    if (idx + 1 >= pool.length) {
      setPhase("fin");
    } else {
      setIdx(idx + 1);
      setReponse(null);
    }
  };

  const enigme = pool[idx];
  const gagne = score >= 2;

  return (
    <Overlay>
      <div style={card}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18, marginBottom: 4, textAlign: "center" }}>🧙 Les Énigmes de Merlin</h2>
        {phase === "intro" && (
          <>
            <p style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>
              Merlin se frotte les mains, l'air d'un gamin qui va faire une bêtise.<br />
              — Bon ! J'ai des devinettes INCROYABLES. Tu vas adorer. Enfin, surtout moi. Trois questions, faut en avoir deux bonnes. Prêt à te ridiculiser ?
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btn} onClick={() => setPhase("jeu")}>Affronter Merlin</button>
              <button style={btnGhost} onClick={onClose}>J'ai peur</button>
            </div>
          </>
        )}
        {phase === "jeu" && enigme && (
          <>
            <div style={{ color: "#9a7a4a", fontSize: 11, textAlign: "center", marginBottom: 10 }}>Question {idx + 1} / {pool.length} — Score : {score}</div>
            <p style={{ color: "#e0c89a", fontSize: 15, lineHeight: 1.6, marginBottom: 18, textAlign: "center", fontStyle: "italic" }}>« {enigme.q} »</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {enigme.options.map((opt, i) => {
                let bg = "rgba(212,168,67,0.08)", bord = "rgba(212,168,67,0.25)", col = "#e0c89a";
                if (reponse !== null) {
                  if (i === enigme.bonne) { bg = "rgba(82,200,120,0.15)"; bord = "#52C878"; col = "#52C878"; }
                  else if (i === reponse) { bg = "rgba(192,57,43,0.15)"; bord = "#C0392B"; col = "#e0a89a"; }
                }
                return (
                  <button key={i} onClick={() => repondre(i)} disabled={reponse !== null}
                    style={{ background: bg, border: `1px solid ${bord}`, color: col, padding: "12px 16px", borderRadius: 8, cursor: reponse === null ? "pointer" : "default", textAlign: "left", fontSize: 13, fontFamily: "serif", transition: "all 0.2s" }}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {reponse !== null && (
              <div style={{ marginTop: 14, textAlign: "center" }}>
                <p style={{ color: "#D4A843", fontSize: 13, fontStyle: "italic", marginBottom: 12 }}>{enigme.reac[reponse]}</p>
                <button style={btn} onClick={suivant}>{idx + 1 >= pool.length ? "Voir le résultat" : "Question suivante"}</button>
              </div>
            )}
          </>
        )}
        {phase === "fin" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>{gagne ? "🏆" : "🤡"}</div>
            <p style={{ color: gagne ? "#52C878" : "#C0392B", fontSize: 16, fontWeight: 800, marginBottom: 6 }}>
              {gagne ? `Bravo ! ${score}/${pool.length} — Merlin est vexé.` : `${score}/${pool.length}... Merlin se moque de vous.`}
            </p>
            <p style={{ color: "#cbb68f", fontSize: 13, fontStyle: "italic", marginBottom: 16 }}>
              {gagne ? "— Bon, t'es moins bête que t'en as l'air. C'est déjà ça." : "— Mouhahaha ! Reviens quand t'auras un cerveau, l'ami !"}
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btn} onClick={() => onResult(gagne)}>Terminer</button>
            </div>
          </div>
        )}
      </div>
    </Overlay>
  );
}

// ====================== ROUTEUR DE MINI-JEUX ======================
export default function MiniGame({ type, onClose, onResult }) {
  const handleResult = (gagne) => { onResult(gagne); };
  if (type === "des_perceval") return <DesPerceval onClose={onClose} onResult={handleResult} />;
  if (type === "bonneteau") return <Bonneteau onClose={onClose} onResult={handleResult} />;
  if (type === "concours_karadoc") return <ConcoursKaradoc onClose={onClose} onResult={handleResult} />;
  if (type === "enigmes_merlin") return <EnigmesMerlin onClose={onClose} onResult={handleResult} />;
  return null;
}
