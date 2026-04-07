import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ role, children }) {
  const { customerAuth, staffAuth } = useAuth();
  const auth = role === "customer" ? customerAuth : staffAuth;

  if (!auth?.token) {
    return <Navigate to={`/${role}/login`} replace />;
  }

  return children;
}

export default ProtectedRoute;
