import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Pomodoro from "./pages/Pomodoro";

// Routes maps URL paths to page components. React Router swaps out what's
// rendered here based on the current browser URL, without a full page reload.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/pomodoro/:taskId" element={<Pomodoro />} />
    </Routes>
  );
}

export default App;
