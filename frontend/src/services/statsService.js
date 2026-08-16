import api from "./api";

export const getStats = async () => {
  const response = await api.get("/stats");
  return response.data;
};

export const getWeeklyStats = async () => {
  const response = await api.get("/stats/weekly");
  return response.data;
};
