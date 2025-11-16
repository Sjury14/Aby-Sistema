import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Recomendaciones from "./pages/Recomendaciones";
import Pacientes from "./pages/Pacientes";
import Historial from "./pages/Historial";
import Productos from "./pages/Productos";

export default function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(sessionStorage.getItem("currentUser"))
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setCurrentUser(JSON.parse(sessionStorage.getItem("currentUser")));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={currentUser ? <Navigate to="/dashboard" /> : <Login />}
        />

        {/* App */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pacientes"
          element={
            <ProtectedRoute>
              <Pacientes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recomendaciones"
          element={
            <ProtectedRoute>
              <Recomendaciones />
            </ProtectedRoute>
          }
        />
        <Route
          path="/historial-mediciones"
          element={
            <ProtectedRoute>
              <Historial />
            </ProtectedRoute>
          }
        />
        <Route
          path="/productos"
          element={
            <ProtectedRoute>
              <Productos />
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}
