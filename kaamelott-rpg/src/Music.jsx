import { useEffect, useRef, useState } from "react";

export default function AmbientMusic({ phase, sceneId, inCombat, chapitre, lieu }) {
  const ctxRef = useRef(null);
  const nodesRef = useRef([]);
  const [enabled, setEnabled] = useState(false);
  const masterRef = useRef(null);

  const stopAll = () => {
    nodesRef.current.forEach(n => { try { n.stop(); } catch(e) {} });
    nodesRef.current = [];
  };

  const playNote = (ctx, freq, dur, time, vol = 0.06, type = "sine") => {
    if (!freq) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(masterRef.current || ctx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + time);
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + time + 0.03);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + time + dur - 0.05);
    osc.start(ctx.currentTime + time);
    osc.stop(ctx.currentTime + time + dur);
    nodesRef.current.push(osc);
  };

  const playDrone = (ctx, freq, dur, vol = 0.02) => {
    const drone = ctx.createOscillator();
    const g = ctx.createGain();
    drone.connect(g); g.connect(masterRef.current || ctx.destination);
    drone.type = "sine"; drone.frequency.value = freq;
    g.gain.value = vol;
    drone.start(); drone.stop(ctx.currentTime + dur);
    nodesRef.current.push(drone);
  };

  // Chaque ambiance retourne sa durée de boucle (en secondes)
  const playAmbiance = (ctx, type) => {
    switch (type) {
      case "combat": {
        // Pulsation grave régulière (cœur du combat), douce
        const puls = [0, 1, 2, 3];
        puls.forEach(t => playNote(ctx, 98, 0.3, t * 0.5, 0.04, "sine"));
        // Ligne mélodique tendue mais en triangle (pas de sawtooth strident)
        [[294,0.5,0],[349,0.5,1],[294,0.5,2],[392,0.5,3],[349,0.5,4],[294,1,5]].forEach(
          ([f,d,t]) => playNote(ctx, f, d * 0.5, t * 0.5, 0.05, "triangle"));
        playDrone(ctx, 73, 4, 0.02);
        return 4;
      }
      case "victory": {
        [[523,0.5,0],[659,0.5,0.25],[784,0.5,0.5],[1047,1,0.75],[784,0.5,1.75],[659,0.5,2],[523,1.5,2.5]].forEach(
          ([f,d,t]) => playNote(ctx, f, d, t, 0.1, "triangle"));
        return 0; // pas de boucle
      }
      // CHAPITRE 1 — médiéval lumineux, quête héroïque
      case "ch1": {
        const melody = [
          [261,1,0],[293,0.5,1],[329,0.5,1.5],[349,1,2],[329,0.5,3],[293,0.5,3.5],
          [261,1.5,4],[220,1,5.5],[246,0.5,6.5],[261,1.5,7],[329,1,8.5],[293,2,9.5],
        ];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d * 0.5, t * 0.5, 0.06, "triangle"));
        playDrone(ctx, 65, 12, 0.02);
        return 11;
      }
      // CHAPITRE 2 — SAV, ton plus loufoque/mécanique (mineur joueur)
      case "ch2": {
        const melody = [
          [294,0.5,0],[349,0.5,0.5],[330,0.5,1],[294,0.5,1.5],[262,1,2],
          [294,0.5,3],[330,0.5,3.5],[349,1,4],[330,0.5,5],[294,1.5,5.5],
        ];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d * 0.5, t * 0.5, 0.035, "triangle"));
        playDrone(ctx, 73, 8, 0.014);
        // petit "tic-tac" mécanique de SAV, discret
        for (let i = 0; i < 8; i++) playNote(ctx, 1000, 0.025, i * 0.5, 0.008, "sine");
        return 8;
      }
      // CHAPITRE 3 — sombre, épique, tension du Graal maudit
      case "ch3": {
        const melody = [
          [220,1,0],[233,0.5,1],[220,0.5,1.5],[196,1,2],[174,1,3],
          [220,0.5,4],[261,1,4.5],[233,0.5,5.5],[220,2,6],
        ];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d * 0.6, t * 0.6, 0.06, "sine"));
        playDrone(ctx, 49, 10, 0.03);
        playDrone(ctx, 98, 10, 0.015);
        return 9;
      }
      // LIEU : taverne — guilleret, presque une gigue
      case "taverne": {
        const melody = [
          [392,0.5,0],[440,0.25,0.5],[494,0.25,0.75],[523,0.5,1],[494,0.25,1.5],[440,0.25,1.75],
          [392,0.5,2],[349,0.5,2.5],[392,1,3],[330,0.5,4],[392,1,4.5],
        ];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d * 0.5, t * 0.5, 0.06, "triangle"));
        return 5.5;
      }
      // LIEU : lac — éthéré, mystique
      case "lac": {
        const melody = [[523,2,0],[587,2,2],[659,3,4],[587,2,7],[523,3,9]];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d, t, 0.04, "sine"));
        playDrone(ctx, 130, 12, 0.025);
        playDrone(ctx, 196, 12, 0.015);
        return 12;
      }
      // LIEU : grotte/sombre — tendu, caverneux
      case "grotte": {
        playDrone(ctx, 55, 8, 0.035);
        playDrone(ctx, 82, 8, 0.02);
        [[110,1,0],[98,1.5,2],[110,1,4],[123,2,5.5]].forEach(([f,d,t]) => playNote(ctx, f, d, t, 0.04, "sine"));
        return 8;
      }
      // ROMANCE — doux, tendre
      case "romance": {
        const melody = [[392,1,0],[494,1,1],[587,1.5,2],[523,1,3.5],[440,1,4.5],[392,2,5.5]];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d, t, 0.05, "sine"));
        playDrone(ctx, 98, 8, 0.018);
        return 7.5;
      }
      default: { // medieval par défaut
        const melody = [[261,1,0],[293,0.5,1],[329,0.5,1.5],[349,1,2],[329,0.5,3],[293,0.5,3.5],[261,2,4]];
        melody.forEach(([f,d,t]) => playNote(ctx, f, d * 0.5, t * 0.5, 0.06, "triangle"));
        playDrone(ctx, 65, 7, 0.02);
        return 6;
      }
    }
  };

  // Détermine l'ambiance selon le contexte
  const getAmbianceType = () => {
    if (inCombat) return "combat";
    if (phase === "fin") return "victory";
    const l = (lieu || "").toLowerCase();
    const s = (sceneId || "").toLowerCase();
    // Ambiances par lieu (priorité sur le chapitre)
    if (l.includes("taverne") || l.includes("sanglier")) return "taverne";
    if (l.includes("lac")) return "lac";
    if (l.includes("grotte") || l.includes("caverne")) return "grotte";
    if (s.includes("romance") || s.includes("demetra") || s.includes("dame_") || s.includes("gueni") || s.includes("adieux") || s.includes("pimente") || s.includes("ch3_fin_")) return "romance";
    // Sinon, ambiance par chapitre
    if (chapitre === 3) return "ch3";
    if (chapitre === 2) return "ch2";
    if (chapitre === 1) return "ch1";
    return "medieval";
  };

  const enableAudio = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return; // navigateur sans Web Audio : on abandonne en silence
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
        const master = ctxRef.current.createGain();
        master.gain.value = 0.8;
        master.connect(ctxRef.current.destination);
        masterRef.current = master;
      }
      if (ctxRef.current.state === "suspended") ctxRef.current.resume();
      setEnabled(true);
    } catch (e) {
      // Si l'audio échoue, on ne bloque JAMAIS le jeu
      console.warn("Audio non disponible:", e);
    }
  };

  // Activation auto au premier clic/touch de l'utilisateur (politique navigateur)
  useEffect(() => {
    const onFirst = () => { enableAudio(); window.removeEventListener("pointerdown", onFirst); };
    window.addEventListener("pointerdown", onFirst);
    return () => window.removeEventListener("pointerdown", onFirst);
  }, []);

  useEffect(() => {
    if (!enabled || !ctxRef.current) return;
    try {
      stopAll();
      const type = getAmbianceType();
      const loopDur = playAmbiance(ctxRef.current, type);
      let interval;
      if (loopDur > 0) {
        interval = setInterval(() => {
          try { stopAll(); playAmbiance(ctxRef.current, type); } catch (e) {}
        }, loopDur * 1000);
      }
      return () => { clearInterval(interval); try { stopAll(); } catch (e) {} };
    } catch (e) {
      console.warn("Erreur lecture musique:", e);
    }
    // eslint-disable-next-line
  }, [enabled, phase, inCombat, chapitre, lieu, sceneId]);

  return (
    <button onClick={enabled ? () => { setEnabled(false); stopAll(); } : enableAudio}
      className="sound-toggle-btn"
      style={{ position: "fixed", bottom: 20, left: 20, zIndex: 500, background: "rgba(13,10,6,0.9)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", borderRadius: 100, padding: "8px 16px", cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
      {enabled ? "🔊 Son ON" : "🔇 Son OFF"}
    </button>
  );
}
