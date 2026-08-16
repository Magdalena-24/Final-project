import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getTasks } from "../services/taskService";

const PRIORITY_DOT_CLASS = {
  High: "dot-priority-high",
  Medium: "dot-priority-medium",
  Low: "dot-priority-low",
};

const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function buildMonthGrid(year, month) {
  const firstOfMonth = new Date(year, month, 1);

  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];

  for (let i = startOffset; i > 0; i--) {
    const date = new Date(year, month, 1 - i);
    cells.push({ date, inCurrentMonth: false });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ date: new Date(year, month, day), inCurrentMonth: true });
  }

  while (cells.length < 42) {
    const lastDate = cells[cells.length - 1].date;
    const nextDate = new Date(lastDate);
    nextDate.setDate(lastDate.getDate() + 1);
    cells.push({ date: nextDate, inCurrentMonth: false });
  }

  return cells;
}

function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function Calendar() {
  const navigate = useNavigate();
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch a large page of this user's tasks once. We filter/group by date
  // entirely on the frontend rather than adding a new backend endpoint —
  // the backend's GET /api/tasks already returns everything we need
  // (name, category, priority, dueDate, completed), just paginated by default.
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getTasks({ limit: 500, sort: "dueDate" });
        setTasks(data.tasks || []);
      } catch (err) {
        setError(err.message || "Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const grid = useMemo(
    () => buildMonthGrid(viewDate.getFullYear(), viewDate.getMonth()),
    [viewDate]
  );

  // Group tasks by their due date so each calendar cell can just look up
  // "tasksByDate[thisCell'sDateKey]" instead of scanning the whole list
  // 42 times (once per cell).
  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach((task) => {
      if (!task.dueDate) return;
      const key = dateKey(new Date(task.dueDate));
      if (!map[key]) map[key] = [];
      map[key].push(task);
    });
    return map;
  }, [tasks]);

  const monthLabel = viewDate.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const todayKey = dateKey(today);

  const goToPrevMonth = () => {
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  };
  const goToNextMonth = () => {
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  };
  const goToToday = () => {
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
  };

  const handleTaskClick = (task) => {
    navigate(`/pomodoro/${task._id}`, { state: { task } });
  };

  return (
    <div>
      <Navbar />
      <div className="page">
        <div className="calendar-header">
          <h2>{monthLabel}</h2>
          <div className="calendar-nav">
            <button className="btn-secondary" onClick={goToPrevMonth}>‹ Prev</button>
            <button className="btn-secondary" onClick={goToToday}>Today</button>
            <button className="btn-secondary" onClick={goToNextMonth}>Next ›</button>
          </div>
        </div>

        <div className="calendar-legend">
          <span><span className="dot dot-priority-high"></span> High</span>
          <span><span className="dot dot-priority-medium"></span> Medium</span>
          <span><span className="dot dot-priority-low"></span> Low</span>
        </div>

        {loading && <p className="empty-state">Loading calendar...</p>}
        {error && <p className="empty-state error-text">{error}</p>}

        {!loading && !error && (
          <div className="calendar-grid">
            {WEEKDAY_LABELS.map((label) => (
              <div className="calendar-weekday" key={label}>{label}</div>
            ))}

            {grid.map(({ date, inCurrentMonth }) => {
              const key = dateKey(date);
              const dayTasks = tasksByDate[key] || [];
              const isToday = key === todayKey;

              return (
                <div
                  key={key}
                  className={`calendar-cell ${inCurrentMonth ? "" : "calendar-cell-muted"} ${isToday ? "calendar-cell-today" : ""}`}
                >
                  <span className="calendar-date">{date.getDate()}</span>

                  <div className="calendar-tasks">
                    {dayTasks.slice(0, 3).map((task) => (
                      <button
                        key={task._id}
                        className={`calendar-task ${task.completed ? "calendar-task-done" : ""}`}
                        onClick={() => handleTaskClick(task)}
                        title={`${task.name} — ${task.priority} priority, ${task.category}`}
                      >
                        <span className={`dot ${PRIORITY_DOT_CLASS[task.priority] || "dot-priority-medium"}`}></span>
                        <span className="calendar-task-name">{task.name}</span>
                      </button>
                    ))}
                    {dayTasks.length > 3 && (
                      <span className="calendar-task-more">+{dayTasks.length - 3} more</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calendar;
