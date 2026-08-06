import api from "./api";

export const getStats = async () => {
  const response = await api.get("/stats");
  return response.data;
};

// Expected shape from the backend:
// {
//   completedTasksThisWeek: Number,
//   focusHoursThisWeek: Number,
//   longestSessionMinutes: Number,
//   mostProductiveDay: String,
//   averageSessionMinutes: Number,
//   weeklyFocusByDay: { Monday: Number, Tuesday: Number, ... } // hours per day
// }
export const getWeeklyStats = async () => {
  const response = await api.get("/stats/weekly");
  return response.data;
};
