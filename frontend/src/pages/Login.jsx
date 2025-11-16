import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

// Simulación de hash bcrypt (solo para frontend demo, NO usar en producción)
function fakeHash(password) {
  let hash = 5381;
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) + hash + password.charCodeAt(i);
  }
  return "hash_" + Math.abs(hash);
}

// Usuarios de prueba con "hash" (NO texto plano)
const mockUsers = [
  {
    id: 1,
    email: "admin@phtracker.com",
    passwordHash: fakeHash("Admin123!"), // Nueva contraseña
    role: "admin",
    name: "Administrador",
  },
  {
    id: 2,
    email: "tecnico@phtracker.com",
    passwordHash: fakeHash("654321"),
    role: "tech",
    name: "Técnico",
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Por favor, completa todos los campos");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const inputHash = fakeHash(password);
      const user = mockUsers.find(
        (u) =>
          u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
          u.passwordHash === inputHash
      );
      if (user) {
        sessionStorage.setItem(
          "currentUser",
          JSON.stringify({
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name,
            token: "mock-token",
          })
        );
        navigate("/");
      } else {
        setError(
          "Correo o contraseña incorrectos. Por favor, intenta de nuevo."
        );
      }
      setLoading(false);
    }, 500);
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
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                autoComplete="current-password"
                style={{ paddingRight: "40px" }}
              />
              <button
                type="button"
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                onClick={() => setShowPassword((v) => !v)}
                style={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#d946ef",
                  fontSize: "18px",
                }}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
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
