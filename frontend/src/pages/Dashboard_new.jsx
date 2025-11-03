import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = sessionStorage.getItem("currentUser");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("currentUser");
    navigate("/login", { replace: true });
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-pink-500">Cargando...</div>
      </div>
    );
  }

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "pacientes", label: "Pacientes", icon: "👤" },
    { id: "mediciones", label: "Mediciones", icon: "📝" },
    { id: "recomendaciones", label: "Recomendaciones", icon: "🧪" },
    { id: "historial", label: "Historial", icon: "📋" },
    ...(user.role === "admin"
      ? [{ id: "usuarios", label: "Usuarios", icon: "👥" }]
      : []),
  ];

  // Datos simulados de actividad
  const actividades = [
    {
      id: 1,
      paciente: "María García",
      area: "cuero_cabelludo",
      ph: 5.2,
      hora: "10:30",
    },
    { id: 2, paciente: "María García", area: "rostro", ph: 5.1, hora: "10:45" },
    {
      id: 3,
      paciente: "Juan López",
      area: "cuero_cabelludo",
      ph: 6.2,
      hora: "11:20",
    },
    { id: 4, paciente: "Juan López", area: "rostro", ph: 4.8, hora: "11:35" },
    {
      id: 5,
      paciente: "Laura Martínez",
      area: "cuero_cabelludo",
      ph: 4.9,
      hora: "14:15",
    },
  ];

  const ActivityCard = ({ paciente, area, ph, hora }) => (
    <div className="bg-white rounded-xl p-4 mb-3 hover:bg-pink-50 transition-colors shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
          {area === "cuero_cabelludo" ? "🧴" : "✨"}
        </div>
        <div className="flex-1">
          <div className="text-pink-500 font-medium text-base">{paciente}</div>
          <div className="text-purple-400 text-sm">
            {area === "cuero_cabelludo" ? "Cuero Cabelludo" : "Rostro"} • pH{" "}
            {ph}
          </div>
        </div>
        <div className="text-pink-400 font-medium text-sm whitespace-nowrap">
          {hora}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-sm fixed h-screen border-r border-gray-100">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-pink-500 mb-4 flex items-center gap-2">
            <span className="text-3xl">🌸</span> pH Tracker
          </h2>
          <div className="bg-pink-50 p-4 rounded-xl">
            <div className="text-pink-500 text-sm mb-2">{user.email}</div>
            <div className="bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-medium inline-block">
              {user.role === "admin" ? "Administrador" : "Usuario"}
            </div>
          </div>
        </div>

        <nav className="p-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentSection(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-all flex items-center gap-3 ${
                currentSection === item.id
                  ? "bg-pink-100 text-pink-500 font-medium"
                  : "text-gray-600 hover:bg-pink-50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button
            onClick={handleLogout}
            className="w-full p-3 bg-pink-500 text-white rounded-lg text-sm font-medium hover:bg-pink-600 transition-colors flex items-center justify-center gap-2"
          >
            <span className="text-lg">🚪</span> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-pink-500 flex items-center gap-2">
              <span className="text-xl">⏰</span> Actividad Reciente
            </h1>
          </div>

          <div className="bg-pink-50/50 rounded-2xl p-6">
            {actividades.map((actividad) => (
              <ActivityCard
                key={actividad.id}
                paciente={actividad.paciente}
                area={actividad.area}
                ph={actividad.ph}
                hora={actividad.hora}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
