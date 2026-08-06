import { createContext, useContext, useState, useEffect } from "react";
import { registerUser, loginUser } from "../services/authService";

// React Context solves a specific problem: without it, "who is logged in"
// would have to be passed down as props through every page and component
// that needs it — Dashboard, Navbar, Pomodoro, Analytics, all of them.
// Context lets any component anywhere in the tree read this data directly,
// no prop-drilling required.

const AuthContext = createContext(null);

const TOKEN_KEY = "taskflow_token";
const USER_KEY = "taskflow_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until we've checked localStorage

  // On first load (e.g. the user refreshes the page), restore their session
  // from localStorage instead of forcing them to log in again every time.
  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);
    if (storedToken && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      }
    }
    setLoading(false);
  }, []);

  const persistSession = (data) => {
    // data is expected to be { token, user } from the backend
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (email, password) => {
    const data = await loginUser({ email, password });
    persistSession(data);
    return data.user;
  };

  const register = async (name, email, password) => {
    const data = await registerUser({ name, email, password });
    persistSession(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// A small custom hook so components write `useAuth()` instead of
// `useContext(AuthContext)` everywhere — slightly cleaner, and it's the
// conventional pattern for Context in React.
export function useAuth() {
  return useContext(AuthContext);
}
