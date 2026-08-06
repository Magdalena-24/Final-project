import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Pomodoro from "./pages/Pomodoro";
import Analytics from "./pages/Analytics";
import PrivateRoute from "./components/PrivateRoute";

// Public routes: anyone can visit these.
// Protected routes are wrapped in <PrivateRoute>, which redirects to
// /login if nobody is signed in.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/pomodoro/:taskId"
        element={
          <PrivateRoute>
            <Pomodoro />
          </PrivateRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <PrivateRoute>
            <Analytics />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
