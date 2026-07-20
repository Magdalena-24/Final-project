import { useState } from "react";

const CATEGORIES = ["School", "Work", "Personal", "Health", "Other"];
const PRIORITIES = ["Low", "Medium", "High"];

// A "controlled form": every input's value comes from React state, and
// every keystroke updates that state via onChange. This is the standard
// React pattern — the DOM never holds form data on its own, React does.
function TaskForm({ onCreate }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser's default full-page-reload form submit
    if (!name.trim()) return;

    setSubmitting(true);
    try {
      await onCreate({ name: name.trim(), category, priority, dueDate: dueDate || null });
      // reset the form after a successful save
      setName("");
      setCategory(CATEGORIES[0]);
      setPriority("Medium");
      setDueDate("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-title">＋ Add New Task</h3>
      <form onSubmit={handleSubmit}>
        <label>Task name</label>
        <input
          type="text"
          placeholder="Task name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Creating..." : "Create Task"}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
