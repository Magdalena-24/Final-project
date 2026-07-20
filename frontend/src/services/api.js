import axios from "axios";

// A single, pre-configured Axios instance for the whole app.
//
// Instead of every component writing `axios.get("http://localhost:5000/api/tasks")`
// by hand, everything imports THIS `api` object and writes `api.get("/tasks")`.
//
// Why this matters:
// - The backend URL lives in ONE place. If it changes (e.g. deploying to
//   production), we edit one .env file instead of hunting through every component.
// - We can attach shared behavior (headers, timeouts, error logging) once,
//   here, and every request in the app automatically gets it.

const api = axios.create({
  // import.meta.env is Vite's way of exposing environment variables to the
  // browser. Only variables prefixed with VITE_ are exposed this way (this
  // is a Vite security rule, so secrets in .env don't accidentally leak).
  // The `|| "..."` part is a fallback in case the .env file is missing.
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",

  // If a request takes longer than 10 seconds, Axios will cancel it and
  // throw an error instead of hanging forever.
  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
  },
});

// An interceptor runs automatically on every response, before your code
// sees it. We use this one to log failed requests to the console in a
// consistent format, which makes debugging much easier as the app grows.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message;
    console.error(`API Error: ${message}`);
    return Promise.reject(error);
  }
);

export default api;
