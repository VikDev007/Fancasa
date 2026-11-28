import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../AuthContext/AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { user, token } = useContext(AuthContext);

  // 🔹 Not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // 🔹 Only allow admin
  if (user.role !== "ROLE_ADMIN") {
    return <Navigate to="/" replace />; // redirect non-admins to homepage
  }

  // 🔹 Authorized
  return children;
};

export default ProtectedRoute;
