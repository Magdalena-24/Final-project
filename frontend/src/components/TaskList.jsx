import TaskCard from "./TaskCard";

// TaskList just maps over an array and renders a TaskCard per item.
// The `key` prop on each TaskCard is required by React whenever you render
// a list — it's how React tracks which item is which across re-renders,
// so it can update the DOM efficiently instead of re-rendering everything.
function TaskList({ tasks, loading, error, onToggleComplete, onDelete, onEdit }) {
  if (loading) return <p className="empty-state">Loading tasks...</p>;
  if (error) return <p className="empty-state error-text">{error}</p>;
  if (tasks.length === 0) return <p className="empty-state">No tasks found. Add one to get started!</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TaskList;
