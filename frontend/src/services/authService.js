import api from "./api";

// Expected backend response shape for both of these: { token, user }
// where user is something like { id, name, email }.

export const registerUser = async ({ name, email, password }) => {
  const response = await api.post("/auth/register", { name, email, password });
  return response.data;
};

export const loginUser = async ({ email, password }) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};
