import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wraps a page and only renders it if someone is logged in. Otherwise it
// redirects to /login. `replace` means the login page replaces this entry
// in browser history, so hitting "back" doesn't bounce the user into a
// redirect loop.
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p style={{ textAlign: "center", padding: "60px" }}>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
