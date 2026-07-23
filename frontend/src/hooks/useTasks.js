import { useState, useEffect, useCallback } from "react";
import { getTasks, deleteTask as apiDeleteTask, updateTask as apiUpdateTask } from "../services/taskService";

// Priority is stored as the text "Low" / "Medium" / "High", so sorting on
// that field alphabetically gives High, Low, Medium — NOT the High → Low
// → Low order a person actually wants. This map assigns each priority a
// number so we can sort by rank instead of alphabet.
export const PRIORITY_RANK = { High: 3, Medium: 2, Low: 1 };

function sortByPriority(list, direction) {
  // direction: "-priority" (High → Low) or "priority" (Low → High)
  const sorted = [...list].sort((a, b) => {
    const rankA = PRIORITY_RANK[a.priority] ?? 0;
    const rankB = PRIORITY_RANK[b.priority] ?? 0;
    return direction === "-priority" ? rankB - rankA : rankA - rankB;
  });
  return sorted;
}

// This hook owns all task-list state: the tasks themselves, loading/error
// state, and every query param (search, filters, sort, pagination).
// Any page can call useTasks() and get a fully working task list "for free".
export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priority, setPriority] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All"); // All | Active | Completed
  const [sort, setSort] = useState("-createdAt");
  const [page, setPage] = useState(1);
  const limit = 5;

  // useCallback memoizes this function so it doesn't get recreated on every
  // render, which matters because we put it inside useEffect's dependency array.
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit, sort };
      if (search.trim()) params.search = search.trim();
      if (category !== "All") params.category = category;
      if (priority !== "All") params.priority = priority;
      if (statusFilter === "Active") params.completed = false;
      if (statusFilter === "Completed") params.completed = true;

      const data = await getTasks(params);

      // Backend response shape can vary; handle the common possibilities
      // so this hook keeps working regardless of exact wrapping.
      let list = data.tasks || data.data || (Array.isArray(data) ? data : []);

      // The backend sorts the "priority" field as a plain string, which
      // gives alphabetical order (High, Low, Medium) instead of rank order.
      // We correct that here so the UI is always right, regardless of what
      // the backend does — see PRIORITY_RANK above.
      if (sort === "-priority" || sort === "priority") {
        list = sortByPriority(list, sort);
      }

      setTasks(list);
      setTotalPages(data.totalPages || 1);
      setTotalCount(data.totalCount ?? data.total ?? list.length);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, priority, statusFilter, sort, page]);

  // Re-fetch any time a dependency of fetchTasks changes (search typed,
  // filter picked, page turned, etc.)
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Whenever a filter/search/sort changes, jump back to page 1 — staying on
  // page 3 of a now-shorter filtered list would show an empty page.
  useEffect(() => {
    setPage(1);
  }, [search, category, priority, statusFilter, sort]);

  const removeTask = async (id) => {
    await apiDeleteTask(id);
    fetchTasks();
  };

  const toggleComplete = async (task) => {
    await apiUpdateTask(task._id, { completed: !task.completed });
    fetchTasks();
  };

  const editTask = async (id, updates) => {
    await apiUpdateTask(id, updates);
    fetchTasks();
  };

  return {
    tasks, totalPages, totalCount, loading, error,
    search, setSearch,
    category, setCategory,
    priority, setPriority,
    statusFilter, setStatusFilter,
    sort, setSort,
    page, setPage,
    fetchTasks, removeTask, toggleComplete, editTask,
  };
}
