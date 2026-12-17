import React from "react";

function StatCard({ title, value, change, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon" style={{ background: color }}>
          {icon}
        </div>
      </div>

      <h2>{value}</h2>

      <p className="growth">{change}</p>
    </div>
  );
}

export default StatCard;