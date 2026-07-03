import { useState, useEffect } from "react";
import { COMBAT_ENNEMIS } from "./story";
import Dice from "./Dice";
import { SFX } from "./Sounds";
import { PLAYER_SPRITES, ENEMY_SPRITES, ARENA_BG } from "./Sprites";
import { CAPACITES, getCapaciteClasse } from "./Leveling";

// Intentions de l'ennemi (visibles pour le joueur → décisions tactiques)
const INTENTIONS = {
  attaque_normale: { label: "Attaque normale", emoji: "⚔️", color: "#D4A843" },
  attaque_lourde: { label: "Prépare une GROSSE attaque", emoji: "💥", color: "#C0392B" },
  defense: { label: "Se met en garde", emoji: "🛡️", color: "#5a8aaa" },
  soin: { label: "Récupère des forces", emoji: "💚", color: "#52C878" },
};

export default function CombatV2({ enemyId, stats, selectedClass, inventaire, newGamePlus, niveau, godMode, bonusEnfers, onVictoire, onDefaite, onFuite, onUseItem, onRendreExcalibur }) {
  const rawEnemy = COMBAT_ENNEMIS[enemyId];
  const baseEnemy = newGamePlus ? {
    ...rawEnemy, pv: Math.round(rawEnemy.pv * 1.6), pvMax: Math.round(rawEnemy.pvMax * 1.6),
    attaque: [rawEnemy.attaque[0] + 2, rawEnemy.attaque[1] + 3], defense: (rawEnemy.defense || 0) + 1,
  } : rawEnemy;
  const arena = ARENA_BG[enemyId] || ARENA_BG.bandit;
  const pvMaxPlayer = (stats.pv || 20) + (bonusEnfers?.pvMax || 0);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 480;

  const [enemyPv, setEnemyPv] = useState(baseEnemy.pvMax);
  const [playerPv, setPlayerPv] = useState((stats.pv || 20) + (bonusEnfers?.pvMax || 0));
  const [phase, setPhase] = useState("intro"); // intro, player, rolling, resolve, enemy, end
  const [endType, setEndType] = useState(null);
  const [log, setLog] = useState(`${baseEnemy.emoji} ${baseEnemy.nom} apparaît ! ${baseEnemy.description}`);
  const [enemyIntention, setEnemyIntention] = useState("attaque_normale");
  const [playerGuard, setPlayerGuard] = useState(false); // en parade ?
  const [enemyGuard, setEnemyGuard] = useState(false);
  const [cooldowns, setCooldowns] = useState({}); // { coup_puissant: 2, ... }
  const [buffTours, setBuffTours] = useState(0); // tours de buff de dégâts restants
  const [enemyStun, setEnemyStun] = useState(false); // ennemi étourdi (rate son tour)
  const [enemyPoison, setEnemyPoison] = useState(0); // tours de poison sur l'ennemi
  const [playerBleed, setPlayerBleed] = useState(0); // tours de saignement sur le joueur
  const [showItems, setShowItems] = useState(false);
  const [showCapacites, setShowCapacites] = useState(false);
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(null);
  const [diceCrit, setDiceCrit] = useState(false);
  const [diceFail, setDiceFail] = useState(false);
  const [shakeEnemy, setShakeEnemy] = useState(false);
  const [shakePlayer, setShakePlayer] = useState(false);
  const [flashEnemy, setFlashEnemy] = useState(false);
  const [flashPlayer, setFlashPlayer] = useState(false);
  const [tourNum, setTourNum] = useState(1);

  const aExcalibur = (inventaire || []).some(i => i.includes("Excalibur"));
  const capaciteClasse = getCapaciteClasse(selectedClass?.id);

  // Objets utilisables (soin + offensifs)
  const usableItems = (inventaire || []).filter(item =>
    item.includes("Cervoise") || item.includes("Biscuits") || item.includes("Cuillère") ||
    item.includes("Tract") || item.includes("Vin") || item.includes("Feu") || item.includes("Bombe")
  );

  const rollDice = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const triggerShakeEnemy = () => { setShakeEnemy(true); setFlashEnemy(true); SFX.hit(); setTimeout(() => { setShakeEnemy(false); setFlashEnemy(false); }, 450); };
  const triggerShakePlayer = () => { setShakePlayer(true); setFlashPlayer(true); SFX.hit(); setTimeout(() => { setShakePlayer(false); setFlashPlayer(false); }, 450); };

  // Démarrage : choisir la première intention de l'ennemi
  useEffect(() => {
    if (baseEnemy.boss) SFX.bosswarn();
    const t = setTimeout(() => {
      choisirIntention();
      setPhase("player");
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  const [bossEnrage, setBossEnrage] = useState(false);

  const choisirIntention = () => {
    const r = Math.random();
    const pvRatio = enemyPv / baseEnemy.pvMax;
    const estBoss = baseEnemy.boss;
    const enrage = estBoss && pvRatio < 0.5; // phase 2 du boss
    let intent;
    if (pvRatio < 0.3 && r < (estBoss ? 0.2 : 0.3)) intent = "soin";
    else if (r < (enrage ? 0.7 : estBoss ? 0.5 : 0.35)) intent = "attaque_lourde"; // enragé = bcp + de grosses attaques
    else if (r < (enrage ? 0.78 : estBoss ? 0.6 : 0.5)) intent = "defense";
    else intent = "attaque_normale";
    setEnemyIntention(intent);
    return intent;
  };

  const tickCooldowns = () => {
    setCooldowns(prev => {
      const next = {};
      Object.entries(prev).forEach(([k, v]) => { if (v > 1) next[k] = v - 1; });
      return next;
    });
  };

  // ===== ACTIONS DU JOUEUR =====
  const lancerDe = (callback, opts = {}) => {
    setShowItems(false); setShowCapacites(false);
    setPhase("rolling");
    setDiceRolling(true); setDiceCrit(false); setDiceFail(false);
    SFX.dice();
    const roll = rollDice(1, 20); // d20 façon D&D
    setTimeout(() => {
      setDiceRolling(false); setDiceValue(roll);
      const crit = bonusEnfers?.chanceCrit ? roll >= 19 : roll === 20, fail = roll === 1;
      setDiceCrit(crit); setDiceFail(fail);
      setTimeout(() => callback(roll, crit, fail), 850);
    }, 700);
  };

  // Narrations variées façon maître du jeu (choisies aléatoirement)
  const narrAttaque = {
    crit: [
      "Votre lame trouve la faille et s'enfonce jusqu'à la garde. Coup d'éclat !",
      "Le temps ralentit. Votre coup frappe exactement où il faut. MAGISTRAL !",
      "Une frappe parfaite, digne des chansons de geste. L'ennemi titube, incrédule.",
    ],
    fort: [
      "Votre arme siffle et entaille profondément votre adversaire.",
      "Un coup solide, bien placé. L'ennemi grogne de douleur.",
      "Vous frappez avec autorité. Ça va laisser une marque.",
    ],
    normal: [
      "Votre coup porte, sans génie mais efficacement.",
      "Une attaque honnête. L'ennemi encaisse en reculant d'un pas.",
      "Vous touchez. Rien de spectaculaire, mais ça compte.",
    ],
    faible: [
      "Votre coup ripe à moitié. L'ennemi n'est qu'égratigné.",
      "Mauvais angle. Vous touchez, mais du plat de la lame.",
      "Un coup hésitant. L'ennemi a presque eu le temps de bâiller.",
    ],
    fail: [
      "Vous trébuchez sur vos propres pieds. L'attaque part dans le décor.",
      "Votre arme vous échappe à moitié. Grand moment de solitude.",
      "Vous frappez... le vide. Avec conviction, au moins.",
    ],
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const attaque = () => {
    if (phase !== "player") return;
    lancerDe((roll, crit, fail) => {
      const courage = stats.courage || 3;
      const bonus = Math.floor(courage / 2) + (buffTours > 0 ? 3 : 0);
      const total = roll + bonus;
      let dmg, qualite, narr;
      if (crit) {
        dmg = (12 + bonus) * 2; qualite = "crit"; SFX.crit();
      } else if (fail) {
        dmg = 1; qualite = "fail";
      } else if (total >= 16) {
        dmg = Math.floor(total * 0.8) + 2; qualite = "fort"; SFX.sword();
      } else if (total >= 9) {
        dmg = Math.floor(total * 0.6) + 1; qualite = "normal"; SFX.sword();
      } else {
        dmg = Math.floor(total * 0.4) + 1; qualite = "faible"; SFX.sword();
      }
      // Affichage du jet façon JDR + narration
      const jet = crit ? `🎲 d20 → 20 — CRITIQUE NATUREL !` 
                : fail ? `🎲 d20 → 1 — ÉCHEC CRITIQUE !`
                : `🎲 d20 (${roll}) + Courage (${courage}) = ${total}`;
      let msg = `${jet}\n${pick(narrAttaque[qualite])} (${dmg} dégâts)`;
      if (enemyGuard && !crit) { dmg = Math.floor(dmg / 2); msg += `\n🛡️ L'ennemi pare une partie du coup.`; }
      appliquerDegatsEnnemi(dmg, msg);
    });
  };

  const coupPuissant = () => {
    if (phase !== "player" || cooldowns.coup_puissant) return;
    setCooldowns(prev => ({ ...prev, coup_puissant: CAPACITES.coup_puissant.cooldown + 1 }));
    lancerDe((roll, crit, fail) => {
      const courage = stats.courage || 3;
      const bonus = Math.floor(courage / 2) + (buffTours > 0 ? 3 : 0);
      const total = roll + bonus;
      // GROSSE ATTAQUE = jet de toucher vs Défense (le tout ou rien tendu)
      // On convertit la défense (calibrée d6) en classe d'armure d20 : base 9 + bonus ennemi
      const defense = 9 + (baseEnemy.defense || 1) + (baseEnemy.boss ? 3 : 0);
      const jet = crit ? `🎲 d20 → 20 — CRITIQUE !` : fail ? `🎲 d20 → 1 — ÉCHEC !` : `🎲 d20 (${roll}) + Courage (${courage}) = ${total} vs Défense ${defense}`;
      let dmg, msg;
      if (crit) {
        dmg = (16 + bonus) * 2;
        msg = `💢 COUP PUISSANT — ${jet}\nVotre attaque dévastatrice fend l'air et s'abat de plein fouet ! ${dmg} dégâts colossaux !`;
        SFX.crit();
      } else if (!fail && total >= defense) {
        dmg = 16 + bonus + Math.floor(roll / 2);
        msg = `💢 COUP PUISSANT — ${jet} → TOUCHÉ !\nVotre charge passe la garde et frappe en plein ! ${dmg} dégâts !`;
        SFX.crit();
      } else {
        dmg = 0;
        msg = `💢 COUP PUISSANT — ${jet} → MANQUÉ !\nVous mettez tout dedans... et l'ennemi esquive ! Vous vous retrouvez à découvert.`;
        setPlayerGuard(false);
        SFX.sword();
      }
      appliquerDegatsEnnemi(dmg, msg);
    });
  };

  const estMaudit = (inventaire || []).some(i => i.includes("Colère de la Dame"));

  const excaliburAttaque = () => {
    if (phase !== "player" || cooldowns.excalibur) return;
    setCooldowns(prev => ({ ...prev, excalibur: CAPACITES.excalibur.cooldown + 1 }));
    setShowCapacites(false);
    setPhase("rolling");
    setDiceRolling(true);
    SFX.dice();
    setTimeout(() => {
      setDiceRolling(false);
      // Si maudit par la Dame du Lac, Excalibur boude parfois (1 fois sur 3)
      const boude = estMaudit && Math.random() < 0.34;
      if (boude) {
        setDiceValue(7); setDiceFail(true);
        SFX.sword();
        setTimeout(() => {
          const dmg = 4 + Math.floor((stats.courage || 3) / 2);
          appliquerDegatsEnnemi(dmg, `⚔️ Excalibur grésille de rancune (malédiction de la Dame)... le coup part de travers ! Seulement ${dmg} dégâts.`);
        }, 850);
        return;
      }
      setDiceValue(20); setDiceCrit(true);
      SFX.crit();
      setTimeout(() => {
        const dmg = 18 + Math.floor((stats.courage || 3) / 2);
        appliquerDegatsEnnemi(dmg, `⚔️ EXCALIBUR ! La lame légendaire fend l'air ! ${dmg} dégâts dévastateurs !`);
      }, 850);
    }, 700);
  };

  const capaciteDeClasse = () => {
    if (phase !== "player" || cooldowns.classe) return;
    setCooldowns(prev => ({ ...prev, classe: CAPACITES.classe.cooldown + 1 }));
    setShowCapacites(false);
    const eff = capaciteClasse.effet;
    if (eff === "buff") {
      setBuffTours(3);
      finTourJoueur(`${capaciteClasse.emoji} ${capaciteClasse.nom} ! Vos dégâts augmentent pour 3 tours !`);
    } else if (eff === "heal") {
      const heal = Math.round(pvMaxPlayer * 0.25);
      const np = Math.min(pvMaxPlayer, playerPv + heal);
      setPlayerPv(np); SFX.heal();
      finTourJoueur(`${capaciteClasse.emoji} ${capaciteClasse.nom} ! +${heal} PV.`);
    } else if (eff === "debuff") {
      setEnemyStun(true);
      finTourJoueur(`${capaciteClasse.emoji} ${capaciteClasse.nom} ! L'ennemi est si gêné qu'il ratera son prochain tour !`);
    } else if (eff === "chaos") {
      const effets = [
        () => { const d = rollDice(5, 20); appliquerDegatsEnnemi(d, `🔮 Sort chaotique ! Une boule de feu ! ${d} dégâts !`); },
        () => { const h = rollDice(3, 12); setPlayerPv(p => Math.min(pvMaxPlayer, p + h)); finTourJoueur(`🔮 Sort raté... mais vous vous soignez de ${h} PV par accident !`); },
        () => { setEnemyStun(true); finTourJoueur(`🔮 Un pigeon mort tombe sur l'ennemi. Il est sonné !`); },
        () => { setEnemyPoison(3); finTourJoueur(`🔮 Nuage toxique ! ☠️ ${baseEnemy.nom} est empoisonné pour 3 tours !`); },
        () => { const d = rollDice(1, 5); setPlayerPv(p => Math.max(1, p - d)); finTourJoueur(`🔮 Le sort vous explose à la figure ! -${d} PV. Aïe.`); },
      ];
      effets[Math.floor(Math.random() * effets.length)]();
    }
  };

  const secondSouffle = () => {
    if (phase !== "player" || cooldowns.second_souffle) return;
    setCooldowns(prev => ({ ...prev, second_souffle: CAPACITES.second_souffle.cooldown + 1 }));
    const heal = Math.round(pvMaxPlayer * 0.4);
    const np = Math.min(pvMaxPlayer, playerPv + heal);
    setPlayerPv(np); SFX.heal();
    finTourJoueur(`❤️‍🔥 Second Souffle ! Vous récupérez ${heal} PV !`);
  };

  const parer = () => {
    if (phase !== "player") return;
    setPlayerGuard(true);
    setShowItems(false); setShowCapacites(false);
    SFX.parry();
    finTourJoueur(`🛡️ Vous vous mettez en garde. Les dégâts du prochain coup seront réduits.`);
  };

  const esquive = () => {
    if (phase !== "player") return;
    SFX.dodge();
    lancerDe((roll, crit, fail) => {
      const chance = roll + Math.floor((stats.lachete || 5) / 2);
      if (chance >= 5) {
        finTourJoueur(`💨 Esquive réussie ! (🎲 ${roll}) Vous évitez le prochain coup.`, { esquive: true });
      } else {
        finTourJoueur(`💨 Esquive ratée ! (🎲 ${roll}) Vous êtes à découvert.`);
      }
    });
  };

  const fuir = () => {
    if (phase !== "player") return;
    const estBoss = enemyId === "gardien_ultime";
    lancerDe((roll, crit, fail) => {
      const chance = roll + Math.floor((stats.lachete || 5) / 2);
      if (!estBoss && chance >= 6) {
        setLog(baseEnemy.fuiteTexte || "Vous fuyez !");
        setPhase("end"); setEndType("fuite");
        setTimeout(() => onFuite(), 1500);
      } else {
        finTourJoueur(`🏃 Fuite ratée ! (🎲 ${roll})${estBoss ? " On ne fuit pas un boss !" : ""}`);
      }
    });
  };

  const useItem = (item) => {
    setShowItems(false);
    if (item.includes("Cervoise") || item.includes("Biscuits") || item.includes("Vin")) {
      const heal = item.includes("Biscuits") ? rollDice(5, 9) : item.includes("Vin") ? rollDice(4, 7) : rollDice(3, 6);
      const np = Math.min(pvMaxPlayer, playerPv + heal);
      setPlayerPv(np); SFX.heal();
      if (onUseItem) onUseItem(item);
      finTourJoueur(`🍺 ${item} : +${heal} PV.`);
    } else if (item.includes("Feu") || item.includes("Bombe")) {
      const dmg = rollDice(8, 14);
      if (onUseItem) onUseItem(item);
      appliquerDegatsEnnemi(dmg, `💣 ${item} ! BOOM ! ${dmg} dégâts de zone !`);
    } else if (item.includes("Tract")) {
      const dmg = rollDice(4, 10);
      if (onUseItem) onUseItem(item);
      appliquerDegatsEnnemi(dmg, `📋 Tract syndical ! Crise existentielle ! ${dmg} dégâts moraux !`);
    } else if (item.includes("Cuillère")) {
      setEnemyStun(true);
      if (onUseItem) onUseItem(item);
      finTourJoueur(`🥄 Vous brandissez la cuillère. L'ennemi est si déstabilisé qu'il ratera son tour !`);
    }
  };

  // ===== RÉSOLUTION =====
  const appliquerDegatsEnnemi = (dmg, msg) => {
    if (godMode) dmg = 99999; // mode dev : on roule sur tout le monde
    else if (bonusEnfers?.degats) dmg += bonusEnfers.degats; // équipement acheté à la boutique
    // Vampirisme (Micro Maudit) : on se soigne à chaque coup porté
    if (!godMode && bonusEnfers?.vampirisme) {
      setPlayerPv(p => Math.min(pvMaxPlayer, p + bonusEnfers.vampirisme));
    }
    triggerShakeEnemy();
    const newEPv = Math.max(0, enemyPv - dmg);
    setEnemyPv(newEPv);
    if (newEPv <= 0) {
      setLog(`${msg}\n\n💀 ${baseEnemy.victoireTexte}`);
      setPhase("end"); setEndType("victoire");
      SFX.victory();
      // Pause dramatique : on laisse le temps de lire la mort (géré par l'écran de fin de combat)
    } else {
      // Détection du passage en phase 2 (boss enragé sous 50%)
      const ratioAvant = enemyPv / baseEnemy.pvMax;
      const ratioApres = newEPv / baseEnemy.pvMax;
      if (baseEnemy.boss && !bossEnrage && ratioAvant >= 0.5 && ratioApres < 0.5) {
        setBossEnrage(true);
        SFX.bosswarn && SFX.bosswarn();
        finTourJoueur(`${msg} (${baseEnemy.nom} : ${newEPv} PV)\n\n🔥 ${baseEnemy.nom} ENTRE EN RAGE ! Ses attaques deviennent plus brutales — restez sur vos gardes !`);
      } else {
        finTourJoueur(`${msg} (${baseEnemy.nom} : ${newEPv} PV)`);
      }
    }
  };

  const finTourJoueur = (msg, opts = {}) => {
    setLog(msg);
    setDiceValue(null);
    tickCooldowns();
    if (buffTours > 0) setBuffTours(t => t - 1);
    setTimeout(() => tourEnnemi(opts.esquive), 1500);
  };

  const tourEnnemi = (joueurEsquive = false) => {
    setPhase("enemy");
    setEnemyGuard(false);
    // POISON : l'ennemi perd des PV en début de tour
    if (enemyPoison > 0) {
      const degatPoison = 3 + Math.floor(baseEnemy.pvMax * 0.04);
      const nePv = Math.max(0, enemyPv - degatPoison);
      setEnemyPv(nePv);
      setEnemyPoison(p => p - 1);
      setFlashEnemy(true); setTimeout(() => setFlashEnemy(false), 400);
      setLog(`☠️ Le poison ronge ${baseEnemy.nom} ! -${degatPoison} PV.`);
      if (nePv <= 0) {
        SFX.victory();
        setLog(`☠️ Le poison achève ${baseEnemy.nom} !\n\n💀 ${baseEnemy.victoireTexte}`);
        setPhase("end"); setEndType("victoire");
        return;
      }
      setTimeout(() => tourEnnemiSuite(joueurEsquive), 1400);
      return;
    }
    tourEnnemiSuite(joueurEsquive);
  };

  const tourEnnemiSuite = (joueurEsquive = false) => {
    if (enemyStun) {
      setEnemyStun(false);
      setLog(`${baseEnemy.emoji} ${baseEnemy.nom} est étourdi et rate son tour !`);
      setTimeout(() => finTourEnnemi(), 1600);
      return;
    }
    const intent = enemyIntention;
    setTimeout(() => {
      if (intent === "defense") {
        setEnemyGuard(true);
        setLog(`${baseEnemy.emoji} ${baseEnemy.nom} se met en garde.`);
        setTimeout(() => finTourEnnemi(), 1500);
      } else if (intent === "soin") {
        const heal = rollDice(4, 9);
        setEnemyPv(p => Math.min(baseEnemy.pvMax, p + heal));
        setLog(`${baseEnemy.emoji} ${baseEnemy.nom} récupère ${heal} PV !`);
        setTimeout(() => finTourEnnemi(), 1500);
      } else {
        // attaque normale ou lourde
        const lourde = intent === "attaque_lourde";
        let dmg = rollDice(...baseEnemy.attaque) + (lourde ? 6 : 0);
        if (joueurEsquive) {
          setLog(`${baseEnemy.emoji} attaque mais vous esquivez totalement ! 0 dégât.${lourde ? " Esquive parfaite d'une grosse attaque !" : ""}`);
          setTimeout(() => finTourEnnemi(), 1500);
          return;
        }
        if (playerGuard) {
          dmg = Math.floor(dmg * 0.4);
        } else if (lourde) {
          // PUNITION DU SPAM : une grosse attaque non parée/esquivée fait très mal
          dmg = Math.floor(dmg * 1.6);
        }
        dmg = Math.max(1, dmg);
        if (godMode) dmg = 0; // mode dev : invincible
        else if (bonusEnfers?.armure) dmg = Math.max(1, dmg - bonusEnfers.armure); // armure achetée
        triggerShakePlayer();
        const np = Math.max(0, playerPv - dmg);
        setPlayerPv(np);
        // Certains ennemis font saigner sur une grosse attaque (griffes, lames...)
        let bleedMsg = "";
        if (lourde && baseEnemy.saignement && !playerGuard && np > 0 && playerBleed === 0) {
          setPlayerBleed(2);
          bleedMsg = " 🩸 Vous saignez !";
        }
        const plein = lourde && !playerGuard ? " EN PLEIN FOUET !" : "";
        setLog(`${baseEnemy.emoji} ${lourde ? "GROSSE ATTAQUE" : "attaque"}${plein} ! ${dmg} dégâts.${playerGuard ? " 🛡️ (paré)" : ""}${bleedMsg}`);
        if (np <= 0) {
          setPhase("end"); setEndType("defaite");
          SFX.defeat();

        } else {
          setTimeout(() => finTourEnnemi(), 1600);
        }
      }
    }, 800);
  };

  const finTourEnnemi = () => {
    setPlayerGuard(false);
    // SAIGNEMENT : le joueur perd des PV au début de son tour
    if (playerBleed > 0) {
      const degatSaignement = 2 + Math.floor((stats.pv || 20) * 0.03);
      const npv = Math.max(0, playerPv - degatSaignement);
      setPlayerPv(npv);
      setPlayerBleed(b => b - 1);
      setFlashPlayer(true); setTimeout(() => setFlashPlayer(false), 400);
      if (npv <= 0) {
        setLog(`🩸 Vous succombez à vos blessures... -${degatSaignement} PV.`);
        setPhase("end"); setEndType("defaite");
        SFX.defeat();

        return;
      }
      setLog(`🩸 Vos blessures saignent ! -${degatSaignement} PV.`);
      setTimeout(() => { choisirIntention(); setTourNum(t => t + 1); setPhase("player"); }, 1400);
      return;
    }
    choisirIntention();
    setTourNum(t => t + 1);
    setPhase("player");
  };

  // ===== RENDU =====
  const pvPct = Math.max(0, (playerPv / pvMaxPlayer) * 100);
  const ePct = Math.max(0, (enemyPv / baseEnemy.pvMax) * 100);
  const pvColor = pvPct > 50 ? "#52C878" : pvPct > 25 ? "#F0C040" : "#E84040";
  const eColor = ePct > 50 ? "#E84040" : ePct > 25 ? "#F0C040" : "#7B5EA7";
  const playerSprite = PLAYER_SPRITES[selectedClass?.id] || PLAYER_SPRITES.chevalier;
  const enemySprite = ENEMY_SPRITES[enemyId] || ENEMY_SPRITES.bandit;
  const intent = INTENTIONS[enemyIntention];

  const capacitesDispo = [];
  if (niveau >= 2) capacitesDispo.push({ id: "coup_puissant", ...CAPACITES.coup_puissant, action: coupPuissant });
  if (niveau >= 3 && aExcalibur) capacitesDispo.push({ id: "excalibur", ...CAPACITES.excalibur, action: excaliburAttaque });
  if (niveau >= 4) capacitesDispo.push({ id: "classe", nom: capaciteClasse.nom, emoji: capaciteClasse.emoji, cooldown: CAPACITES.classe.cooldown, action: capaciteDeClasse });
  if (niveau >= 5) capacitesDispo.push({ id: "second_souffle", ...CAPACITES.second_souffle, action: secondSouffle });

  const css = `
    @keyframes pokeShake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-10px)} 40%{transform:translateX(10px)} 60%{transform:translateX(-8px)} 80%{transform:translateX(8px)} }
    @keyframes pokeBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
    @keyframes blinkCursor { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes intentPulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
    @keyframes bigWarnIn { 0%{opacity:0; transform:translateX(-50%) translateY(-14px) scale(0.9)} 100%{opacity:1; transform:translateX(-50%) translateY(0) scale(1)} }
    @keyframes bigWarnPulse { 0%,100%{box-shadow:0 0 0 0 rgba(192,57,43,0.6)} 50%{box-shadow:0 0 0 10px rgba(192,57,43,0)} }
    @keyframes endFadeIn { 0%{opacity:0; transform:scale(0.96)} 100%{opacity:1; transform:scale(1)} }
  `;

  return (
    <div style={{ position: "relative", maxWidth: 740, margin: "0 auto", fontFamily: "'Cinzel', serif", padding: 10, borderRadius: 18, background: "linear-gradient(135deg, #8B6914, #F0D080 25%, #D4A843 50%, #F0D080 75%, #8B6914)", boxShadow: "0 10px 40px rgba(0,0,0,0.6)" }}>
      <style>{css}</style>
      {/* Coins ornementaux dorés */}
      {[["top",8,"left",8,0],["top",8,"right",8,90],["bottom",8,"right",8,180],["bottom",8,"left",8,270]].map(([vy,vyv,vx,vxv,rot],i) => (
        <div key={i} style={{ position: "absolute", [vy]: vyv, [vx]: vxv, width: 20, height: 20, zIndex: 5, transform: `rotate(${rot}deg)`, borderTop: "3px solid #2a1d0a", borderLeft: "3px solid #2a1d0a", borderTopLeftRadius: 6, opacity: 0.5 }} />
      ))}
      <div style={{ borderRadius: 12, overflow: "hidden", border: "2px solid #2a1d0a" }}>

      {/* ARÈNE */}
      <div style={{ position: "relative", height: isMobile ? 340 : 290, background: `linear-gradient(180deg, ${arena.sky} 0%, ${arena.sky} 55%, ${arena.ground} 55%, ${arena.ground} 75%, ${arena.groundLine} 75%, ${arena.groundLine} 78%, ${arena.ground} 78%)`, overflow: "hidden" }}>
        {/* Vignettage pour l'effet tableau */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.45) 100%)", pointerEvents: "none", zIndex: 4 }} />
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{ position: "absolute", width: 2, height: 2, borderRadius: "50%", background: "#fff", opacity: 0.3 + Math.random() * 0.4, top: `${Math.random() * 50}%`, left: `${Math.random() * 100}%` }} />
        ))}

        {/* Stats ennemi + INTENTION */}
        <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(0,0,0,0.82)", border: "2px solid rgba(212,168,67,0.5)", borderRadius: 8, padding: "7px 11px", maxWidth: isMobile ? "62%" : "52%", minWidth: isMobile ? 130 : 150, zIndex: 6 }}>
          <div style={{ fontSize: 12, color: "#D4A843", fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>{baseEnemy.nom}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 9, color: "#cbb68f" }}>PV</span>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${ePct}%`, height: "100%", background: eColor, borderRadius: 100, transition: "width 0.5s" }} />
            </div>
            <span style={{ fontSize: 10, color: eColor, minWidth: 42, textAlign: "right", fontFamily: "monospace" }}>{enemyPv}/{baseEnemy.pvMax}</span>
          </div>
          {phase === "player" && intent && (
            <div style={{ marginTop: 6, fontSize: 10, color: intent.color, animation: "intentPulse 1.5s infinite", fontWeight: 600 }}>
              {intent.emoji} {intent.label}
            </div>
          )}
          {enemyGuard && <div style={{ fontSize: 9, color: "#5a8aaa", marginTop: 2 }}>🛡️ En garde</div>}
          {(enemyPoison > 0 || enemyStun) && (
            <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
              {enemyPoison > 0 && <span style={{ fontSize: 9, color: "#7ed957", background: "rgba(126,217,87,0.12)", padding: "1px 6px", borderRadius: 100 }}>☠️ Poison ({enemyPoison})</span>}
              {enemyStun && <span style={{ fontSize: 9, color: "#F0C040", background: "rgba(240,192,64,0.12)", padding: "1px 6px", borderRadius: 100 }}>💫 Étourdi</span>}
            </div>
          )}
        </div>

        {/* BANNIÈRE D'ALERTE : grosse attaque imminente (bien visible, surtout mobile) */}
        {phase === "player" && enemyIntention === "attaque_lourde" && !endType && (
          <div style={{ position: "absolute", top: "45%", left: "50%", transform: "translateX(-50%)", background: "rgba(120,20,12,0.92)", border: "2px solid #C0392B", borderRadius: 100, padding: "7px 16px", zIndex: 7, whiteSpace: "nowrap", animation: "bigWarnIn 0.4s ease backwards, bigWarnPulse 1.4s ease-in-out infinite" }}>
            <span style={{ fontSize: 11.5, fontWeight: 900, color: "#FFD0C0", letterSpacing: 1, fontFamily: "'Cinzel', serif" }}>⚠️ GROSSE ATTAQUE — PENSEZ À PARER !</span>
          </div>
        )}

        {/* Stats joueur */}
        <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.82)", border: "2px solid rgba(212,168,67,0.5)", borderRadius: 8, padding: "7px 11px", maxWidth: isMobile ? "62%" : "52%", minWidth: isMobile ? 130 : 150, zIndex: 6 }}>
          <div style={{ fontSize: 11, color: "#D4A843", fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>{selectedClass?.nom?.split(" ").slice(0,2).join(" ")} <span style={{ color: "#c9a55f" }}>Niv.{niveau}</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 9, color: "#cbb68f" }}>PV</span>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${pvPct}%`, height: "100%", background: pvColor, borderRadius: 100, transition: "width 0.5s" }} />
            </div>
            <span style={{ fontSize: 10, color: pvColor, minWidth: 42, textAlign: "right", fontFamily: "monospace" }}>{playerPv}/{pvMaxPlayer}</span>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
            {playerGuard && <span style={{ fontSize: 9, color: "#5a8aaa" }}>🛡️ Garde</span>}
            {buffTours > 0 && <span style={{ fontSize: 9, color: "#C0392B" }}>💢 Buff ×{buffTours}</span>}
            {playerBleed > 0 && <span style={{ fontSize: 9, color: "#E84040", background: "rgba(232,64,64,0.12)", padding: "1px 6px", borderRadius: 100 }}>🩸 Saignement ({playerBleed})</span>}
          </div>
        </div>

        {/* Sprite ennemi */}
        <div style={{ position: "absolute", top: isMobile ? 78 : 30, right: "6%", width: isMobile ? "40%" : "26%", maxWidth: isMobile ? 130 : 120, minWidth: 80, height: isMobile ? 150 : 135,
          animation: shakeEnemy ? "pokeShake 0.45s ease" : "none",
          filter: flashEnemy ? "brightness(5) saturate(0)" : endType === "victoire" ? "grayscale(1) opacity(0.3)" : "none",
          transition: "filter 0.15s", transformOrigin: "center bottom", zIndex: 3 }}
          dangerouslySetInnerHTML={{ __html: enemySprite }} />

        {/* Sprite joueur */}
        <div style={{ position: "absolute", bottom: isMobile ? 70 : 48, left: "6%", width: isMobile ? "44%" : "32%", maxWidth: isMobile ? 150 : 145, minWidth: 95, height: isMobile ? 175 : 160,
          animation: shakePlayer ? "pokeShake 0.45s ease" : phase === "player" && !endType ? "pokeBounce 1.2s ease-in-out infinite" : "none",
          filter: flashPlayer ? "brightness(5) saturate(0)" : endType === "defaite" ? "grayscale(1) opacity(0.3)" : "none",
          transition: "filter 0.15s", transformOrigin: "center bottom", transform: "scaleX(-1)", zIndex: 3 }}
          dangerouslySetInnerHTML={{ __html: playerSprite }} />

        {/* Dé au centre */}
        {(phase === "rolling") && (
          <div style={{ position: "absolute", top: "46%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 10, textAlign: "center" }}>
            <Dice rolling={diceRolling} value={diceValue} size={72} crit={diceCrit} fail={diceFail} />
          </div>
        )}

        {/* OVERLAY DRAMATIQUE DE FIN DE COMBAT */}
        {phase === "end" && (
          <div style={{ position: "absolute", inset: 0, zIndex: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "20px", overflowY: "auto",
            background: endType === "victoire" ? "radial-gradient(ellipse at center, rgba(20,60,30,0.92), rgba(0,0,0,0.95))" : endType === "fuite" ? "radial-gradient(ellipse at center, rgba(60,45,10,0.92), rgba(0,0,0,0.95))" : "radial-gradient(ellipse at center, rgba(60,15,15,0.92), rgba(0,0,0,0.95))",
            animation: "endFadeIn 0.5s ease" }}>
            <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", alignItems: "center", width: "100%", paddingTop: 12, paddingBottom: 12 }}>
            <div style={{ fontSize: 38, marginBottom: 4 }}>{endType === "victoire" ? "🏆" : endType === "fuite" ? "🏃" : "💀"}</div>
            <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: 4, fontFamily: "'Cinzel', serif", textTransform: "uppercase", marginBottom: 14,
              color: endType === "victoire" ? "#7BE89B" : endType === "fuite" ? "#F0D080" : "#FF6B6B",
              textShadow: `0 0 20px ${endType === "victoire" ? "rgba(82,200,120,0.6)" : endType === "fuite" ? "rgba(212,168,67,0.6)" : "rgba(232,64,64,0.6)"}` }}>
              {endType === "victoire" ? "Victoire" : endType === "fuite" ? "Fuite" : "Défaite"}
            </div>
            <p style={{ color: "#e8d4a8", fontSize: 14, lineHeight: 1.7, fontFamily: "serif", fontStyle: "italic", maxWidth: 480, marginBottom: 18, whiteSpace: "pre-line" }}>
              {endType === "victoire" ? baseEnemy.victoireTexte : endType === "fuite" ? (baseEnemy.fuiteTexte || "Vous prenez la fuite.") : baseEnemy.defaiteTexte}
            </p>
            {endType === "victoire" && baseEnemy.loot && (
              <div style={{ marginBottom: 18, padding: "10px 20px", background: "rgba(212,168,67,0.15)", border: "1px solid rgba(212,168,67,0.4)", borderRadius: 100, color: "#F0D080", fontSize: 13, fontWeight: 700 }}>
                🎁 Butin : {baseEnemy.loot}
              </div>
            )}
            <button onClick={() => {
              if (endType === "victoire") onVictoire(baseEnemy.loot);
              else if (endType === "fuite") onFuite();
              else onDefaite();
            }} style={{ background: endType === "victoire" ? "linear-gradient(135deg, #52C878, #2D6A4F)" : endType === "fuite" ? "linear-gradient(135deg, #D4A843, #8B6914)" : "linear-gradient(135deg, #C0392B, #6a1a10)", border: "none", color: "#fff", padding: "14px 40px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 900, fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase", boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
              {endType === "victoire" ? "Continuer ▶" : endType === "fuite" ? "Reprendre la route ▶" : "Continuer ▶"}
            </button>
            </div>
          </div>
        )}
      </div>

      {/* BOITE DE TEXTE */}
      <div style={{ background: "#0d0a06", borderTop: "3px solid rgba(212,168,67,0.4)", padding: "14px 22px", minHeight: 64, display: "flex", alignItems: "center" }}>
        <p style={{ color: "#e8d4a8", fontSize: 14, lineHeight: 1.6, fontFamily: "serif", fontStyle: "italic", flex: 1, whiteSpace: "pre-line" }}>
          {log}
          {phase !== "end" && <span style={{ animation: "blinkCursor 1s infinite", marginLeft: 2 }}>▼</span>}
        </p>
      </div>

      {/* MENU D'ACTIONS */}
      {phase === "player" && (
        <div style={{ background: "#12090a", borderTop: "2px solid rgba(212,168,67,0.2)", padding: "12px 16px" }}>
          {!showItems && !showCapacites ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "⚔️ Attaquer", action: attaque, color: "#C0392B", bg: "rgba(192,57,43,0.15)" },
                { label: "🛡️ Parer", action: parer, color: "#5a8aaa", bg: "rgba(90,138,170,0.12)" },
                { label: "💨 Esquiver", action: esquive, color: "#D4A843", bg: "rgba(212,168,67,0.1)" },
                capacitesDispo.length > 0
                  ? { label: "✨ Capacités", action: () => setShowCapacites(true), color: "#7B5EA7", bg: "rgba(123,94,167,0.15)" }
                  : { label: "🏃 Fuir", action: fuir, color: "#c9a55f", bg: "rgba(122,92,42,0.1)" },
              ].map(btn => (
                <button key={btn.label} onClick={btn.action}
                  style={{ background: btn.bg, border: `1px solid ${btn.color}40`, color: btn.color, padding: "13px 8px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "'Cinzel', serif", letterSpacing: 0.5, transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = btn.color + "30"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = btn.bg; }}>
                  {btn.label}
                </button>
              ))}
              <button onClick={() => setShowItems(true)} disabled={usableItems.length === 0}
                style={{ gridColumn: "1 / 3", background: "rgba(45,106,79,0.12)", border: "1px solid rgba(45,106,79,0.3)", color: usableItems.length ? "#52C878" : "#2a3a30", padding: "10px", borderRadius: 8, cursor: usableItems.length ? "pointer" : "not-allowed", fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
                🎒 Objets ({usableItems.length})
              </button>
              {capacitesDispo.length > 0 && (
                <button onClick={fuir} style={{ gridColumn: "1 / 3", background: "none", border: "1px solid rgba(122,92,42,0.2)", color: "#c9a55f", padding: "7px", borderRadius: 8, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif" }}>
                  🏃 Fuir
                </button>
              )}
            </div>
          ) : showCapacites ? (
            <div>
              <div style={{ fontSize: 11, color: "#c9a55f", marginBottom: 10, letterSpacing: 2 }}>CAPACITÉS</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {capacitesDispo.map(cap => {
                  const cd = cooldowns[cap.id] || 0;
                  return (
                    <button key={cap.id} onClick={cd ? undefined : cap.action} disabled={!!cd}
                      style={{ background: cd ? "rgba(255,255,255,0.02)" : "rgba(123,94,167,0.1)", border: `1px solid ${cd ? "rgba(120,90,45,0.2)" : "rgba(123,94,167,0.3)"}`, color: cd ? "#5a4530" : "#b89ad8", padding: "10px 14px", borderRadius: 8, cursor: cd ? "not-allowed" : "pointer", fontSize: 13, textAlign: "left", fontFamily: "serif" }}>
                      {cap.emoji} {cap.nom} {cd ? `(recharge : ${cd} tour${cd > 1 ? "s" : ""})` : ""}
                    </button>
                  );
                })}
                <button onClick={() => setShowCapacites(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#b89048", padding: "8px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif" }}>← Retour</button>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: 11, color: "#c9a55f", marginBottom: 10, letterSpacing: 2 }}>OBJETS</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {usableItems.map((item, i) => (
                  <button key={i} onClick={() => useItem(item)}
                    style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", color: "#D4A843", padding: "10px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13, textAlign: "left", fontFamily: "serif" }}>
                    {item}
                  </button>
                ))}
                <button onClick={() => setShowItems(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#b89048", padding: "8px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif" }}>← Retour</button>
              </div>
            </div>
          )}
          <div style={{ fontSize: 9, color: "#9a7a4a", textAlign: "center", marginTop: 8, letterSpacing: 1 }}>
            Tour {tourNum} · Lisez l'intention de l'ennemi pour décider !
          </div>
        </div>
      )}
      {(phase === "enemy" || phase === "intro" || phase === "rolling") && (
        <div style={{ background: "#12090a", borderTop: "2px solid rgba(212,168,67,0.2)", padding: "18px", textAlign: "center", color: "#c9a55f", fontSize: 12, fontStyle: "italic", fontFamily: "serif" }}>
          {phase === "rolling" ? "🎲 Le sort en est jeté..." : phase === "intro" ? "Le combat commence..." : `${baseEnemy.nom} agit...`}
        </div>
      )}
      </div>
    </div>
  );
}
