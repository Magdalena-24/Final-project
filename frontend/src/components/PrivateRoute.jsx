import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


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
