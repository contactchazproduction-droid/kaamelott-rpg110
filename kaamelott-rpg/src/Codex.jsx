// ============================================================
//  CODEX / BESTIAIRE — "Camelot, c'est nul."
//  Ennemis affrontés + personnages rencontrés, avec descriptions
//  Les entrées se débloquent en jouant (stockées dans localStorage).
// ============================================================

import { ENEMY_SPRITES } from "./Sprites";
import { getPortraitById } from "./Portraits";

// --- BESTIAIRE (ennemis) ---
export const CODEX_ENNEMIS = [
  { id: "bandit", nom: "Bandit de Grand Chemin", desc: "Détrousse les voyageurs. Mauvais aux dés, pire en négociation. Sent le fauve et la mauvaise foi." },
  { id: "gobelin", nom: "Gobelin", desc: "Petit, vert, et étonnamment vexant. Attaque en meute ou balance des insultes selon l'humeur." },
  { id: "spectre", nom: "Spectre Vengeur", desc: "Un mort qui n'a pas digéré une histoire de pain. Rancunier au-delà de la tombe." },
  { id: "tournoi_chevalier", nom: "Sir Gauvain le Prétentieux", desc: "Champion de tournoi imbu de lui-même. Frappe fort, parle encore plus fort." },
  { id: "garde_leodagan", nom: "Garde de Léodagan", desc: "Soldat discipliné au service du seigneur le plus belliqueux de Bretagne. Tape d'abord, réfléchit jamais." },
  { id: "chevalier_noir", nom: "Le Chevalier Noir", desc: "Une armure menaçante. Personne ne sait s'il y a quelqu'un dedans. Lui non plus, peut-être." },
  { id: "gardien_ultime", nom: "Gérard, Gardien du Graal", desc: "Garde le Graal depuis mille ans. Déteste se battre mais le règlement l'y oblige. Syndiqué." },
  { id: "dragon", nom: "Dragon Myope", desc: "Énorme, furieux, et incapable de viser à moins de trois mètres. Du coup il frappe partout. Dangereux par accident." },
  { id: "nain_champion", nom: "Bata le Nain Champion", desc: "Le plus costaud de la forge naine. Adore se battre, mais sans rancune. Beau joueur, mauvais perdant." },
  { id: "elferades", nom: "Elferades le Tueur d'Elfes", desc: "Un nain bourru qui collectionne les oreilles d'elfes et a looté Excalibur sur un cadavre. Loi du butin, qu'il dit." },
  { id: "creature_eau", nom: "La Carpe Maudite", desc: "Jadis un beau poisson, corrompue par le Graal. Gluante, rancunière, et toujours nostalgique de ses écailles." },
  { id: "spectre_corrompu", nom: "Spectre du Graal", desc: "Un ancien chevalier asservi par le Graal maudit. Brille d'une lueur verte malsaine. Cherche surtout à être libéré." },
  { id: "entite_graal", nom: "L'Entité du Graal", desc: "Mille ans de magie noire accumulée sous forme de silhouette verdâtre. Première forme du boss final." },
  { id: "graal_veritable", nom: "Le Graal Véritable", desc: "La vraie forme du Graal maudit : un colosse de lumière verte et de rage millénaire. Le combat ultime." },
];

// --- PERSONNAGES ---
export const CODEX_PERSOS = [
  { id: "arthur", portraitId: "arthur", nom: "Arthur", desc: "Roi de Bretagne, à bout de nerfs. Gère un royaume de bras cassés et un Graal introuvable. Mérite des vacances." },
  { id: "merlin", portraitId: "merlin", nom: "Merlin", desc: "Enchanteur officiel. Sorts foireux, énigmes douteuses, ego intact. Vexé qu'on soit plus malin que lui." },
  { id: "demetra", portraitId: "demetra", nom: "Demetra", desc: "Tenancière de la taverne du Sanglier Triste. Langue acérée, cœur tendre (bien caché sous l'ironie)." },
  { id: "dame_lac", portraitId: "dame_lac", nom: "La Dame du Lac", desc: "Gardienne d'Excalibur, prisonnière de son lac depuis des siècles. Mystique, mélancolique, et pas un guichet touristique." },
  { id: "gueni", portraitId: "gueni", nom: "Guenièvre", desc: "Reine de Bretagne. Mariée par devoir, prisonnière de son rôle. Un regard qui en dit long sous le protocole." },
  { id: "lancelot", portraitId: "lancelot", nom: "Lancelot", desc: "Chevalier parfait, agaçant de perfection. Toujours en train de soupirer après la Reine. La concurrence." },
  { id: "bohort", portraitId: "bohort", nom: "Bohort", desc: "Le chevalier le plus prudent (lire : couard) de la Table Ronde. Pleure d'émotion pour un rien. Adorable." },
  { id: "leodagan", portraitId: "leodagan", nom: "Léodagan", desc: "Seigneur belliqueux. Sa solution à tout : l'épée. Sa solution de secours : la hache. Beau-père d'Arthur." },
  { id: "druide", portraitId: "druide", nom: "Les Druides", desc: "Gardiens des traditions et des bénédictions. Aiment les énigmes, le gui, et les réponses qui prennent trois heures." },
  { id: "fee", portraitId: "fee", nom: "La Fée du SAV", desc: "843 ans de service au guichet des Objets Sacrés. Aigrie mais juste. Craque devant un client poli." },
  { id: "ermite", portraitId: "ermite", nom: "L'Ermite", desc: "Vit reclus, distribue des conseils sibyllins. À moitié sage, à moitié juste bizarre." },
  { id: "paysan", portraitId: "paysan", nom: "Les Villageois", desc: "Le petit peuple de Bretagne. Râleurs, superstitieux, mais fidèles à qui leur ramène le Graal." },
  { id: "tsatsapi", portraitId: "merlin", nom: "Tsatsapi l'Intouchable", desc: "Chatte magique et parlante, ancienne 'compagne' de Merlin (qui l'a refilée à la première occasion). Ego démesuré, mépris souverain, allergique à l'eau et aux compliments qui ne la concernent pas. Personne ne l'a jamais caressée. Elle vous suit — non par loyauté, mais parce que vous l'amusez. Pour l'instant." },
  { id: "poganou", portraitId: "paysan", nom: "Poganou dans le Bidou", desc: "Chat errant du village, forme sphérique, appétit sans fond. A mangé du pain, une botte et un pot de peinture (pas forcément dans cet ordre). Ne parle pas, ne se bat pas, ne sert à rien stratégiquement — mais il vous aime d'un amour simple et vous ramène parfois des trouvailles en fouinant pour manger. Se chamaille en silence avec Tsatsapi, qu'il ne comprend absolument pas." },
];

const STORE_KEY = "camelot_codex";

export function loadCodexDiscovered() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); } catch { return []; }
}

export function discoverCodex(id) {
  if (!id) return;
  const cur = loadCodexDiscovered();
  if (!cur.includes(id)) {
    cur.push(id);
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cur)); } catch (e) {}
  }
}

export function getCodexSprite(id) {
  return ENEMY_SPRITES[id] || null;
}

export function getCodexPortrait(portraitId) {
  return getPortraitById ? getPortraitById(portraitId) : null;
}

export function codexTotal() {
  return CODEX_ENNEMIS.length + CODEX_PERSOS.length;
}

// ====================== ÉCRAN CODEX ======================
import { useState } from "react";

export function CodexScreen({ onClose }) {
  const [onglet, setOnglet] = useState("ennemis");
  const discovered = loadCodexDiscovered();
  const [selected, setSelected] = useState(null);

  const total = codexTotal();
  const nbDecouverts = [...CODEX_ENNEMIS, ...CODEX_PERSOS].filter(e => discovered.includes(e.id)).length;

  const liste = onglet === "ennemis" ? CODEX_ENNEMIS : CODEX_PERSOS;

  const renderVignette = (entry) => {
    const found = discovered.includes(entry.id);
    const svg = onglet === "ennemis" ? getCodexSprite(entry.id) : getCodexPortrait(entry.portraitId);
    return (
      <div key={entry.id} onClick={() => found && setSelected(entry)}
        style={{ background: found ? "rgba(212,168,67,0.08)" : "rgba(0,0,0,0.3)", border: `1px solid ${found ? "rgba(212,168,67,0.3)" : "rgba(255,255,255,0.05)"}`, borderRadius: 10, padding: 12, textAlign: "center", cursor: found ? "pointer" : "default", transition: "all 0.2s" }}>
        <div style={{ width: "100%", aspectRatio: "1", borderRadius: 8, overflow: "hidden", background: "#120d08", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, filter: found ? "none" : "brightness(0) opacity(0.3)" }}>
          {found && svg ? <div style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: svg }} /> : <span style={{ fontSize: 32, color: "#444" }}>?</span>}
        </div>
        <div style={{ fontSize: 11, fontFamily: "'Cinzel', serif", color: found ? "#F0D080" : "#5a4a35", letterSpacing: 0.5 }}>
          {found ? entry.nom : "???"}
        </div>
      </div>
    );
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(8,6,4,0.96)", zIndex: 700, overflow: "auto", padding: "24px 16px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* En-tête */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 22, margin: 0 }}>📖 Le Codex</h2>
          <button onClick={onClose} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", borderRadius: 100, width: 36, height: 36, cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        {/* Compteur de complétion */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#cbb68f", marginBottom: 4 }}>
            <span>Complétion</span><span>{nbDecouverts} / {total} découverts</span>
          </div>
          <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden" }}>
            <div style={{ width: `${(nbDecouverts / total) * 100}%`, height: "100%", background: "linear-gradient(90deg, #8B6914, #F0D080)", borderRadius: 100, transition: "width 0.5s" }} />
          </div>
        </div>
        {/* Onglets */}
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          {[["ennemis", "⚔️ Bestiaire"], ["persos", "👑 Personnages"]].map(([id, label]) => (
            <button key={id} onClick={() => setOnglet(id)}
              style={{ flex: 1, background: onglet === id ? "linear-gradient(135deg, #D4A843, #8B6914)" : "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.3)", color: onglet === id ? "#1a140c" : "#D4A843", padding: "10px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontFamily: "'Cinzel', serif", fontSize: 13 }}>
              {label}
            </button>
          ))}
        </div>
        {/* Grille */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: 12 }}>
          {liste.map(renderVignette)}
        </div>
      </div>

      {/* Fiche détaillée */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 710, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#1d1409", border: "1px solid rgba(212,168,67,0.4)", borderRadius: 16, padding: 24, maxWidth: 380, textAlign: "center", boxShadow: "0 10px 40px rgba(0,0,0,0.7)" }}>
            <div style={{ width: 120, height: 120, margin: "0 auto 16px", borderRadius: 12, overflow: "hidden", background: "#120d08", border: "2px solid rgba(212,168,67,0.3)" }}
              dangerouslySetInnerHTML={{ __html: (onglet === "ennemis" ? getCodexSprite(selected.id) : getCodexPortrait(selected.portraitId)) || "" }} />
            <h3 style={{ fontFamily: "'Cinzel', serif", color: "#F0D080", fontSize: 18, marginBottom: 10 }}>{selected.nom}</h3>
            <p style={{ color: "#cbb68f", fontSize: 14, lineHeight: 1.7, fontStyle: "italic" }}>{selected.desc}</p>
            <button onClick={() => setSelected(null)} style={{ marginTop: 18, background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#1a140c", padding: "10px 28px", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontFamily: "'Cinzel', serif" }}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
