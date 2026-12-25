import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const ProtectedRoute = ({ requiredRole, children }) => {
  const { isAuthenticated, selectedRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={`/connect?role=${requiredRole.toLowerCase()}`} replace />;
  }

  // If authenticated but visiting another role's dashboard directly, redirect to user's assigned role dashboard
  if (requiredRole && selectedRole.toUpperCase() !== requiredRole.toUpperCase()) {
    return <Navigate to={`/${selectedRole.toLowerCase()}/dashboard`} replace />;
  }

  return children;
};
