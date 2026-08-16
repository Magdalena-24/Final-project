import { useState, useEffect, useCallback } from "react";
import { getTasks, deleteTask as apiDeleteTask, updateTask as apiUpdateTask } from "../services/taskService";


export const PRIORITY_RANK = { High: 3, Medium: 2, Low: 1 };

function sortByPriority(list, direction) {
  
  const sorted = [...list].sort((a, b) => {
    const rankA = PRIORITY_RANK[a.priority] ?? 0;
    const rankB = PRIORITY_RANK[b.priority] ?? 0;
    return direction === "-priority" ? rankB - rankA : rankA - rankB;
  });
  return sorted;
}


export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priority, setPriority] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All"); 
  const [sort, setSort] = useState("-createdAt");
  const [page, setPage] = useState(1);
  const limit = 5;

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

      let list = data.tasks || data.data || (Array.isArray(data) ? data : []);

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

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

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
