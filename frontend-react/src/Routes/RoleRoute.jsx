import React from "react";
import { Navigate } from "react-router-dom";

function RoleRoute({ children, allowed }) {
  const role = localStorage.getItem("role");
  if (!role || !allowed.includes(role)) {
    return <Navigate to="/unauthorized" replace />; // ✅ Fixed typo
  }
  return children;
}

export default RoleRoute;
