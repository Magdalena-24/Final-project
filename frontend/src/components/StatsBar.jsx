// Purely presentational component: receives data via props and renders it.
// It has no state and no idea where the numbers come from.
function StatsBar({ stats }) {
  const items = [
    { icon: "✔", label: "Completed", value: `${stats.completedTasks ?? 0}/${stats.totalTasks ?? 0}` },
    { icon: "⏰", label: "Active", value: stats.activeTasks ?? 0 },
    { icon: "🎯", label: "Focus Sessions", value: stats.completedSessions ?? 0 },
    { icon: "⏱", label: "Focus Hours", value: stats.focusHours ?? 0 },
  ];

  return (
    <div className="stats-bar">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <span className="stat-icon">{item.icon}</span>
          <span className="stat-label">{item.label}</span>
          <span className="stat-value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
