import { useNavigate } from "react-router-dom";

// Maps each priority to a CSS class instead of a "P1/P2/P3" label, so the
// tag is color-coded (red/amber/green) and instantly scannable.
const PRIORITY_CLASS = {
  High: "tag-priority-high",
  Medium: "tag-priority-medium",
  Low: "tag-priority-low",
};

// TaskCard receives one task and callback functions via props. It never
// fetches or mutates data itself — it just tells the parent "the user
// clicked delete/edit" and lets the parent decide what to do. This keeps
// data-fetching logic in one place (useTasks).
function TaskCard({ task, onToggleComplete, onDelete, onEdit }) {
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
        <span className={`tag ${PRIORITY_CLASS[task.priority] || "tag-priority-medium"}`}>
          {task.priority}
        </span>
        {task.dueDate && (
          <span className="tag tag-date">{new Date(task.dueDate).toLocaleDateString()}</span>
        )}
      </div>

      <div className="task-actions">
        {!task.completed && (
          <button className="btn-start" onClick={handleStart}>▶ Start</button>
        )}
        <button className="btn-edit" onClick={() => onEdit(task)} aria-label="Edit task">
          ✎
        </button>
        <button className="btn-delete" onClick={() => onDelete(task._id)} aria-label="Delete task">
          🗑
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
