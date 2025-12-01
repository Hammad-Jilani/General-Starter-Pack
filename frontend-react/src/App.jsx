import { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoginPage from "./page/Auth/LoginPage";
import Dashboard from "./page/Dashboard/Dashboard";
import ProtectedRoute from "./Routes/ProtectedRoute";
import RoleRoute from "./Routes/RoleRoute";
import AdminPage from "./page/Auth/AdminPage";
import Unauthorized from "./page/Auth/Unauthorized";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard></Dashboard>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={["ADMIN"]}>
                <AdminPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        ></Route>

        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="*" element={<LoginPage />} />
      </Routes>
    </>
  );
}

export default App;
