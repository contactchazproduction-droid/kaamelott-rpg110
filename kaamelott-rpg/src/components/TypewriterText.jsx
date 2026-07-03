import { useState, useEffect, useRef, memo } from "react";

// Détection mobile simple (une seule fois)
const IS_MOBILE = typeof navigator !== "undefined" && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

const TypewriterText = memo(function TypewriterText({ text, speed, onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);
  const rafRef = useRef(null);
  const lastTime = useRef(0);

  // Vitesse : on regroupe les caractères pour réduire les re-renders et fluidifier.
  // PC et mobile désormais bien rapides tous les deux.
  const effectiveSpeed = speed != null ? speed : 12;
  const charsPerTick = IS_MOBILE ? 2 : 2;

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    idx.current = 0;
    lastTime.current = 0;

    // Mode instantané : on affiche tout le texte d'un coup
    if (effectiveSpeed === 0) {
      setDisplayed(text);
      setDone(true);
      if (onDone) onDone();
      return;
    }

    const tick = (now) => {
      if (!lastTime.current) lastTime.current = now;
      const elapsed = now - lastTime.current;
      if (elapsed >= effectiveSpeed) {
        idx.current = Math.min(text.length, idx.current + charsPerTick);
        setDisplayed(text.slice(0, idx.current));
        lastTime.current = now;
        if (idx.current >= text.length) {
          setDone(true);
          if (onDone) onDone();
          return;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [text]);

  return <span>{displayed}{!done && <span style={{ opacity: 0.5 }}>▋</span>}</span>;
});

export default TypewriterText;
