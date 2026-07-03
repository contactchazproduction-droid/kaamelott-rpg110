import { memo } from "react";
import { STAT_LABELS } from "../constants";

const StatBar = memo(function StatBar({ stat, value, flash }) {
  const info = STAT_LABELS[stat];
  if (!info) return null;
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "#cbb68f", fontFamily: "serif" }}>{info.emoji} <span style={{ display: "inline" }}>{info.label}</span></span>
        <span className="sidebar-stat-value" style={{ fontSize: 11, color: flash ? "#FFD700" : info.color, fontWeight: 700, transition: "color 0.3s" }}>{value}</span>
      </div>
      <div className="sidebar-stat-bar" style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 4, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(value * 7, 100)}%`, height: "100%", background: info.color, borderRadius: 100, transition: "width 0.5s" }} />
      </div>
    </div>
  );
});

export default StatBar;
