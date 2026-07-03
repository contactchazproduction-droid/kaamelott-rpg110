import { memo } from "react";

const HPBar = memo(function HPBar({ pv, pvMax }) {
  const pct = Math.max(0, (pv / pvMax) * 100);
  const color = pct > 60 ? "#2D6A4F" : pct > 30 ? "#D4A843" : "#C0392B";
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "#cbb68f", fontFamily: "serif" }}>❤️ Points de vie</span>
        <span style={{ fontSize: 11, color, fontWeight: 700 }}>{pv}/{pvMax}</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 6, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 100, transition: "width 0.6s cubic-bezier(.3,.8,.3,1), background 0.4s" }} />
      </div>
    </div>
  );
});

export default HPBar;
