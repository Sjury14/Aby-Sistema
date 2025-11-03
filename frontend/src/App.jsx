import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import InstallPrompt from "./components/InstallPrompt.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));

  // Si el usuario está autenticado y trata de acceder a /login, redirigir al dashboard
  if (currentUser && isLoginPage) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      {!isLoginPage && currentUser && (
        <nav className="p-4 border-b flex items-center gap-4">
          <Link to="/">Inicio</Link>
          <span className="ml-auto">
            Bienvenido, {currentUser.name}
            <button
              onClick={() => {
                sessionStorage.removeItem("currentUser");
                window.location.href = "/login";
              }}
              className="ml-4 px-3 py-1 bg-pink-600 text-white rounded-full text-sm hover:bg-pink-700"
            >
              Cerrar Sesión
            </button>
          </span>
          <InstallPrompt />
        </nav>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </>
  );
}
