import api from "./api";

export const startPomodoro = async (taskId) => {
  const response = await api.post("/pomodoro/start", { taskId });
  return response.data;
};

export const completePomodoro = async (pomodoroId) => {
  const response = await api.put(`/pomodoro/${pomodoroId}/complete`);
  return response.data;
};

export const extendPomodoro = async (pomodoroId, minutes) => {
  const response = await api.put(`/pomodoro/${pomodoroId}/extend`, { minutes });
  return response.data;
};

export const getPomodoroForTask = async (taskId) => {
  const response = await api.get(`/pomodoro/task/${taskId}`);
  return response.data;
};
