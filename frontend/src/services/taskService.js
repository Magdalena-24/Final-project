import api from "./api";

// All Task-related HTTP calls live here. Components/hooks call these
// functions instead of touching axios/api directly.

export const getTasks = async (params = {}) => {
  // params can include: search, category, priority, completed, sort, page, limit
  // axios turns this object into a query string automatically, e.g.
  // /api/tasks?search=foo&category=School&page=2
  const response = await api.get("/tasks", { params });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post("/tasks", taskData);
  return response.data;
};

export const updateTask = async (id, updates) => {
  const response = await api.put(`/tasks/${id}`, updates);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};
