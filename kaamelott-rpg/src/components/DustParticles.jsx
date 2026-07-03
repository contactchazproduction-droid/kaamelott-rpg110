import { memo } from "react";

const DustParticles = memo(function DustParticles() {
  return (
    <div className="dust-particles" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }} aria-hidden="true">
      {[...Array(14)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${(i * 7.3) % 100}%`,
          bottom: "-10px",
          width: 2 + (i % 3),
          height: 2 + (i % 3),
          borderRadius: "50%",
          background: "rgba(212,168,67,0.5)",
          animation: `dustFloat ${8 + (i % 5) * 2}s linear infinite`,
          animationDelay: `${i * 1.2}s`,
        }} />
      ))}
    </div>
  );
});

export default DustParticles;
