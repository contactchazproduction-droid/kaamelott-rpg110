import { useState, useRef, useEffect } from "react";
import { CARTES, CARTES_PAR_ID, CARTES_ALEATOIRES } from "./reigns-cartes";
import { PROTECTIONS, SUCCES, FINS_SPECIALES } from "./reigns-meta";
import { SFX, enableSounds, isSoundEnabled } from "./Sounds";
import { SAGAS, ARTHUR_CARTES } from "./reigns-sagas";

// ============================================================
//  LE ROI, C'EST NUL — mode Reigns-like
//  Tu incarnes une lignée de rois minables. Des personnages
//  viennent te voir, tu swipes gauche/droite pour décider.
//  4 jauges incarnées. Une jauge à 0 ou à 100 = mort parodique.
//  Lignée : un héritier (souvent pire) hérite à chaque mort.
//  Score : années de règne cumulées sur toute la lignée.
// ============================================================

const safeLS = {
  get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
};

// Les 4 jauges (incarnées par nos personnages)
const JAUGES = {
  foi: { nom: "Merlan le Frit", court: "Merlan", emoji: "⛪", couleur: "#C9A0DC", role: "L'Église" },
  armee: { nom: "Gontran de Trifouillis", court: "Gontran", emoji: "🪖", couleur: "#C0392B", role: "L'Armée" },
  peuple: { nom: "Bertille la Bouseuse", court: "Bertille", emoji: "👥", couleur: "#52C878", role: "Le Peuple" },
  incomprehension: { nom: "Persil le Val", court: "Persil", emoji: "🤷", couleur: "#D4A843", role: "L'Incompréhension" },
};

// Morts parodiques selon la jauge qui flanche (0) ou explose (100)
const MORTS = {
  foi: { vide: "Merlan le Frit vous déclare hérétique. On vous brûle sur un bûcher... allumé avec difficulté, vu qu'il pleut.", plein: "L'Église a tant de pouvoir que Merlan le Frit prend le trône « au nom du Ciel ». Vous finissez moine copiste." },
  armee: { vide: "L'armée, lassée, déserte. Le premier voisin venu envahit le royaume pendant la sieste de Gontran.", plein: "Gontran, gonflé à bloc, fait un coup d'État « stratégique ». Vous êtes destitué entre la poire et le fromage." },
  peuple: { vide: "Le peuple affamé se révolte. Vous êtes accueilli par une haie d'honneur... de fourches.", plein: "Le peuple est si choyé qu'il ne fout plus rien. Le royaume s'effondre dans la fainéantise générale." },
  incomprehension: { vide: "Tout est devenu trop clair, trop logique. Suspect. On vous soupçonne de sorcellerie cartésienne. Exécuté.", plein: "Plus personne ne comprend rien à rien. Persil le Val devient Premier ministre. Le royaume sombre dans l'absurde total." },
};

// Héritiers parodiques (à chaque mort, un nouveau roi)
const HERITIERS = [
  { nom: "Roi Brandebourg Ier", desc: "Votre héritier. Il croit que gouverner, c'est comme jouer aux dés, mais en moins réglo." },
  { nom: "Reine Cunégonde la Distraite", desc: "Elle a déjà oublié qu'elle était reine. Bon courage." },
  { nom: "Roi Gérard le Mou", desc: "Son programme : « bah, on verra ». Élu à l'unanimité de lui-même." },
  { nom: "Roi Bohort le Tremblant", desc: "Il a peur de la couronne. Et du trône. Et des gens. Et des pigeons." },
  { nom: "Reine Adèle la Trop Sûre", desc: "Elle a un plan pour tout. Aucun ne marche, mais elle a un plan." },
  { nom: "Roi Clovis le Énième", desc: "Personne ne sait d'où il sort. Lui non plus. Mais il a la couronne, alors bon." },
  { nom: "Roi Albéric le Bref", desc: "On parie combien qu'il tient pas trois cartes ?" },
];


export default function Reigns({ onQuit }) {
  const [gauges, setGauges] = useState({ foi: 50, armee: 50, peuple: 50, incomprehension: 50 });
  const [carteId, setCarteId] = useState(() => CARTES_ALEATOIRES[Math.floor(Math.random() * CARTES_ALEATOIRES.length)].id);
  const [suites, setSuites] = useState([]); // file de conséquences différées : [{ id, dans }]
  const [recents, setRecents] = useState([]); // ids récemment vus (évite les répétitions)
  const [roiNum, setRoiNum] = useState(1);
  const [roiNom, setRoiNom] = useState("Roi Pépin le Premier");
  const [roiDesc, setRoiDesc] = useState("Le premier d'une longue lignée de bras cassés. Bonne chance.");
  const [anneesRegne, setAnneesRegne] = useState(0);
  const [anneesTotal, setAnneesTotal] = useState(0);
  const [mort, setMort] = useState(null); // { cause, jauge }
  const [showIntro, setShowIntro] = useState(true);
  const [dragX, setDragX] = useState(0);
  const [cardExit, setCardExit] = useState(null); // "gauche" | "droite" pendant l'animation de sortie
  const [dragging, setDragging] = useState(false);
  const [record, setRecord] = useState(() => parseInt(safeLS.get("reigns_record") || "0", 10));
  // ===== MÉTA =====
  const [protections, setProtections] = useState([]); // [{ id, nom, emoji, desc, transmet }]
  const [galerie, setGalerie] = useState([]); // rois passés de la partie : [{ num, nom, annees, cause, jauge }]
  const [succes, setSucces] = useState(() => { try { return JSON.parse(safeLS.get("reigns_succes") || "[]"); } catch (e) { return []; } });
  const [nouveauSucces, setNouveauSucces] = useState(null); // succès qui vient de tomber (toast)
  const [showMeta, setShowMeta] = useState(false); // panneau succès/galerie
  const [sauvetage, setSauvetage] = useState(null); // { prot, jauge } quand une protection sauve
  const [copie, setCopie] = useState(false); // feedback du bouton partage
  // ===== CHRONIQUE DU RÈGNE (sagas) =====
  const [sagaActive, setSagaActive] = useState(null); // saga en cours ce règne
  const [sagaEtape, setSagaEtape] = useState(null); // id de l'étape qui attend de se déclencher
  const [sagaCarte, setSagaCarte] = useState(null); // étape de saga actuellement affichée (sinon null)
  const [sagaTimer, setSagaTimer] = useState(2); // cartes normales restantes avant la prochaine étape
  // ===== ARTHUR L'ANCIEN (perso récurrent, fil rouge) =====
  const [arthurCarte, setArthurCarte] = useState(null); // carte Arthur affichée (sinon null)
  const [arthurIdx, setArthurIdx] = useState(0); // prochaine carte Arthur dans la séquence
  const [arthurTimer, setArthurTimer] = useState(2); // cartes avant la prochaine visite d'Arthur
  const [gainProtection, setGainProtection] = useState(null); // écran d'explication quand on gagne une relique
  const [avertissements, setAvertissements] = useState([]); // jauges déjà averties ce règne (dernier avertissement)
  const [alerte, setAlerte] = useState(null); // { jauge, sens } écran de dernier avertissement
  const statsRef = useRef({ decisions: 0, guerres: 0, protectionsUtilisees: 0 });

  const startRef = useRef(0);
  const carte = sagaCarte || arthurCarte || CARTES_PAR_ID[carteId] || CARTES_ALEATOIRES[0];
  // Le perso affiché : soit un perso secondaire défini sur la carte, soit le conseiller (jauge)
  const perso = carte.persoCustom || JAUGES[carte.perso];

  const SEUIL = 90; // distance de swipe pour valider

  // Partage de score : copie un texte sympa dans le presse-papier (pour Threads)
  const partagerScore = () => {
    const txt = `👑 LE ROI, C'EST NUL — ma lignée\n\nJ'ai régné ${Math.floor(anneesTotal)} ans à travers ${roiNum} roi${roiNum > 1 ? "s" : ""} !\nDernier règne : ${roiNom} (${succes.length}/${SUCCES.length} succès débloqués)\n\nÀ toi de faire mieux 👉 Camelot, c'est nul.`;
    try {
      navigator.clipboard.writeText(txt);
      setCopie(true);
      SFX.coin && SFX.coin();
      setTimeout(() => setCopie(false), 2500);
    } catch (e) {
      // si le presse-papier échoue, on ouvre une alerte avec le texte
      alert(txt);
    }
  };

  // Démarre une nouvelle saga (tirée au hasard) avec un délai avant sa 1re étape
  const demarrerSaga = (delai = 2) => {
    const s = SAGAS[Math.floor(Math.random() * SAGAS.length)];
    setSagaActive(s);
    setSagaEtape(s.depart);
    setSagaTimer(delai);
  };

  // Au tout premier montage : on lance une première saga
  useEffect(() => { demarrerSaga(2); }, []); // eslint-disable-line

  // Montre la prochaine carte normale (gère la file de suites + l'anti-répétition)
  const montrerCarteNormale = (nouvellesSuites) => {
    const prete = nouvellesSuites.find(s => s.dans <= 0);
    if (prete) {
      setSuites(nouvellesSuites.filter(s => s !== prete));
      setCarteId(prete.id);
      setRecents(r => [carteId, ...r].slice(0, 6));
      return;
    }
    setSuites(nouvellesSuites);
    const dispo = CARTES_ALEATOIRES.filter(c => c.id !== carteId && !recents.includes(c.id));
    const pool = dispo.length > 0 ? dispo : CARTES_ALEATOIRES.filter(c => c.id !== carteId);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setCarteId(next.id);
    setRecents(r => [carteId, ...r].slice(0, 6));
  };

  // Quel choix selon le sens du drag
  const choixActif = dragX < -30 ? "gauche" : dragX > 30 ? "droite" : null;

  // Enregistre un roi dans la galerie (à sa mort ou abdication)
  const enregistrerRoi = (annees, finTitre, jauge) => {
    setGalerie(g => [...g, { num: roiNum, nom: roiNom, annees: Math.floor(annees), cause: finTitre, jauge }]);
  };

  // Vérifie et débloque les succès (persistants)
  const verifierSucces = (ctx) => {
    const dejaDebloques = succes;
    const nouveaux = SUCCES.filter(s => !dejaDebloques.includes(s.id) && s.check(ctx));
    if (nouveaux.length > 0) {
      SFX.unlock && SFX.unlock();
      const ids = [...dejaDebloques, ...nouveaux.map(s => s.id)];
      setSucces(ids);
      safeLS.set("reigns_succes", JSON.stringify(ids));
      setNouveauSucces(nouveaux[0]); // toast du premier
      setTimeout(() => setNouveauSucces(null), 3500);
    }
  };

  const appliquerChoix = (sens) => {
    const choix = carte[sens];
    const newGauges = { ...gauges };
    Object.entries(choix.effets).forEach(([k, v]) => {
      newGauges[k] = Math.max(0, Math.min(100, newGauges[k] + v));
    });
    // Le temps passe : 2 à 8 mois par décision
    const moisEcoules = 2 + Math.floor(Math.random() * 7);
    const nouvellesAnnees = anneesRegne + moisEcoules / 12;
    statsRef.current.decisions += 1;

    // Gain éventuel d'une carte protection via ce choix
    let nouvellesProtections = [...protections];
    if (choix.gagneProtection && PROTECTIONS[choix.gagneProtection] && !nouvellesProtections.some(p => p.id === choix.gagneProtection)) {
      nouvellesProtections.push(PROTECTIONS[choix.gagneProtection]);
      SFX.item && SFX.item();
      setGainProtection(PROTECTIONS[choix.gagneProtection]); // écran explicatif
    }

    // Vérifier la mort (une jauge à 0 ou 100)
    let causeMort = null, jaugeMort = null;
    for (const k of Object.keys(newGauges)) {
      if (newGauges[k] <= 0) { causeMort = MORTS[k].vide; jaugeMort = k; break; }
      if (newGauges[k] >= 100) { causeMort = MORTS[k].plein; jaugeMort = k; break; }
    }

    // Enregistrer une éventuelle suite (conséquence différée)
    let nouvellesSuites = suites.map(s => ({ ...s, dans: s.dans - 1 }));
    if (choix.suite) nouvellesSuites.push({ id: choix.suite.id, dans: choix.suite.dans });

    setGauges(newGauges);
    setAnneesRegne(nouvellesAnnees);
    setProtections(nouvellesProtections);
    setDragX(0);
    setDragging(false);

    // ----- FIN SPÉCIALE (vérifiée avant la mort) -----
    const ctxFin = { anneesRegne: nouvellesAnnees, gauges: newGauges, roiNum };
    const finSpe = FINS_SPECIALES.find(f => f.condition(ctxFin));
    if (finSpe && !causeMort) {
      SFX.victory && SFX.victory();
      const total = anneesTotal + nouvellesAnnees;
      setAnneesTotal(total);
      if (total > record) { setRecord(Math.floor(total)); safeLS.set("reigns_record", String(Math.floor(total))); }
      enregistrerRoi(nouvellesAnnees, finSpe.titre, null);
      verifierSucces({ anneesRegne: nouvellesAnnees, anneesTotal: total, roiNum, estMort: false, jauge: null, protections: nouvellesProtections, protectionUtilisee: false });
      setMort({ cause: finSpe.texte, jauge: null, emoji: finSpe.emoji, titre: finSpe.titre, speciale: true });
      return;
    }

    if (causeMort) {
      // ----- UNE PROTECTION PEUT SAUVER DE LA MORT -----
      if (nouvellesProtections.length > 0) {
        const prot = nouvellesProtections[0]; // la plus ancienne sauve
        SFX.unlock && SFX.unlock();
        statsRef.current.protectionsUtilisees += 1;
        // On consomme la protection et on remet la jauge fautive à 35 (sauvetage)
        const sauvees = { ...newGauges };
        sauvees[jaugeMort] = sauvees[jaugeMort] <= 0 ? 35 : 65;
        setGauges(sauvees);
        setProtections(nouvellesProtections.filter(p => p.id !== prot.id));
        verifierSucces({ anneesRegne: nouvellesAnnees, anneesTotal, roiNum, estMort: false, jauge: jaugeMort, protections: nouvellesProtections, protectionUtilisee: true });
        setSagaCarte(null);
        setArthurCarte(null);
        setCarteId("__sauvetage__"); // carte spéciale de sauvetage
        setSauvetage({ prot, jauge: jaugeMort });
        setSuites(nouvellesSuites);
        return;
      }
      // ----- DERNIER AVERTISSEMENT (si cette jauge n'a pas encore été avertie) -----
      if (!avertissements.includes(jaugeMort)) {
        SFX.bosswarn && SFX.bosswarn();
        const sens = newGauges[jaugeMort] <= 0 ? "vide" : "plein";
        // La jauge rebondit juste en zone critique (pas mortelle) pour laisser une dernière chance
        const rattrapees = { ...newGauges };
        rattrapees[jaugeMort] = sens === "vide" ? 12 : 88;
        setGauges(rattrapees);
        setAvertissements(a => [...a, jaugeMort]);
        setSagaCarte(null);
        setArthurCarte(null);
        setAlerte({ jauge: jaugeMort, sens });
        setSuites(nouvellesSuites);
        return;
      }
      const total = anneesTotal + nouvellesAnnees;
      setAnneesTotal(total);
      if (total > record) { setRecord(Math.floor(total)); safeLS.set("reigns_record", String(Math.floor(total))); }
      SFX.defeat && SFX.defeat();
      enregistrerRoi(nouvellesAnnees, null, jaugeMort);
      verifierSucces({ anneesRegne: nouvellesAnnees, anneesTotal: total, roiNum, estMort: true, jauge: jaugeMort, protections: nouvellesProtections, protectionUtilisee: false });
      setMort({ cause: causeMort, jauge: jaugeMort });
      return;
    }

    // ----- ARTHUR : on vient de jouer une de ses cartes ? -----
    if (arthurCarte) {
      setArthurCarte(null);
      setArthurIdx(i => (i + 1) % ARTHUR_CARTES.length); // avance dans sa séquence (boucle)
      setArthurTimer(5 + Math.floor(Math.random() * 2)); // il revient dans 5-6 cartes
      setSagaTimer(t => Math.max(0, t - 1));
      montrerCarteNormale(nouvellesSuites);
      return;
    }

    // ----- GESTION DE LA CHRONIQUE (sagas) -----
    const etaitSaga = !!sagaCarte;
    if (etaitSaga) {
      // On vient de jouer une étape de saga : on avance dans la saga
      const va = choix.va || null;
      setSagaCarte(null);
      if (va && sagaActive && sagaActive.etapes[va]) {
        setSagaEtape(va);
        setSagaTimer(2 + Math.floor(Math.random() * 2)); // 2-3 cartes
      } else {
        setSagaActive(null);
        setSagaEtape(null);
        demarrerSaga(3 + Math.floor(Math.random() * 2));
      }
      setArthurTimer(t => Math.max(0, t - 1));
      montrerCarteNormale(nouvellesSuites);
      return;
    }

    // Carte normale jouée : priorité 1 = étape de saga prête
    if (sagaActive && sagaEtape && sagaTimer <= 1 && sagaActive.etapes[sagaEtape]) {
      setSagaCarte(sagaActive.etapes[sagaEtape]);
      setSagaTimer(0);
      setArthurTimer(t => Math.max(1, t - 1));
      setSuites(nouvellesSuites);
      return;
    }
    // Priorité 2 = visite d'Arthur prête
    if (arthurTimer <= 1) {
      setArthurCarte(ARTHUR_CARTES[arthurIdx]);
      setArthurTimer(0);
      setSagaTimer(t => Math.max(0, t - 1));
      setSuites(nouvellesSuites);
      return;
    }
    // Sinon : carte normale, on décrémente les deux compteurs
    setSagaTimer(t => Math.max(0, t - 1));
    setArthurTimer(t => Math.max(0, t - 1));
    montrerCarteNormale(nouvellesSuites);
  };

  const nouveauRoi = () => {
    const h = HERITIERS[(roiNum - 1) % HERITIERS.length];
    setRoiNum(n => n + 1);
    setRoiNom(h.nom);
    setRoiDesc(h.desc);
    setGauges({ foi: 50, armee: 50, peuple: 50, incomprehension: 50 });
    setAnneesRegne(0);
    setMort(null);
    setSuites([]);
    setRecents([]);
    // Les protections "transmet:true" passent à l'héritier, les autres sont perdues
    setProtections(prev => prev.filter(p => p.transmet));
    setSagaCarte(null);
    setArthurCarte(null);
    setArthurIdx(0);
    setArthurTimer(2);
    setAvertissements([]);
    demarrerSaga(3);
    setCarteId(CARTES_ALEATOIRES[Math.floor(Math.random() * CARTES_ALEATOIRES.length)].id);
    setShowIntro(true);
  };

  // Joue un choix avec une petite animation : la carte s'envole, puis on applique
  const jouerChoix = (sens) => {
    if (cardExit) return; // déjà en cours
    setCardExit(sens);
    setDragging(false);
    SFX.page && SFX.page();
    setTimeout(() => {
      appliquerChoix(sens);
      setCardExit(null);
    }, 280);
  };

  // Drag / swipe
  const onPointerDown = (e) => { setDragging(true); startRef.current = e.clientX; };
  const onPointerMove = (e) => { if (dragging) setDragX(e.clientX - startRef.current); };
  const onPointerUp = () => {
    if (!dragging) return;
    if (dragX <= -SEUIL) jouerChoix("gauche");
    else if (dragX >= SEUIL) jouerChoix("droite");
    else { setDragX(0); setDragging(false); }
  };

  // ----- ÉCRAN D'INTRO DU ROI -----
  if (showIntro) {
    return (
      <div style={wrap}>
        <div style={{ maxWidth: 440, textAlign: "center", padding: "0 24px" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>👑</div>
          <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>
            {roiNum === 1 ? "Le règne commence" : `${roiNum}ᵉ de la lignée`}
          </div>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 28, marginBottom: 14 }}>{roiNom}</h1>
          <p style={{ color: "#F5E6C8", fontSize: 15, lineHeight: 1.7, fontStyle: "italic", marginBottom: 24, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>{roiDesc}</p>
          {/* L'OBJECTIF — pourquoi tu joues */}
          <div style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 12, padding: "16px 18px", marginBottom: 26 }}>
            <div style={{ fontSize: 10, color: "#C0392B", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 8, fontWeight: 700 }}>🎯 La Malédiction du Trône</div>
            <p style={{ color: "#e8d4a8", fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
              Le trône de Camelot est maudit : aucun roi n'a jamais tenu <b style={{ color: "#F0D080" }}>30 ans</b>. La légende dit qu'un seul souverain brisera la malédiction. {roiNum > 1 ? "À toi de réussir là où tes aïeux ont échoué." : "Seras-tu celui-là ?"}
            </p>
          </div>
          {roiNum > 1 && (
            <div style={{ color: "#9a7a4a", fontSize: 13, marginBottom: 24 }}>Lignée : {Math.floor(anneesTotal)} ans cumulés · meilleur règne : {record} ans</div>
          )}
          <button onClick={() => { if (!isSoundEnabled()) enableSounds(); SFX.coin && SFX.coin(); setShowIntro(false); }} style={btnPrimary}>Monter sur le trône</button>
          <div style={{ marginTop: 16 }}>
            <button onClick={onQuit} style={btnGhost}>← Retour au menu</button>
          </div>
        </div>
      </div>
    );
  }

  // ----- ÉCRAN DE MORT / FIN SPÉCIALE -----
  if (mort) {
    const speciale = mort.speciale;
    return (
      <div style={wrap}>
        <div style={{ maxWidth: 440, textAlign: "center", padding: "0 24px" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>{speciale ? mort.emoji : "💀"}</div>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: speciale ? "#52C878" : "#C0392B", fontSize: 25, marginBottom: 6 }}>
            {speciale ? mort.titre : `${roiNom} est mort`}
          </h1>
          <div style={{ color: "#9a7a4a", fontSize: 13, marginBottom: 20 }}>Après {anneesRegne < 1 ? "moins d'un an" : `${Math.floor(anneesRegne)} an${Math.floor(anneesRegne) > 1 ? "s" : ""}`} de règne</div>
          <p style={{ color: "#F5E6C8", fontSize: 15, lineHeight: 1.7, fontStyle: "italic", marginBottom: 24, padding: "16px", background: speciale ? "rgba(82,200,120,0.08)" : "rgba(192,57,43,0.08)", border: `1px solid ${speciale ? "rgba(82,200,120,0.25)" : "rgba(192,57,43,0.25)"}`, borderRadius: 12, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>
            {!speciale && mort.jauge && JAUGES[mort.jauge] ? `${JAUGES[mort.jauge].emoji} ` : ""}{mort.cause}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 24 }}>
            <div><div style={{ fontSize: 26, fontWeight: 900, color: "#D4A843", fontFamily: "'Cinzel', serif" }}>{Math.floor(anneesTotal)}</div><div style={{ fontSize: 10, color: "#9a7a4a", textTransform: "uppercase", letterSpacing: 1 }}>Ans cumulés</div></div>
            <div><div style={{ fontSize: 26, fontWeight: 900, color: "#D4A843", fontFamily: "'Cinzel', serif" }}>{roiNum}</div><div style={{ fontSize: 10, color: "#9a7a4a", textTransform: "uppercase", letterSpacing: 1 }}>Rois</div></div>
            <div><div style={{ fontSize: 26, fontWeight: 900, color: "#52C878", fontFamily: "'Cinzel', serif" }}>{record}</div><div style={{ fontSize: 10, color: "#9a7a4a", textTransform: "uppercase", letterSpacing: 1 }}>Record</div></div>
          </div>
          <button onClick={nouveauRoi} style={btnPrimary}>👑 Couronner l'héritier</button>
          <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={partagerScore} style={{ ...btnGhost, borderColor: "rgba(82,200,120,0.4)", color: copie ? "#52C878" : "#9a7a4a" }}>
              {copie ? "✓ Copié !" : "📤 Partager mon score"}
            </button>
            <button onClick={() => setShowMeta(true)} style={btnGhost}>🏆 Succès & Galerie</button>
            <button onClick={onQuit} style={btnGhost}>← Menu</button>
          </div>
        </div>
        {showMeta && <MetaPanel succes={succes} galerie={galerie} onClose={() => setShowMeta(false)} />}
      </div>
    );
  }

  // ----- ÉCRAN DE DERNIER AVERTISSEMENT -----
  if (alerte) {
    const j = JAUGES[alerte.jauge];
    const messages = {
      foi: { vide: "Merlan le Frit menace de vous déclarer hérétique. Un dernier faux pas et c'est le bûcher !", plein: "L'Église est à deux doigts de prendre le pouvoir. Calmez le jeu, vite !" },
      armee: { vide: "L'armée est sur le point de déserter ! Reprenez-la en main MAINTENANT.", plein: "Gontran prépare ouvertement un coup d'État. Faites-le redescendre, et vite !" },
      peuple: { vide: "Le peuple est au bord de la révolte, fourches en main ! Dernière chance de l'apaiser.", plein: "Le peuple est si gâté qu'il ne fout plus rien. Reprenez les choses en main !" },
      incomprehension: { vide: "Tout est devenu trop logique, on vous soupçonne de sorcellerie. Semez un peu le doute !", plein: "Plus personne ne comprend rien ! Remettez un minimum d'ordre, vite !" },
    };
    return (
      <div style={wrap}>
        <div style={{ maxWidth: 440, textAlign: "center", padding: "0 24px" }}>
          <div style={{ fontSize: 60, marginBottom: 16, animation: "glow 1s infinite" }}>⚠️</div>
          <div style={{ fontSize: 12, color: "#C0392B", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif", fontWeight: 800 }}>Dernier avertissement !</div>
          <div style={{ fontSize: 44, marginBottom: 10 }}>{j.emoji}</div>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 22, marginBottom: 14 }}>{j.court} est à bout</h1>
          <p style={{ color: "#F5E6C8", fontSize: 15, lineHeight: 1.7, marginBottom: 10, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>{messages[alerte.jauge][alerte.sens]}</p>
          <p style={{ color: "#FF9B8A", fontSize: 13, marginBottom: 28 }}>Si cette jauge atteint encore l'extrême, c'est la fin du règne.</p>
          <button onClick={() => {
            setAlerte(null);
            const pool = CARTES_ALEATOIRES;
            setCarteId(pool[Math.floor(Math.random() * pool.length)].id);
          }} style={btnPrimary}>Sauver mon règne</button>
        </div>
      </div>
    );
  }

  // ----- ÉCRAN DE SAUVETAGE (une protection t'a sauvé) -----
  if (sauvetage) {
    return (
      <div style={wrap}>
        <div style={{ maxWidth: 440, textAlign: "center", padding: "0 24px" }}>
          <div style={{ fontSize: 60, marginBottom: 16, animation: "glow 2s infinite" }}>{sauvetage.prot.emoji}</div>
          <div style={{ fontSize: 11, color: "#52C878", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Sauvé in extremis !</div>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 24, marginBottom: 14 }}>{sauvetage.prot.nom}</h1>
          <p style={{ color: "#F5E6C8", fontSize: 15, lineHeight: 1.7, fontStyle: "italic", marginBottom: 8, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>{sauvetage.prot.desc}</p>
          <p style={{ color: "#9BE8B5", fontSize: 13, marginBottom: 28 }}>La protection a été consommée. Le royaume tient bon... pour l'instant.</p>
          <button onClick={() => {
            setSauvetage(null);
            // reprendre une carte aléatoire normale
            const pool = CARTES_ALEATOIRES;
            setCarteId(pool[Math.floor(Math.random() * pool.length)].id);
          }} style={btnPrimary}>Reprendre le règne</button>
        </div>
      </div>
    );
  }

  // ----- ÉCRAN DE JEU -----
  return (
    <div style={wrapGame}>
      {/* Toast de succès */}
      {nouveauSucces && (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1300, background: "linear-gradient(135deg, #2a1d0a, #3a2a14)", border: "1px solid #D4A843", borderRadius: 12, padding: "12px 20px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 6px 24px rgba(0,0,0,0.6)", animation: "glow 2s infinite", maxWidth: "90%" }}>
          <span style={{ fontSize: 28 }}>{nouveauSucces.emoji}</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 10, color: "#9a7a4a", textTransform: "uppercase", letterSpacing: 1 }}>Succès débloqué !</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#F0D080", fontFamily: "'Cinzel', serif" }}>{nouveauSucces.nom}</div>
          </div>
        </div>
      )}

      {/* Barre du haut : les 4 jauges */}
      <div style={{ display: "flex", justifyContent: "center", gap: 18, paddingTop: 24, marginBottom: 10 }}>
        {Object.entries(JAUGES).map(([k, j]) => {
          const v = gauges[k];
          const danger = v <= 20 || v >= 80;
          return (
            <div key={k} style={{ textAlign: "center", opacity: choixActif && carte[choixActif].effets[k] !== undefined ? 1 : 0.92 }}>
              <div style={{ fontSize: 24, filter: danger ? "drop-shadow(0 0 6px #C0392B)" : "none", transition: "transform .15s", transform: choixActif && carte[choixActif].effets[k] ? "scale(1.25)" : "scale(1)" }}>{j.emoji}</div>
              <div style={{ width: 38, height: 5, background: "rgba(255,255,255,0.1)", borderRadius: 100, marginTop: 5, overflow: "hidden" }}>
                <div style={{ width: `${v}%`, height: "100%", background: danger ? "#C0392B" : j.couleur, transition: "width .3s" }} />
              </div>
              {/* Indice de variation pendant le drag */}
              {choixActif && carte[choixActif].effets[k] !== undefined && (
                <div style={{ fontSize: 10, fontWeight: 700, marginTop: 2, color: carte[choixActif].effets[k] > 0 ? "#52C878" : "#C0392B" }}>
                  {carte[choixActif].effets[k] > 0 ? "▲" : "▼"}
                </div>
              )}
              <div style={{ fontSize: 8.5, color: danger ? "#C0392B" : "#9a7a4a", marginTop: 2, letterSpacing: 0.3, fontFamily: "'Cinzel', serif", textTransform: "uppercase" }}>{j.court}</div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: "center", fontSize: 11, color: "#9a7a4a", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 8 }}>
        {roiNom} · {Math.floor(anneesRegne)} an{Math.floor(anneesRegne) > 1 ? "s" : ""}
      </div>

      {/* Protections actives + bouton succès */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14, minHeight: 24 }}>
        {protections.map((p, i) => (
          <span key={i} title={`${p.nom} — ${p.desc}`} style={{ fontSize: 18, background: "rgba(82,200,120,0.12)", border: "1px solid rgba(82,200,120,0.4)", borderRadius: 100, padding: "2px 8px" }}>{p.emoji}</span>
        ))}
        <button onClick={() => setShowMeta(true)} style={{ background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "#9a7a4a", borderRadius: 100, padding: "3px 12px", fontSize: 11, cursor: "pointer", fontFamily: "serif" }}>🏆</button>
      </div>

      {showMeta && <MetaPanel succes={succes} galerie={galerie} onClose={() => setShowMeta(false)} />}

      {showMeta && <MetaPanel succes={succes} galerie={galerie} onClose={() => setShowMeta(false)} />}

      {/* Écran explicatif quand on gagne une relique (protection) */}
      {gainProtection && (
        <div onClick={() => setGainProtection(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 1250, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "linear-gradient(180deg, #1d1409, #14100a)", border: "1px solid rgba(82,200,120,0.5)", borderRadius: 18, padding: "30px 26px", maxWidth: 360, textAlign: "center", boxShadow: "0 0 30px rgba(82,200,120,0.2)" }}>
            <div style={{ fontSize: 12, color: "#52C878", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 12 }}>🎁 Relique obtenue !</div>
            <div style={{ fontSize: 56, marginBottom: 12 }}>{gainProtection.emoji}</div>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 19, fontWeight: 700, marginBottom: 10 }}>{gainProtection.nom}</div>
            <p style={{ color: "#F5E6C8", fontSize: 14, lineHeight: 1.6, fontStyle: "italic", marginBottom: 8 }}>{gainProtection.desc}</p>
            <p style={{ color: "#9BE8B5", fontSize: 12.5, marginBottom: 20 }}>🛡️ Elle te sauvera automatiquement d'UNE mort, puis disparaîtra.{gainProtection.transmet ? " Et elle se transmet à ton héritier !" : ""}</p>
            <button onClick={() => setGainProtection(null)} style={btnPrimary}>Compris !</button>
          </div>
        </div>
      )}

      {/* Bandeau de fil rouge : saga (Chronique) ou visite d'Arthur */}
      {(sagaCarte && sagaActive) ? (
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <span style={{ display: "inline-block", padding: "6px 20px", borderRadius: 100, fontSize: 12, fontWeight: 800, fontFamily: "'Cinzel', serif", letterSpacing: 1, background: "linear-gradient(90deg, rgba(123,94,167,0.25), rgba(212,168,67,0.25))", border: "1px solid rgba(212,168,67,0.6)", color: "#E8C8F0", boxShadow: "0 0 16px rgba(123,94,167,0.3)" }}>
            📖 Intrigue : {sagaActive.emoji} {sagaActive.titre}
          </span>
        </div>
      ) : arthurCarte ? (
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <span style={{ display: "inline-block", padding: "6px 20px", borderRadius: 100, fontSize: 12, fontWeight: 800, fontFamily: "'Cinzel', serif", letterSpacing: 1, background: "linear-gradient(90deg, rgba(192,57,43,0.25), rgba(212,168,67,0.25))", border: "1px solid rgba(212,168,67,0.6)", color: "#F0D080", boxShadow: "0 0 16px rgba(212,168,67,0.3)" }}>
            👴 Le retour d'Arthur l'Ancien
          </span>
        </div>
      ) : null}

      {/* LA CARTE */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 20px", touchAction: "none" }}>
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{
            maxWidth: 350, width: "100%", position: "relative",
            background: "linear-gradient(170deg, #241a0d 0%, #18110a 100%)",
            border: "2px solid #6b5220", borderRadius: 20, padding: "26px 22px 22px",
            cursor: dragging ? "grabbing" : "grab", userSelect: "none",
            transform: cardExit === "gauche" ? "translateX(-130%) rotate(-22deg)" : cardExit === "droite" ? "translateX(130%) rotate(22deg)" : `translateX(${dragX}px) rotate(${dragX * 0.045}deg)`,
            opacity: cardExit ? 0 : 1,
            transition: cardExit ? "transform .3s ease, opacity .3s ease" : dragging ? "none" : "transform .3s ease",
            boxShadow: "0 14px 44px rgba(0,0,0,0.6), inset 0 1px 0 rgba(212,168,67,0.15)",
          }}
        >
          {/* Teinte selon le sens du swipe */}
          <div style={{ position: "absolute", inset: 0, borderRadius: 18, pointerEvents: "none", transition: "opacity .2s",
            opacity: choixActif ? Math.min(0.5, Math.abs(dragX) / 200) : 0,
            background: choixActif === "gauche" ? "linear-gradient(90deg, rgba(192,57,43,0.5), transparent 60%)" : choixActif === "droite" ? "linear-gradient(270deg, rgba(82,200,120,0.5), transparent 60%)" : "transparent" }} />

          {/* Médaillon du personnage */}
          <div style={{ textAlign: "center", marginBottom: 16, position: "relative" }}>
            <div style={{ width: 92, height: 92, margin: "0 auto 10px", borderRadius: "50%", background: "radial-gradient(circle at 50% 35%, #3a2a14, #14100a)", border: "2px solid #8B6914", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 2px 8px rgba(0,0,0,0.6), 0 0 16px rgba(212,168,67,0.15)" }}>
              <span style={{ fontSize: 50 }}>{perso.emoji}</span>
            </div>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 18, fontWeight: 700, letterSpacing: 0.5, textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}>{perso.nom}</div>
            <div style={{ fontSize: 10, color: "#b89048", textTransform: "uppercase", letterSpacing: 2, marginTop: 2 }}>{perso.role}</div>
          </div>

          {/* Séparateur doré */}
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(212,168,67,0.5), transparent)", margin: "0 0 16px" }} />

          {/* Texte de la requête — doré clair, bien lisible */}
          <p style={{ color: "#F5E6C8", fontSize: 15.5, lineHeight: 1.7, textAlign: "center", minHeight: 110, margin: 0, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>« {carte.texte} »</p>

          {/* Label du choix selon le sens du drag */}
          <div style={{ height: 30, textAlign: "center", marginTop: 10 }}>
            {choixActif && (
              <span style={{ display: "inline-block", padding: "5px 18px", borderRadius: 100, fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif",
                background: choixActif === "gauche" ? "rgba(192,57,43,0.25)" : "rgba(82,200,120,0.25)",
                border: `1px solid ${choixActif === "gauche" ? "rgba(192,57,43,0.6)" : "rgba(82,200,120,0.6)"}`,
                color: choixActif === "gauche" ? "#FF9B8A" : "#9BE8B5" }}>
                {choixActif === "gauche" ? "👈 " : ""}{carte[choixActif].label}{choixActif === "droite" ? " 👉" : ""}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Boutons (fallback + clarté) */}
      <div style={{ display: "flex", gap: 12, justifyContent: "center", padding: "16px 20px 22px" }}>
        <button onClick={() => jouerChoix("gauche")} style={{ ...btnChoix, borderColor: "rgba(192,57,43,0.4)" }}>👈 {carte.gauche.label}</button>
        <button onClick={() => jouerChoix("droite")} style={{ ...btnChoix, borderColor: "rgba(82,200,120,0.4)" }}>{carte.droite.label} 👉</button>
      </div>

      <div style={{ textAlign: "center", fontSize: 10, color: "#8a7444", paddingBottom: 16, letterSpacing: 0.5 }}>Glisse la carte à gauche ou à droite, ou utilise les boutons</div>
    </div>
  );
}

// ----- PANNEAU MÉTA (succès + galerie) -----
function MetaPanel({ succes, galerie, onClose }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#14100a", border: "1px solid rgba(212,168,67,0.4)", borderRadius: 16, padding: 24, maxWidth: 440, width: "100%", maxHeight: "85vh", overflowY: "auto" }}>
        <div style={{ textAlign: "center", fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>🏆 Succès</div>
        <div style={{ textAlign: "center", fontSize: 11, color: "#9a7a4a", marginBottom: 16 }}>{succes.length}/{SUCCES.length} débloqués</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {SUCCES.map(s => {
            const ok = succes.includes(s.id);
            return (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, background: ok ? "rgba(212,168,67,0.1)" : "rgba(255,255,255,0.02)", border: `1px solid ${ok ? "rgba(212,168,67,0.3)" : "rgba(255,255,255,0.05)"}`, opacity: ok ? 1 : 0.5 }}>
                <span style={{ fontSize: 24, filter: ok ? "none" : "grayscale(1)" }}>{ok ? s.emoji : "🔒"}</span>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: ok ? "#F0D080" : "#8a7a5a", fontFamily: "'Cinzel', serif" }}>{s.nom}</div>
                  <div style={{ fontSize: 11, color: "#9a7a4a" }}>{s.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
        {galerie.length > 0 && (
          <>
            <div style={{ textAlign: "center", fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 16, fontWeight: 700, marginBottom: 12 }}>👑 Galerie des Rois</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
              {galerie.map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 14px", borderRadius: 8, background: "rgba(255,255,255,0.02)", fontSize: 12 }}>
                  <span style={{ color: "#e0c89a" }}>{r.nom}</span>
                  <span style={{ color: "#9a7a4a", fontSize: 11 }}>{r.cause ? `✨ ${r.cause}` : r.jauge ? JAUGES[r.jauge]?.emoji : ""} · {r.annees} ans</span>
                </div>
              ))}
            </div>
          </>
        )}
        <button onClick={onClose} style={{ width: "100%", background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "12px", borderRadius: 8, cursor: "pointer", fontFamily: "'Cinzel', serif", fontWeight: 700 }}>Fermer</button>
      </div>
    </div>
  );
}

// ----- STYLES -----
const wrap = { minHeight: "100vh", background: "radial-gradient(ellipse at top, #1a1208, #0d0a06)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#e8d4a8", fontFamily: "Georgia, serif" };
const wrapGame = { minHeight: "100vh", background: "radial-gradient(ellipse at top, #1a1208, #0d0a06)", display: "flex", flexDirection: "column", color: "#e8d4a8", fontFamily: "Georgia, serif", maxWidth: 480, margin: "0 auto", width: "100%" };
const btnPrimary = { background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "14px 32px", borderRadius: 8, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase" };
const btnGhost = { background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "#9a7a4a", padding: "8px 18px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "serif" };
const btnChoix = { flex: 1, maxWidth: 170, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,168,67,0.25)", color: "#e0c89a", padding: "13px 14px", borderRadius: 10, fontSize: 13, cursor: "pointer", fontFamily: "serif", lineHeight: 1.3 };
