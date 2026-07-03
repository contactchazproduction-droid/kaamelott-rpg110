import { useState, useEffect, useRef, useCallback } from "react";
import { CLASSES, SCENES, RANDOM_EVENTS, COMBAT_ENNEMIS } from "./story";
import { getPnjReaction } from "./story/pnj_reactions";
import CombatPokemon, { getSceneImage } from "./CombatPokemon";
import AmbientMusic from "./Music";
import { ACHIEVEMENTS, checkAchievements, loadUnlockedAchievements, saveUnlockedAchievements } from "./achievements";
import { marquerFinVue, marquerLieuVisite, marquerChapitreFini, calculerCompletion, FINS_CATALOGUE, LIEUX_CATALOGUE, CHAPITRES_CATALOGUE } from "./completion";
import { getSceneArt } from "./SceneArt";
import { getSceneTableau } from "./SceneFrame";
import MiniGame from "./MiniGames";
import { CodexScreen, discoverCodex, loadCodexDiscovered, codexTotal } from "./Codex";
import WorldMap, { LOCATIONS } from "./WorldMap";
import { getPortrait, getClassPortrait } from "./Portraits";
import { SFX, enableSounds, disableSounds, isSoundEnabled } from "./Sounds";
import { getGlobalCount, addHeroToWall, getHeroesWall, isLocalMode } from "./Leaderboard";
import CombatV2 from "./CombatV2";
import { ENEMY_SPRITES } from "./Sprites";
import { calculerNiveau, xpProchainNiveau, XP_GAINS, getPvBonus, getCapaciteClasse } from "./Leveling";
import "./styles.css";
import { STAT_LABELS } from "./constants";
import StatBar from "./components/StatBar";
import HPBar from "./components/HPBar";
import VictoryCinematic from "./VictoryCinematic";
import RomanceCinematic from "./RomanceCinematic";
import HordeCinematic from "./HordeCinematic";
import SceneCinematic from "./SceneCinematic";
import SceneBackdrop from "./SceneBackdrop";
import ChapterCard from "./ChapterCard";
import SiegeTD from "./SiegeTD";
import IntroCinematic from "./IntroCinematic";
import CinematicImage from "./CinematicImage";
import { CINEMATIQUES } from "./story/cinematiques-config";
import { REPUTATION_INIT, appliquerReputation, titreReputation, AXES, AXES_META } from "./story/reputation";
import TitleHero from "./TitleHero";
import SiegePanel from "./SiegePanel";
import { agregerLootsBoss } from "./story/loots-boss";
import EnfersBoutique from "./EnfersBoutique";
import { agregerBonusAchats } from "./enfers-boutique";
import TypewriterText from "./components/TypewriterText";
import DustParticles from "./components/DustParticles";

// NOUVEAU COMPOSANT COMBAT - remplace l'ancien

function EndCard({ stats, inventaire, selectedClass, history, onRestart, fin, gameStats, newGamePlus, onNewGamePlus, affection = {}, onEnfers }) {
  const unlockedNow = gameStats ? checkAchievements(gameStats) : [];
  const allUnlocked = (() => { try { return saveUnlockedAchievements(unlockedNow.map(a => a.id)); } catch { return unlockedNow.map(a => a.id); } })();
  const canvasRef = useRef(null);
  const [downloaded, setDownloaded] = useState(false);
  const [shareImage, setShareImage] = useState(null);
  // Compteur global + mur des héros
  const [globalCount, setGlobalCount] = useState(null);
  const [heroesWall, setHeroesWall] = useState([]);
  const [wallLoading, setWallLoading] = useState(true);
  const postedRef = useRef(false);

  // N'enregistrer au mur que les vraies fins (épique ou victoire), pas les game over
  const estVraieFin = fin?.type === "epique" || gameStats?.graalDetruit || gameStats?.bossVaincu;

  // Marquer les complétions globales (victoire principale, donjon des Enfers)
  useEffect(() => {
    if (gameStats?.graalDetruit || gameStats?.bossVaincu || gameStats?.graalTrouve) marquerFinVue("fin_victoire");
    if (gameStats?.enfersComplete) marquerFinVue("enfers_complete");
  }, [gameStats]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setWallLoading(true);
      // Poster le héros une seule fois si c'est une vraie fin
      if (estVraieFin && !postedRef.current) {
        postedRef.current = true;
        await addHeroToWall({
          nom: selectedClass?.nom || "Chevalier",
          classe: selectedClass?.id || "chevalier",
          titre: fin?.titre || "Le Sauveur de Camelot",
          moral: gameStats?.moralite || 0,
          romance: gameStats?.grandAmour ? 1 : 0,
        });
      }
      const count = await getGlobalCount();
      const heroes = await getHeroesWall();
      if (!cancelled) {
        setGlobalCount(count);
        setHeroesWall(heroes || []);
        setWallLoading(false);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 600, H = 400;
    canvas.width = W; canvas.height = H;

    ctx.fillStyle = "#0d0a06";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(212,168,67,0.3)";
    ctx.strokeRect(10, 10, W-20, H-20);
    ctx.strokeRect(14, 14, W-28, H-28);

    ctx.fillStyle = "#D4A843";
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("CAMELOT, C'EST NUL. RPG", W/2, 55);

    ctx.fillStyle = "#a89070";
    ctx.font = "italic 14px Georgia, serif";
    ctx.fillText("Le RPG", W/2, 78);

    ctx.fillStyle = "rgba(212,168,67,0.1)";
    ctx.fillRect(20, 95, W-40, 1);

    ctx.fillStyle = "#c8a87a";
    ctx.font = "16px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(`${selectedClass?.emoji} ${selectedClass?.nom}`, 40, 130);

    ctx.font = "12px Georgia, serif";
    ctx.fillStyle = "#7a5c2a";
    ctx.fillText(`${history.length} scènes · ${inventaire.length} objets`, 40, 152);

    let sx = 40, sy = 185;
    Object.entries(stats).filter(([k]) => STAT_LABELS[k]).forEach(([k, v], i) => {
      if (i === 3) { sx = 320; sy = 185; }
      const info = STAT_LABELS[k];
      ctx.fillStyle = "#5a3a1a";
      ctx.font = "11px Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText(`${info.emoji} ${info.label}`, sx, sy);
      ctx.fillStyle = info.color;
      ctx.font = "bold 11px Georgia, serif";
      ctx.fillText(`${v}`, sx + 140, sy);
      sy += 22;
    });

    if (inventaire.length > 0) {
      ctx.fillStyle = "rgba(212,168,67,0.1)";
      ctx.fillRect(20, 300, W-40, 1);
      ctx.fillStyle = "#7a5c2a";
      ctx.font = "11px Georgia, serif";
      ctx.textAlign = "left";
      const itemStr = inventaire.slice(0, 3).join("  ·  ") + (inventaire.length > 3 ? `  +${inventaire.length - 3}` : "");
      ctx.fillText(itemStr, 40, 322);
    }

    ctx.fillStyle = "#3a2810";
    ctx.font = "11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("camelot-rpgv2.vercel.app", W/2, H - 20);
  }, []);

  const download = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 1. Tenter le partage natif (le meilleur sur mobile : Threads, Insta, etc.)
    try {
      const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
      if (blob && navigator.canShare) {
        const file = new File([blob], "camelot-quete.png", { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Camelot, c'est nul.",
            text: "Ma quête du Graal ! camelot-rpgv2.vercel.app",
          });
          setDownloaded(true);
          return;
        }
      }
    } catch (e) {
      // annulé ou non supporté → on continue vers le fallback
    }

    // 2. Tenter le téléchargement classique (desktop surtout)
    let downloadWorked = false;
    try {
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "camelot-quete.png";
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      downloadWorked = true;
      setDownloaded(true);
    } catch (e) {
      downloadWorked = false;
    }

    // 3. Fallback mobile fiable : afficher l'image dans un modal (appui long pour enregistrer)
    // On l'affiche TOUJOURS sur mobile car link.click() y est souvent ignoré silencieusement
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    if (isMobile || !downloadWorked) {
      try {
        setShareImage(canvas.toDataURL("image/png"));
      } catch (e) {
        // ultime recours
      }
    }
  };

  const lacheteMax = stats.lachete > 12;
  const incomprehensionMax = stats.incomprehension > 12;
  const charismMax = stats.charisme > 12;
  const courageMax = stats.courage > 12;

  const ending = lacheteMax
    ? "Vous avez fui tellement de fois que vous êtes devenu champion régional de fuite. Arthur a encadré votre lettre de démission."
    : incomprehensionMax
    ? "Vous n'avez rien compris à cette quête du début à la fin. Et pourtant vous avez le Graal. La vie est décidément très bizarre."
    : charismMax
    ? "Votre charme légendaire a résolu chaque problème sans combattre. Lancelot est jaloux. C'est la plus belle victoire."
    : courageMax
    ? "Votre bravoure était soit admirable soit complètement irresponsable. Probablement les deux. Camelot a besoin des deux."
    : "Une quête honnête. Ni héroïque ni catastrophique. Exactement ce que Camelot méritait.";

  return (
    <div className="parchment-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "serif", position: "relative" }}>
      <div style={{ maxWidth: 640, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>{fin?.emoji || "🏆"}</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 28, marginBottom: 6, letterSpacing: -1 }}>{fin?.titre || "Vous avez trouvé le Graal"}</h1>
        <p style={{ color: "#c9a55f", fontStyle: "italic", marginBottom: 24, fontSize: 14, lineHeight: 1.7 }}>{fin?.desc}</p>

        <div style={{ background: "rgba(212,168,67,0.03)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 16, padding: "24px", marginBottom: 24 }}>
          <p style={{ color: "#cbb68f", lineHeight: 2.2, fontStyle: "italic", fontSize: 15 }}>
            Arthur regarde le Graal. Léodagan regarde Arthur.<br />
            Perceval regarde le plafond. Bohort chuchote des références.<br />
            Lancelot vérifie son reflet dans son armure.<br /><br />
            — Bon, dit Arthur. C'est bien.<br />
            — Merci Sire.<br />
            — Vous pouvez vous rasseoir.<br /><br />
            Vous vous rasseyez. La Table Ronde continue.<br />
            Mais le Graal est là. C'est déjà ça.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
          {Object.entries(stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
            <div key={k} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,168,67,0.1)", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>{STAT_LABELS[k]?.emoji}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: STAT_LABELS[k]?.color }}>{v}</div>
              <div style={{ fontSize: 9, color: "#b89048", textTransform: "uppercase", letterSpacing: 1 }}>{STAT_LABELS[k]?.label}</div>
            </div>
          ))}
        </div>

        {/* RÉSUMÉ DE LA LÉGENDE — récap de partie enrichi */}
        {(() => {
          const totalScenes = 192;
          const completion = Math.min(100, Math.round(((gameStats?.scenesVisitees || history.length) / totalScenes) * 100));
          const moral = gameStats?.moralite ?? 0;
          const moralLabel = moral >= 6 ? "Parangon de Vertu" : moral >= 2 ? "Globalement Bon" : moral > -2 ? "Moralement Souple" : moral > -6 ? "Plutôt Vilain" : "Crapule Absolue";
          const moralEmoji = moral >= 2 ? "😇" : moral > -2 ? "⚖️" : "😈";
          const moralColor = moral >= 2 ? "#52C878" : moral > -2 ? "#D4A843" : "#C0392B";
          const moralPct = Math.round(((moral + 10) / 20) * 100);
          const romanceMax = Math.max(affection?.demetra || 0, affection?.dameLac || 0, affection?.guenievre || 0);
          const romanceNom = romanceMax >= 4 ? (affection.demetra === romanceMax ? "Demetra" : affection.dameLac === romanceMax ? "la Dame du Lac" : "Guenièvre") : null;
          const lignes = [
            { emoji: "🗺️", label: "Complétion", valeur: `${completion}%` },
            { emoji: "📜", label: "Scènes vécues", valeur: gameStats?.scenesVisitees || history.length },
            { emoji: "⚔️", label: "Combats gagnés", valeur: gameStats?.combatsGagnes || 0 },
            { emoji: "🎒", label: "Objets amassés", valeur: gameStats?.objetsMax || inventaire.length },
            { emoji: "⭐", label: "Niveau atteint", valeur: gameStats?.niveauMax || 1 },
            { emoji: "🏆", label: "Succès", valeur: `${allUnlocked.length}/${ACHIEVEMENTS.length}` },
          ];
          return (
            <div style={{ marginBottom: 24, background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 12, padding: "20px" }}>
              <div style={{ fontSize: 11, color: "#D4A843", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, fontFamily: "'Cinzel', serif" }}>📖 Le Résumé de ta Légende</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 18 }}>
                {lignes.map((l, i) => (
                  <div key={i} style={{ background: "rgba(0,0,0,0.2)", borderRadius: 8, padding: "10px 6px", textAlign: "center" }}>
                    <div style={{ fontSize: 18 }}>{l.emoji}</div>
                    <div style={{ fontSize: 17, fontWeight: 900, color: "#F0D080", fontFamily: "'Cinzel', serif" }}>{l.valeur}</div>
                    <div style={{ fontSize: 8, color: "#b89048", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{l.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: romanceNom ? 14 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: "#cbb68f" }}>Alignement final</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: moralColor }}>{moralEmoji} {moralLabel}</span>
                </div>
                <div style={{ position: "relative", height: 8, background: "linear-gradient(90deg, #C0392B, #D4A843 50%, #52C878)", borderRadius: 100, opacity: 0.85 }}>
                  <div style={{ position: "absolute", top: -3, left: `calc(${moralPct}% - 7px)`, width: 14, height: 14, borderRadius: "50%", background: "#fff", border: `2px solid ${moralColor}`, boxShadow: "0 0 6px rgba(0,0,0,0.5)" }} />
                </div>
              </div>
              {romanceNom && (
                <div style={{ textAlign: "center", fontSize: 12, color: "#E89BB0", background: "rgba(232,155,176,0.08)", border: "1px solid rgba(232,155,176,0.2)", borderRadius: 8, padding: "8px" }}>
                  💕 Votre cœur appartient à <strong>{romanceNom}</strong>
                </div>
              )}
            </div>
          );
        })()}

        {inventaire.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, color: "#b89048", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Inventaire final</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {inventaire.map((item, i) => (
                <span key={i} style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "4px 12px", fontSize: 11, color: "#D4A843" }}>{item}</span>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <canvas ref={canvasRef} style={{ display: "none" }} />
          <button onClick={download} style={{ background: downloaded ? "rgba(45,106,79,0.2)" : "rgba(212,168,67,0.15)", border: `1px solid rgba(212,168,67,${downloaded ? "0.2" : "0.4"})`, color: downloaded ? "#2D6A4F" : "#D4A843", padding: "12px 28px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif", marginBottom: 12 }}>
            {downloaded ? "✓ C'est fait !" : "📸 Partager / Télécharger ma carte"}
          </button>
          <div style={{ fontSize: 11, color: "#a8895a", marginBottom: 16 }}>Partage ton résultat sur Threads !</div>
        </div>

        {/* MODAL IMAGE (fallback mobile fiable : appui long pour enregistrer) */}
        {shareImage && (
          <div onClick={() => setShareImage(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ color: "#D4A843", fontSize: 14, fontFamily: "'Cinzel', serif", marginBottom: 16, textAlign: "center", letterSpacing: 1 }}>
              📲 Appui long sur l'image<br />pour l'enregistrer ou la partager
            </div>
            <img src={shareImage} alt="Ma carte Camelot" style={{ maxWidth: "100%", maxHeight: "70vh", borderRadius: 8, border: "2px solid rgba(212,168,67,0.4)" }} />
            <button onClick={(e) => { e.stopPropagation(); setShareImage(null); }} style={{ marginTop: 20, background: "rgba(212,168,67,0.15)", border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", padding: "10px 28px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
              Fermer
            </button>
          </div>
        )}

        {/* SUCCÈS DÉBLOQUÉS */}
        {unlockedNow.length > 0 && (
          <div style={{ marginBottom: 24, background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 12, padding: "20px" }}>
            <div style={{ fontSize: 11, color: "#D4A843", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14, fontFamily: "'Cinzel', serif" }}>
              🎖️ Succès débloqués ({unlockedNow.length})
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {unlockedNow.map(a => (
                <div key={a.id} title={a.desc} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 100, padding: "6px 12px" }}>
                  <span style={{ fontSize: 16 }}>{a.emoji}</span>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 11, color: "#D4A843", fontWeight: 700 }}>{a.nom}</div>
                    <div style={{ fontSize: 9, color: "#c9a55f" }}>{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 10, color: "#b89048", marginTop: 12 }}>
              {allUnlocked.length}/{ACHIEVEMENTS.length} succès débloqués au total
            </div>
          </div>
        )}

        {/* COMPTEUR GLOBAL + MUR DES HÉROS */}
        {estVraieFin && (
          <div style={{ margin: "24px 0", padding: "20px", background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 12 }}>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 13, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>⚔️ La Légende de Camelot</div>
            {globalCount !== null ? (
              <div style={{ fontSize: 28, fontWeight: 900, color: "#F0C040", fontFamily: "'Cinzel', serif", marginBottom: 4 }}>
                {globalCount.toLocaleString("fr-FR")}
              </div>
            ) : (
              <div style={{ fontSize: 14, color: "#a8895a", marginBottom: 4 }}>…</div>
            )}
            <div style={{ fontSize: 12, color: "#cbb68f", marginBottom: 16 }}>
              {globalCount !== null ? `aventurier${globalCount > 1 ? "s ont" : " a"} sauvé Camelot${isLocalMode() ? " (toi inclus !)" : ""}` : "Connexion à la légende..."}
            </div>

            {/* Mur des héros */}
            {!wallLoading && heroesWall.length > 0 && (
              <div style={{ textAlign: "left", marginTop: 12, borderTop: "1px solid rgba(212,168,67,0.15)", paddingTop: 12 }}>
                <div style={{ fontSize: 10, color: "#c9a55f", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8, fontFamily: "'Cinzel', serif" }}>🏰 Le Mur des Héros</div>
                <div style={{ maxHeight: 160, overflow: "auto" }}>
                  {heroesWall.slice(0, 12).map((h, i) => {
                    const emoji = { chevalier: "⚔️", mage: "🧙", barde: "🎵", cuisinier: "🍳" }[h.classe] || "⚔️";
                    const moralEmoji = (h.moral >= 6) ? " 😇" : (h.moral <= -6) ? " 😈" : "";
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", background: i % 2 ? "transparent" : "rgba(255,255,255,0.02)", borderRadius: 4, fontSize: 12 }}>
                        <span style={{ fontSize: 14 }}>{emoji}</span>
                        <span style={{ color: "#e0c89a", flex: 1 }}>
                          {h.titre}{moralEmoji}{h.romance ? " 💕" : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {isLocalMode() && (
              <div style={{ fontSize: 9, color: "#8a7558", marginTop: 10, fontStyle: "italic" }}>
                (Compteur local pour l'instant — bientôt partagé avec toute la communauté !)
              </div>
            )}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onRestart} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "14px 32px", borderRadius: 4, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
            Recommencer
          </button>
          {(gameStats?.graalDetruit || gameStats?.bossVaincu || gameStats?.graalTrouve) && fin?.finType !== "mauvaise" && (
            <button onClick={onEnfers} style={{ background: "linear-gradient(135deg, #C0392B, #6a1a10)", border: "1px solid #E8704080", color: "#FFD0B0", padding: "14px 28px", borderRadius: 4, fontSize: 13, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase", boxShadow: "0 0 16px rgba(192,57,43,0.4)" }}>
              🔥 Les Enfers de Kaamelott
            </button>
          )}
          {fin?.type !== "lachete" && !newGamePlus && (
            <button onClick={onNewGamePlus} style={{ background: "rgba(192,57,43,0.15)", border: "1px solid rgba(192,57,43,0.4)", color: "#C0392B", padding: "14px 28px", borderRadius: 4, fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase" }}>
              ♾️ New Game + (plus dur)
            </button>
          )}
        </div>
        {/* TEASE VISUEL DES ENFERS */}
        {(gameStats?.graalDetruit || gameStats?.bossVaincu || gameStats?.graalTrouve) && fin?.finType !== "mauvaise" && !gameStats?.enfersComplete && (
          <div onClick={onEnfers} style={{ marginTop: 20, cursor: "pointer", position: "relative", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(232,112,64,0.4)", background: "linear-gradient(180deg, #1a0a08, #2a0d08)", padding: "18px 16px", textAlign: "center", boxShadow: "0 0 24px rgba(192,57,43,0.25)" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 120%, rgba(232,112,64,0.35), transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <div style={{ width: 54, height: 76, flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: ENEMY_SPRITES.graal_retraite }} />
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#FF8C5A", fontFamily: "'Cinzel', serif", letterSpacing: 1, marginBottom: 4 }}>🔥 LES ENFERS DE KAAMELOTT</div>
                <div style={{ fontSize: 12, color: "#e8b89a", lineHeight: 1.5, fontStyle: "italic" }}>Un donjon descendant. 6 boss délirants. Un défi pour les vrais héros... et un secret qui t'attend tout en bas. <span style={{ color: "#FF8C5A", fontWeight: 700 }}>Oseras-tu descendre ?</span></div>
              </div>
            </div>
          </div>
        )}
        {newGamePlus && <div style={{ fontSize: 11, color: "#C0392B", marginTop: 12, fontFamily: "'Cinzel', serif" }}>♾️ Mode New Game + actif — ennemis renforcés</div>}
      </div>
    </div>
  );
}

// ===== ÉCRAN "100% CAMELOT" (complétion) =====
function CompletionScreen({ onClose }) {
  const totalSucces = ACHIEVEMENTS.length;
  const nbSucces = loadUnlockedAchievements().length;
  const { pct, cats, finsVues, lieuxVus, chapsFinis } = calculerCompletion(nbSucces, totalSucces);
  const succesIds = loadUnlockedAchievements();

  const Section = ({ titre, items, estFait, renduItem }) => (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontSize: 12, color: "#D4A843", letterSpacing: 1, textTransform: "uppercase", fontFamily: "'Cinzel', serif", marginBottom: 10, fontWeight: 700 }}>{titre}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {items.map((it, i) => {
          const fait = estFait(it);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, background: fait ? "rgba(82,200,120,0.08)" : "rgba(255,255,255,0.02)", border: `1px solid ${fait ? "rgba(82,200,120,0.25)" : "rgba(255,255,255,0.05)"}`, opacity: fait ? 1 : 0.65 }}>
              <span style={{ fontSize: 18, filter: fait ? "none" : "grayscale(0.8)" }}>{fait ? (it.emoji || "✅") : "🔒"}</span>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontSize: 13, color: fait ? "#9BE8B5" : "#c8a87a", fontWeight: 600 }}>{renduItem(it)}</div>
                {!fait && it.indice && <div style={{ fontSize: 11, color: "#9a7a4a", fontStyle: "italic", marginTop: 2 }}>💡 {it.indice}</div>}
              </div>
              <span style={{ fontSize: 12, color: fait ? "#52C878" : "#6a5a3a" }}>{fait ? "✓" : "—"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 2000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "30px 16px", overflowY: "auto" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(180deg, #1a1409, #120d07)", border: "1px solid rgba(212,168,67,0.35)", borderRadius: 18, padding: "28px 24px", maxWidth: 480, width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Cinzel', serif" }}>Complétion</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 26, margin: "4px 0 0" }}>100% Camelot</h2>
        </div>
        <div style={{ textAlign: "center", margin: "16px 0 24px" }}>
          <div style={{ fontSize: 44, fontWeight: 900, color: pct >= 100 ? "#52C878" : "#D4A843", fontFamily: "'Cinzel', serif", textShadow: "0 0 18px rgba(212,168,67,0.4)" }}>{pct}%</div>
          <div style={{ height: 10, background: "rgba(255,255,255,0.08)", borderRadius: 100, overflow: "hidden", margin: "10px auto 0", maxWidth: 320 }}>
            <div style={{ width: `${pct}%`, height: "100%", background: pct >= 100 ? "linear-gradient(90deg,#52C878,#9BE8B5)" : "linear-gradient(90deg,#8B6914,#F0D080)", transition: "width .6s ease" }} />
          </div>
          {pct >= 100
            ? <div style={{ fontSize: 13, color: "#52C878", marginTop: 10, fontFamily: "'Cinzel', serif" }}>🏆 Légende accomplie ! Tu as TOUT vu de Camelot.</div>
            : <div style={{ fontSize: 12, color: "#9a7a4a", marginTop: 10 }}>Il te reste des choses à découvrir, ô futur bras cassé.</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 24, flexWrap: "wrap", gap: 8 }}>
          {cats.map(c => (
            <div key={c.cle} style={{ textAlign: "center", minWidth: 64 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: c.fait >= c.total ? "#52C878" : "#D4A843", fontFamily: "'Cinzel', serif" }}>{c.fait}/{c.total}</div>
              <div style={{ fontSize: 9.5, color: "#9a7a4a", textTransform: "uppercase", letterSpacing: 1 }}>{c.cle}</div>
            </div>
          ))}
        </div>
        <Section titre="📖 Chapitres terminés" items={CHAPITRES_CATALOGUE}
          estFait={(c) => chapsFinis.includes(c.num)} renduItem={(c) => c.nom} />
        <Section titre="🏁 Fins découvertes" items={FINS_CATALOGUE}
          estFait={(f) => finsVues.includes(f.id)} renduItem={(f) => f.nom} />
        <Section titre="🗺️ Lieux visités" items={LIEUX_CATALOGUE}
          estFait={(l) => lieuxVus.includes(l.id)} renduItem={(l) => l.nom} />
        <Section titre="🏆 Succès" items={ACHIEVEMENTS}
          estFait={(a) => succesIds.includes(a.id)} renduItem={(a) => a.nom || a.titre || a.label} />
        <button onClick={onClose} style={{ width: "100%", marginTop: 8, background: "rgba(212,168,67,0.12)", border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", padding: "13px", borderRadius: 10, cursor: "pointer", fontFamily: "'Cinzel', serif", fontWeight: 700, letterSpacing: 1 }}>Fermer</button>
      </div>
    </div>
  );
}

// Accès localStorage sécurisé (évite tout crash en navigation privée ou stockage bloqué)
const safeLS = {
  get: (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set: (key, val) => { try { localStorage.setItem(key, val); } catch (e) {} },
  remove: (key) => { try { localStorage.removeItem(key); } catch (e) {} },
  getJSON: (key) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
};

export default function CamelotRPG() {
  const [phase, setPhase] = useState("title");
  const [selectedClass, setSelectedClass] = useState(null);
  const [stats, setStats] = useState({});
  const [pvMax, setPvMax] = useState(20);
  const [inventaire, setInventaire] = useState([]);
  const [sceneId, setSceneId] = useState("intro");
  const [textIdx, setTextIdx] = useState(0);
  const [texteRapide, setTexteRapide] = useState(() => safeLS.get("camelot_texte_rapide") === "1"); // mode texte instantané
  const [showChoices, setShowChoices] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null); // événement beforeinstallprompt (PWA)
  const [showInstallHelp, setShowInstallHelp] = useState(false); // modal d'instructions manuelles
  const [lastRep, setLastRep] = useState("");
  const [showRep, setShowRep] = useState(false);
  const [statFlash, setStatFlash] = useState(null);
  const [flashStats, setFlashStats] = useState({});
  const [history, setHistory] = useState([]);
  const [choixFaits, setChoixFaits] = useState([]); // choix d'action déjà effectués (clé: sceneId|texte)
  const [journal, setJournal] = useState([]);
  const [indices, setIndices] = useState([]); // indices d'enquête réunis (Chapitre 4)
  const [showJournal, setShowJournal] = useState(false);
  const [randomEvent, setRandomEvent] = useState(null);
  const [showRandomEvent, setShowRandomEvent] = useState(false);
  const [combatId, setCombatId] = useState(null);
  const [showCombat, setShowCombat] = useState(false);
  const [pendingNext, setPendingNext] = useState(null);
  const [cervoiseCount, setCervoiseCount] = useState(0);
  const [gameStats, setGameStats] = useState({ combatsGagnes: 0, cervoisesBues: 0, romances: 0, objetsMax: 0, scenesVisitees: 0, dragueGuenievre: false, enigmeMerlin: false, cuisine: false });
  const [newGamePlus, setNewGamePlus] = useState(false);
  const [memories, setMemories] = useState({ demetra: false, dameLac: false, guenievre: false });
  const [affection, setAffection] = useState({ demetra: 0, dameLac: 0, guenievre: 0 });
  const [reputation, setReputation] = useState({ ...REPUTATION_INIT });
  const [newAchievements, setNewAchievements] = useState([]);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [showCinematic, setShowCinematic] = useState(false);
  const [showRomanceCine, setShowRomanceCine] = useState(null); // type de romance ou null
  const [siegeEtat, setSiegeEtat] = useState(null); // état de préparation du siège (Ch5)
  const [showHordeCine, setShowHordeCine] = useState(false);
  const [showSceneCine, setShowSceneCine] = useState(null); // type: enfers/triomphe/chute/complot ou null
  const [showChapterCard, setShowChapterCard] = useState(null); // {type:"opening"|"chapitre", chapitre:N} ou null
  const [showSiegeTD, setShowSiegeTD] = useState(false); // tower defense de la bataille (Ch5)
  const [sceneRefresh, setSceneRefresh] = useState(0); // force le remontage du texte après une cinématique
  const [showIntroCine, setShowIntroCine] = useState(false); // cinématique d'ouverture Table Ronde
  const sceneCineRetourRef = useRef(null); // scène où revenir après la cinématique générique
  const [showBoutiqueEnfers, setShowBoutiqueEnfers] = useState(false);
  const [bonusEnfers, setBonusEnfers] = useState(null); // bonus d'équipement achetés
  const [sfxOn, setSfxOn] = useState(false);
  // Activation auto des effets sonores au tout premier clic (politique navigateur)
  useEffect(() => {
    const onFirst = () => {
      if (!isSoundEnabled()) { enableSounds(); setSfxOn(true); }
      window.removeEventListener("pointerdown", onFirst);
    };
    window.addEventListener("pointerdown", onFirst);
    return () => window.removeEventListener("pointerdown", onFirst);
  }, []);
  const [chapitre, setChapitre] = useState(1);
  const [showTransition, setShowTransition] = useState(false);
  const [chapitre1Termine, setChapitre1Termine] = useState(false);
  const [xp, setXp] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(null);
  const reactionsShownRef = useRef([]);
  const cinematicVueRef = useRef(false);
  const cinematicRetourRef = useRef("fin"); // "game" ou "fin" : où aller après la cinématique
  const romanceCineVueRef = useRef({}); // cinématiques romance déjà vues (par scène)
  const hordeCineVueRef = useRef(false); // cinématique de la Horde (Ch5) déjà vue
  const rebondissementVuRef = useRef(false); // rebondissement Ch4 (2e tentative) déjà déclenché
  const sceneCineVuesRef = useRef({}); // cinématiques génériques déjà vues (enfers, complot...)
  const currentReactionRef = useRef(null);
  const [moralite, setMoralite] = useState(0); // -10 (méchant) à +10 (gentil)
  const [miniJeu, setMiniJeu] = useState(null); // type de mini-jeu actif
  const [showCodex, setShowCodex] = useState(false);
  const miniJeuGagneRef = useRef(false);
  const [unlockedLocations, setUnlockedLocations] = useState(["camelot"]);
  const [currentLocation, setCurrentLocation] = useState("camelot");
  const [konami, setKonami] = useState([]);
  const [showKonami, setShowKonami] = useState(false);
  const [devMode, setDevMode] = useState(false); // bouton DEV révélé en tapant "dev"
  const [showDevMenu, setShowDevMenu] = useState(false);
  const [godMode, setGodMode] = useState(false); // dev : invincible + dégâts énormes
  const devTapRef = useRef({ count: 0, last: 0 });
  const KONAMI_CODE = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

  // Capture de l'événement d'installation PWA (pour proposer "Installer l'app")
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallPrompt(e); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    // Si le prompt auto est dispo (Android/Chrome), on l'utilise
    if (installPrompt) {
      installPrompt.prompt();
      try { await installPrompt.userChoice; } catch (e) {}
      setInstallPrompt(null);
      return;
    }
    // Sinon (iOS, ou prompt pas encore prêt), on montre les instructions manuelles
    setShowInstallHelp(true);
  };

  // Détection plateforme + si déjà installé (mode standalone)
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIOS = /iPad|iPhone|iPod/.test(ua);
  const isAndroid = /Android/.test(ua);
  const isMobile = isIOS || isAndroid;
  const isStandalone = typeof window !== "undefined" && (window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator?.standalone === true);

  const scene = SCENES[sceneId];

  useEffect(() => {
    const saved = safeLS.get("camelot_save");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        if (s.phase === "game") {
          setPhase(s.phase); setSelectedClass(s.selectedClass); setStats(s.stats);
          setPvMax(s.pvMax || 20); setInventaire(s.inventaire || []);
          setSceneId(s.sceneId); setHistory(s.history || []);
          setJournal(s.journal || []);
          setXp(s.xp || 0);
          setChapitre(s.chapitre || 1);
          setChapitre1Termine(s.chapitre1Termine || false);
          setAffection(s.affection || { demetra: 0, dameLac: 0, guenievre: 0 });
          setMemories(s.memories || { demetra: false, dameLac: false, guenievre: false });
          setUnlockedLocations(s.unlockedLocations || ["camelot"]);
          setCurrentLocation(s.currentLocation || "camelot");
          setNewGamePlus(s.newGamePlus || false);
          setMoralite(s.moralite || 0);
          if (s.gameStats) setGameStats(s.gameStats);
          if (s.choixFaits) setChoixFaits(s.choixFaits);
          setTextIdx(0); setShowChoices(false);
        }
      } catch(e) {}
    }
  }, []);

  useEffect(() => {
    if (phase === "game") {
      safeLS.set("camelot_save", JSON.stringify({
        phase, selectedClass, stats, pvMax, inventaire, sceneId, history, journal,
        xp, chapitre, chapitre1Termine, affection, memories, unlockedLocations, currentLocation, newGamePlus, moralite, gameStats, choixFaits
      }));
    }
  }, [phase, sceneId, stats, inventaire, xp, chapitre, affection]);

  useEffect(() => {
    const handler = (e) => {
      setKonami(prev => {
        const next = [...prev, e.key].slice(-10);
        if (next.join(",") === KONAMI_CODE.join(",")) setShowKonami(true);
        // Taper "dev" révèle le bouton de développement
        if (next.slice(-3).join("").toLowerCase() === "dev") setDevMode(true);
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Filet de sécurité : si une scène affiche son texte mais que les choix ne s'affichent pas
  // après un délai (typewriter bloqué, retour de cinématique...), on les force pour ne jamais rester bloqué.
  useEffect(() => {
    if (phase !== "game" || showCombat || showChoices) return;
    const sc = SCENES[sceneId];
    const texts = sc?.texte || [];
    const totalChars = texts.join("").length;
    const delay = Math.max(2500, totalChars * 22 + 1800);
    const timer = setTimeout(() => {
      setTextIdx(texts.length - 1);
      setShowChoices(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [sceneId, phase, showCombat, showChoices, sceneRefresh]);

  const startGame = (cls, skipIntro = false) => {
    setSelectedClass(cls);
    // Mémoriser la dernière classe jouée pour la reprise rapide
    try { localStorage.setItem("camelot_last_class", cls.id); } catch (e) {}
    const initStats = { ...cls.stats };
    setStats(initStats);
    setPvMax(initStats.pv || 20);
    setInventaire([]);
    setSceneId(skipIntro ? "depart" : "intro");
    // Générique d'ouverture (uniquement sur une vraie nouvelle partie avec intro)
    // Cinématique d'ouverture (travelling Table Ronde) puis générique, sur une vraie nouvelle partie
    if (!skipIntro) { try { SFX.epic && SFX.epic(); } catch(e){} setShowIntroCine(true); setShowChapterCard({ type: "opening", chapitre: 1 }); }
    setTextIdx(0);
    setShowChoices(false);
    setHistory([]);
    setChoixFaits([]); setIndices([]);
    setCervoiseCount(0);
    // Si on skip l'intro, débloquer les lieux de la scène de départ (sinon goToScene le ferait)
    const lieuxInitiaux = skipIntro && SCENES.depart?.debloque
      ? ["camelot", ...SCENES.depart.debloque]
      : ["camelot"];
    setUnlockedLocations(lieuxInitiaux);
    lieuxInitiaux.forEach(marquerLieuVisite);
    setCurrentLocation("camelot");
    setChapitre(1);
    setChapitre1Termine(false);
    setShowTransition(false);
    setXp(0);
    reactionsShownRef.current = [];
    setMoralite(0);
    setShowLevelUp(null);
    setGameStats({ combatsGagnes: 0, cervoisesBues: 0, romances: 0, objetsMax: 0, scenesVisitees: 0, dragueGuenievre: false, enigmeMerlin: false, cuisine: false });
    setMemories({ demetra: false, dameLac: false, guenievre: false });
    setAffection({ demetra: 0, dameLac: 0, guenievre: 0 });
    setReputation({ ...REPUTATION_INIT });
    setNewAchievements([]);
    setJournal(["📖 La quête commence à Camelot."]);
    safeLS.remove("camelot_save");
    setPhase("game");
  };

  const restart = () => {
    safeLS.remove("camelot_save");
    cinematicVueRef.current = false;
    romanceCineVueRef.current = {};
    hordeCineVueRef.current = false;
    rebondissementVuRef.current = false;
    sceneCineVuesRef.current = {};
    setShowSceneCine(null);
    setShowSiegeTD(false);
    setShowIntroCine(false);
    setShowChapterCard(null);
    setShowCinematic(false);
    setPhase("title");
    setSelectedClass(null);
    setShowCombat(false);
    setCombatId(null);
    setNewGamePlus(false);
  };

  const startNewGamePlus = () => {
    setNewGamePlus(true);
    safeLS.remove("camelot_save");
    // Reset complet pour repartir proprement du début, avec ennemis renforcés sur les 3 chapitres
    setPhase("select");
    setSelectedClass(null);
    setShowCombat(false);
    setCombatId(null);
    setXp(0);
    reactionsShownRef.current = [];
    setMoralite(0);
    setShowLevelUp(null);
    setChapitre(1);
    setChapitre1Termine(false);
    setShowTransition(false);
    setAffection({ demetra: 0, dameLac: 0, guenievre: 0 });
    setReputation({ ...REPUTATION_INIT });
    setMemories({ demetra: false, dameLac: false, guenievre: false });
    setInventaire([]);
    setChoixFaits([]); setIndices([]);
    setUnlockedLocations(["camelot"]);
    setCurrentLocation("camelot");
  };

  // Démarre le chapitre bonus "Les Enfers de Kaamelott" (garde la classe, boost les ennemis)
  const startEnfers = () => {
    // On ouvre d'abord la boutique des Enfers (le joueur dépense ses deniers)
    setShowBoutiqueEnfers(true);
  };

  // La vraie descente, après la boutique (achats = ids des objets achetés)
  const descendreEnfers = (achats = []) => {
    const bonus = agregerBonusAchats(achats);
    setBonusEnfers(bonus);
    setShowBoutiqueEnfers(false);
    setNewGamePlus(true); // les ennemis sont renforcés
    setChapitre(4);
    setShowCombat(false);
    setCombatId(null);
    setShowTransition(false);
    setShowLevelUp(null);
    const baseStats = selectedClass?.stats ? { ...selectedClass.stats } : { ...stats };
    const pvBase = 40 + (bonus.pvMax || 0);
    const boostStats = { ...baseStats, courage: (baseStats.courage || 5) + 8, intelligence: (baseStats.intelligence || 5) + 6, charisme: (baseStats.charisme || 5) + 6, pv: pvBase };
    setStats(boostStats);
    setPvMax(pvBase);
    // L'inventaire des Enfers = les objets achetés (dont Excalibur si rachetée)
    const invEnfers = [];
    if (bonus.excalibur) invEnfers.push("⚔️ Excalibur (rachetée à la Dame)");
    bonus.potions.forEach(p => invEnfers.push(`${p.emoji} ${p.nom}`));
    setInventaire(invEnfers);
    setChoixFaits([]); setIndices([]);
    setHistory([]);
    setPhase("game");
    setSceneId("enfers_intro");
    setTextIdx(0);
    setShowChoices(false);
    safeLS.remove("camelot_save");
    // Cinématique de descente aux Enfers
    if (!sceneCineVuesRef.current.enfers) {
      sceneCineVuesRef.current.enfers = true;
      sceneCineRetourRef.current = null;
      try { SFX.hell && SFX.hell(); } catch(e){}
      setShowSceneCine("enfers");
    }
  };

  // MODE DEV : saute directement à un endroit du jeu pour tester
  const devJump = (cible) => {
    setShowDevMenu(false);
    // On donne une classe + stats correctes pour pouvoir tester normalement
    const cls = selectedClass || CLASSES[0];
    setSelectedClass(cls);
    const baseStats = { ...cls.stats, pv: 20 };
    setShowCombat(false); setCombatId(null); setShowTransition(false); setShowLevelUp(null);
    setTextIdx(0); setShowChoices(false);
    if (cible === "fin") {
      // Remplit quelques stats pour que l'écran de fin soit représentatif
      setStats({ ...baseStats, courage: 30, intelligence: 25, charisme: 40, pv: 20 });
      setInventaire(["⚔️ Excalibur", "🏆 Graal Détruit (deux moitiés)", "💧 Eau Pure du Lac Sacré"]);
      setGameStats(prev => ({ ...prev, combatsGagnes: 5, scenesVisitees: 80, objetsMax: 12, niveauMax: 6, graalDetruit: true, graalTrouve: true, bossVaincu: true }));
      setChapitre(3);
      setPhase("fin");
      return;
    }
    if (cible === "enfers") { startEnfers(); return; }
    if (cible === "cinematique") {
      // Lancer directement la cinématique de victoire pour la tester
      cinematicVueRef.current = true;
      setShowCinematic(true);
      return;
    }
    // chapitres
    setStats(baseStats); setPvMax(20); setInventaire([]); setChoixFaits([]); setIndices([]); setHistory([]);
    setPhase("game");
    if (cible === "ch1") { setChapitre(1); setUnlockedLocations(["camelot", "village", "foret", "montagne", "leodagan", "village_hante"]); setSceneId("depart"); }
    else if (cible === "ch2") { setChapitre(2); setSceneId("ch2_intro"); }
    else if (cible === "ch3") { setChapitre(3); setUnlockedLocations(["camelot"]); setSceneId("ch3_intro"); }
    else if (cible === "ch4") { setChapitre(4); setUnlockedLocations(["camelot"]); setSceneId("ch4_intro"); }
    else if (cible === "ch5") { setChapitre(5); setUnlockedLocations(["camelot"]); setSiegeEtat(null); setSceneId("ch5_intro"); }
  };

  const applyEffets = (effet, currentStats) => {
    const newStats = { ...currentStats };
    const changes = [];
    Object.entries(effet || {}).forEach(([k, v]) => {
      if (k === "pv") {
        newStats.pv = Math.min(pvMax, Math.max(1, (newStats.pv || 10) + v));
        changes.push({ k: "pv", v });
      } else if (newStats[k] !== undefined) {
        newStats[k] = Math.max(0, newStats[k] + v);
        if (v !== 0) changes.push({ k, v });
      }
    });
    return { newStats, changes };
  };

  // Détermine si un choix est de la "navigation" (toujours dispo) vs une action (à usage unique)
  const estNavigation = (choix) => {
    const nav = ["RESTART", "MENU", "FIN", "OUVRIR_CARTE", "CHAPITRE_2", "CHAPITRE_3", "CHAPITRE_4"];
    if (nav.includes(choix.suivant)) return true;
    if (choix.combat) return true; // les combats gèrent déjà leur propre logique
    const t = (choix.texte || "").toLowerCase();
    // Mots-clés de navigation / déplacement
    const motsNav = ["partir", "repartir", "revenir", "retourner", "retour", "aller vers", "aller à", "quitter", "sortir", "continuer", "avancer", "entrer", "rejoindre la carte", "ouvrir la carte", "voyager", "passer l'intro", "explorer la"];
    return motsNav.some(m => t.includes(m));
  };

  const cleChoix = (sId, choix) => `${sId}|${choix.texte}`;

  const applyChoix = (choix) => {
    if (choix.suivant === "RESTART") { restart(); return; }
    if (choix.suivant === "MENU") { restart(); return; }
    if (choix.suivant === "FIN") {
      setPhase("fin");
      return;
    }
    if (choix.suivant === "OUVRIR_CARTE") { setShowMap(true); return; }
    if (choix.suivant === "CHAPITRE_2") { marquerChapitreFini(1); setChapitre1Termine(true); setShowTransition(true); return; }
    if (choix.suivant === "CHAPITRE_3") { marquerChapitreFini(2); setChapitre(3); setUnlockedLocations(["camelot"]); try { SFX.epic && SFX.epic(); } catch(e){} setShowChapterCard({ type: "chapitre", chapitre: 3 }); setTimeout(() => goToScene("ch3_intro"), 50); return; }
    if (choix.suivant === "CHAPITRE_4") { marquerChapitreFini(3); setChapitre(4); setUnlockedLocations(["camelot"]); try { SFX.epic && SFX.epic(); } catch(e){} setShowChapterCard({ type: "chapitre", chapitre: 4 }); setTimeout(() => goToScene("ch4_intro"), 50); return; }
    if (choix.suivant === "CHAPITRE_5") { marquerChapitreFini(4); setChapitre(5); setUnlockedLocations(["camelot"]); setSiegeEtat(null); try { SFX.epic && SFX.epic(); } catch(e){} setShowChapterCard({ type: "chapitre", chapitre: 5 }); setTimeout(() => goToScene("ch5_intro"), 50); return; }

    // Marquer ce choix comme "fait" si c'est une action (pas de la navigation)
    if (!estNavigation(choix)) {
      const cle = cleChoix(sceneId, choix);
      setChoixFaits(prev => prev.includes(cle) ? prev : [...prev, cle]);
    }

    if (choix.rep) {
      setLastRep(choix.rep);
      setShowRep(true);
      setTimeout(() => setShowRep(false), 2000);
    }

    const { newStats, changes } = applyEffets(choix.effet, stats);
    setStats(newStats);

    // Réputation : un choix peut porter un delta `reput: { bravoure:+1, ... }`
    if (choix.reput) {
      setReputation(prev => appliquerReputation(prev, choix.reput));
    }

    if (changes.length > 0) {
      const flashMap = {};
      changes.forEach(c => { flashMap[c.k] = true; });
      setFlashStats(flashMap);
      setTimeout(() => setFlashStats({}), 1500);
      const msgs = changes.filter(c => STAT_LABELS[c.k]).map(c => `${c.v > 0 ? "+" : ""}${c.v} ${STAT_LABELS[c.k]?.label}`);
      if (msgs.length > 0) {
        setStatFlash(msgs.join(" · "));
        setTimeout(() => setStatFlash(null), 2000);
      }
    }

    if (choix.item) { setInventaire(prev => prev.includes(choix.item) ? prev : [...prev, choix.item]); const estChat = choix.item.includes("Tsatsapi") || choix.item.includes("Poganou dans le Bidou"); try { (estChat && SFX.cat) ? SFX.cat() : SFX.item(); } catch(e){ SFX.item(); } }
    if (choix.indice) { setIndices(prev => prev.includes(choix.indice) ? prev : [...prev, choix.indice]); SFX.good && SFX.good(); }
    if (choix.retireExcalibur) setInventaire(prev => prev.filter(i => !i.includes("Excalibur")));

    // Tracking pour les succès
    setGameStats(prev => {
      const next = { ...prev };
      if (choix.suivant === "guenièvre_romance") next.dragueGuenievre = true;
      if (choix.suivant === "merlin_reussi" && sceneId === "merlin_epreuve") next.enigmeMerlin = true;
      if (choix.suivant === "grotte_cuisinier" || choix.suivant === "boss_intro" && sceneId === "grotte_cuisinier") next.cuisine = true;
      // Romances : détecter les scènes de drague
      if (["demetra_drague", "dame_romance", "guenièvre_romance"].includes(choix.suivant)) next.romances = (prev.romances || 0) + 1;
      return next;
    });

    // Mémoire des PNJ
    if (choix.suivant === "demetra_drague" || choix.suivant === "demetra_chope") setMemories(m => ({ ...m, demetra: true }));
    if (choix.suivant === "dame_romance") setMemories(m => ({ ...m, dameLac: true }));
    if (choix.suivant === "guenièvre_romance") setMemories(m => ({ ...m, guenievre: true }));

    // Système d'affection : le choix peut avoir { coeur: { qui: "demetra", points: +2 } }
    if (choix.coeur) {
      const { qui, points } = choix.coeur;
      setAffection(prev => ({ ...prev, [qui]: Math.max(0, (prev[qui] || 0) + points) }));
      if (points > 0) { SFX.romance(); setMemories(m => ({ ...m, [qui]: true })); gagnerXp(XP_GAINS.romanceEtape); }
    }
    // Système moral : le choix peut avoir { moral: +2 } (gentil) ou { moral: -2 } (méchant)
    if (typeof choix.moral === "number") {
      setMoralite(prev => Math.max(-10, Math.min(10, prev + choix.moral)));
      if (choix.moral > 0) SFX.good(); else if (choix.moral < 0) SFX.evil();
    }
    // XP sur énigme réussie
    if (choix.suivant === "merlin_reussi" || choix.suivant === "ch2_forge_reussi") gagnerXp(XP_GAINS.enigmeResolue);
    // XP sur objet trouvé
    if (choix.item && !choix.item.includes("Formulaire")) gagnerXp(XP_GAINS.objetTrouve);

    // Système de cervoise : compteur d'ivresse
    if (choix.cervoise) {
      const newCount = cervoiseCount + 1;
      setCervoiseCount(newCount);
      setGameStats(prev => ({ ...prev, cervoisesBues: (prev.cervoisesBues || 0) + 1 }));
      if (newCount >= 4) {
        setHistory(prev => [...prev, sceneId]);
        setJournal(prev => [...prev, `🍺 Cervoise n°${newCount} — une de trop...`]);
        goToScene("trop_bourre");
        return;
      }
    }

    setHistory(prev => [...prev, sceneId]);
    setJournal(prev => [...prev, `📍 ${SCENES[sceneId]?.lieu || sceneId} — ${choix.texte}`]);

    // Lancement d'un mini-jeu (les dés de Perceval, bonneteau, etc.)
    if (choix.minijeu) {
      setHistory(prev => [...prev, sceneId]);
      const cleanSuivant = (choix.suivant || "").replace("COMBAT_", "");
      setPendingNext(SCENES[cleanSuivant] ? cleanSuivant : sceneId);
      setMiniJeu(choix.minijeu);
      return;
    }

    if (choix.combat && choix.combatId) {
      setCombatId(choix.combatId);
      discoverCodex(choix.combatId); // découverte bestiaire
      // Destination après le combat : si "suivant" est COMBAT_xxx (donc pointe vers l'ennemi
      // lui-même), on utilise le mapping de secours ; sinon on prend la scène indiquée.
      const cleanSuivant = choix.suivant.replace("COMBAT_", "");
      const COMBAT_DEST = {
        bandit: "foret",
        gobelin: "lac",
        chevalier_noir: "graal_final",
        tournoi_chevalier: "tournoi_victoire",
        spectre: "foret",
        garde_leodagan: "domaine_leodagan",
        gardien_ultime: "graal_final",
        dragon: "ch2_dragon_butin",
        nain_champion: "ch2_forge_victoire",
        elferades: "elferades_victoire",
        belzebouffe: "enfers_belzebouffe_victoire",
        maitre_crampon: "enfers_crampon_victoire",
        diva_abysses: "enfers_diva_victoire",
        sir_crame: "enfers_crame_victoire",
        grouillot: "enfers_grouillot_victoire",
        graal_retraite: "enfers_fin",
        entite_graal: "ch3_victoire",
        creature_eau: "ch3_lac_victoire_combat",
        spectre_corrompu: "ch3_complication_victoire",
        graal_veritable: "ch3_victoire_finale",
      };
      // Si la scène "suivant" existe vraiment, on la garde, sinon fallback sur le mapping.
      const dest = SCENES[cleanSuivant] ? cleanSuivant : (COMBAT_DEST[choix.combatId] || "foret");
      setPendingNext(dest);
      setShowCombat(true);
      return;
    }

    const nextScene = SCENES[choix.suivant.replace("COMBAT_", "")];
    if (nextScene?.randomEvent && Math.random() < 0.55) {
      const ev = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      setRandomEvent(ev);
      setShowRandomEvent(true);
      setPendingNext(choix.suivant);
    } else {
      goToScene(choix.suivant);
    }
  };

  const goToScene = (nextId) => {
    // Marquer la réaction PNJ de la scène qu'on quitte comme "déjà vue"
    if (currentReactionRef.current && !reactionsShownRef.current.includes(currentReactionRef.current)) {
      reactionsShownRef.current = [...reactionsShownRef.current, currentReactionRef.current];
    }
    const cleanId = nextId.replace("COMBAT_", "");
    const sc = SCENES[cleanId];
    // Débloquer des lieux sur la carte
    if (sc?.debloque) {
      setUnlockedLocations(prev => {
        const merged = [...new Set([...prev, ...sc.debloque])];
        if (merged.length > prev.length) SFX.unlock();
        return merged;
      });
      sc.debloque.forEach(marquerLieuVisite);
    }
    // Cinématique : descente aux Enfers
    if (cleanId === "enfers_intro" && !sceneCineVuesRef.current.enfers) {
      sceneCineVuesRef.current.enfers = true;
      setSceneId(cleanId); setTextIdx(0); setShowChoices(false);
      sceneCineRetourRef.current = null; // on reste sur la scène (retour au jeu)
      try { SFX.hell && SFX.hell(); } catch(e){}
      setShowSceneCine("enfers");
      return;
    }
    // Cinématique : démasquage du complot (Ch4)
    if ((cleanId === "ch4_fin_juste" || cleanId === "ch4_fin_parfaite") && !sceneCineVuesRef.current.complot) {
      sceneCineVuesRef.current.complot = true;
      setSceneId(cleanId); setTextIdx(0); setShowChoices(false);
      sceneCineRetourRef.current = null;
      setShowSceneCine("complot");
      return;
    }
    // Rebondissement Ch4 : 2e tentative d'empoisonnement quand l'enquête avance (≥2 indices)
    // Quête Poganou : router vers la bonne étape selon les repas déjà donnés
    if (cleanId === "poganou_rencontre" && inventaire.some(i => i.includes("Poganou dans le Bidou"))) {
      // déjà adopté : on ne recommence pas la quête
      setTimeout(() => goToScene("village"), 20); return;
    }
    if (cleanId === "ch4_hub" && indices.length >= 2 && !rebondissementVuRef.current) {
      rebondissementVuRef.current = true;
      setTimeout(() => goToScene("ch4_rebondissement"), 30);
    }
    // Cinématique de la Horde qui arrive (entrée du Chapitre 5)
    if (cleanId === "ch5_intro" && !hordeCineVueRef.current) {
      hordeCineVueRef.current = true;
      setSceneId(cleanId);
      setTextIdx(0); setShowChoices(false);
      try { SFX.horde && SFX.horde(); } catch(e){}
      setShowHordeCine(true);
      return;
    }
    // Résolution de la bataille du siège (Ch5) : on calcule l'issue selon la préparation
    if (cleanId === "ch5_resolution") {
      // La bataille se joue maintenant en mini tower defense !
      setShowSiegeTD(true);
      return;
    }
    // Cinématiques de romance (à l'entrée de la scène de retrouvailles)
    const mapRomanceCine = {
      ch3_fin_demetra: "demetra", ch3_fin_dame: "dameLac", ch3_fin_gueni: "guenievre",
    };
    if (mapRomanceCine[cleanId] && !romanceCineVueRef.current[cleanId]) {
      romanceCineVueRef.current[cleanId] = true;
      setSceneId(cleanId);
      setTextIdx(0); setShowChoices(false);
      try { SFX.romance && SFX.romance(); } catch(e){}
      setShowRomanceCine(mapRomanceCine[cleanId]);
      return;
    }
    // La cinématique de victoire se joue à l'aboutissement (épilogue Ch3 = Graal vaincu, Camelot sauvé)
    if ((cleanId === "ch3_epilogue" || cleanId === "ch3_victoire_finale") && !cinematicVueRef.current) {
      cinematicVueRef.current = true;
      cinematicRetourRef.current = "game"; // après la cinématique, on revient au jeu (épilogue)
      setSceneId(cleanId);
      setTextIdx(0); setShowChoices(false);
      setShowCinematic(true);
      return;
    }
    setSceneId(cleanId);
    // Synchroniser la position sur la carte avec le lieu de la scène
    if (sc?.lieu) {
      const l = sc.lieu.toLowerCase();
      const loc =
        l.includes("camelot") || l.includes("table ronde") || l.includes("scriptorium") || l.includes("cuisine") || l.includes("cabinet") || l.includes("salle d'armes") || l.includes("appartement") || l.includes("aile des seigneurs") ? "camelot"
        : l.includes("village hanté") || l.includes("gloomsbury") || l.includes("hanté") ? "village_hante"
        : l.includes("vallée des échos") || l.includes("guichet") || l.includes("sav") ? "vallee_echos"
        : l.includes("caverne rouge") ? "caverne_rouge"
        : l.includes("forge") ? "forge_naine"
        : l.includes("tour de merlin") ? "tour_merlin"
        : l.includes("village") || l.includes("taverne") || l.includes("marché") || l.includes("arène") || l.includes("tournoi") ? "village"
        : l.includes("montagne") || l.includes("ermite") ? "montagne"
        : l.includes("léodagan") || l.includes("leodagan") ? "leodagan"
        : l.includes("lac") ? "lac"
        : l.includes("grotte") || l.includes("épreuve") ? "grotte"
        : l.includes("forêt") || l.includes("foret") || l.includes("brocéliande") || l.includes("druide") ? "foret"
        : null;
      if (loc) setCurrentLocation(loc);
    }
    // Marquer une fin vue (pour la complétion 100%)
    if (sc?.fin) {
      const mapFin = {
        ch3_fin_demetra: "fin_demetra", ch3_pimente_demetra: "fin_demetra",
        ch3_fin_dame: "fin_dame", ch3_pimente_dame: "fin_dame",
        ch3_fin_gueni: "fin_gueni", ch3_pimente_gueni: "fin_gueni",
        ch3_fin_tyran: "ch3_fin_tyran",
        fin_incomprehension: "fin_incomprehension", fin_danse: "fin_danse",
        ch4_fin_juste: "ch4_fin_juste", ch4_fin_intuition: "ch4_fin_juste",
        ch4_fin_parfaite: "ch4_fin_parfaite", ch4_epilogue: "ch4_fin_juste",
        ch5_fin_triomphe: "ch5_fin_triomphe", ch5_fin_couteuse: "ch5_fin_triomphe",
        ch5_fin_defaite: "ch5_fin_defaite", ch5_fin_secrete: "ch5_fin_secrete",
      };
      if (mapFin[cleanId]) marquerFinVue(mapFin[cleanId]);
      if (sc.finType === "complot" || sc.finType === "bonne" || cleanId === "ch3_epilogue") marquerFinVue("fin_victoire");
    }
    setTextIdx(0);
    setShowChoices(false);
    setShowRandomEvent(false);
    setShowCombat(false);
    setPendingNext(null);
    SFX.page();
    // Découverte Codex : si un portrait de perso s'affiche sur cette scène
    try {
      const portrait = getPortrait(cleanId, (sc?.texte || []).join(" "));
      if (portrait) {
        const nomVersId = {
          "Arthur": "arthur", "Merlin": "merlin", "Demetra": "demetra", "Dame du Lac": "dame_lac",
          "Guenièvre": "gueni", "Lancelot": "lancelot", "Bohort": "bohort", "Père Blaise": "bohort",
          "Léodagan": "leodagan", "Le Druide": "druide", "L'Ermite": "ermite", "La Fée du SAV": "fee",
          "La Vieille Dame": "paysan", "Un Paysan": "paysan",
        };
        if (nomVersId[portrait.nom]) discoverCodex(nomVersId[portrait.nom]);
      }
    } catch (e) {}
    if (!history.includes(cleanId)) gagnerXp(XP_GAINS.sceneExploree);
    // Ouvrir la carte automatiquement si la scène le demande
    if (sc?.ouvreCarte) {
      // léger délai pour laisser le texte s'afficher d'abord — géré via le choix OUVRIR_CARTE
    }
  };

  const travelTo = (loc) => {
    setCurrentLocation(loc.id);
    marquerLieuVisite(loc.id);
    setShowMap(false);
    goToScene(loc.scene);
  };

  const handleRandomEventDone = () => {
    if (randomEvent?.effet) {
      const { newStats } = applyEffets(randomEvent.effet, stats);
      setStats(newStats);
    }
    if (randomEvent?.item) { setInventaire(prev => prev.includes(randomEvent.item) ? prev : [...prev, randomEvent.item]); SFX.coin(); }
    goToScene(pendingNext);
  };

  const niveau = calculerNiveau(xp);

  const gagnerXp = (montant) => {
    setXp(prev => {
      const ancien = calculerNiveau(prev);
      const nouveau = prev + montant;
      const nouveauNiv = calculerNiveau(nouveau);
      if (nouveauNiv > ancien) {
        setTimeout(() => { setShowLevelUp(nouveauNiv); SFX.levelup(); }, 800);
      }
      return nouveau;
    });
  };

  const handleCombatVictoire = (loot) => {
    SFX.victory();
    if (loot) { setInventaire(prev => prev.includes(loot) ? prev : [...prev, loot]); SFX.coin(); }
    setStats(prev => ({ ...prev, courage: (prev.courage || 3) + 2 }));
    setGameStats(prev => ({ ...prev, combatsGagnes: (prev.combatsGagnes || 0) + 1 }));
    gagnerXp(["gardien_ultime","dragon","entite_graal","graal_veritable","spectre_corrompu","creature_eau"].includes(combatId) ? XP_GAINS.combatBoss : XP_GAINS.combatGagne);
    const dest = pendingNext || "foret";
    setShowCombat(false);
    setCombatId(null);
    setTimeout(() => goToScene(dest), 50);
  };

  const handleCombatDefaite = () => {
    SFX.defeat();
    const isBoss = combatId === "gardien_ultime";
    if (isBoss) {
      // Contre le boss : on restaure les PV à fond pour pouvoir réessayer (pas de boucle de mort)
      setStats(prev => ({ ...prev, pv: pvMax }));
    } else {
      setStats(prev => ({ ...prev, pv: Math.max(1, (prev.pv || 10) - 5), lachete: (prev.lachete || 5) + 1 }));
    }
    const dest = isBoss ? "boss_retry" : (pendingNext || "foret");
    setShowCombat(false);
    setCombatId(null);
    setTimeout(() => goToScene(dest), 50);
  };

  const handleCombatFuite = () => {
    const isBoss = combatId === "gardien_ultime";
    if (isBoss) {
      // Fuir le boss restaure aussi les PV (on revient à l'entrée du sanctuaire)
      setStats(prev => ({ ...prev, pv: pvMax, lachete: (prev.lachete || 5) + 2 }));
    } else {
      setStats(prev => ({ ...prev, lachete: (prev.lachete || 5) + 2 }));
    }
    const dest = isBoss ? "boss_retry" : (pendingNext || "foret");
    setShowCombat(false);
    setCombatId(null);
    setTimeout(() => goToScene(dest), 50);
  };

  // Boutique des Enfers (avant la descente)
  if (showBoutiqueEnfers) {
    const nbSucces = loadUnlockedAchievements().length;
    const { cats } = calculerCompletion(nbSucces, ACHIEVEMENTS.length);
    const chapsFinis = cats.find(c => c.cle === "chapitres")?.fait || 0;
    const finsVues = cats.find(c => c.cle === "fins")?.fait || 0;
    return <EnfersBoutique
      gameStats={gameStats}
      nbSucces={nbSucces}
      chapsFinis={chapsFinis}
      finsVues={finsVues}
      onDescendre={descendreEnfers}
    />;
  }

  // Tower defense de la bataille du siège (Ch5)
  if (showSiegeTD) {
    const finBataille = (issue) => {
      setShowSiegeTD(false);
      const destFin = issue === "triomphe" ? "ch5_fin_triomphe" : issue === "couteuse" ? "ch5_fin_couteuse" : "ch5_fin_defaite";
      const cineType = issue === "defaite" ? "chute" : "triomphe";
      try { (cineType === "triomphe" ? SFX.fanfare : SFX.defeat)?.(); } catch(e){}
      sceneCineRetourRef.current = destFin;
      setShowSceneCine(cineType);
    };
    return <SiegeTD
      siegeEtat={siegeEtat}
      onFin={finBataille}
      onAuto={() => {
        // Résolution automatique selon la préparation (pour ceux qui préfèrent l'histoire)
        const etat = siegeEtat || { jauges: { remparts: 10, troupes: 10, vivres: 10, moral: 10 }, renseignement: 0 };
        finBataille(issueBataille(etat.jauges, etat.renseignement, false));
      }}
    />;
  }

  // Cinématique d'ouverture (travelling Table Ronde) — priorité absolue au lancement
  if (showIntroCine) {
    return <CinematicImage plans={CINEMATIQUES.intro.plans} sound={CINEMATIQUES.intro.sound} onDone={() => setShowIntroCine(false)} />;
  }

  // Carton de chapitre / générique d'ouverture (par-dessus tout)
  if (showChapterCard) {
    return <ChapterCard
      type={showChapterCard.type}
      chapitre={showChapterCard.chapitre}
      onDone={() => { setShowChapterCard(null); setTextIdx(0); setShowChoices(false); setSceneRefresh(n => n + 1); }}
    />;
  }

  // Cinématique générique (Enfers / bataille du siège / complot)
  if (showSceneCine) {
    const cfg = CINEMATIQUES[showSceneCine];
    const done = () => {
      const retour = sceneCineRetourRef.current;
      setShowSceneCine(null);
      if (retour) { sceneCineRetourRef.current = null; goToScene(retour); }
      else { setPhase("game"); setTextIdx(0); setShowChoices(false); setSceneRefresh(n => n + 1); }
    };
    if (cfg) return <CinematicImage plans={cfg.plans} sound={cfg.sound} onDone={done} />;
    return <SceneCinematic type={showSceneCine} onDone={done} />;
  }

  // Cinématique de la Horde qui arrive (Chapitre 5)
  if (showHordeCine) {
    return <CinematicImage plans={CINEMATIQUES.horde.plans} sound={CINEMATIQUES.horde.sound}
      onDone={() => { setShowHordeCine(false); setPhase("game"); setTextIdx(0); setShowChoices(false); setSceneRefresh(n => n + 1); }} />;
  }

  // Cinématique de romance (Demetra / Dame du Lac / Guenièvre)
  if (showRomanceCine) {
    const cfg = CINEMATIQUES["romance_" + showRomanceCine] || CINEMATIQUES.romance_demetra;
    return <CinematicImage plans={cfg.plans} sound={cfg.sound}
      onDone={() => { setShowRomanceCine(null); setPhase("game"); setTextIdx(0); setShowChoices(false); setSceneRefresh(n => n + 1); }} />;
  }

  // Cinématique de victoire (jouée à l'aboutissement du Ch3, ou via le menu dev)
  if (showCinematic) {
    const done = () => {
      setShowCinematic(false);
      if (cinematicRetourRef.current === "game") { setPhase("game"); cinematicRetourRef.current = "fin"; setTextIdx(0); setShowChoices(false); setSceneRefresh(n => n + 1); }
      else setPhase("fin");
    };
    return <CinematicImage plans={CINEMATIQUES.victoire.plans} sound={CINEMATIQUES.victoire.sound} onDone={done} />;
  }

  if (phase === "title") return (
    <div className="parchment-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif", padding: 20, position: "relative", overflow: "hidden" }}>
      <TitleHero />
      {showKonami && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#1a0a06", border: "2px solid #C0392B", borderRadius: 20, padding: "48px 40px", maxWidth: 440, textAlign: "center", color: "#fff" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🕵️</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", marginBottom: 12 }}>Code Konami détecté !</h2>
            <p style={{ color: "#cbb68f", marginBottom: 20, lineHeight: 1.7 }}>T'as vraiment tapé ↑↑↓↓←→←→BA dans un RPG Camelot. Chapeau l'artiste.</p>
            <div style={{ background: "rgba(192,57,43,0.2)", border: "1px solid rgba(192,57,43,0.4)", borderRadius: 12, padding: "16px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>Code secret :</div>
              <div style={{ fontFamily: "monospace", fontSize: 22, fontWeight: 900, color: "#C0392B", letterSpacing: 3 }}>KONAMI69</div>
              <div style={{ fontSize: 11, color: "#555", marginTop: 6 }}>-30% (non je déconne c'est juste pour rire)</div>
            </div>
            <button onClick={() => setShowKonami(false)} style={{ background: "#C0392B", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 100, cursor: "pointer", fontWeight: 700 }}>Fermer</button>
          </div>
        </div>
      )}
      <div style={{ textAlign: "center", maxWidth: 600, position: "relative", zIndex: 2 }}>
        <style>{`
          @keyframes titleSlam { 0% { opacity: 0; transform: scale(2.4); filter: blur(8px); letter-spacing: 20px; } 55% { opacity: 1; transform: scale(0.94); filter: blur(0); } 70% { transform: scale(1.04); } 100% { opacity: 1; transform: scale(1); letter-spacing: -1px; } }
          @keyframes titleShimmer { 0%,100% { background-position: -200% center; } 50% { background-position: 200% center; } }
          @keyframes subFadeUp { 0% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: translateY(0); } }
          @keyframes ctaPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(212,168,67,0.5); } 50% { box-shadow: 0 0 0 14px rgba(212,168,67,0); } }
          @keyframes crownFloat { 0%,100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-8px) rotate(4deg); } }
        `}</style>
        <div style={{ fontSize: 40, marginBottom: 4, animation: "crownFloat 4s ease-in-out infinite", display: "inline-block" }}>👑</div>
        <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 4, textTransform: "uppercase", marginBottom: 12, fontFamily: "'Cinzel', serif", animation: "subFadeUp 1s ease 0.3s backwards" }}>Une production Camelot Studios</div>
        <h1 onClick={() => {
          const now = Date.now();
          const d = devTapRef.current;
          d.count = (now - d.last < 800) ? d.count + 1 : 1;
          d.last = now;
          if (d.count >= 5) { setDevMode(true); d.count = 0; }
        }} style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(38px, 11vw, 62px)", fontWeight: 900, letterSpacing: -1, lineHeight: 1.02, marginBottom: 8, cursor: "default", userSelect: "none",
          background: "linear-gradient(90deg, #8B6914 0%, #F0D080 25%, #FFF6D8 50%, #F0D080 75%, #8B6914 100%)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
          animation: "titleSlam 1.3s cubic-bezier(.2,.8,.2,1) forwards, titleShimmer 5s linear 1.3s infinite", textShadow: "0 0 40px rgba(240,168,67,0.3)" }}>CAMELOT,<br/>C'EST NUL.</h1>
        <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 18, color: "#cbb68f", fontWeight: 400, letterSpacing: 6, marginBottom: 32, animation: "subFadeUp 1s ease 1.4s backwards" }}>⚔️ LE RPG ⚔️</h2>
        <p style={{ color: "#c9a55f", fontSize: 14, lineHeight: 1.8, marginBottom: 8, fontStyle: "italic", animation: "subFadeUp 1s ease 1.7s backwards" }}>
          "Vous allez partir à la quête du Graal.<br />
          Non pas parce que vous êtes les meilleurs.<br />
          Mais parce que les meilleurs ont tous décliné."
        </p>
        <p style={{ color: "#b09060", fontSize: 12, marginBottom: 40, animation: "subFadeUp 1s ease 2s backwards" }}>— Arthur, Roi de Bretagne, à bout de nerfs</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", animation: "subFadeUp 1s ease 2.2s backwards" }}>
          <button onClick={() => setPhase("select")} style={{ background: "linear-gradient(135deg, #F0D080, #8B6914)", border: "none", color: "#0d0a06", padding: "16px 48px", borderRadius: 4, fontSize: 16, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase", animation: "ctaPulse 2.5s ease-in-out infinite" }}>
            Nouvelle Quête
          </button>
          {safeLS.get("camelot_save") && (
            <button onClick={() => {
              const s = safeLS.getJSON("camelot_save");
              if (!s) return;
              setPhase(s.phase); setSelectedClass(s.selectedClass); setStats(s.stats);
              setPvMax(s.pvMax || 20); setInventaire(s.inventaire || []);
              setSceneId(s.sceneId); setHistory(s.history || []); setJournal(s.journal || []);
              setXp(s.xp || 0); setChapitre(s.chapitre || 1);
              setAffection(s.affection || { demetra: 0, dameLac: 0, guenievre: 0 });
              setUnlockedLocations(s.unlockedLocations || ["camelot"]);
              setCurrentLocation(s.currentLocation || "camelot");
              setNewGamePlus(s.newGamePlus || false); setMoralite(s.moralite || 0);
              if (s.gameStats) setGameStats(s.gameStats);
              if (s.choixFaits) setChoixFaits(s.choixFaits);
              setTextIdx(0); setShowChoices(false);
            }} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "16px 32px", borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Cinzel', serif" }}>
              Continuer
            </button>
          )}
          {safeLS.get("camelot_last_class") && (
            <button onClick={() => {
              const lastId = safeLS.get("camelot_last_class");
              const cls = CLASSES.find(c => c.id === lastId);
              if (cls) startGame(cls, true); // skip intro, démarre direct à "depart"
            }} style={{ background: "rgba(82,200,120,0.1)", border: "1px solid rgba(82,200,120,0.4)", color: "#52C878", padding: "16px 32px", borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Cinzel', serif" }}>
              ⚡ Reprise Rapide
            </button>
          )}
        </div>
        <div style={{ marginTop: 20, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setShowAchievements(true)} style={{ background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "#c9a55f", padding: "8px 20px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
            🎖️ Galerie des Succès ({loadUnlockedAchievements().length}/{ACHIEVEMENTS.length})
          </button>
          <button onClick={() => setShowCodex(true)} style={{ background: "none", border: "1px solid rgba(212,168,67,0.2)", color: "#c9a55f", padding: "8px 20px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
            📖 Le Codex ({loadCodexDiscovered().length}/{codexTotal()})
          </button>
          <button onClick={() => setShowCompletion(true)} style={{ background: "none", border: "1px solid rgba(82,200,120,0.35)", color: "#7BD89B", padding: "8px 20px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, fontWeight: 700 }}>
            💯 100% Camelot
          </button>
          {(installPrompt || (isMobile && !isStandalone)) && (
            <button onClick={handleInstall} style={{ background: "linear-gradient(135deg, #52C878, #2D6A4F)", border: "none", color: "#fff", padding: "8px 20px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, fontWeight: 700 }}>
              📲 Installer l'app
            </button>
          )}
          {devMode && (
            <button onClick={() => setShowDevMenu(true)} style={{ background: "rgba(123,94,167,0.2)", border: "1px solid #7B5EA7", color: "#b89ad8", padding: "8px 20px", borderRadius: 100, fontSize: 12, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, fontWeight: 700 }}>
              🛠️ DEV
            </button>
          )}
        </div>
        <div style={{ marginTop: 16, fontSize: 11, color: "#9a7a4a" }}>↑ ↑ ↓ ↓ ← → ← → B A</div>
      </div>
      {showDevMenu && (
        <div onClick={() => setShowDevMenu(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#14101c", border: "1px solid #7B5EA7", borderRadius: 16, padding: 24, maxWidth: 340, width: "100%" }}>
            <div style={{ textAlign: "center", fontFamily: "'Cinzel', serif", color: "#b89ad8", fontSize: 16, fontWeight: 700, marginBottom: 6 }}>🛠️ Menu Développeur</div>
            <div style={{ textAlign: "center", fontSize: 11, color: "#8a7a9a", marginBottom: 18, fontStyle: "italic" }}>Sauter directement à...</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {/* Toggle God Mode */}
              <button onClick={() => setGodMode(g => !g)} style={{ background: godMode ? "rgba(82,200,120,0.2)" : "rgba(192,57,43,0.12)", border: `1px solid ${godMode ? "#52C878" : "rgba(192,57,43,0.4)"}`, color: godMode ? "#9BE8B5" : "#e0a0a0", padding: "12px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, textAlign: "left", fontFamily: "serif", fontWeight: 700 }}>
                {godMode ? "💪 GOD MODE : ON (tu roules sur tout)" : "💪 God Mode : OFF"}
              </button>
              <div style={{ height: 1, background: "rgba(123,94,167,0.2)", margin: "4px 0" }} />
              {[
                { label: "🎬 Tester la cinématique de victoire", cible: "cinematique" },
                { label: "🏁 Écran de fin (résumé)", cible: "fin" },
                { label: "🔥 Les Enfers de Kaamelott", cible: "enfers" },
                { label: "📜 Chapitre 1 (départ)", cible: "ch1" },
                { label: "🔧 Chapitre 2 (SAV)", cible: "ch2" },
                { label: "💚 Chapitre 3 (Graal maudit)", cible: "ch3" },
                { label: "🗡️ Chapitre 4 (Le Complot)", cible: "ch4" },
                { label: "🏰 Chapitre 5 (Le Siège)", cible: "ch5" },
              ].map(b => (
                <button key={b.cible} onClick={() => devJump(b.cible)} style={{ background: "rgba(123,94,167,0.12)", border: "1px solid rgba(123,94,167,0.3)", color: "#cbb6e0", padding: "12px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, textAlign: "left", fontFamily: "serif" }}>
                  {b.label}
                </button>
              ))}
              <button onClick={() => setShowDevMenu(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#8a7a9a", padding: "10px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif", marginTop: 4 }}>Fermer</button>
            </div>
          </div>
        </div>
      )}
      {showAchievements && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 16, padding: "28px", maxWidth: 500, width: "100%", maxHeight: "80vh", overflow: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 18 }}>🎖️ Galerie des Succès</div>
              <button onClick={() => setShowAchievements(false)} style={{ background: "none", border: "none", color: "#c9a55f", fontSize: 22, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {ACHIEVEMENTS.map(a => {
                const unlocked = loadUnlockedAchievements().includes(a.id);
                return (
                  <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: unlocked ? "rgba(212,168,67,0.08)" : "rgba(255,255,255,0.02)", border: `1px solid ${unlocked ? "rgba(212,168,67,0.25)" : "rgba(255,255,255,0.05)"}`, borderRadius: 8, opacity: unlocked ? 1 : 0.5 }}>
                    <span style={{ fontSize: 24, filter: unlocked ? "none" : "grayscale(1)" }}>{unlocked ? a.emoji : "🔒"}</span>
                    <div>
                      <div style={{ fontSize: 13, color: unlocked ? "#D4A843" : "#5a3a1a", fontWeight: 700, fontFamily: "'Cinzel', serif" }}>{a.nom}</div>
                      <div style={{ fontSize: 11, color: "#c9a55f" }}>{a.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {showCodex && <CodexScreen onClose={() => setShowCodex(false)} />}
      {showCompletion && <CompletionScreen onClose={() => setShowCompletion(false)} />}
      {showInstallHelp && (
        <div onClick={() => setShowInstallHelp(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#1d1409", border: "1px solid rgba(212,168,67,0.4)", borderRadius: 16, padding: 28, maxWidth: 380, width: "100%", boxShadow: "0 10px 40px rgba(0,0,0,0.7)" }}>
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>📲</div>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 18, fontWeight: 700 }}>Installer Camelot</div>
            </div>
            {isIOS ? (
              <div style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.8 }}>
                <p style={{ marginBottom: 14 }}>Sur iPhone / iPad (Safari) :</p>
                <p style={{ marginBottom: 10 }}>1. Touche le bouton <strong style={{ color: "#D4A843" }}>Partager</strong> ⎙ en bas de l'écran</p>
                <p style={{ marginBottom: 10 }}>2. Fais défiler et choisis <strong style={{ color: "#D4A843" }}>« Sur l'écran d'accueil »</strong></p>
                <p>3. Touche <strong style={{ color: "#D4A843" }}>Ajouter</strong> en haut à droite</p>
                <p style={{ marginTop: 14, fontSize: 12, fontStyle: "italic", color: "#9a7a4a" }}>L'icône Camelot apparaîtra sur ton écran d'accueil comme une vraie app !</p>
              </div>
            ) : (
              <div style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.8 }}>
                <p style={{ marginBottom: 14 }}>Sur Android (Chrome) :</p>
                <p style={{ marginBottom: 10 }}>1. Touche le menu <strong style={{ color: "#D4A843" }}>⋮</strong> en haut à droite</p>
                <p style={{ marginBottom: 10 }}>2. Choisis <strong style={{ color: "#D4A843" }}>« Installer l'application »</strong> ou <strong style={{ color: "#D4A843" }}>« Ajouter à l'écran d'accueil »</strong></p>
                <p>3. Confirme avec <strong style={{ color: "#D4A843" }}>Installer</strong></p>
                <div style={{ marginTop: 16, padding: "12px", background: "rgba(192,57,43,0.1)", border: "1px solid rgba(192,57,43,0.3)", borderRadius: 8 }}>
                  <p style={{ fontSize: 12, color: "#E89070", margin: 0 }}>⚠️ Tu as ouvert le jeu depuis Threads, Insta ou Messenger ? Le navigateur intégré ne permet pas l'installation. Touche les <strong>⋮</strong> et fais <strong>« Ouvrir dans Chrome »</strong> d'abord.</p>
                </div>
              </div>
            )}
            <button onClick={() => setShowInstallHelp(false)} style={{ width: "100%", marginTop: 20, background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#1a140c", padding: "12px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
              Compris !
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (phase === "select") return (
    <div className="parchment-bg" style={{ minHeight: "100vh", padding: "40px 20px", fontFamily: "serif", position: "relative" }}>
      <DustParticles />
      <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <h2 className="glow-anim" style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 30, textAlign: "center", marginBottom: 6, animation: "glow 3s infinite" }}>Choisissez votre héros</h2>
        <p style={{ color: "#cbb68f", textAlign: "center", fontSize: 13, marginBottom: 36, fontStyle: "italic" }}>Aucun de ces choix n'est vraiment bon. C'est le principe.</p>
        <div className="select-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
          {CLASSES.map((cls, ci) => {
            const rarete = ["Commun", "Rare", "Épique", "Légendaire"][ci % 4];
            const rareteColor = ["#9aa6ba", "#5a9ad8", "#a06ad8", "#F0C040"][ci % 4];
            return (
            <div key={cls.id} onClick={() => startGame(cls)} className="hero-card"
              style={{ position: "relative", borderRadius: 14, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", overflow: "hidden",
                background: "linear-gradient(160deg, #2a2014, #1a140c)", border: `2px solid ${rareteColor}66`,
                boxShadow: `0 6px 20px rgba(0,0,0,0.5), inset 0 0 30px ${rareteColor}11` }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px) scale(1.02)"; e.currentTarget.style.boxShadow = `0 14px 36px rgba(0,0,0,0.6), 0 0 24px ${rareteColor}55, inset 0 0 30px ${rareteColor}22`; e.currentTarget.style.border = `2px solid ${rareteColor}`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = `0 6px 20px rgba(0,0,0,0.5), inset 0 0 30px ${rareteColor}11`; e.currentTarget.style.border = `2px solid ${rareteColor}66`; }}
            >
              {/* Bandeau rareté */}
              <div style={{ position: "absolute", top: 10, right: 10, zIndex: 3, background: `${rareteColor}`, color: "#1a140c", fontSize: 9, fontWeight: 900, padding: "3px 8px", borderRadius: 4, fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase", boxShadow: "0 2px 6px rgba(0,0,0,0.4)" }}>{rarete}</div>

              {/* Grand portrait illustré */}
              <div style={{ height: 200, position: "relative", borderBottom: `2px solid ${rareteColor}44` }}
                dangerouslySetInnerHTML={{ __html: getClassPortrait(cls.id) }} />

              {/* Nom + emoji */}
              <div style={{ padding: "14px 16px 4px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Cinzel', serif", color: rareteColor, fontSize: 15, fontWeight: 900, letterSpacing: 0.5, lineHeight: 1.2 }}>
                  {cls.emoji} {cls.nom}
                </div>
              </div>

              {/* Description */}
              <div style={{ padding: "0 16px", color: "#cbb68f", fontSize: 11, lineHeight: 1.5, fontStyle: "italic", textAlign: "center", minHeight: 48 }}>{cls.description}</div>

              {/* Stats en barres */}
              <div style={{ padding: "12px 16px 6px" }}>
                {Object.entries(cls.stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
                  <div key={k} style={{ marginBottom: 5 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#c8b48a", marginBottom: 2 }}>
                      <span>{STAT_LABELS[k]?.emoji} {STAT_LABELS[k]?.label}</span>
                      <span style={{ color: STAT_LABELS[k]?.color, fontWeight: 700 }}>{v}</span>
                    </div>
                    <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden" }}>
                      <div style={{ width: `${Math.min(100, v * 10)}%`, height: "100%", background: STAT_LABELS[k]?.color, borderRadius: 100 }} />
                    </div>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#C0392B", marginTop: 6, paddingTop: 6, borderTop: "1px solid rgba(212,168,67,0.1)", fontWeight: 700 }}>
                  <span>❤️ Points de vie</span>
                  <span>{cls.stats.pv}</span>
                </div>
              </div>

              {/* Citation */}
              <div style={{ padding: "8px 16px 16px", fontSize: 10, color: "#bfa06a", fontStyle: "italic", lineHeight: 1.4, textAlign: "center", borderTop: `1px solid ${rareteColor}22` }}>{cls.citation}</div>

              {/* Bouton jouer */}
              <div style={{ padding: "0 16px 16px" }}>
                <div style={{ background: `linear-gradient(135deg, ${rareteColor}, ${rareteColor}aa)`, color: "#1a140c", padding: "10px", borderRadius: 6, textAlign: "center", fontSize: 12, fontWeight: 900, fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase" }}>
                  ⚔️ Incarner
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // Calcul de la fin selon les stats et la classe
  const getFin = () => {
    const totalStats = Object.values(stats).filter((_, i) => i < 5).reduce((a, b) => a + b, 0);
    const hasCarte = inventaire.some(i => i.includes("Guenièvre") || i.includes("Léodagan"));
    const hasChroniques = inventaire.some(i => i.includes("Blaise"));
    const graalGagne = inventaire.some(i => i.includes("GRAAL"));
    const graalDetruit = inventaire.some(i => i.includes("Graal Détruit"));

    // FIN ÉPIQUE DU CHAPITRE 3 (priorité absolue : on a sauvé Camelot)
    if (graalDetruit) {
      const maxRomance = Math.max(affection.demetra, affection.dameLac, affection.guenievre);
      const aRenduExcalibur = inventaire.some(i => i.includes("Respect de la Table Ronde"));
      let romanceText = "";
      if (maxRomance >= 6) {
        const nom = affection.demetra === maxRomance ? "Demetra vous attend à la taverne, un sourire aux lèvres" : affection.dameLac === maxRomance ? "la Dame du Lac, libérée, marche désormais à vos côtés" : "Guenièvre vous adresse un regard que personne d'autre ne comprendra jamais";
        romanceText = ` Et dans cette paix retrouvée, ${nom}.`;
      }
      const honneurText = aRenduExcalibur ? " On se souvient de vous comme du chevalier qui rendit Excalibur ET sauva le royaume — un modèle de noblesse." : "";
      // Variante selon la moralité
      let moralText = "";
      if (moralite >= 6) moralText = " Et pas par la force : par la compassion. Vous avez épargné, pardonné, aidé tout au long du chemin. On vous appelle déjà 'le Saint Chevalier'. Les enfants apprennent votre légende comme un modèle de bonté.";
      else if (moralite <= -6) moralText = " Vous avez sauvé Camelot, certes. Mais à quel prix ? Vous avez menacé, trahi, écrasé tout sur votre passage. Le royaume est sauf, mais on murmure votre nom avec crainte plus qu'avec respect. Un héros... qu'on préfère ne pas croiser la nuit.";
      return { type: "epique", titre: moralite <= -6 ? "Le Sauveur Redouté" : moralite >= 6 ? "Le Saint Chevalier de Camelot" : "Le Sauveur de Camelot", desc: `Vous avez détruit le Graal maudit et rendu sa magie au royaume. Mille ans de quête s'achèvent par votre main. Camelot retrouve ses merveilles, ses légendes, et ses imbéciles bien-aimés.${honneurText}${moralText}${romanceText} Niveau ${niveau} atteint. La légende est complète.`, emoji: moralite <= -6 ? "😈" : moralite >= 6 ? "😇" : "🏆" };
    }

    // FINS ROMANTIQUES (prioritaires si l'affection est forte et le Graal trouvé)
    if (graalGagne) {
      const maxRomance = Math.max(affection.demetra, affection.dameLac, affection.guenievre);
      if (maxRomance >= 6) {
        if (affection.demetra === maxRomance) return { type: "romance_demetra", titre: "L'Amour de Demetra", desc: "Vous revenez à la taverne, le Graal sous le bras. Demetra lâche son torchon. Vous posez la coupe sacrée sur le comptoir comme une vulgaire chope. — Vous êtes revenu, dit-elle. — Je l'avais promis. Vous reprenez la taverne ensemble. Le Sanglier Triste devient le Sanglier Heureux. Arthur vient parfois boire un coup. C'est la plus belle des fins.", emoji: "❤️" };
        if (affection.dameLac === maxRomance) return { type: "romance_dame", titre: "L'Amour de la Dame du Lac", desc: "Vous retournez au lac, le Graal en main. La Dame émerge. — Vous avez réussi. — J'ai une question, dites-vous. Et si le Graal pouvait vous libérer de ce lac ? Vous y trempez la coupe. La magie opère. Pour la première fois en 200 ans, la Dame du Lac pose le pied sur la terre ferme. Elle pleure. Vous aussi. Une fin que personne n'attendait.", emoji: "💧" };
        if (affection.guenievre === maxRomance) return { type: "romance_gueni", titre: "Le Secret de la Reine", desc: "Guenièvre vous reçoit en privé. — Vous avez le Graal. Arthur va être insupportable de fierté. Elle s'approche. — Mais entre nous... merci d'être revenu vivant. Rien de plus ne sera jamais dit. C'est interdit, dangereux, impossible. Mais vous le savez tous les deux. Lancelot vous lance un regard noir. Bienvenue au club, semble-t-il dire.", emoji: "👑" };
      }
    }

    // Fins de classe spéciales
    if (selectedClass?.id === "cuisinier" && stats.charisme > 10) return { type: "cuisinier_star", titre: "Le Chef Légendaire", desc: "Vous avez résolu la quête du Graal avec de la nourriture. Arthur ne comprend pas vraiment comment. Bohort veut documenter votre 'méthode culinaire de la quête spirituelle'. Une école de cuisine ouvre à Camelot. Vous en êtes le directeur.", emoji: "👨‍🍳" };
    if (selectedClass?.id === "barde" && stats.charisme > 12) return { type: "barde_star", titre: "La Légende du Barde", desc: "Vos chansons ont ouvert plus de portes que n'importe quelle épée. Le Père Blaise écrit une ballade sur vous. Elle est très longue. Personne l'écoute en entier mais tout le monde prétend l'avoir écoutée.", emoji: "🎵" };
    if (selectedClass?.id === "mage" && stats.intelligence > 10) return { type: "mage_star", titre: "L'Accident Heureux", desc: "Vous avez raté chaque sort mais les conséquences ont été étrangement utiles. Merlin vous étudie comme un phénomène naturel. — C'est fascinant, dit-il. Vous faites des choses impossibles sans savoir comment. — Merci. — C'était pas un compliment.", emoji: "🔮" };
    
    // Fins générales
    if (stats.lachete > 13) return { type: "lachete", titre: "Le Grand Fuyeur", desc: "L'École Royale de Couardise vous propose une chaire d'honneur. Arthur reçoit votre lettre de démission calligraphiée avec soin. Vous ouvrez une boulangerie. Ça marche bien.", emoji: "🏃" };
    if (stats.incomprehension > 14) return { type: "incomprehension", titre: "Le Mystique Involontaire", desc: "Personne n'a compris ce que vous avez fait ni comment vous avez trouvé le Graal. Vous non plus. Un druide pense que vous êtes un sage. Vous le laissez croire. C'est plus simple.", emoji: "❓" };
    if (stats.charisme > 13) return { type: "charisme", titre: "L'Ensorceleur de Bretagne", desc: "Vous avez tout résolu avec le sourire. Lancelot est jaloux. La Dame du Lac vous envoie un mot. L'ermite descend de son rocher pour vous serrer la main. C'est la plus belle victoire.", emoji: "✨" };
    if (stats.courage > 14) return { type: "courage", titre: "Le Téméraire", desc: "Vous avez foncé dans chaque obstacle. La moitié du temps ça a marché. L'autre moitié aussi mais pour de mauvaises raisons. Arthur est impressionné et légèrement inquiet.", emoji: "⚔️" };
    if (stats.intelligence > 14 || hasCarte || hasChroniques) return { type: "intelligence", titre: "Le Stratège", desc: "Vous avez consulté tout le monde — Guenièvre, le Père Blaise, l'ermite, la Dame du Lac. Bohort veut écrire un livre sur votre méthode. Le Père Blaise veut annoter ce livre.", emoji: "🧠" };
    if (inventaire.length >= 7) return { type: "collectionneur", titre: "Le Collectionneur Compulsif", desc: "Vous avez ramassé absolument tout. Arthur vous regarde arriver avec le Graal ET une cuillère, des biscuits, du vin de Léodagan, un tract syndical et des notes de Bohort. — Vous avez tout pris ? — Presque.", emoji: "🎒" };
    if (history.length >= 20) return { type: "explorateur", titre: "Le Grand Explorateur", desc: "Vous avez visité chaque recoin de Bretagne. Léodagan, le village hanté, le spectre, le tournoi, la montagne. Arthur attendait. Il s'était fait du souci. Un peu. Très peu. Mais quand même.", emoji: "🗺️" };
    return { type: "normal", titre: "Le Chevalier Ordinaire", desc: "Une quête honnête. Ni héroïque ni catastrophique. Exactement ce que Camelot méritait. Arthur repose le Graal. La Table Ronde continue. C'est déjà ça.", emoji: "🏆" };
  };
  const fin = getFin();

  // Compilation des stats finales pour les succès
  const finalGameStats = {
    ...gameStats,
    graalTrouve: inventaire.some(i => i.includes("GRAAL")),
    bossVaincu: history.includes("graal_final") || sceneId === "graal_final" || inventaire.some(i => i.includes("VRAI SAINT GRAAL")),
    finIvre: sceneId === "trop_bourre",
    objetsMax: Math.max(gameStats.objetsMax || 0, inventaire.length),
    scenesVisitees: history.length,
    grandAmour: Math.max(affection.demetra, affection.dameLac, affection.guenievre) >= 6,
    graalDetruit: inventaire.some(i => i.includes("Graal Détruit")),
    lacheteMax: stats.lachete || 0,
    newGamePlus: newGamePlus,
    acclameVillage: history.some(h => h.startsWith("graal_village")) || inventaire.some(i => i.includes("Acclamations") || i.includes("Statue") || i.includes("regard dans la foule")),
    adieuxFaits: history.some(h => h.startsWith("adieux")) || inventaire.some(i => i.includes("Médaillon de Demetra") || i.includes("Perle de la Dame") || i.includes("Ruban secret")),
    niveauMax: niveau,
    moralite: moralite,
    nuitPassee: history.some(h => h.startsWith("ch3_pimente")) || inventaire.some(i => i.includes("🔥")),
    miniJeuGagne: miniJeuGagneRef.current,
    finTyran: sceneId === "ch3_fin_tyran" || inventaire.some(i => i.includes("Tyran de Camelot")),
    repenti: history.includes("ch3_arrachement") || inventaire.some(i => i.includes("Le Repenti")),
    enfersComplete: sceneId === "enfers_fin" || inventaire.some(i => i.includes("Couronne des Enfers")),
  };

  // Écran de transition entre chapitres
  if (showTransition) {
    const romanceMax = Math.max(affection.demetra, affection.dameLac, affection.guenievre);
    const romanceNom = romanceMax >= 4 ? (affection.demetra === romanceMax ? "Demetra" : affection.dameLac === romanceMax ? "la Dame du Lac" : "Guenièvre") : null;
    const aGraal = inventaire.some(i => i.includes("GRAAL"));
    // Objets-clés utiles au Chapitre 2
    const objetsCles = [
      { nom: "Cuillère Forgée", match: "Cuillère", emoji: "🥄", ou: "au Village, chez le forgeron de la forge", util: "Route débrouille : répare le Graal avec panache" },
      { nom: "Cervoise", match: "Cervoise", emoji: "🍺", ou: "à la Taverne du Sanglier Triste", util: "Soin en combat + tentative de réparation" },
      { nom: "Biscuits / Vivres", match: "Biscuits", emoji: "🍪", ou: "chez la vieille dame du Village", util: "Soin en combat contre le dragon" },
    ];
    const objetsManquants = objetsCles.filter(o => !inventaire.some(it => it.includes(o.match)));
    const allReady = objetsManquants.length === 0;
    return (
      <div className="parchment-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif", padding: 20, position: "relative" }}>
        <DustParticles />
        <div className="parchment-card" style={{ maxWidth: 620, width: "100%", borderRadius: 16, padding: "40px", textAlign: "center", zIndex: 2 }}>
          <div style={{ fontSize: 13, color: "#c9a55f", letterSpacing: 4, textTransform: "uppercase", marginBottom: 8, fontFamily: "'Cinzel', serif" }}>Fin du Chapitre 1</div>
          <div style={{ fontSize: 40, marginBottom: 16 }}>📖</div>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 26, marginBottom: 24 }}>La Quête du Graal</h1>

          <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 12, padding: "20px", marginBottom: 20, textAlign: "left" }}>
            <div style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14, textAlign: "center" }}>Votre parcours jusqu'ici</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#e0c89a" }}>
              <div>🎭 Vous êtes <span style={{ color: "#D4A843" }}>{selectedClass?.nom}</span></div>
              <div>{aGraal ? "🏆 Vous avez ramené le Saint Graal" : "🤔 Le Graal reste un mystère..."}</div>
              <div>⚔️ Combats gagnés : <span style={{ color: "#D4A843" }}>{gameStats.combatsGagnes}</span></div>
              <div>🎒 Objets collectés : <span style={{ color: "#D4A843" }}>{inventaire.length}</span></div>
              {romanceNom && <div>💕 Votre cœur penche pour <span style={{ color: "#E89aaa" }}>{romanceNom}</span></div>}
            </div>
          </div>

          {/* CHECKLIST OBJETS-CLÉS */}
          <div style={{ background: allReady ? "rgba(45,106,79,0.12)" : "rgba(212,168,67,0.06)", border: `1px solid ${allReady ? "rgba(45,106,79,0.4)" : "rgba(212,168,67,0.2)"}`, borderRadius: 12, padding: "16px 20px", marginBottom: 20, textAlign: "left" }}>
            <div style={{ fontSize: 11, color: allReady ? "#52C878" : "#D4A843", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, textAlign: "center", fontFamily: "'Cinzel', serif" }}>
              {allReady ? "✓ Vous êtes bien équipé !" : "🎒 Objets utiles pour le Chapitre 2"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {objetsCles.map(o => {
                const possede = inventaire.some(it => it.includes(o.match));
                return (
                  <div key={o.nom} style={{ display: "flex", alignItems: "flex-start", gap: 10, opacity: possede ? 1 : 0.7 }}>
                    <span style={{ fontSize: 18 }}>{possede ? "✅" : o.emoji}</span>
                    <div>
                      <div style={{ fontSize: 13, color: possede ? "#52C878" : "#c8a87a", fontWeight: 700 }}>
                        {o.nom} {possede ? "(en poche)" : ""}
                      </div>
                      {!possede && <div style={{ fontSize: 11, color: "#c9a55f" }}>📍 {o.ou} — <span style={{ fontStyle: "italic" }}>{o.util}</span></div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p style={{ color: "#cbb68f", fontStyle: "italic", fontSize: 13, lineHeight: 1.7, marginBottom: 24 }}>
            {allReady
              ? "Vous avez de quoi affronter le Chapitre 2 sereinement. En avant !"
              : "Vous pouvez continuer maintenant (il y aura toujours une solution), ou retourner explorer Camelot pour récupérer ces objets et débloquer des approches malines."}
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {!allReady && (
              <button onClick={() => {
                setShowTransition(false);
                setShowMap(true);
              }} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", padding: "14px 28px", borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
                🗺️ Retourner préparer
              </button>
            )}
            <button onClick={() => {
              setChapitre(2);
              setShowTransition(false);
              setCurrentLocation("camelot");
              setUnlockedLocations(["camelot"]);
              goToScene("ch2_intro");
            }} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "14px 32px", borderRadius: 4, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
              ▶ Chapitre 2
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "fin") return <EndCard stats={stats} inventaire={inventaire} selectedClass={selectedClass} history={history} onRestart={restart} fin={fin} gameStats={finalGameStats} newGamePlus={newGamePlus} onNewGamePlus={startNewGamePlus} affection={affection} onEnfers={startEnfers} />;

  // Texte de la scène : version "mémoire romance" > version "retour" (déjà visité) > version normale
  let baseTexts;
  if (scene?.texteMemoire && memories[scene.texteMemoire.cle]) {
    baseTexts = scene.texteMemoire.texte;
  } else if (scene?.texteRetour && history.includes(sceneId)) {
    // On revient dans un lieu déjà exploré : version courte et variée
    baseTexts = scene.texteRetour;
  } else {
    baseTexts = scene?.texte || [];
  }
  // Réplique dynamique selon la classe choisie (ex : Arthur réagit à ton héros à l'intro)
  if (scene?.texteClasse && selectedClass?.id && scene.texteClasse[selectedClass.id]) {
    const insertAt = scene.texteClasseApres != null ? scene.texteClasseApres : baseTexts.length;
    baseTexts = [...baseTexts.slice(0, insertAt), scene.texteClasse[selectedClass.id], ...baseTexts.slice(insertAt)];
  }

  // Réactivité des PNJ : on injecte une petite réplique selon le parcours (vannes Kaamelott)
  // On la calcule de façon stable par scène (déterministe), et on ne la marque "vue"
  // qu'au changement de scène (dans goToScene) pour qu'elle ne disparaisse pas pendant le typewriter.
  const pnjReaction = !showCombat && scene ? getPnjReaction(sceneId, scene.lieu, {
    inventaire, stats, affection, history,
    cervoiseCount, chapitre, niveau, reputation,
    selectedClass: selectedClass?.id,
    gameStats,
  }, reactionsShownRef.current) : null;

  const currentTexts = pnjReaction ? [...baseTexts, pnjReaction.texte] : baseTexts;
  currentReactionRef.current = pnjReaction ? pnjReaction.id : null;

  return (
    <div className="parchment-bg" style={{ minHeight: "100vh", fontFamily: "serif", position: "relative" }} role="main">
      <SceneBackdrop currentLocation={currentLocation} lieu={scene?.lieu} />
      <DustParticles />
      {showCodex && <CodexScreen onClose={() => setShowCodex(false)} />}
      {showCompletion && <CompletionScreen onClose={() => setShowCompletion(false)} />}
      <AmbientMusic phase={phase} sceneId={sceneId} inCombat={showCombat} chapitre={chapitre} lieu={scene?.lieu} />
      {miniJeu && (
        <MiniGame type={miniJeu} onClose={() => { setMiniJeu(null); if (pendingNext) { goToScene(pendingNext); setPendingNext(null); } }}
          onResult={(gagne) => {
            setMiniJeu(null);
            if (gagne) { gagnerXp(XP_GAINS.combatGagne); miniJeuGagneRef.current = true; setJournal(prev => [...prev, "🎲 Mini-jeu remporté !"]); }
            else { setJournal(prev => [...prev, "🎲 Mini-jeu perdu... la prochaine fois !"]); }
            // Aller vers la scène de résultat si elle existe, sinon revenir
            const winScene = `${sceneId}_gagne`, loseScene = `${sceneId}_perdu`;
            if (gagne && SCENES[winScene]) goToScene(winScene);
            else if (!gagne && SCENES[loseScene]) goToScene(loseScene);
            else if (pendingNext) { goToScene(pendingNext); setPendingNext(null); }
          }} />
      )}
      <button onClick={() => { if (isSoundEnabled()) { disableSounds(); setSfxOn(false); } else { enableSounds(); SFX.click(); setSfxOn(true); } }}
        style={{ position: "fixed", bottom: 20, right: 130, zIndex: 500, background: "rgba(13,10,6,0.9)", border: "1px solid rgba(212,168,67,0.3)", color: sfxOn ? "#D4A843" : "#bfa06a", borderRadius: 100, padding: "8px 16px", cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
        {sfxOn ? "🔊 Effets ON" : "🔈 Effets OFF"}
      </button>
      <button onClick={() => { const nv = !texteRapide; setTexteRapide(nv); safeLS.set("camelot_texte_rapide", nv ? "1" : "0"); SFX.click(); }}
        style={{ position: "fixed", bottom: 20, right: 250, zIndex: 500, background: "rgba(13,10,6,0.9)", border: "1px solid rgba(212,168,67,0.3)", color: texteRapide ? "#52C878" : "#bfa06a", borderRadius: 100, padding: "8px 16px", cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
        {texteRapide ? "⏩ Texte rapide" : "🐢 Texte normal"}
      </button>

      {/* LEVEL UP MODAL */}
      {showLevelUp && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div className="parchment-card" style={{ maxWidth: 420, width: "100%", borderRadius: 16, padding: "32px", textAlign: "center", animation: "fadeIn 0.4s ease" }}>
            <div className="glow-anim" style={{ fontSize: 48, marginBottom: 8, animation: "glow 2s infinite" }}>⭐</div>
            <div style={{ fontSize: 13, color: "#FFD700", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6, fontFamily: "'Cinzel', serif" }}>Niveau supérieur !</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 26, marginBottom: 16 }}>Niveau {showLevelUp}</h2>
            <div style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 10, padding: "16px", marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: "#e0c89a", lineHeight: 1.7 }}>
                {showLevelUp === 2 && "💢 Nouvelle capacité : Coup Puissant ! Mise tout sur un jet de dé."}
                {showLevelUp === 3 && "⚔️ Vous pouvez désormais manier Excalibur en combat (si vous l'avez) !"}
                {showLevelUp === 4 && `✨ Capacité de classe débloquée : ${getCapaciteClasse(selectedClass?.id).nom} !`}
                {showLevelUp === 5 && "❤️‍🔥 Nouvelle capacité : Second Souffle ! Récupérez 40% de vos PV."}
                {showLevelUp === 6 && "🏆 Niveau maximum atteint ! Vous êtes une légende de Bretagne."}
              </div>
              <div style={{ fontSize: 11, color: "#52C878", marginTop: 10 }}>+{getPvBonus(showLevelUp) - getPvBonus(showLevelUp - 1)} PV max</div>
            </div>
            <button onClick={() => setShowLevelUp(null)} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "12px 32px", borderRadius: 4, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, textTransform: "uppercase" }}>
              Continuer
            </button>
          </div>
        </div>
      )}

      {/* CARTE DU MONDE */}
      {showMap && (
        <WorldMap
          unlockedLocations={unlockedLocations}
          currentLocation={currentLocation}
          onTravel={travelTo}
          playerPv={stats.pv || pvMax}
          pvMax={pvMax}
          onClose={() => setShowMap(false)}
          canCloseMap={sceneId !== "depart"}
        />
      )}

      {/* RANDOM EVENT MODAL */}
      {showRandomEvent && randomEvent && (() => {
        const dangereux = randomEvent.effet?.pv && randomEvent.effet.pv < 0;
        return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#12090a", border: `1px solid ${dangereux ? "rgba(192,57,43,0.4)" : "rgba(212,168,67,0.3)"}`, borderRadius: 16, padding: "32px", maxWidth: 440, textAlign: "center", animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{dangereux ? "⚠️" : "🎲"}</div>
            <div style={{ fontSize: 11, color: dangereux ? "#C0392B" : "#7a5c2a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, fontFamily: "'Cinzel', serif" }}>{dangereux ? "Danger !" : "Événement inattendu"}</div>
            <p style={{ color: "#e0c89a", lineHeight: 1.8, fontSize: 15, fontStyle: "italic", marginBottom: 24 }}>{randomEvent.texte}</p>
            {randomEvent.effet && (
              <div style={{ fontSize: 12, color: dangereux ? "#C0392B" : "#D4A843", marginBottom: 20, fontWeight: 700 }}>
                {Object.entries(randomEvent.effet).map(([k, v]) => `${v > 0 ? "+" : ""}${v} ${k === "pv" ? "PV ❤️" : (STAT_LABELS[k]?.label || k)}`).join(" · ")}
              </div>
            )}
            <button onClick={handleRandomEventDone} style={{ background: dangereux ? "rgba(192,57,43,0.15)" : "rgba(212,168,67,0.15)", border: `1px solid ${dangereux ? "rgba(192,57,43,0.4)" : "rgba(212,168,67,0.3)"}`, color: dangereux ? "#C0392B" : "#D4A843", padding: "10px 28px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontFamily: "'Cinzel', serif" }}>
              Continuer →
            </button>
          </div>
        </div>
        );
      })()}

      {/* JOURNAL */}
      {showJournal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 16, padding: "28px", maxWidth: 500, width: "90%", maxHeight: "70vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 16 }}>📖 Journal de Quête</div>
              <button onClick={() => setShowJournal(false)} style={{ background: "none", border: "none", color: "#c9a55f", fontSize: 20, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              {journal.map((entry, i) => (
                <div key={i} style={{ fontSize: 12, color: "#cbb68f", marginBottom: 10, lineHeight: 1.6, paddingBottom: 10, borderBottom: i < journal.length - 1 ? "1px solid rgba(212,168,67,0.05)" : "none" }}>{entry}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="game-layout" style={{ display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "100vh" }}>
        {/* SIDEBAR */}
        <div className="game-sidebar parchment-panel" style={{ borderRight: "1px solid rgba(212,168,67,0.15)", padding: "20px 16px", position: "sticky", top: 0, height: "100vh", overflow: "auto" }}>
          <div style={{ textAlign: "center", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(212,168,67,0.08)" }}>
            <div style={{ position: "relative", width: 58, height: 58, margin: "0 auto 8px" }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "conic-gradient(from 45deg, #8B6914, #F0D080, #D4A843, #F0D080, #8B6914)", padding: 2.5, boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
                <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle at 50% 35%, #3a2d18, #1a140c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>
                  {selectedClass?.emoji}
                </div>
              </div>
            </div>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>{selectedClass?.nom}</div>
            <div style={{ marginTop: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <span style={{ fontSize: 11, color: "#D4A843", fontWeight: 700, fontFamily: "'Cinzel', serif" }}>⭐ Niveau {niveau}</span>
                {!xpProchainNiveau(xp).max && <span style={{ fontSize: 9, color: "#c9a55f" }}>{xpProchainNiveau(xp).actuel}/{xpProchainNiveau(xp).requis} XP</span>}
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 100, height: 5, overflow: "hidden" }}>
                <div style={{ width: xpProchainNiveau(xp).max ? "100%" : `${(xpProchainNiveau(xp).actuel / xpProchainNiveau(xp).requis) * 100}%`, height: "100%", background: "linear-gradient(90deg, #8B6914, #FFD700)", borderRadius: 100, transition: "width 0.7s cubic-bezier(.3,.8,.3,1)" }} />
              </div>
            </div>
          </div>

          <HPBar pv={stats.pv || pvMax} pvMax={pvMax} />

          {cervoiseCount > 0 && (
            <div style={{ marginBottom: 12, padding: "6px 10px", background: cervoiseCount >= 3 ? "rgba(192,57,43,0.15)" : "rgba(212,168,67,0.08)", border: `1px solid ${cervoiseCount >= 3 ? "rgba(192,57,43,0.4)" : "rgba(212,168,67,0.2)"}`, borderRadius: 6 }}>
              <div style={{ fontSize: 11, color: cervoiseCount >= 3 ? "#C0392B" : "#D4A843", fontWeight: 700 }}>
                {"🍺".repeat(cervoiseCount)} {cervoiseCount}/4
              </div>
              {cervoiseCount >= 3 && <div style={{ fontSize: 9, color: "#C0392B", marginTop: 2 }}>Attention, ça tangue...</div>}
            </div>
          )}

          {/* AFFECTION / ROMANCE */}
          {(affection.demetra > 0 || affection.dameLac > 0 || affection.guenievre > 0) && (
            <div className="sidebar-romance" style={{ marginBottom: 12, padding: "8px 10px", background: "rgba(192,57,43,0.06)", border: "1px solid rgba(192,57,43,0.15)", borderRadius: 6 }}>
              <div style={{ fontSize: 9, color: "#a0607a", letterSpacing: 1, textTransform: "uppercase", marginBottom: 6, fontFamily: "'Cinzel', serif" }}>💕 Liens du cœur</div>
              {[
                { key: "demetra", nom: "Demetra" },
                { key: "dameLac", nom: "Dame du Lac" },
                { key: "guenievre", nom: "Guenièvre" },
              ].filter(r => affection[r.key] > 0).map(r => {
                const lvl = Math.min(5, Math.ceil(affection[r.key] / 2));
                return (
                  <div key={r.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                    <span style={{ fontSize: 10, color: "#c8a0a8" }}>{r.nom}</span>
                    <span style={{ fontSize: 10 }}>{"❤️".repeat(lvl)}{"🤍".repeat(5 - lvl)}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* JAUGE MORALE Gentil ↔ Méchant (toujours visible) */}
          {(() => {
            const pct = ((moralite + 10) / 20) * 100;
            const estGentil = moralite > 0;
            const label = moralite >= 6 ? "Héros au grand cœur" : moralite >= 2 ? "Plutôt bienveillant" : moralite > -2 ? "Neutre" : moralite > -6 ? "Plutôt fourbe" : "Crapule notoire";
            const couleur = estGentil ? "#52C878" : moralite < 0 ? "#C0392B" : "#D4A843";
            return (
              <div className="sidebar-morale" style={{ marginBottom: 12, padding: "8px 10px", background: "rgba(0,0,0,0.2)", border: `1px solid ${couleur}33`, borderRadius: 6 }}>
                <div style={{ fontSize: 9, color: couleur, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6, fontFamily: "'Cinzel', serif" }}>
                  {estGentil ? "😇" : moralite < 0 ? "😈" : "⚖️"} {label}
                </div>
                <div style={{ position: "relative", height: 6, background: "linear-gradient(90deg, #C0392B, #5a4530, #52C878)", borderRadius: 100 }}>
                  <div style={{ position: "absolute", top: "50%", left: `${pct}%`, transform: "translate(-50%, -50%)", width: 12, height: 12, borderRadius: "50%", background: "#fff", border: `2px solid ${couleur}`, boxShadow: "0 1px 4px rgba(0,0,0,0.5)" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 8, color: "#b89a6a", marginTop: 2 }}>
                  <span>Méchant</span><span>Gentil</span>
                </div>
              </div>
            );
          })()}

          <div style={{ marginBottom: 20 }}>
            {Object.entries(stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
              <StatBar key={k} stat={k} value={v} flash={flashStats[k]} />
            ))}
          </div>

          {(() => {
            const aTsatsapi = inventaire.some(i => i.includes("Tsatsapi"));
            const aPoganou = inventaire.some(i => i.includes("Poganou dans le Bidou"));
            if (!aTsatsapi && !aPoganou) return null;
            return (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 9, color: "#b89048", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Familiers</div>
                {aTsatsapi && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#e0c89a", marginBottom: 6, padding: "7px 9px", background: "rgba(147,112,219,0.08)", borderRadius: 6, border: "1px solid rgba(147,112,219,0.2)" }}>
                    <span style={{ fontSize: 18 }}>🐱</span>
                    <div style={{ flex: 1, lineHeight: 1.3 }}>
                      <div style={{ fontWeight: 700, color: "#c9a8e8" }}>Tsatsapi l'Intouchable</div>
                      <div style={{ fontSize: 9, color: "#a888c8" }}>Hautaine · porte chance <span style={{ color: "#52C878" }}>+3 PV</span></div>
                    </div>
                  </div>
                )}
                {aPoganou && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#e0c89a", marginBottom: 6, padding: "7px 9px", background: "rgba(212,168,67,0.06)", borderRadius: 6, border: "1px solid rgba(212,168,67,0.15)" }}>
                    <span style={{ fontSize: 18 }}>🐈</span>
                    <div style={{ flex: 1, lineHeight: 1.3 }}>
                      <div style={{ fontWeight: 700, color: "#d4b87a" }}>Poganou dans le Bidou</div>
                      <div style={{ fontSize: 9, color: "#b89860" }}>Glouton fidèle <span style={{ color: "#52C878" }}>+3 PV</span></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {(() => {
            const actifs = AXES.filter(a => Math.abs(reputation[a] || 0) >= 1);
            if (actifs.length === 0) return null;
            const titre = titreReputation(reputation);
            return (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 9, color: "#b89048", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, fontFamily: "'Cinzel', serif" }}>Réputation</div>
                {titre !== "Parfait inconnu" && (
                  <div style={{ fontSize: 12, color: "#F0D080", fontStyle: "italic", marginBottom: 8, fontFamily: "var(--font-prose)" }}>« {titre} »</div>
                )}
                {actifs.map(axe => {
                  const m = AXES_META[axe];
                  const v = reputation[axe] || 0;
                  const pct = Math.abs(v) * 10; // -10..10 → 0..100
                  const versHaut = v > 0;
                  return (
                    <div key={axe} style={{ marginBottom: 7 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 2 }}>
                        <span style={{ color: "#c8b890" }}>{m.emoji} {versHaut ? m.haut : m.bas}</span>
                      </div>
                      <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: m.couleur, borderRadius: 100, transition: "width 0.5s" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {inventaire.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 9, color: "#b89048", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Inventaire</div>
              {inventaire.map((item, i) => (
                <div key={i} style={{ fontSize: 10, color: "#cbb68f", marginBottom: 5, padding: "5px 8px", background: "rgba(212,168,67,0.04)", borderRadius: 4, border: "1px solid rgba(212,168,67,0.08)" }}>{item}</div>
              ))}
            </div>
          )}

          <div style={{ borderTop: "1px solid rgba(212,168,67,0.08)", paddingTop: 12 }}>
            <button onClick={() => setShowJournal(true)} style={{ width: "100%", background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.15)", color: "#c9a55f", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", marginBottom: 8 }}>
              📖 Journal ({journal.length})
            </button>
            <button onClick={() => setShowMap(true)} style={{ width: "100%", background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.15)", color: "#D4A843", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", marginBottom: 8 }}>
              🗺️ Carte / Voyager
            </button>
            <button onClick={() => setShowCodex(true)} style={{ width: "100%", background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.15)", color: "#D4A843", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", marginBottom: 8 }}>
              📖 Le Codex ({loadCodexDiscovered().length}/{codexTotal()})
            </button>
            {chapitre1Termine && chapitre === 1 && (
              <button onClick={() => setShowTransition(true)} style={{ width: "100%", background: "rgba(45,106,79,0.1)", border: "1px solid rgba(45,106,79,0.4)", color: "#52C878", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", marginBottom: 8 }}>
                ▶ Partir au Chapitre 2
              </button>
            )}
            <button onClick={() => setShowQuitConfirm(true)} style={{ width: "100%", background: "rgba(192,57,43,0.06)", border: "1px solid rgba(192,57,43,0.15)", color: "#8a4a3a", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif" }}>
              🚪 Retour au menu
            </button>
            <div style={{ fontSize: 9, color: "#9a7a4a", textAlign: "center", marginTop: 10 }}>{history.length} scènes · Sauvegarde auto</div>
          </div>
        </div>

        {/* CONFIRMATION QUITTER */}
        {showQuitConfirm && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 16, padding: "28px", maxWidth: 380, textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🚪</div>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 16, marginBottom: 8 }}>Retourner au menu ?</div>
              <p style={{ color: "#c9a55f", fontSize: 13, marginBottom: 20, lineHeight: 1.6 }}>Votre progression est sauvegardée automatiquement. Vous pourrez reprendre avec "Continuer".</p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <button onClick={() => { setShowQuitConfirm(false); setPhase("title"); }} style={{ background: "rgba(192,57,43,0.15)", border: "1px solid rgba(192,57,43,0.4)", color: "#C0392B", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
                  Oui, quitter
                </button>
                <button onClick={() => setShowQuitConfirm(false)} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "'Cinzel', serif" }}>
                  Continuer la quête
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MAIN */}
        <div className="game-main" style={{ padding: "36px 48px 60px", maxWidth: 800 }}>
          {/* LIEU */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, transparent, rgba(212,168,67,0.2))" }} />
            <div className="txt-label" style={{ fontSize: 11, color: "#c9a55f", letterSpacing: 3, display: "flex", alignItems: "center", gap: 8 }}><span style={{ opacity: 0.6 }}>❖</span> {scene?.lieu}</div>
            <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, rgba(212,168,67,0.2), transparent)" }} />
          </div>

          {/* INDICATEUR DES FAMILIERS (visible si adoptés) */}
          {!showCombat && (inventaire.some(i => i.includes("Tsatsapi")) || inventaire.some(i => i.includes("Poganou dans le Bidou"))) && (
            <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 18 }}>
              {inventaire.some(i => i.includes("Tsatsapi")) && (
                <div title="Tsatsapi l'Intouchable — +3 PV en combat" style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 100, padding: "4px 12px", fontSize: 12, color: "#d8c4a0", fontFamily: "var(--font-prose)" }}>
                  <span style={{ fontSize: 15 }}>🐱</span> Tsatsapi <span style={{ color: "#7ed957", fontWeight: 700 }}>+3 PV</span>
                </div>
              )}
              {inventaire.some(i => i.includes("Poganou dans le Bidou")) && (
                <div title="Poganou dans le Bidou — +3 PV, déniche parfois des trouvailles" style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 100, padding: "4px 12px", fontSize: 12, color: "#d8c4a0", fontFamily: "var(--font-prose)" }}>
                  <span style={{ fontSize: 15 }}>🐈</span> Poganou <span style={{ color: "#7ed957", fontWeight: 700 }}>+3 PV</span>
                </div>
              )}
            </div>
          )}

          {/* GRANDE SCÈNE ILLUSTRÉE — tableau vivant façon Yes Your Grace */}
          {!showCombat && (
            <div className="scene-image" style={{ marginBottom: 24, position: "relative", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))" }}
              dangerouslySetInnerHTML={{ __html: getSceneTableau(sceneId, scene?.lieu || "") }} />
          )}

          {/* PORTRAIT DU PERSONNAGE QUI PARLE — médaillon doré */}
          {!showCombat && (() => {
            const portrait = getPortrait(sceneId, currentTexts.join(" "));
            if (!portrait) return null;
            return (
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, animation: "slideIn 0.4s ease" }}>
                <div className="breathe-anim" style={{ position: "relative", flexShrink: 0, width: 64, height: 64 }}>
                  {/* anneau doré du médaillon */}
                  <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "conic-gradient(from 45deg, #8B6914, #F0D080, #D4A843, #F0D080, #8B6914)", padding: 3, boxShadow: "0 3px 10px rgba(0,0,0,0.5), 0 0 0 1px rgba(240,208,128,0.3)" }}>
                    <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "#1a140c" }}
                      dangerouslySetInnerHTML={{ __html: portrait.svg }} />
                  </div>
                </div>
                <div>
                  <div style={{ color: "#F0D080", fontSize: 14, fontWeight: 700, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>{portrait.nom}</div>
                  <div style={{ height: 2, width: 40, background: "linear-gradient(90deg, #D4A843, transparent)", marginTop: 3, borderRadius: 2 }} />
                </div>
              </div>
            );
          })()}

          {/* COMBAT */}
          {showCombat && combatId && (
            <div style={{ marginBottom: 32, animation: "fadeIn 0.3s ease" }}>
              <CombatV2 enemyId={combatId} stats={godMode ? { ...stats, pv: 9999, courage: 99, intelligence: 99, charisme: 99 } : { ...stats, pv: (stats.pv || 20) + getPvBonus(niveau) + (inventaire.some(i => i.includes("Médaillon de Demetra") || i.includes("Perle de la Dame") || i.includes("Ruban secret")) ? 5 : 0) + (inventaire.some(i => i.includes("Tsatsapi")) ? 3 : 0) + (inventaire.some(i => i.includes("Poganou dans le Bidou")) ? 3 : 0) }} selectedClass={selectedClass} inventaire={inventaire} newGamePlus={newGamePlus} niveau={niveau} godMode={godMode} bonusEnfers={chapitre === 4 ? (() => {
                // Fusionne les bonus de la boutique des Enfers + les loots de boss déjà obtenus
                const lb = agregerLootsBoss(inventaire);
                const be = bonusEnfers || { degats: 0, armure: 0, pvMax: 0, paradeBoss: false, potions: [] };
                return { degats: (be.degats || 0) + lb.degats, armure: (be.armure || 0) + lb.armure, pvMax: (be.pvMax || 0) + lb.pvMax, vampirisme: lb.vampirisme, chanceCrit: lb.chanceCrit, paradeBoss: be.paradeBoss, potions: be.potions || [] };
              })() : null} onVictoire={handleCombatVictoire} onDefaite={handleCombatDefaite} onFuite={handleCombatFuite} onUseItem={(item) => setInventaire(prev => prev.filter(i => i !== item))} />
            </div>
          )}

          {/* TEXTE */}
          {!showCombat && (
            <div key={`${sceneId}-${sceneRefresh}`} className="parchment-card scene-anim" style={{ marginBottom: 36, minHeight: 180, borderRadius: 12, padding: "28px 32px", position: "relative" }}>
              {/* Bouton "Tout afficher" — visible tant que le dialogue n'est pas fini, en haut à droite */}
              {!showChoices && currentTexts.length > 1 && (
                <button onClick={() => {
                  setTextIdx(currentTexts.length - 1);
                  setShowChoices(true);
                  if (scene?.fin) setJournal(prev => [...prev, `🏁 Fin atteinte : ${scene.lieu}`]);
                }}
                  style={{ position: "absolute", top: 12, right: 14, background: "rgba(212,168,67,0.12)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "5px 12px", borderRadius: 100, fontSize: 11, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 1, fontWeight: 700, zIndex: 5 }}>
                  Tout afficher ⏩
                </button>
              )}
              {currentTexts.slice(0, textIdx + 1).map((t, i) => {
                const estDialogue = t.startsWith("—");
                // Lettrine sur la 1re ligne de narration de la scène (immersion premium)
                const premiereNarration = !estDialogue && i === 0;
                return (
                <div key={`${sceneId}-${i}`} style={{ marginBottom: 15, animation: "slideIn 0.3s ease" }}>
                  <p className={`${estDialogue ? "txt-dialogue" : "txt-prose"}${premiereNarration ? " lettrine" : ""}`}>
                    {showChoices ? t : (i === textIdx && i === currentTexts.length - 1 ? (
                      <TypewriterText text={t} speed={texteRapide ? 0 : undefined} onDone={() => {
                        setShowChoices(true);
                        if (scene?.fin) {
                          setJournal(prev => [...prev, `🏁 Fin atteinte : ${scene.lieu}`]);
                        }
                      }} />
                    ) : i === textIdx ? (
                      <TypewriterText text={t} speed={texteRapide ? 0 : undefined} onDone={() => setTextIdx(idx => idx + 1)} />
                    ) : t)}
                  </p>
                </div>
                );
              })}
              {textIdx < currentTexts.length - 1 && !showChoices && (
                <button onClick={() => setTextIdx(idx => idx + 1)} style={{ background: "none", border: "none", color: "#a8895a", fontSize: 12, cursor: "pointer", marginTop: 4 }}>
                  [Ligne suivante →]
                </button>
              )}
            </div>
          )}

          {/* TABLEAU DE BORD DU SIÈGE (Ch5) */}
          {!showCombat && scene?.siege && (
            <div style={{ position: "relative", zIndex: 10, animation: "fadeIn 0.5s ease", opacity: 1, background: "linear-gradient(180deg, rgba(40,28,16,0.96), rgba(28,20,12,0.96))", borderRadius: 16, marginTop: 16, marginBottom: 20, border: "2px solid rgba(212,168,67,0.4)", boxShadow: "0 8px 40px rgba(0,0,0,0.5)" }}>
              <SiegePanel
                inventaire={inventaire || []}
                affection={affection || {}}
                etatInitial={siegeEtat}
                onEspionner={(etat) => { setSiegeEtat(etat); goToScene("ch5_espionnage"); }}
                onLancerAssaut={(etat) => { setSiegeEtat(etat); goToScene("ch5_bataille"); }}
              />
            </div>
          )}

          {/* STAT FLASH */}
          {statFlash && (
            <div style={{ position: "fixed", top: 24, right: 24, background: "rgba(212,168,67,0.95)", color: "#0d0a06", padding: "8px 18px", borderRadius: 100, fontSize: 13, fontWeight: 800, animation: "statFlash 2s ease forwards", zIndex: 300, fontFamily: "'Cinzel', serif" }}>
              {statFlash}
            </div>
          )}

          {/* REPLIQUE */}
          {showRep && lastRep && (
            <div style={{ background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 8, padding: "12px 20px", marginBottom: 20, fontStyle: "italic", color: "#D4A843", fontSize: 15, animation: "fadeIn 0.3s ease" }}>
              {lastRep}
            </div>
          )}

          {/* CHOIX */}
          {/* Bouton "Passer l'intro" — visible uniquement pendant les scènes de la salle du trône au Ch1 */}
          {!showCombat && chapitre === 1 && scene?.lieu === "La Salle de la Table Ronde" && !history.includes("depart") && sceneId !== "depart" && (
            <button onClick={() => goToScene("depart")}
              style={{ marginBottom: 16, background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", color: "#c9a55f", padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
              ⏭️ Passer l'intro
            </button>
          )}

          {showChoices && !showCombat && scene?.choix && !scene?.siege && (
            <div style={{ animation: "fadeIn 0.4s ease", opacity: 1 }}>
              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(212,168,67,0.2), transparent)", marginBottom: 20 }} />
              <div className="txt-label" style={{ marginBottom: 14 }}>Que faites-vous ?</div>
              <div className="choices-grid" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {(() => {
                  const passeFiltres = (choix) => {
                    if (choix.classeRequise && choix.classeRequise !== selectedClass?.id) return false;
                    const aEau = inventaire.some(i => i.includes("Eau Pure"));
                    const aBenediction = inventaire.some(i => i.includes("Bénédiction des Druides"));
                    const aLame = inventaire.some(i => i.includes("Excalibur Surforgée") || i.includes("Hache-Runique"));
                    if (choix.requiertTout) return aEau && aBenediction && aLame;
                    if (choix.requiertManque === "💧 Eau Pure") return !aEau;
                    if (choix.requiertManque === "🌿 Bénédiction") return !aBenediction;
                    if (choix.requiertManque === "lame") return !aLame;
                    if (choix.requiertRomance) return Math.max(affection.demetra, affection.dameLac, affection.guenievre) >= 4;
                    if (choix.requiertAffectionQui) return (affection[choix.requiertAffectionQui] || 0) >= 4;
                    if (choix.requiertIncomprehension) return (stats.incomprehension || 0) >= choix.requiertIncomprehension;
                    if (choix.requiertIndice) return indices.includes(choix.requiertIndice);
                    if (choix.requiertIndices) return choix.requiertIndices.every(ind => indices.includes(ind));
                    return true;
                  };
                  // 1. Choix valides selon les conditions
                  let visibles = scene.choix.filter(passeFiltres);
                  // 2. Retirer les actions déjà faites (mais garder la navigation)
                  const sansFaits = visibles.filter(c => estNavigation(c) || !choixFaits.includes(cleChoix(sceneId, c)));
                  // 3. Garde-fou : si tout a été fait et qu'il ne reste plus rien, on garde au moins la navigation
                  visibles = sansFaits.length > 0 ? sansFaits : visibles.filter(c => estNavigation(c));
                  // 4. Ultime sécurité : ne jamais laisser une scène sans aucun choix
                  if (visibles.length === 0) visibles = scene.choix.filter(passeFiltres);
                  return visibles;
                })().map((choix, i) => {
                  const objetManquant = choix.requiertObjet && !inventaire.some(it => it.includes(choix.requiertObjet));
                  if (objetManquant) {
                    return (
                      <div key={i} title={`Nécessite : ${choix.requiertObjet}`}
                        style={{ background: "rgba(255,255,255,0.01)", border: "1px dashed rgba(120,90,45,0.25)", borderRadius: 6, padding: "13px 18px", textAlign: "left", color: "#b89a6a", fontSize: 14, lineHeight: 1.5, fontFamily: "serif", cursor: "not-allowed" }}>
                        <span style={{ color: "#a8895a", marginRight: 10, fontFamily: "'Cinzel', serif", fontSize: 12 }}>🔒</span>
                        {choix.texte}
                        <span style={{ display: "block", fontSize: 11, color: "#c9a55f", fontStyle: "italic", marginTop: 4 }}>Nécessite : {choix.requiertObjet} (Chapitre 1)</span>
                      </div>
                    );
                  }
                  return (
                  <button key={i} onClick={() => { SFX.click(); applyChoix(choix); }}
                    className="choice-anim choice-btn"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 8, padding: "14px 18px", textAlign: "left", color: "#e0c89a", fontSize: 16, cursor: "pointer", lineHeight: 1.55, fontFamily: "var(--font-prose)", transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.15s ease", opacity: 1, animationDelay: `${Math.min(i * 0.07, 0.3)}s` }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,168,67,0.08)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.45)"; e.currentTarget.style.color = "#F0D080"; e.currentTarget.style.transform = "translateX(3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.15)"; e.currentTarget.style.color = "#e0c89a"; e.currentTarget.style.transform = "translateX(0)"; }}
                  >
                    <span style={{ color: "#b89048", marginRight: 11, fontFamily: "var(--font-title)", fontSize: 12, fontWeight: 700 }}>{String.fromCharCode(65 + i)}.</span>
                    {choix.texte}
                    {choix.combat && <span style={{ marginLeft: 8, fontSize: 11, color: "#C0392B" }}>⚔️ Combat</span>}
                  </button>
                  );
                })}
              </div>
            </div>
          )}

          {scene?.fin && scene?.finType !== "bonne" && showChoices && !showCombat && (() => {
            const ft = scene.finType;
            const config = {
              neutre: { col: "212,168,67", hex: "#D4A843", label: "🥩 FIN ALTERNATIVE" },
              secrete: { col: "147,112,219", hex: "#B19CD9", label: "🌟 FIN SECRÈTE" },
              mechant: { col: "139,0,0", hex: "#C0392B", label: "😈 FIN MAUDITE" },
            }[ft] || { col: "192,57,43", hex: "#C0392B", label: "💀 GAME OVER" };
            return (
              <div style={{ marginTop: 16, padding: "14px", background: `rgba(${config.col},0.08)`, border: `1px solid rgba(${config.col},0.3)`, borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: config.hex, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
                  {config.label}
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Bouton carte flottant (surtout utile sur mobile où la sidebar est repliée) */}
      <button className="floating-map-btn" onClick={() => setShowMap(true)} aria-label="Ouvrir la carte"
        style={{ position: "fixed", bottom: 20, right: 20, zIndex: 50, width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "2px solid rgba(255,230,170,0.4)", color: "#1a140c", fontSize: 24, cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,0.5)", display: "none", alignItems: "center", justifyContent: "center" }}>
        🗺️
      </button>
    </div>
  );
}
