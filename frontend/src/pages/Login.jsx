import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

// Base de datos de usuarios (en producción, esto vendría del backend)
const users = [
  {
    id: 1,
    email: "admin@phtracker.com",
    password: "admin123",
    role: "admin",
    name: "Administrador",
  },
  {
    id: 2,
    email: "usuario@phtracker.com",
    password: "user123",
    role: "usuario",
    name: "Usuario Estándar",
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validaciones básicas
    if (!email || !password) {
      setError("Por favor, completa todos los campos");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);

    // Simular validación (en producción sería una llamada API)
    setTimeout(() => {
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        // Login exitoso
        successLogin(user);
      } else {
        // Login fallido
        setLoading(false);
        setError(
          "❌ Correo o contraseña incorrectos. Por favor, intenta de nuevo."
        );
      }
    }, 800);
  };

  const successLogin = (user) => {
    // Guardar datos del usuario (en producción usarías un estado global o contexto)
    sessionStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      })
    );

    console.log("✅ Login exitoso:", user);

    // Redirigir al dashboard
    navigate("/");

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="login-logo">🌸</span>
          <h1>pH Tracker</h1>
          <p>Sistema de Gestión de Pacientes</p>
        </div>

        {error && <div className="error-message show">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">📧 Correo Electrónico</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">🔒 Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Validando..." : "Iniciar Sesión"}
          </button>

          {loading && (
            <div className="loading show">
              <span className="spinner"></span>
              Validando credenciales...
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
