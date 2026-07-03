import { useState, useEffect, useRef } from "react";
import { COMBAT_ENNEMIS } from "./story";
import Dice from "./Dice";
import { SFX } from "./Sounds";

const PLAYER_SPRITES = {
  chevalier: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="90" width="12" height="40" rx="4" fill="#4a5a7a"/>
    <rect x="52" y="90" width="12" height="40" rx="4" fill="#4a5a7a"/>
    <rect x="28" y="38" width="44" height="55" rx="6" fill="#5a6a9a"/>
    <rect x="14" y="42" width="16" height="42" rx="5" fill="#5a6a9a"/>
    <rect x="70" y="42" width="16" height="42" rx="5" fill="#5a6a9a"/>
    <rect x="36" y="18" width="28" height="26" rx="14" fill="#d4a87a"/>
    <rect x="32" y="12" width="36" height="14" rx="5" fill="#7a8aaa" opacity="0.9"/>
    <rect x="34" y="15" width="32" height="8" fill="#5a6a8a"/>
    <rect x="82" y="28" width="5" height="68" rx="2" fill="#c0c0c0"/>
    <rect x="76" y="30" width="17" height="5" rx="2" fill="#c0c0c0"/>
    <rect x="14" y="60" width="18" height="22" rx="4" fill="#4a5a8a" opacity="0.8"/>
  </svg>`,
  mage: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="95" width="11" height="38" rx="4" fill="#3a1a5a"/>
    <rect x="53" y="95" width="11" height="38" rx="4" fill="#3a1a5a"/>
    <rect x="26" y="36" width="48" height="62" rx="8" fill="#5a2a8a"/>
    <rect x="12" y="40" width="16" height="46" rx="6" fill="#5a2a8a"/>
    <rect x="72" y="40" width="16" height="46" rx="6" fill="#5a2a8a"/>
    <rect x="36" y="16" width="28" height="26" rx="14" fill="#d4a87a"/>
    <polygon points="50,0 34,20 66,20" fill="#3a1a5a"/>
    <rect x="83" y="18" width="5" height="58" rx="2" fill="#8B6914"/>
    <circle cx="85" cy="14" r="10" fill="#D4A843" opacity="0.85"/>
    <circle cx="85" cy="14" r="6" fill="#FFD700" opacity="0.6"/>
  </svg>`,
  barde: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="92" width="12" height="40" rx="4" fill="#6B3410"/>
    <rect x="52" y="92" width="12" height="40" rx="4" fill="#6B3410"/>
    <rect x="26" y="36" width="48" height="58" rx="7" fill="#8B4513"/>
    <rect x="12" y="40" width="16" height="44" rx="5" fill="#8B4513"/>
    <rect x="72" y="40" width="16" height="44" rx="5" fill="#8B4513"/>
    <rect x="36" y="16" width="28" height="26" rx="14" fill="#d4a87a"/>
    <rect x="32" y="10" width="36" height="12" rx="6" fill="#6B3410"/>
    <ellipse cx="18" cy="58" rx="10" ry="16" fill="#D4A843" opacity="0.8"/>
    <line x1="18" y1="42" x2="18" y2="74" stroke="#8B6914" strokeWidth="2.5"/>
    <line x1="11" y1="50" x2="25" y2="50" stroke="#8B6914" strokeWidth="1.5"/>
    <line x1="11" y1="58" x2="25" y2="58" stroke="#8B6914" strokeWidth="1.5"/>
    <line x1="11" y1="66" x2="25" y2="66" stroke="#8B6914" strokeWidth="1.5"/>
  </svg>`,
  cuisinier: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="94" width="12" height="38" rx="4" fill="#c0c0b0"/>
    <rect x="52" y="94" width="12" height="38" rx="4" fill="#c0c0b0"/>
    <rect x="26" y="36" width="48" height="60" rx="6" fill="#f0f0e0"/>
    <rect x="12" y="40" width="16" height="44" rx="5" fill="#f0f0e0"/>
    <rect x="72" y="40" width="16" height="44" rx="5" fill="#f0f0e0"/>
    <rect x="36" y="16" width="28" height="26" rx="14" fill="#d4a87a"/>
    <ellipse cx="50" cy="8" rx="18" ry="12" fill="#ffffff"/>
    <rect x="72" y="48" width="20" height="10" rx="5" fill="#d4a87a"/>
    <circle cx="82" cy="53" r="8" fill="#3a2010" opacity="0.6"/>
    <text x="79" y="57" fontSize="8" fill="#c8a87a">♨</text>
  </svg>`,
};

const ENEMY_SPRITES = {
  bandit: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="92" width="12" height="40" rx="4" fill="#2a2a1a"/>
    <rect x="52" y="92" width="12" height="40" rx="4" fill="#2a2a1a"/>
    <rect x="24" y="36" width="52" height="58" rx="6" fill="#3a3a2a"/>
    <rect x="10" y="40" width="16" height="44" rx="5" fill="#3a3a2a"/>
    <rect x="74" y="40" width="16" height="44" rx="5" fill="#3a3a2a"/>
    <rect x="34" y="14" width="32" height="28" rx="14" fill="#b8906a"/>
    <rect x="30" y="10" width="40" height="14" fill="#1a1a1a" rx="4" opacity="0.9"/>
    <rect x="32" y="20" width="36" height="8" fill="#2a2a2a" opacity="0.7"/>
    <rect x="8" y="28" width="6" height="72" rx="3" fill="#888"/>
    <rect x="2" y="30" width="18" height="6" rx="3" fill="#888"/>
    <rect x="2" y="52" width="8" height="6" rx="3" fill="#666"/>
  </svg>`,
  chevalier_noir: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="30" ry="6" fill="rgba(0,0,0,0.4)"/>
    <rect x="34" y="90" width="14" height="44" rx="4" fill="#111"/>
    <rect x="52" y="90" width="14" height="44" rx="4" fill="#111"/>
    <rect x="22" y="32" width="56" height="62" rx="5" fill="#1a1a1a"/>
    <rect x="8" y="36" width="16" height="48" rx="5" fill="#1a1a1a"/>
    <rect x="76" y="36" width="16" height="48" rx="5" fill="#1a1a1a"/>
    <rect x="28" y="10" width="44" height="28" rx="5" fill="#111"/>
    <rect x="32" y="14" width="36" height="18" fill="#0a0a0a"/>
    <rect x="38" y="16" width="24" height="10" fill="#C0392B" opacity="0.5"/>
    <rect x="22" y="32" width="56" height="6" fill="#C0392B" opacity="0.4"/>
    <rect x="6" y="20" width="6" height="76" rx="3" fill="#2a2a2a"/>
    <rect x="0" y="22" width="20" height="7" rx="3" fill="#2a2a2a"/>
    <rect x="8" y="56" width="20" height="6" rx="3" fill="#1a1a1a"/>
  </svg>`,
  gobelin: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="24" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="38" y="86" width="10" height="36" rx="4" fill="#2a5a10"/>
    <rect x="52" y="86" width="10" height="36" rx="4" fill="#2a5a10"/>
    <rect x="28" y="40" width="44" height="48" rx="8" fill="#3a6a1a"/>
    <rect x="16" y="44" width="14" height="36" rx="5" fill="#3a6a1a"/>
    <rect x="70" y="44" width="14" height="36" rx="5" fill="#3a6a1a"/>
    <ellipse cx="50" cy="26" rx="26" ry="22" fill="#4a7a2a"/>
    <ellipse cx="28" cy="16" rx="8" ry="12" fill="#5a8a3a"/>
    <ellipse cx="72" cy="16" rx="8" ry="12" fill="#5a8a3a"/>
    <circle cx="40" cy="26" r="5" fill="#ffff00"/>
    <circle cx="60" cy="26" r="5" fill="#ffff00"/>
    <circle cx="40" cy="26" r="2" fill="#000"/>
    <circle cx="60" cy="26" r="2" fill="#000"/>
    <path d="M38 36 Q50 42 62 36" stroke="#1a0a0a" strokeWidth="2" fill="none"/>
    <rect x="16" y="52" width="22" height="8" rx="4" fill="#fff" opacity="0.9"/>
    <text x="18" y="59" fontSize="6" fill="#C0392B" fontWeight="bold">CGT</text>
  </svg>`,
  gardien_ultime: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="30" ry="6" fill="rgba(212,168,67,0.2)"/>
    <rect x="30" y="50" width="40" height="80" rx="8" fill="#3a2a5a"/>
    <rect x="16" y="54" width="16" height="50" rx="6" fill="#3a2a5a"/>
    <rect x="68" y="54" width="16" height="50" rx="6" fill="#3a2a5a"/>
    <rect x="36" y="24" width="28" height="28" rx="14" fill="#e8d4b8"/>
    <rect x="38" y="20" width="24" height="8" rx="4" fill="#ccc"/>
    <ellipse cx="50" cy="14" rx="22" ry="10" fill="#4a3a6a" opacity="0.6"/>
    <rect x="40" y="34" width="8" height="3" rx="1.5" fill="#1a1a1a"/>
    <rect x="52" y="34" width="8" height="3" rx="1.5" fill="#1a1a1a"/>
    <circle cx="44" cy="35" r="4" fill="none" stroke="#888" stroke-width="1"/>
    <circle cx="56" cy="35" r="4" fill="none" stroke="#888" stroke-width="1"/>
    <rect x="30" y="60" width="40" height="40" rx="4" fill="#8B6914" opacity="0.3"/>
    <circle cx="50" cy="78" r="10" fill="#D4A843" opacity="0.7"/>
    <circle cx="50" cy="78" r="5" fill="#FFD700"/>
    <rect x="20" y="40" width="6" height="70" rx="3" fill="#D4A843" opacity="0.5"/>
    <circle cx="23" cy="36" r="8" fill="#FFD700" opacity="0.4"/>
  </svg>`,
  dragon: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="34" ry="6" fill="rgba(0,0,0,0.4)"/>
    <ellipse cx="50" cy="80" rx="30" ry="40" fill="#3a6a1a"/>
    <ellipse cx="50" cy="78" rx="20" ry="30" fill="#4a7a2a"/>
    <path d="M20 70 Q5 50 12 85 Q18 80 25 88 Z" fill="#2a5a12"/>
    <path d="M80 70 Q95 50 88 85 Q82 80 75 88 Z" fill="#2a5a12"/>
    <ellipse cx="50" cy="40" rx="22" ry="18" fill="#4a7a2a"/>
    <polygon points="38,26 42,14 46,28" fill="#2a5a12"/>
    <polygon points="54,28 58,14 62,26" fill="#2a5a12"/>
    <circle cx="42" cy="38" r="6" fill="#F0C040"/>
    <circle cx="58" cy="38" r="6" fill="#F0C040"/>
    <circle cx="42" cy="38" r="2.5" fill="#000"/>
    <circle cx="58" cy="38" r="2.5" fill="#000"/>
    <ellipse cx="42" cy="38" rx="7" ry="7" fill="none" stroke="#888" stroke-width="1.5"/>
    <ellipse cx="58" cy="38" rx="7" ry="7" fill="none" stroke="#888" stroke-width="1.5"/>
    <line x1="49" y1="38" x2="51" y2="38" stroke="#888" stroke-width="1.5"/>
    <ellipse cx="50" cy="50" rx="10" ry="6" fill="#3a6a1a"/>
    <circle cx="46" cy="50" r="1.5" fill="#000"/><circle cx="54" cy="50" r="1.5" fill="#000"/>
    <path d="M40 58 Q50 64 60 58" stroke="#1a3a0a" stroke-width="2" fill="none"/>
  </svg>`,
};

const ARENA_BG = {
  bandit: { sky: "#2a1a0a", ground: "#3a2810", groundLine: "#4a3820", accent: "#C0392B" },
  chevalier_noir: { sky: "#0a0a1a", ground: "#1a1a2a", groundLine: "#2a2a3a", accent: "#7B5EA7" },
  gobelin: { sky: "#0a1a0a", ground: "#1a2a10", groundLine: "#2a3a1a", accent: "#2D6A4F" },
  tournoi_chevalier: { sky: "#2a200a", ground: "#3a3010", groundLine: "#4a4020", accent: "#D4A843" },
  spectre: { sky: "#0a0a14", ground: "#14141a", groundLine: "#1a1a24", accent: "#88aacc" },
  garde_leodagan: { sky: "#1a1410", ground: "#2a2018", groundLine: "#3a3028", accent: "#8B6914" },
  gardien_ultime: { sky: "#1a0a2a", ground: "#2a1a3a", groundLine: "#D4A843", accent: "#FFD700" },
  dragon: { sky: "#2a0a08", ground: "#3a1410", groundLine: "#5a2418", accent: "#D4A843" },
};

export function getSceneImage(sceneId) {
  const MAP = {
    intro: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=700&q=70",
    depart: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=70",
    foret: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700&q=70",
    lac: "https://images.unsplash.com/photo-1439853949212-36589f9d0e4a?w=700&q=70",
    grotte: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=700&q=70",
    village: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=700&q=70",
    montagne: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=70",
    taverne: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=700&q=70",
    retour: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=700&q=70",
    graal: "https://images.unsplash.com/photo-1529922739831-9b6f9f4c99b8?w=700&q=70",
    ermite: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=70",
    druide: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700&q=70",
    dame: "https://images.unsplash.com/photo-1439853949212-36589f9d0e4a?w=700&q=70",
  };
  for (const [key, url] of Object.entries(MAP)) {
    if (sceneId.includes(key)) return url;
  }
  return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=70";
}

export default function CombatPokemon({ enemyId, stats, selectedClass, inventaire, newGamePlus, onVictoire, onDefaite, onFuite, onUseItem }) {
  const rawEnemy = COMBAT_ENNEMIS[enemyId];
  const baseEnemy = newGamePlus ? {
    ...rawEnemy,
    pv: Math.round(rawEnemy.pv * 1.6),
    pvMax: Math.round(rawEnemy.pvMax * 1.6),
    attaque: [rawEnemy.attaque[0] + 2, rawEnemy.attaque[1] + 3],
    defense: (rawEnemy.defense || 0) + 1,
  } : rawEnemy;
  const arena = ARENA_BG[enemyId] || ARENA_BG.bandit;
  const [enemyPv, setEnemyPv] = useState(baseEnemy.pvMax);
  const [playerPv, setPlayerPv] = useState(stats.pv || 20);
  const [log, setLog] = useState([`${baseEnemy.emoji} ${baseEnemy.nom} surgit !`, baseEnemy.description]);
  const [phase, setPhase] = useState("player");
  const [endType, setEndType] = useState(null);
  const [elan, setElan] = useState(0);
  const [parades, setParades] = useState(0);
  const [volAttempted, setVolAttempted] = useState(false);
  const [renforts, setRenforts] = useState(0);
  const [shakePlayer, setShakePlayer] = useState(false);
  const [shakeEnemy, setShakeEnemy] = useState(false);
  const [flashEnemy, setFlashEnemy] = useState(false);
  const [flashPlayer, setFlashPlayer] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(null);
  const [diceCrit, setDiceCrit] = useState(false);
  const [diceFail, setDiceFail] = useState(false);
  const [displayedLog, setDisplayedLog] = useState("");
  const [logQueue, setLogQueue] = useState([]);
  const pvMaxPlayer = stats.pv || 20;

  const usableItems = (inventaire || []).filter(item =>
    item.includes("Cervoise") || item.includes("Biscuits") || item.includes("Cuillère") || item.includes("Tract")
  );

  useEffect(() => {
    if (logQueue.length > 0) {
      const [next, ...rest] = logQueue;
      setDisplayedLog(next);
      setLogQueue(rest);
    }
  }, [logQueue]);

  const addLog = (...msgs) => {
    setLogQueue(prev => [...prev, ...msgs.filter(Boolean)]);
    setLog(prev => [...prev, ...msgs.filter(Boolean)]);
  };

  const triggerShakeEnemy = () => { setShakeEnemy(true); setFlashEnemy(true); setTimeout(() => { setShakeEnemy(false); setFlashEnemy(false); }, 450); };
  const triggerShakePlayer = () => { setShakePlayer(true); setFlashPlayer(true); SFX.hit(); setTimeout(() => { setShakePlayer(false); setFlashPlayer(false); }, 450); };
  const rollDice = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const attaque = () => {
    if (phase !== "player") return;
    setShowItems(false);
    setPhase("rolling");
    // Le dé roule
    setDiceRolling(true);
    setDiceCrit(false);
    setDiceFail(false);
    SFX.dice();
    const roll = rollDice(1, 6); // jet de dé visible (1-6)
    setTimeout(() => {
      setDiceRolling(false);
      setDiceValue(roll);
      const isCritRoll = roll === 6;
      const isFailRoll = roll === 1;
      setDiceCrit(isCritRoll);
      setDiceFail(isFailRoll);
      // Résolution de l'attaque après l'arrêt du dé
      setTimeout(() => resolveAttaque(roll, isCritRoll, isFailRoll), 900);
    }, 700);
  };

  const resolveAttaque = (roll, isCritRoll, isFailRoll) => {
    const newElan = elan + 1;
    setElan(newElan);
    const bonusCourage = Math.floor((stats.courage || 3) / 2);
    const base = roll + 2 + bonusCourage;
    let dmg = base;
    let msgs = [];
    const elanCrit = newElan >= 3 && !isCritRoll && !isFailRoll;
    if (isFailRoll) {
      dmg = 1;
      msgs.push(`🎲 1 → Échec critique ! Vous trébuchez. 1 dégât.`);
      SFX.fail();
      setElan(0);
    } else if (isCritRoll) {
      dmg = base * 2;
      msgs.push(`🎲 6 → CRITIQUE ! (${roll}+${2 + bonusCourage})×2 = ${dmg} dégâts !`);
      SFX.crit();
      setElan(0);
    } else if (elanCrit) {
      dmg = base * 2;
      msgs.push(`🔥 Élan ×3 ! (${roll}+${2 + bonusCourage})×2 = ${dmg} dégâts !`);
      setElan(0);
    } else {
      msgs.push(`🎲 ${roll} + ${2 + bonusCourage} = ${dmg} dégâts.`);
      SFX.sword();
    }
    if (enemyId === "chevalier_noir" && parades % 2 === 0 && parades > 0 && !isCritRoll && !elanCrit) {
      dmg = Math.floor(dmg / 2);
      msgs.push(`🛡️ Le Chevalier Noir pare ! ${dmg} dégâts seulement.`);
    }
    setParades(p => p + 1);
    triggerShakeEnemy();
    const newEPv = Math.max(0, enemyPv - dmg);
    setEnemyPv(newEPv);
    if (newEPv <= 0) {
      msgs.push(baseEnemy.victoireTexte);
      addLog(...msgs);
      setPhase("end"); setEndType("victoire");
      setTimeout(() => onVictoire(baseEnemy.loot), 2500);
    } else {
      msgs.push(`${baseEnemy.emoji} ${newEPv} PV restants.`);
      addLog(...msgs);
      setPhase("enemy");
      setTimeout(() => { setDiceValue(null); tourEnnemi(newEPv, playerPv); }, 1400);
    }
  };

  const tourEnnemi = (curEPv, curPPv) => {
    let msgs = [];
    let newPv = curPPv;
    if (enemyId === "gobelin") {
      if (!volAttempted && Math.random() < 0.4) {
        setVolAttempted(true);
        const db = rollDice(2, 5);
        newPv = Math.max(0, newPv - db);
        msgs.push(`📋 Tract syndical ! Distraction ! ${db} dégâts bonus !`);
      }
      if (renforts < 1 && curEPv < baseEnemy.pvMax * 0.4 && Math.random() < 0.5) {
        setRenforts(r => r + 1);
        const dr = rollDice(2, 4);
        newPv = Math.max(0, newPv - dr);
        msgs.push(`📣 Renfort CGT ! ${dr} dégâts de pamphlet !`);
      }
    }
    const dmgBase = rollDice(...baseEnemy.attaque);
    const dmg = Math.max(0, dmgBase - (baseEnemy.defense || 0) - (stats.charisme > 8 ? 1 : 0));
    newPv = Math.max(0, newPv - dmg);
    setPlayerPv(newPv);
    triggerShakePlayer();
    msgs.push(`${baseEnemy.emoji} Attaque ! ${dmg} dégâts.`);
    if (newPv <= 0) {
      msgs.push(baseEnemy.defaiteTexte);
      addLog(...msgs);
      setPhase("end"); setEndType("defaite");
      setTimeout(() => onDefaite(), 2500);
    } else {
      msgs.push(`Vos PV : ${newPv}/${pvMaxPlayer}${newPv < pvMaxPlayer * 0.3 ? " ⚠️" : ""}`);
      addLog(...msgs);
      setPhase("player");
    }
  };

  const esquive = () => {
    if (phase !== "player") return;
    setShowItems(false);
    setElan(0);
    const chance = Math.min(65, 30 + (stats.lachete || 5) * 3);
    if (Math.random() * 100 < chance) {
      addLog("💨 Esquive réussie !", "L'ennemi est déséquilibré.");
    } else {
      const dmg = rollDice(...baseEnemy.attaque) + 2;
      const newPv = Math.max(0, playerPv - dmg);
      setPlayerPv(newPv);
      triggerShakePlayer();
      addLog(`💨 Esquive ratée ! ${dmg} dégâts !`);
      if (newPv <= 0) { setPhase("end"); setEndType("defaite"); setTimeout(() => onDefaite(), 1500); return; }
      setPhase("enemy");
      setTimeout(() => tourEnnemi(enemyPv, newPv), 1200);
    }
  };

  const fuir = () => {
    setShowItems(false);
    const chance = Math.min(80, (stats.lachete || 5) * 8);
    if (Math.random() * 100 < chance) {
      addLog(baseEnemy.fuiteTexte, "🏃 Vous fuyez !"); setTimeout(() => onFuite(), 1200);
    } else {
      const dmg = rollDice(...baseEnemy.attaque);
      const newPv = Math.max(0, playerPv - dmg);
      setPlayerPv(newPv);
      triggerShakePlayer();
      addLog(`🏃 Fuite ratée ! Coup dans le dos ! ${dmg} dégâts.`);
      if (newPv <= 0) { setPhase("end"); setEndType("defaite"); setTimeout(() => onDefaite(), 1500); }
    }
  };

  const useItem = (item) => {
    setShowItems(false);
    if (item.includes("Cervoise") || item.includes("Biscuits")) {
      const heal = item.includes("Biscuits") ? rollDice(4, 8) : rollDice(3, 6);
      const newPv = Math.min(pvMaxPlayer, playerPv + heal);
      setPlayerPv(newPv);
      SFX.heal();
      addLog(`🍺 ${item.includes("Cervoise") ? "Vous buvez la cervoise" : "Vous mangez les biscuits"} ! +${heal} PV.`);
      if (onUseItem) onUseItem(item);
    } else if (item.includes("Cuillère")) {
      addLog("🥄 Vous brandissez la cuillère. L'ennemi est... déstabilisé ?");
      addLog("L'ennemi perd son tour tellement il est confus.");
      if (onUseItem) onUseItem(item);
    } else if (item.includes("Tract")) {
      addLog("📋 Vous retournez le tract contre le gobelin !");
      const dmg = rollDice(4, 10);
      triggerShakeEnemy();
      const newEPv = Math.max(0, enemyPv - dmg);
      setEnemyPv(newEPv);
      addLog(`Crise existentielle syndicale ! ${dmg} dégâts moraux !`);
      if (newEPv <= 0) { setPhase("end"); setEndType("victoire"); setTimeout(() => onVictoire(baseEnemy.loot), 2000); }
      if (onUseItem) onUseItem(item);
    }
  };

  const pvPct = Math.max(0, (playerPv / pvMaxPlayer) * 100);
  const ePct = Math.max(0, (enemyPv / baseEnemy.pvMax) * 100);
  const pvColor = pvPct > 50 ? "#52C878" : pvPct > 25 ? "#F0C040" : "#E84040";
  const eColor = ePct > 50 ? "#E84040" : ePct > 25 ? "#F0C040" : "#7B5EA7";
  const playerSprite = PLAYER_SPRITES[selectedClass?.id] || PLAYER_SPRITES.chevalier;
  const enemySprite = ENEMY_SPRITES[enemyId] || ENEMY_SPRITES.bandit;
  const lastLog = log[log.length - 1] || "";

  const css = `
    @keyframes pokeShake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-10px)} 40%{transform:translateX(10px)} 60%{transform:translateX(-8px)} 80%{transform:translateX(8px)} }
    @keyframes pokeBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes pokeFlash { 0%,100%{opacity:1} 25%,75%{opacity:0.1} 50%{opacity:1} }
    @keyframes slideUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    @keyframes blinkCursor { 0%,100%{opacity:1} 50%{opacity:0} }
  `;

  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: "3px solid rgba(212,168,67,0.4)", maxWidth: 720, margin: "0 auto", fontFamily: "'Cinzel', serif" }}>
      <style>{css}</style>

      {/* === ARÈNE === */}
      <div style={{ position: "relative", height: 280, background: `linear-gradient(180deg, ${arena.sky} 0%, ${arena.sky} 55%, ${arena.ground} 55%, ${arena.ground} 75%, ${arena.groundLine} 75%, ${arena.groundLine} 78%, ${arena.ground} 78%)`, overflow: "hidden" }}>

        {/* Etoiles / ambiance */}
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{ position: "absolute", width: 2, height: 2, borderRadius: "50%", background: "#fff", opacity: 0.3 + Math.random() * 0.4, top: `${Math.random() * 50}%`, left: `${Math.random() * 100}%` }} />
        ))}

        {/* BOITE STATS ENNEMI — en haut à gauche */}
        <div style={{ position: "absolute", top: 16, left: 20, background: "rgba(0,0,0,0.75)", border: "2px solid rgba(212,168,67,0.5)", borderRadius: 8, padding: "8px 14px", minWidth: 180 }}>
          <div style={{ fontSize: 12, color: "#D4A843", fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>{baseEnemy.nom}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 9, color: "#cbb68f", minWidth: 14 }}>PV</span>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${ePct}%`, height: "100%", background: eColor, borderRadius: 100, transition: "width 0.5s" }} />
            </div>
            <span style={{ fontSize: 10, color: eColor, minWidth: 42, textAlign: "right", fontFamily: "monospace" }}>{enemyPv}/{baseEnemy.pvMax}</span>
          </div>
        </div>

        {/* BOITE STATS JOUEUR — en bas à droite */}
        <div style={{ position: "absolute", bottom: 56, right: 20, background: "rgba(0,0,0,0.75)", border: "2px solid rgba(212,168,67,0.5)", borderRadius: 8, padding: "8px 14px", minWidth: 180 }}>
          <div style={{ fontSize: 12, color: "#D4A843", fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>{selectedClass?.nom?.split(" ").slice(0,2).join(" ")}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
            <span style={{ fontSize: 9, color: "#cbb68f", minWidth: 14 }}>PV</span>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${pvPct}%`, height: "100%", background: pvColor, borderRadius: 100, transition: "width 0.5s" }} />
            </div>
            <span style={{ fontSize: 10, color: pvColor, minWidth: 42, textAlign: "right", fontFamily: "monospace" }}>{playerPv}/{pvMaxPlayer}</span>
          </div>
          {elan >= 2 && <div style={{ fontSize: 9, color: "#D4A843", textAlign: "right" }}>🔥 Élan ×{elan}</div>}
        </div>

        {/* SPRITE ENNEMI — en haut à droite (plus petit, de face) */}
        <div style={{
          position: "absolute", top: 20, right: 30, width: 100, height: 130,
          animation: shakeEnemy ? "pokeShake 0.45s ease" : "none",
          filter: flashEnemy ? "brightness(5) saturate(0)" : endType === "victoire" ? "grayscale(1) opacity(0.3)" : "none",
          transition: "filter 0.15s",
          transformOrigin: "center bottom",
        }} dangerouslySetInnerHTML={{ __html: enemySprite }} />

        {/* SPRITE JOUEUR — en bas à gauche (plus grand, de dos) */}
        <div style={{
          position: "absolute", bottom: 52, left: 40, width: 130, height: 160,
          animation: shakePlayer ? "pokeShake 0.45s ease" : phase === "player" && !endType ? "pokeBounce 1.2s ease-in-out infinite" : "none",
          filter: flashPlayer ? "brightness(5) saturate(0)" : endType === "defaite" ? "grayscale(1) opacity(0.3)" : "none",
          transition: "filter 0.15s",
          transformOrigin: "center bottom",
          transform: "scaleX(-1)",
        }} dangerouslySetInnerHTML={{ __html: playerSprite }} />

        {/* DÉ AU CENTRE pendant le jet */}
        {(phase === "rolling" || (diceValue && phase !== "player" && phase !== "enemy")) && (
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 10, textAlign: "center" }}>
            <Dice rolling={diceRolling} value={diceValue} size={72} crit={diceCrit} fail={diceFail} />
            {!diceRolling && diceValue && (
              <div style={{ marginTop: 8, fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif", color: diceCrit ? "#FFD700" : diceFail ? "#C0392B" : "#D4A843", textShadow: "0 2px 8px #000" }}>
                {diceCrit ? "CRITIQUE !" : diceFail ? "ÉCHEC !" : `Jet : ${diceValue}`}
              </div>
            )}
          </div>
        )}
      </div>

      {/* === BOITE DE TEXTE style RPG === */}
      <div style={{ background: "#0d0a06", borderTop: "3px solid rgba(212,168,67,0.4)", padding: "16px 24px", minHeight: 72, display: "flex", alignItems: "center", position: "relative" }}>
        <p style={{ color: "#e8d4a8", fontSize: 15, lineHeight: 1.7, fontFamily: "serif", fontStyle: "italic", flex: 1 }}>
          {lastLog}
          {phase !== "end" && <span style={{ animation: "blinkCursor 1s infinite", marginLeft: 2 }}>▼</span>}
        </p>
        {phase === "end" && (
          <div style={{ fontSize: 16, fontWeight: 700, color: endType === "victoire" ? "#52C878" : "#E84040", letterSpacing: 2, marginLeft: 16 }}>
            {endType === "victoire" ? "🏆 VICTOIRE !" : "💀 DÉFAITE..."}
          </div>
        )}
      </div>

      {/* === MENU D'ACTIONS === */}
      {phase === "player" && (
        <div style={{ background: "#12090a", borderTop: "2px solid rgba(212,168,67,0.2)", padding: "12px 16px" }}>
          {!showItems ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: `⚔️ Attaque${elan >= 2 ? ` 🔥×${elan}` : ""}`, action: attaque, color: "#C0392B", bg: "rgba(192,57,43,0.15)" },
                { label: "💨 Esquiver", action: esquive, color: "#D4A843", bg: "rgba(212,168,67,0.1)" },
                { label: "🎒 Objet", action: () => setShowItems(true), color: "#2D6A4F", bg: "rgba(45,106,79,0.15)", disabled: usableItems.length === 0 },
                { label: "🏃 Fuir", action: fuir, color: "#7B5EA7", bg: "rgba(123,94,167,0.1)" },
              ].map(btn => (
                <button key={btn.label} onClick={btn.disabled ? undefined : btn.action}
                  style={{ background: btn.bg, border: `1px solid ${btn.color}40`, color: btn.disabled ? "#3a2810" : btn.color, padding: "14px 8px", borderRadius: 8, cursor: btn.disabled ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 700, fontFamily: "'Cinzel', serif", letterSpacing: 0.5, transition: "all 0.15s", opacity: btn.disabled ? 0.4 : 1 }}
                  onMouseEnter={e => { if (!btn.disabled) { e.currentTarget.style.background = btn.color + "30"; e.currentTarget.style.transform = "scale(1.02)"; }}}
                  onMouseLeave={e => { e.currentTarget.style.background = btn.bg; e.currentTarget.style.transform = "scale(1)"; }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <div style={{ fontSize: 11, color: "#c9a55f", marginBottom: 10, letterSpacing: 2 }}>CHOISIR UN OBJET</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {usableItems.map((item, i) => (
                  <button key={i} onClick={() => useItem(item)}
                    style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", color: "#D4A843", padding: "10px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, textAlign: "left", fontFamily: "serif" }}>
                    {item}
                  </button>
                ))}
                <button onClick={() => setShowItems(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#b89048", padding: "8px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif" }}>← Retour</button>
              </div>
            </div>
          )}
          <div style={{ fontSize: 9, color: "#9a7a4a", textAlign: "center", marginTop: 8, letterSpacing: 1 }}>
            ESQ ~{Math.min(65, 30 + (stats.lachete||5)*3)}% · FUITE ~{Math.min(80, (stats.lachete||5)*8)}% · CRITIQUE = 3 ATTAQUES
          </div>
        </div>
      )}
      {phase === "enemy" && (
        <div style={{ background: "#12090a", borderTop: "2px solid rgba(212,168,67,0.2)", padding: "20px", textAlign: "center", color: "#c9a55f", fontSize: 13, fontStyle: "italic", fontFamily: "serif" }}>
          {baseEnemy.nom} prépare son attaque...
        </div>
      )}
      {phase === "rolling" && (
        <div style={{ background: "#12090a", borderTop: "2px solid rgba(212,168,67,0.2)", padding: "20px", textAlign: "center", color: "#D4A843", fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
          🎲 Le dé est jeté...
        </div>
      )}
    </div>
  );
}
