import { useNavigate } from "react-router-dom";

const PRIORITY_ABBR = { Low: "P3", Medium: "P2", High: "P1" };

// TaskCard receives one task and callback functions via props. It never
// fetches or mutates data itself — it just tells the parent "the user
// clicked delete" or "the user clicked complete" and lets the parent decide
// what to do. This keeps data-fetching logic in one place (useTasks).
function TaskCard({ task, onToggleComplete, onDelete }) {
  const navigate = useNavigate();

  const handleStart = () => {
    // We pass the full task object through route "state" so the Pomodoro
    // page doesn't need a separate fetch to know what it's timing.
    navigate(`/pomodoro/${task._id}`, { state: { task } });
  };

  return (
    <div className={`task-card ${task.completed ? "task-completed" : ""}`}>
      <button
        className="task-check"
        onClick={() => onToggleComplete(task)}
        aria-label="Toggle complete"
      >
        {task.completed ? "✓" : "○"}
      </button>

      <span className="task-name">{task.name}</span>

      <div className="task-tags">
        <span className="tag tag-category">{task.category}</span>
        <span className="tag tag-priority">{PRIORITY_ABBR[task.priority] || task.priority}</span>
        {task.dueDate && (
          <span className="tag tag-date">{new Date(task.dueDate).toLocaleDateString()}</span>
        )}
      </div>

      <div className="task-actions">
        {!task.completed && (
          <button className="btn-start" onClick={handleStart}>▶ Start</button>
        )}
        <button className="btn-delete" onClick={() => onDelete(task._id)} aria-label="Delete task">
          🗑
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
