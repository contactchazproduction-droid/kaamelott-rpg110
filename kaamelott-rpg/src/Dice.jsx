import { useState, useEffect } from "react";

// Dé à 20 faces (d20) façon JDR : on affiche le NUMÉRO dans un dé en forme de gemme.
export default function Dice({ rolling, value, size = 64, crit, fail }) {
  const [display, setDisplay] = useState(value || 1);

  useEffect(() => {
    if (rolling) {
      const interval = setInterval(() => {
        setDisplay(Math.floor(Math.random() * 20) + 1);
      }, 70);
      return () => clearInterval(interval);
    } else if (value) {
      setDisplay(value);
    }
  }, [rolling, value]);

  const borderColor = crit ? "#FFD700" : fail ? "#C0392B" : "#D4A843";
  const bgColor = crit ? "#3a2e0a" : fail ? "#2a0a0a" : "#1a1208";
  const numColor = crit ? "#FFD700" : fail ? "#C0392B" : "#e8d4a8";

  return (
    <div style={{
      display: "inline-block",
      animation: rolling ? "diceRoll 0.4s linear infinite" : crit ? "diceCrit 0.6s ease" : fail ? "diceFail 0.5s ease" : "diceStop 0.3s ease",
      filter: crit && !rolling ? "drop-shadow(0 0 12px #FFD700)" : fail && !rolling ? "drop-shadow(0 0 10px #C0392B)" : "none",
    }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        {/* Forme hexagonale du d20 (vue de face, façon gemme) */}
        <polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill={bgColor} stroke={borderColor} strokeWidth="3" strokeLinejoin="round" />
        {/* Facettes internes pour l'effet 3D du d20 */}
        <polygon points="50,4 90,27 50,42 10,27" fill={borderColor} opacity="0.12" />
        <polygon points="10,27 50,42 50,96 10,73" fill="#000" opacity="0.18" />
        <polygon points="90,27 50,42 50,96 90,73" fill="#000" opacity="0.08" />
        <polygon points="50,42 90,27 90,73 50,96 10,73 10,27" fill="none" stroke={borderColor} strokeWidth="0.8" opacity="0.3" />
        {/* Le numéro */}
        <text x="50" y="58" textAnchor="middle" fontSize="34" fontWeight="900" fill={numColor} fontFamily="'Cinzel', serif">{display}</text>
      </svg>
      <style>{`
        @keyframes diceRoll { 0%{transform:rotate(0) scale(1)} 25%{transform:rotate(90deg) scale(1.1)} 50%{transform:rotate(180deg) scale(1)} 75%{transform:rotate(270deg) scale(1.1)} 100%{transform:rotate(360deg) scale(1)} }
        @keyframes diceStop { 0%{transform:scale(1.3)} 60%{transform:scale(0.9)} 100%{transform:scale(1)} }
        @keyframes diceCrit { 0%{transform:scale(1)} 30%{transform:scale(1.4) rotate(10deg)} 60%{transform:scale(1.2) rotate(-10deg)} 100%{transform:scale(1)} }
        @keyframes diceFail { 0%{transform:scale(1)} 50%{transform:scale(0.8) rotate(-5deg)} 100%{transform:scale(1)} }
      `}</style>
    </div>
  );
}
