import { useState, useEffect } from "react";
import { getWeeklyStats } from "../services/statsService";
import Navbar from "../components/Navbar";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const weekly = await getWeeklyStats();
        setData(weekly);
      } catch (err) {
        // This endpoint may not exist on the backend yet — see
        // BACKEND_CHANGES.md for what GET /api/stats/weekly should return.
        setError("Weekly analytics aren't available yet — the backend needs a /api/stats/weekly endpoint. See BACKEND_CHANGES.md.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const summaryItems = data
    ? [
        { label: "Completed Tasks", value: data.completedTasksThisWeek ?? 0 },
        { label: "Focus Hours", value: data.focusHoursThisWeek ?? 0 },
        { label: "Longest Session", value: `${data.longestSessionMinutes ?? 0} min` },
        { label: "Most Productive Day", value: data.mostProductiveDay ?? "—" },
        { label: "Average Session", value: `${data.averageSessionMinutes ?? 0} min` },
      ]
    : [];

  const weeklyFocus = data?.weeklyFocusByDay || {};
  const maxHours = Math.max(1, ...DAYS.map((d) => weeklyFocus[d] ?? 0));

  return (
    <div>
      <Navbar />
      <div className="page">
        <div className="hero">
          <h2>This Week</h2>
          <p>Your productivity, at a glance.</p>
        </div>

        {loading && <p className="empty-state">Loading analytics...</p>}
        {error && <p className="empty-state error-text">{error}</p>}

        {!loading && !error && (
          <>
            <div className="analytics-summary">
              {summaryItems.map((item) => (
                <div className="card analytics-card" key={item.label}>
                  <p className="analytics-value">{item.value}</p>
                  <p className="analytics-label">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="card">
              <h3 className="card-title">Weekly Focus</h3>
              <div className="bar-chart">
                {DAYS.map((day) => {
                  const hours = weeklyFocus[day] ?? 0;
                  const heightPct = (hours / maxHours) * 100;
                  return (
                    <div className="bar-row" key={day}>
                      <span className="bar-day">{day}</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${heightPct}%` }} />
                      </div>
                      <span className="bar-value">{hours}h</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Analytics;
