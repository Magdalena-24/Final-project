import { useState } from "react";

const CATEGORIES = ["School", "Work", "Personal", "Health", "Other"];
const PRIORITIES = ["Low", "Medium", "High"];


function EditTaskModal({ task, onSave, onClose }) {
  const [name, setName] = useState(task.name);
  const [category, setCategory] = useState(task.category);
  const [priority, setPriority] = useState(task.priority);
  const [dueDate, setDueDate] = useState(
    task.dueDate ? task.dueDate.slice(0, 10) : "" 
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      await onSave(task._id, { name: name.trim(), category, priority, dueDate: dueDate || null });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal-card" onClick={(e) => e.stopPropagation()}>
        <h3 className="card-title">✎ Edit Task</h3>
        <form onSubmit={handleSubmit}>
          <label>Task name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>

          <label>Due Date</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;
