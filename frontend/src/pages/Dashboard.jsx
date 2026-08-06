import { useState, useEffect } from "react";
import useTasks from "../hooks/useTasks";
import { getStats } from "../services/statsService";
import { createTask } from "../services/taskService";
import StatsBar from "../components/StatsBar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import EditTaskModal from "../components/EditTaskModal";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  // Holds the task currently being edited, or null when the modal is closed.
  // Storing the whole task (not just an id) lets the modal pre-fill its form.
  const [editingTask, setEditingTask] = useState(null);
  const {
    tasks, totalPages, loading, error,
    search, setSearch,
    category, setCategory,
    priority, setPriority,
    statusFilter, setStatusFilter,
    sort, setSort,
    page, setPage,
    fetchTasks, removeTask, toggleComplete, editTask,
  } = useTasks();

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load stats:", err.message);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  // After any action that changes task data, refresh both the list and
  // the stats cards, since e.g. completing a task changes both.
  const handleCreate = async (taskData) => {
    await createTask(taskData);
    await fetchTasks();
    await loadStats();
  };

  const handleDelete = async (id) => {
    await removeTask(id);
    await loadStats();
  };

  const handleToggle = async (task) => {
    await toggleComplete(task);
    await loadStats();
  };

  const handleEditSave = async (id, updates) => {
    await editTask(id, updates);
  };

  return (
    <div>
      <Navbar />
      <div className="page">
        <StatsBar stats={stats} />

        <div className="hero">
          <h2>{user ? `${user.name}'s Tasks` : "What will I accomplish today?"}</h2>
          <p>Stay focused, organised and productive with TaskFlow.</p>
        </div>

        <div className="dashboard-grid">
          <TaskForm onCreate={handleCreate} />

          <div className="card">
            <h3 className="card-title">📋 Tasks</h3>
            <SearchBar value={search} onChange={setSearch} />
            <FilterBar
              statusFilter={statusFilter} setStatusFilter={setStatusFilter}
              category={category} setCategory={setCategory}
              priority={priority} setPriority={setPriority}
              sort={sort} setSort={setSort}
            />
            <TaskList
              tasks={tasks}
              loading={loading}
              error={error}
              onToggleComplete={handleToggle}
              onDelete={handleDelete}
              onEdit={setEditingTask}
            />
            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          </div>
        </div>

        {editingTask && (
          <EditTaskModal
            task={editingTask}
            onSave={handleEditSave}
            onClose={() => setEditingTask(null)}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;
