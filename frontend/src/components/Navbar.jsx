import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
  
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const firstName = user?.name?.split(" ")[0] || "Account";

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">🌸 TaskFlow</Link>
      <div className="navbar-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/calendar">Calendar</Link>
        <Link to="/analytics">Analytics</Link>

        <div className="navbar-account" ref={menuRef}>
          <button
            className="navbar-account-btn"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {firstName}
            <span className={`navbar-chevron ${menuOpen ? "navbar-chevron-open" : ""}`}>⌄</span>
          </button>

          {menuOpen && (
            <div className="navbar-dropdown">
              <button className="navbar-dropdown-item" onClick={toggleTheme}>
                <span className="navbar-dropdown-icon">{theme === "light" ? "🌙" : "☀️"}</span>
                {theme === "light" ? "Dark mode" : "Light mode"}
              </button>
              <button className="navbar-dropdown-item" onClick={handleLogout}>
                <span className="navbar-dropdown-icon">↪</span>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
