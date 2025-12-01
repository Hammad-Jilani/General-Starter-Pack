import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isLoggedin = localStorage.getItem("isLogin") === "true";
  return isLoggedin ? children : <Navigate to="/login" replace></Navigate>;
}

export default ProtectedRoute;
